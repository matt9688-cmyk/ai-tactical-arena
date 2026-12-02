/**
 * 把已錄好的回放影片開頭 3 秒資訊卡換成新格式（藍在左、紅在右），不用重新錄影
 *
 * 用法：
 *   node recard_replays.mjs --dir F:\ai-tactical-arena-video\full_replays_-16LUFS
 *   node recard_replays.mjs --dir … --only 62X3BW          只處理檔名含關鍵字的（試跑）
 *   node recard_replays.mjs --dir … --out D:\新資料夾      輸出位置（預設：<dir>_新資訊卡）
 *   node recard_replays.mjs --dir … --preset veryfast     轉檔速度（預設 medium）
 *
 * 需求：同資料夾有 replay_card.mjs；已安裝 playwright（只用來把資訊卡 HTML 截成圖）；ffmpeg / ffprobe 在 PATH。
 * 做法：新資訊卡 3 秒（無聲）＋ 原影片從第 3 秒起的畫面與聲音 → 重新編碼成一支 mp4。
 *      原檔不動；已存在的輸出自動跳過；index.csv 等索引檔一併複製到輸出資料夾。
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { cardHtml } from './replay_card.mjs';

const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const DIR = path.resolve(opt('dir', 'F:\\ai-tactical-arena-video\\full_replays_-16LUFS'));
const OUT = path.resolve(opt('out', DIR + '_新資訊卡'));
const ONLY = opt('only', null);
const PRESET = opt('preset', 'medium');
const CRF = opt('crf', '20');
const CARD_SEC = 3;

function parseCsv(text) {
  text = text.replace(/^\uFEFF/, '');
  const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cur); cur = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; }
    else cur += c;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  const [h, ...body] = rows.filter((r) => r.length > 1);
  return body.map((r) => Object.fromEntries(h.map((k, i) => [k, r[i] ?? ''])));
}
const probe = (f, entry) => execFileSync('ffprobe', ['-v', 'error', '-show_entries', entry, '-of', 'csv=p=0', f]).toString().trim();

const rows = parseCsv(fs.readFileSync(path.join(DIR, 'index.csv'), 'utf8'))
  .map((r) => {
    const rel = r['影片'].replace(/\\/g, path.sep).replace(/\//g, path.sep);
    const base = path.basename(rel, '.mp4');
    return {
      version: r['版本'], short: r['模型設定'], pc: r['對手'], side: r['AI邊'], idx: r['場次'], result: r['結果'],
      score: r['終局評分'], reason: r['結束原因'], rel, id: base.split('_').slice(4).join('_'),
      map: base.includes('fortress') ? 'fortress' : 'taiji',
    };
  })
  .filter((r) => !ONLY || r.rel.includes(ONLY));

const { chromium } = await import('playwright');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
fs.mkdirSync(OUT, { recursive: true });

let n = 0, done = 0, fail = 0;
for (const r of rows) {
  n++;
  const src = path.join(DIR, r.rel), dst = path.join(OUT, r.rel);
  const tag = `[${n}/${rows.length}] ${r.rel}`;
  if (!fs.existsSync(src)) { console.log(`⚠️  ${tag} 找不到原檔`); fail++; continue; }
  if (fs.existsSync(dst)) { console.log(`⏭  ${tag}`); continue; }
  try {
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    const png = dst.replace(/\.mp4$/, '.card.png');
    await page.setContent(cardHtml(r));
    await page.screenshot({ path: png });
    const tmp = dst.replace(/\.mp4$/, '.tmp.mp4');
    const fc = `[0:v]scale=1920:1080,fps=30,format=yuv420p,setsar=1[v0];` +
      `[2:v]scale=1920:1080,fps=30,format=yuv420p,setsar=1[v1];` +
      `[1:a]aformat=sample_rates=48000:channel_layouts=stereo[a0];[2:a]aresample=48000,aformat=channel_layouts=stereo[a1];` +
      `[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]`;
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error',
      '-loop', '1', '-t', String(CARD_SEC), '-i', png,
      '-f', 'lavfi', '-t', String(CARD_SEC), '-i', 'anullsrc=r=48000:cl=stereo',
      '-ss', String(CARD_SEC), '-i', src,
      '-filter_complex', fc, '-map', '[v]', '-map', '[a]',
      '-c:v', 'libx264', '-preset', PRESET, '-crf', CRF, '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', tmp]);
    const d0 = Number(probe(src, 'format=duration')), d1 = Number(probe(tmp, 'format=duration'));
    if (Math.abs(d0 - d1) > 0.2) throw new Error(`長度不符：原 ${d0.toFixed(2)}s，新 ${d1.toFixed(2)}s`);
    fs.renameSync(tmp, dst); fs.unlinkSync(png);
    done++;
    console.log(`✅ ${tag}｜${d1.toFixed(1)} 秒`);
  } catch (e) {
    fail++;
    console.log(`❌ ${tag}｜${String(e.message).split('\n')[0]}`);
  }
}
await browser.close();
for (const f of ['INDEX.md', 'index.csv', '上傳清單.csv', '播放清單.md', 'normalize_report.csv']) {
  if (fs.existsSync(path.join(DIR, f))) fs.copyFileSync(path.join(DIR, f), path.join(OUT, f));
}
console.log(`\n完成 ${done}｜失敗 ${fail}｜輸出：${OUT}`);
