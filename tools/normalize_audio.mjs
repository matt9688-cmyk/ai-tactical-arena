/**
 * 批次把回放影片的遊戲音效拉到 -16 LUFS（畫面不重新編碼）
 *
 * 用法：
 *   node normalize_audio.mjs [--src F:\ai-tactical-arena-video\full_replays] [--out F:\ai-tactical-arena-video\full_replays_-16LUFS]
 *   node normalize_audio.mjs --only 62X3BW          只處理檔名含關鍵字的（試跑用）
 *   node normalize_audio.mjs --target -16 --tp -1.5 --limit-db -3 --max-tp -1
 *   （編碼後真峰值仍高於 --max-tp 時，會自動把限幅每次再降 2 dB 重做，最多到 -9 dB）
 *   node normalize_audio.mjs --redo-over -1        已處理過的檔案中，真峰值高於 -1 dBTP 的重做
 *
 * 做法：ffmpeg loudnorm 兩階段（先量測，再依量測值線性調整），影像串流直接複製。
 *      已存在的輸出檔自動跳過，可中斷續跑；原始檔不動。
 *      結束後輸出 normalize_report.csv（每支的處理前／後響度與峰值）。
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';

const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const SRC = path.resolve(opt('src', 'F:\\ai-tactical-arena-video\\full_replays'));
const OUT = path.resolve(opt('out', 'F:\\ai-tactical-arena-video\\full_replays_-16LUFS'));
const I = opt('target', '-16'), TP = opt('tp', '-1.5'), LRA = '11';
const ONLY = opt('only', null);
// AAC 編碼會讓真峰值比濾鏡輸出再高 1–3 dB（大幅增益時更明顯），所以 loudnorm 後再加一道限幅
const LIMIT_DB = Number(opt('limit-db', '-3'));
const MAX_TP = Number(opt('max-tp', '-1')); // 編碼後真峰值上限；超過就把限幅再降 2 dB 重做（最多到 -9 dB）
const lin = (db) => Math.pow(10, db / 20).toFixed(4);
// --redo-over -1：輸出檔已存在但真峰值高於 -1 dBTP 的，刪掉重做
const REDO_OVER = opt('redo-over', null);

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.mp4') ? [path.join(d, e.name)] : []));
const files = walk(SRC).filter((f) => !ONLY || f.includes(ONLY));

function measureJson(f) {
  // loudnorm 的量測結果是印在 stderr 的 JSON
  const err = String(spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-vn', '-af', `loudnorm=I=${I}:TP=${TP}:LRA=${LRA}:print_format=json`, '-f', 'null', '-'], { encoding: 'utf8' }).stderr);
  const m = err.match(/\{[^{}]*"input_i"[^{}]*\}/);
  if (!m) throw new Error('量測失敗');
  return JSON.parse(m[0]);
}

const report = [['檔案', '處理前 LUFS', '處理前真峰值', '處理後 LUFS', '處理後真峰值', '狀態']];
let n = 0;
for (const f of files) {
  n++;
  const rel = path.relative(SRC, f);
  const dst = path.join(OUT, rel);
  const tag = `[${n}/${files.length}] ${rel}`;
  if (fs.existsSync(dst)) {
    if (REDO_OVER == null) { console.log(`⏭  ${tag}`); report.push([rel, '', '', '', '', '已存在']); continue; }
    const tp = Number(measureJson(dst).input_tp);
    if (tp <= Number(REDO_OVER)) { console.log(`⏭  ${tag}｜峰值 ${tp} dBTP 合格`); report.push([rel, '', '', '', tp, '已存在']); continue; }
    console.log(`♻️  ${tag}｜峰值 ${tp} dBTP 超標，重做`); fs.unlinkSync(dst);
  }
  try {
    const a = measureJson(f);
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    let lim = LIMIT_DB, b;
    for (;;) {
      const af = `loudnorm=I=${I}:TP=${TP}:LRA=${LRA}:measured_I=${a.input_i}:measured_TP=${a.input_tp}:measured_LRA=${a.input_lra}:measured_thresh=${a.input_thresh}:offset=${a.target_offset}:linear=true,alimiter=limit=${lin(lim)}:attack=1:release=50:level=false`;
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', f, '-map', '0:v', '-map', '0:a', '-c:v', 'copy', '-af', af, '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', dst]);
      b = measureJson(dst);
      if (Number(b.input_tp) <= MAX_TP || lim <= -9) break;
      console.log(`   ↻ 峰值 ${b.input_tp} dBTP > ${MAX_TP}，限幅 ${lim} → ${lim - 2} dB 重做`);
      lim -= 2;
    }
    console.log(`✅ ${tag}｜${a.input_i} → ${b.input_i} LUFS｜峰值 ${b.input_tp} dBTP｜限幅 ${lim} dB`);
    report.push([rel, a.input_i, a.input_tp, b.input_i, b.input_tp, '完成']);
  } catch (e) {
    console.log(`❌ ${tag}｜${String(e.message).split('\n')[0]}`);
    report.push([rel, '', '', '', '', '失敗']);
  }
}
for (const extra of ['INDEX.md', 'index.csv', '上傳清單.csv', '播放清單.md']) {
  if (fs.existsSync(path.join(SRC, extra))) fs.copyFileSync(path.join(SRC, extra), path.join(OUT, extra));
}
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'normalize_report.csv'), '\uFEFF' + report.map((r) => r.map((s) => `"${s}"`).join(',')).join('\r\n') + '\r\n', 'utf8');
const fail = report.filter((r) => r[5] === '失敗').length;
console.log(`\n完成 ${files.length} 支｜失敗 ${fail}｜報告：${path.join(OUT, 'normalize_report.csv')}`);
