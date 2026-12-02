/**
 * 全部對戰 → 完整回放影片（1080p，含 3 秒片頭資訊卡）
 *
 *   看圖決策版（純視覺）：results/vision/<設定>/taiji-<PC>-<ai邊>/replays/*.replay.json   60 場
 *                         ＋ v33/replays 的 NZXLA7 首戰（要塞）                              1 場
 *   資訊決策版（模式 C）：v33/replays/C-*.replay.json                                         24 場
 *
 * 前置（與 record_clips.mjs 相同）：
 *   - 發布資料夾啟動伺服器：node v33/server.mjs      （http://localhost:8787）
 *   - 本檔放在已安裝 playwright 的資料夾（例：F:\ai-tactical-arena-video\rec\）
 *   - ffmpeg / ffprobe 在 PATH
 *
 * 用法：
 *   node render_all_replays.mjs --list                         只列清單與預估時間，不錄
 *   node render_all_replays.mjs                                全部錄（已存在的檔案自動跳過，可中斷續跑）
 *   node render_all_replays.mjs --filter 資訊決策版            只錄符合關鍵字的（比對版本／模型／對手／檔名）
 *   node render_all_replays.mjs --filter "3.8 Flash" --speed 2
 *   node render_all_replays.mjs --style highlight              精華版：平時 4x 快轉、高光 0.5x 慢動作
 *
 * 選項：
 *   --release DIR   發布資料夾（預設 F:\ai-tactical-arena-release）
 *   --out DIR       輸出資料夾（預設 F:\ai-tactical-arena-video\full_replays）
 *   --base URL      伺服器（預設 http://localhost:8787）
 *   --speed 1|2|4   完整版播放倍速（預設 1；2 倍速錄製時間減半，畫面變快）
 *   --style full|highlight   （預設 full）
 *   --no-audio      不錄遊戲音效／配樂
 *   --view god|blue|red      （預設 god 上帝視角）
 *   --cam auto|tactical|orbit （預設 auto）
 *   --crf N         H.264 品質（預設 20，數字越大檔案越小）
 *   --force         已存在也重錄
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

// ---------- 參數 ----------
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : (argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : true); };
const RELEASE = path.resolve(opt('release', 'F:\\ai-tactical-arena-release'));
const OUT = path.resolve(opt('out', 'F:\\ai-tactical-arena-video\\full_replays'));
const BASE = opt('base', 'http://localhost:8787');
const SPEED = String(opt('speed', '1'));
const STYLE = opt('style', 'full');
const AUDIO = !argv.includes('--no-audio');
const VIEW = opt('view', 'god');
const CAM = opt('cam', 'auto');
const CRF = String(opt('crf', '20'));
const FILTER = opt('filter', null);
const FORCE = argv.includes('--force');
const LIST_ONLY = argv.includes('--list');
const TICK_RATE = 20;

// ---------- 名稱對照 ----------
const VISION_LABEL = {
  'gemini-3.6-flash-medium（有提示詞）': ['01_Gemini 3.6 Flash 思考中（有提示詞）', '3.6 Flash・中・有提示詞'],
  'gemini-3.6-flash-medium（無提示詞）': ['02_Gemini 3.6 Flash 思考中（無提示詞）', '3.6 Flash・中・無提示詞'],
  'gemini-3.8-flash-medium': ['03_Gemini 3.8 Flash 思考中', '3.8 Flash・中'],
  'gemini-4-hydrogen-medium': ['04_Gemini 4 Hydrogen 思考中', '4 Hydrogen・中'],
  'gemini-4-hydrogen-high': ['05_Gemini 4 Hydrogen 思考高', '4 Hydrogen・高'],
};
const MODEC_LABEL = {
  'gemini-3.8-flash-antigravity': ['01_Gemini 3.8 Flash 思考中（Antigravity）', '3.8 Flash・中・Antigravity'],
  'gemini-4-hydrogen-antigravity': ['02_Gemini 4 Hydrogen 思考中（Antigravity）', '4 Hydrogen・中・Antigravity'],
  'claude-sonnet-5.5-desktop': ['03_Claude Sonnet 5.5（Claude 桌面版）', 'Sonnet 5.5・Claude 桌面版'],
};
const SIDE_ZH = { aiblue: 'AI藍方', aired: 'AI紅方' };
const RESULT_ZH = (winner, aiTeam) => (!winner || winner === 'draw' ? '平' : winner === aiTeam ? '勝' : '敗');

// ---------- 掃描 ----------
function readReplay(f) { return JSON.parse(fs.readFileSync(f, 'utf8')); }
const jobs = [];
const visionRoot = path.join(RELEASE, 'results', 'vision');
for (const grp of fs.existsSync(visionRoot) ? fs.readdirSync(visionRoot) : []) {
  const lab = VISION_LABEL[grp];
  if (!lab) continue;
  for (const sub of fs.readdirSync(path.join(visionRoot, grp))) {
    const m = sub.match(/^(\w+)-(pc\d)-(aiblue|aired)$/);
    const rdir = path.join(visionRoot, grp, sub, 'replays');
    if (!m || !fs.existsSync(rdir)) continue;
    fs.readdirSync(rdir).filter((f) => f.endsWith('.replay.json')).sort().forEach((f, i) => {
      jobs.push({ version: '看圖決策版', model: lab[0], short: lab[1], map: m[1], pc: m[2].toUpperCase(), side: m[3], idx: i + 1, file: path.join(rdir, f) });
    });
  }
}
const nz = path.join(RELEASE, 'v33', 'replays', 'match-2026-11-29T17-16-57-NZXLA7-fortress.replay.json');
if (fs.existsSync(nz)) jobs.push({ version: '看圖決策版', model: '00_首戰 3.6 Flash（紀錄標示 3.5，無提示詞・要塞）', short: '3.6 Flash・首戰・要塞', map: 'fortress', pc: 'PC2', side: 'aiblue', idx: 1, file: nz });
const repDir = path.join(RELEASE, 'v33', 'replays');
for (const f of fs.readdirSync(repDir).filter((f) => /^C-.*\.replay\.json$/.test(f)).sort()) {
  const m = f.match(/^C-(.+)-(pc\d)-(aiblue|aired)-m(\d+)\.replay\.json$/);
  if (!m || !MODEC_LABEL[m[1]]) continue;
  const lab = MODEC_LABEL[m[1]];
  jobs.push({ version: '資訊決策版', model: lab[0], short: lab[1], map: 'taiji', pc: m[2].toUpperCase(), side: m[3], idx: Number(m[4]), file: path.join(repDir, f) });
}

for (const j of jobs) {
  const r = readReplay(j.file);
  const ai = j.side === 'aiblue' ? 'blue' : 'red';
  j.result = RESULT_ZH(r.winner, ai);
  j.reason = r.winReason || '';
  j.ticks = r.totalTicks || 4800;
  j.seed = r.seed;
  const fsc = r.meta?.finalScores;
  j.score = fsc ? `藍 ${fsc.blue.total}[${fsc.blue.grade}] vs 紅 ${fsc.red.total}[${fsc.red.grade}]` : '';
  j.id = path.basename(j.file).replace('.replay.json', '').replace(/^replay$/, '');
  const name = `${j.pc}_${SIDE_ZH[j.side]}_第${String(j.idx).padStart(2, '0')}場_${j.result}_${j.id}${STYLE === 'highlight' ? '_精華' : SPEED !== '1' ? `_${SPEED}x` : ''}.mp4`;
  j.out = path.join(OUT, j.version, j.model, name);
}
const todo = jobs.filter((j) => !FILTER || [j.version, j.model, j.short, j.pc, j.id, path.basename(j.out)].some((s) => s.includes(FILTER)));

// ---------- 清單 ----------
const secOf = (j) => (STYLE === 'highlight' ? j.ticks / TICK_RATE / 2.5 : j.ticks / TICK_RATE / Number(SPEED)) + 12;
const groups = {};
for (const j of todo) { const k = `${j.version}｜${j.model}`; (groups[k] ||= []).push(j); }
console.log(`\n共 ${todo.length} 場（全部 ${jobs.length}）｜模式 ${STYLE}${STYLE === 'full' ? ` ${SPEED}x` : ''}｜音效 ${AUDIO ? '開' : '關'}`);
for (const [k, list] of Object.entries(groups)) {
  const w = list.filter((j) => j.result === '勝').length;
  console.log(`  ${k}：${list.length} 場（AI ${w} 勝）`);
}
const estMin = todo.reduce((a, j) => a + secOf(j), 0) / 60;
console.log(`預估錄製時間：約 ${Math.round(estMin)} 分鐘（≈ ${(estMin / 60).toFixed(1)} 小時）；輸出到 ${OUT}\n`);
if (LIST_ONLY) process.exit(0);

// ---------- 錄製 ----------
const { chromium } = await import('playwright');
fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({
  headless: false,
  args: ['--window-size=2000,1300', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'],
});
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1200 }, acceptDownloads: true });
const page = await ctx.newPage();
const cardPage = await ctx.newPage();
await cardPage.setViewportSize({ width: 1920, height: 1080 });

function cardHtml(j) {
  const color = j.result === '勝' ? '#22c55e' : j.result === '敗' ? '#ef4444' : '#eab308';
  const aiSide = j.side === 'aiblue' ? '藍方' : '紅方';
  return `<html><body style="margin:0;width:1920px;height:1080px;background:#0f172a;color:#f8fafc;font-family:'Microsoft JhengHei','Noto Sans CJK TC',sans-serif;display:flex;flex-direction:column;justify-content:center;padding-left:180px;box-sizing:border-box;border-left:18px solid ${j.version === '看圖決策版' ? '#38bdf8' : '#f59e0b'}">
  <div style="font-size:44px;color:#94a3b8">AI 視覺戰術沙盤競技場｜${j.version}${j.version === '看圖決策版' ? '（只看截圖）' : '（每 10 秒文字戰報）'}</div>
  <div style="font-size:96px;font-weight:700;margin:24px 0">${j.short}</div>
  <div style="font-size:56px">對手 ${j.pc}｜AI 為${aiSide}｜第 ${j.idx} 場｜地圖 ${j.map === 'taiji' ? '太極雙環' : '要塞破襲'}</div>
  <div style="font-size:64px;margin-top:36px">結果：<b style="color:${color}">AI ${j.result}</b>　<span style="font-size:44px;color:#cbd5e1">${j.reason}</span></div>
  <div style="font-size:40px;color:#94a3b8;margin-top:24px">${j.score}　｜　回放 ${j.id}${j.seed ? `｜種子 ${j.seed}` : ''}</div>
  </body></html>`;
}
const ff = (args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: ['ignore', 'ignore', 'pipe'] });
const hasAudio = (f) => execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', f]).toString().trim() !== '';

const report = [];
let n = 0;
for (const j of todo) {
  n++;
  const tag = `[${n}/${todo.length}] ${j.version}｜${j.short}｜${j.pc} ${SIDE_ZH[j.side]} 第${j.idx}場`;
  if (fs.existsSync(j.out) && !FORCE) { console.log(`⏭  ${tag} 已存在`); report.push({ ...j, status: '已存在' }); continue; }
  fs.mkdirSync(path.dirname(j.out), { recursive: true });
  const t0 = Date.now();
  try {
    // 1) 片頭卡
    await cardPage.setContent(cardHtml(j));
    const cardPng = j.out.replace(/\.mp4$/, '.card.png');
    await cardPage.screenshot({ path: cardPng });
    await page.bringToFront();

    // 2) 載入回放（用頁面的「匯入」功能，不需要放進伺服器 replays）
    await page.goto(`${BASE}/v33/studio3d/`, { waitUntil: 'networkidle' });
    // 等頁面開機流程（伺服器清單＋示範回放）跑完，避免示範回放蓋掉我們匯入的檔案
    await page.waitForFunction(() => !document.getElementById('btnRecNormal').disabled, null, { timeout: 60000 });
    await page.setInputFiles('#inputReplayFile', j.file);
    await page.waitForFunction(() => document.getElementById('studioStatus').textContent.includes('本機匯入'), null, { timeout: 60000 });
    await page.evaluate(({ speed, audio, view, cam }) => {
      const $ = (id) => document.getElementById(id);
      const set = (id, v) => { const el = $(id); el.value = v; el.dispatchEvent(new Event('change')); };
      $('chkAudio').checked = audio; $('chkAudio').dispatchEvent(new Event('change'));
      $('chkHighlightSlowZoom').checked = true; $('chkHighlightSlowZoom').dispatchEvent(new Event('change'));
      set('speedSelect', speed); set('viewSelect', view); set('camModeSelect', cam);
    }, { speed: SPEED, audio: AUDIO, view: VIEW, cam: CAM });

    // 3) 用 3D 工作室內建錄影，播完會自動停止並下載 webm
    const timeout = (secOf(j) + 90) * 1000;
    const dl = page.waitForEvent('download', { timeout });
    await page.click(STYLE === 'highlight' ? '#btnRecHighlight' : '#btnRecNormal');
    const d = await dl;
    const webm = j.out.replace(/\.mp4$/, '.webm');
    await d.saveAs(webm);

    // 4) 片頭卡 3 秒 + 回放 → H.264/AAC mp4
    const a = hasAudio(webm);
    const inputs = ['-loop', '1', '-t', '3', '-i', cardPng, '-i', webm, '-f', 'lavfi', '-t', '3', '-i', 'anullsrc=r=48000:cl=stereo'];
    if (!a) inputs.push('-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo');
    const fc = `[0:v]scale=1920:1080,fps=30,format=yuv420p,setsar=1[v0];[1:v]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,fps=30,format=yuv420p,setsar=1[v1];` +
      `[2:a]aresample=48000[a0];${a ? '[1:a]aresample=48000,aformat=channel_layouts=stereo[a1]' : '[3:a]atrim=0.1[a1]'};[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][au]`;
    ff([...inputs, '-filter_complex', fc, '-map', '[v]', '-map', '[au]', '-c:v', 'libx264', '-preset', 'medium', '-crf', CRF, '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', j.out]);
    fs.unlinkSync(webm); fs.unlinkSync(cardPng);
    const dur = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', j.out]).toString());
    console.log(`✅ ${tag}｜${j.result}｜${dur.toFixed(1)} 秒｜耗時 ${Math.round((Date.now() - t0) / 1000)} 秒`);
    report.push({ ...j, status: '完成', dur });
  } catch (e) {
    console.log(`❌ ${tag}｜${String(e.message || e).split('\n')[0]}`);
    report.push({ ...j, status: '失敗：' + String(e.message || e).split('\n')[0] });
  }
}
await browser.close();

// ---------- 索引 ----------
const rows = jobs.map((j) => ({ ...j, status: fs.existsSync(j.out) ? '有影片' : (report.find((r) => r.out === j.out)?.status || '未錄') }));
const md = ['# 全部對戰回放影片索引', '', `產生時間：${new Date().toLocaleString('zh-TW')}｜模式 ${STYLE}${STYLE === 'full' ? ` ${SPEED}x` : ''}`, '',
  '| 版本 | 模型設定 | 對手 | AI 邊 | 場次 | 結果 | 終局評分 | 結束原因 | 影片 | 狀態 |', '|---|---|---|---|---:|---|---|---|---|---|',
  ...rows.map((j) => `| ${j.version} | ${j.short} | ${j.pc} | ${SIDE_ZH[j.side]} | ${j.idx} | ${j.result} | ${j.score} | ${j.reason} | ${path.relative(OUT, j.out).replace(/\\/g, '/')} | ${j.status} |`)];
fs.writeFileSync(path.join(OUT, 'INDEX.md'), md.join('\n') + '\n', 'utf8');
fs.writeFileSync(path.join(OUT, 'index.csv'), '\ufeff版本,模型設定,對手,AI邊,場次,結果,終局評分,結束原因,影片,狀態\n' +
  rows.map((j) => [j.version, j.short, j.pc, SIDE_ZH[j.side], j.idx, j.result, j.score, j.reason, path.relative(OUT, j.out), j.status].map((s) => `"${String(s).replace(/"/g, '""')}"`).join(',')).join('\n') + '\n', 'utf8');
const fail = report.filter((r) => r.status.startsWith('失敗')).length;
console.log(`\n完成。索引：${path.join(OUT, 'INDEX.md')}｜失敗 ${fail} 場${fail ? '（重跑同一指令只會補錄失敗與未錄的）' : ''}`);
