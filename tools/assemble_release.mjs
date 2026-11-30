/**
 * 組裝公開發布用的 repo 資料夾。
 *
 * 本發布包（overlay）只含「新的或改過的」檔案；完整的引擎（v3/）與 three.js（v2/vendor/）
 * 以及比賽紀錄、回放，從你電腦上的專案與雲端硬碟複製過來。
 *
 * 用法（在本發布包的根目錄）：
 *   node tools/assemble_release.mjs --project <含 v2、v3 的專案資料夾> --drive <雲端硬碟上的「AI視覺戰術沙盤競技場」資料夾> --out <輸出資料夾>
 *   選項：--dry-run 只列出要複製什麼
 *
 * 例：
 *   node tools/assemble_release.mjs --project "<專案資料夾>\ai-tactical-arena" ^
 *     --drive "<雲端硬碟>\遊戲開發\AI視覺戰術沙盤競技場" --out "<輸出資料夾>"
 */
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { scan } from './scan_release.mjs';

const OVERLAY = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EXCLUDE = [/(^|[\\/])node_modules([\\/]|$)/, /(^|[\\/])frames-[^\\/]*([\\/]|$)/, /(^|[\\/])\.git([\\/]|$)/, /desktop\.ini$/i, /99_待確認/, /\.tmp(\.|$)/, /\.keep$/];

function parseArgs(argv) {
  const o = { project: '', drive: '', out: '', dryRun: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--project') o.project = argv[++i];
    else if (a === '--drive') o.drive = argv[++i];
    else if (a === '--out') o.out = argv[++i];
    else if (a === '--dry-run') o.dryRun = true;
    else throw new Error(`未知參數 ${a}`);
  }
  if (!o.project || !o.drive || !o.out) throw new Error('需要 --project、--drive、--out');
  return o;
}

const log = [];
const warn = [];
let copied = 0;
let bytes = 0;

async function copyTree(src, dst, { dryRun, label }) {
  if (!existsSync(src)) {
    warn.push(`找不到 ${label}：${src}`);
    return;
  }
  const st = await fs.stat(src);
  if (st.isFile()) {
    if (EXCLUDE.some((re) => re.test(src))) return;
    copied++;
    bytes += st.size;
    if (!dryRun) {
      await fs.mkdir(path.dirname(dst), { recursive: true });
      await fs.copyFile(src, dst);
    }
    return;
  }
  for (const e of await fs.readdir(src)) {
    const s = path.join(src, e);
    if (EXCLUDE.some((re) => re.test(s))) continue;
    await copyTree(s, path.join(dst, e), { dryRun, label });
  }
}

async function step(label, src, dst, o) {
  const before = { copied, bytes };
  await copyTree(src, dst, { dryRun: o.dryRun, label });
  log.push(`${label}：${copied - before.copied} 個檔案，${((bytes - before.bytes) / 1048576).toFixed(1)} MB`);
}

const o = parseArgs(process.argv.slice(2));
const out = path.resolve(o.out);
if (!o.dryRun && existsSync(out) && (await fs.readdir(out)).length) throw new Error(`輸出資料夾不是空的：${out}`);

// 1) 引擎與 three.js（來自你的專案）
await step('v2/vendor（three.js）', path.join(o.project, 'v2', 'vendor'), path.join(out, 'v2', 'vendor'), o);
await step('v3（引擎）', path.join(o.project, 'v3'), path.join(out, 'v3'), o);

// 2) 本發布包（v33 V3.3.4、V3.3.2_BOT r1.1、文件、工具）
for (const name of await fs.readdir(OVERLAY)) {
  await step(`發布包：${name}`, path.join(OVERLAY, name), path.join(out, name), o);
}

// 3) 比賽紀錄（來自雲端硬碟）
const D = o.drive;
const vision = [
  ['V3.3.1/records/matrix-strategy', 'results/vision/gemini-3.6-flash-medium（有提示詞）'],
  ['V3.3.1/records/matrix-baseline', 'results/vision/gemini-3.6-flash-medium（無提示詞）'],
  ['V3.3.2/records/matrix-strategy-gemini38-thinking', 'results/vision/gemini-3.8-flash-medium'],
  ['V3.3.2/records/matrix-strategy-gemini4-hydrogen-thinking', 'results/vision/gemini-4-hydrogen-high'],
  ['V3.3.2/records/matrix-strategy-gemini4-hydrogen-medium', 'results/vision/gemini-4-hydrogen-medium'],
  ['V3.3.2/records/COMPARE-4models.md', 'results/vision/COMPARE-4models.md'],
];
for (const [src, dst] of vision) await step(`紀錄：${dst}`, path.join(D, src), path.join(out, dst), o);
await step('紀錄：模式 C', path.join(D, 'V3.3.2_BOT', 'records'), path.join(out, 'results', 'mode-c'), o);

// 4) 回放：純視覺 38 場 ＋ 模式 C 匯入
await step('回放：v33/replays', path.join(D, 'V3.3.2', 'replays'), path.join(out, 'v33', 'replays'), o);
if (!o.dryRun) {
  const formal = path.join(out, 'results', 'mode-c', '02_正式_模式C');
  if (existsSync(formal)) {
    const r = spawnSync(process.execPath, [path.join(out, 'V3.3.2_BOT', 'tools', 'import_to_studio.mjs'), '--from', formal, '--to', path.join(out, 'v33', 'replays')], { encoding: 'utf8' });
    log.push(`模式 C 回放匯入 3D 工作室：${(r.stdout || r.stderr).split('\n')[0]}`);
  } else warn.push('找不到模式 C 正式紀錄，略過回放匯入');
}

// 5) 遮蔽個人路徑並檢查
console.log(`\n=== ${o.dryRun ? '預覽' : '組裝完成'}：${out} ===`);
for (const l of log) console.log('  ' + l);
console.log(`  合計：${copied} 個檔案，${(bytes / 1048576).toFixed(1)} MB`);
if (warn.length) {
  console.log('\n=== 注意 ===');
  for (const w of warn) console.log('  ' + w);
}
if (!o.dryRun) {
  const { findings, redacted } = await scan(out, { redact: true });
  console.log(`\n=== 發布前檢查 ===\n  已遮蔽個人路徑的紀錄檔：${redacted} 個`);
  if (!findings.length) console.log('  ✅ 沒有發現金鑰或個人資料');
  else {
    console.log(`  ⚠️ 仍有 ${findings.length} 處需要人工確認（程式碼中的路徑不會自動修改）：`);
    for (const f of findings.slice(0, 50)) console.log(`    [${f.kind}] ${f.file}:${f.line}  ${f.match}`);
  }
}
