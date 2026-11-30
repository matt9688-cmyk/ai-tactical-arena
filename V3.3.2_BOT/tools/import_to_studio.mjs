/**
 * 把模式 C（V3.3.2_BOT）的回放匯入 V3.3 的 3D 復盤工作室。
 *
 * 用法（在專案根目錄，也就是 v33\ 與 V3.3.2_BOT\ 的上一層）：
 *   node V3.3.2_BOT/tools/import_to_studio.mjs --from V3.3.2_BOT/records/02_正式_模式C --to v33/replays
 *   選項：--dry-run 只列出不寫入
 *
 * 做法：
 * - 遞迴找出每個同時有 match.json 與 replay.json 的資料夾
 * - 用原本的 V3.1 引擎重算一次，結果（勝方、tick 數）必須與紀錄一致才匯入
 * - 補上 3D 工作室需要的 players / meta，存成 <id>.replay.json，並更新 index.json（不覆蓋既有項目）
 * - 回放 id 只用英數字，例如 C-gemini-4-hydrogen-pc2-aiblue-m01
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GameEngineV31 } from '../engine/engineV31.js';
import { MAPS } from '../engine/maps.js';

function parseArgs(argv) {
  const o = { from: '', to: '', dryRun: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--from') o.from = argv[++i];
    else if (argv[i] === '--to') o.to = argv[++i];
    else if (argv[i] === '--dry-run') o.dryRun = true;
    else throw new Error(`未知參數 ${argv[i]}`);
  }
  if (!o.from || !o.to) throw new Error('需要 --from 與 --to');
  return o;
}

async function findMatches(dir, out = []) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const names = new Set(entries.map((e) => e.name));
  if (names.has('match.json') && names.has('replay.json')) out.push(dir);
  for (const e of entries) if (e.isDirectory() && e.name !== 'external') await findMatches(path.join(dir, e.name), out);
  return out;
}

const ascii = (s) =>
  String(s || '')
    .normalize('NFKD')
    .replace(/[^A-Za-z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

export function verifyReplay(replay) {
  const eng = GameEngineV31.fromReplay(replay);
  eng.seekToTick(replay.totalTicks, replay.commands);
  return eng.winner === replay.winner && eng.tick === replay.totalTicks;
}

export async function importMatches({ from, to, dryRun = false }) {
  const dirs = (await findMatches(path.resolve(from))).sort();
  const indexPath = path.join(to, 'index.json');
  let index = [];
  try {
    index = JSON.parse(await fs.readFile(indexPath, 'utf8'));
    if (!Array.isArray(index)) index = [];
  } catch {
    index = [];
  }
  const existing = new Set(index.map((x) => x.id));
  const added = [];
  const skipped = [];
  for (const dir of dirs) {
    const rec = JSON.parse(await fs.readFile(path.join(dir, 'match.json'), 'utf8'));
    const replay = JSON.parse(await fs.readFile(path.join(dir, 'replay.json'), 'utf8'));
    const aiTeam = rec.aiTeams?.[0] || 'blue';
    const agent = rec.players?.[aiTeam]?.name || 'ai';
    const opp = rec.players?.[aiTeam === 'blue' ? 'red' : 'blue']?.name || 'pc';
    const group = path.basename(path.dirname(dir));
    const id = ascii(`C-${agent}-${group}-m${String(rec.index).padStart(2, '0')}`);
    if (existing.has(id)) {
      skipped.push(`${id}（已存在）`);
      continue;
    }
    if (!verifyReplay(replay)) {
      skipped.push(`${id}（重算結果不一致，未匯入）`);
      continue;
    }
    const stat = await fs.stat(path.join(dir, 'replay.json'));
    replay.players = { blue: rec.players.blue.name, red: rec.players.red.name };
    replay.meta = {
      version: rec.version,
      mode: 'C-lockstep',
      replayId: id,
      source: path.relative(process.cwd(), dir),
      seed: rec.seed,
      bluePlayer: `${rec.players.blue.name}${aiTeam === 'blue' ? '（模式C）' : ''}`,
      redPlayer: `${rec.players.red.name}${aiTeam === 'red' ? '（模式C）' : ''}`,
      finalScores: null,
      finishedAt: stat.mtime.toISOString(),
    };
    const entry = {
      id,
      mapId: replay.mapId,
      mapNameZh: MAPS[replay.mapId]?.nameZh || replay.mapId,
      winner: replay.winner,
      totalTicks: replay.totalTicks,
      bluePlayer: replay.meta.bluePlayer,
      redPlayer: replay.meta.redPlayer,
      scores: null,
      finishedAt: replay.meta.finishedAt,
    };
    if (!dryRun) {
      await fs.mkdir(to, { recursive: true });
      await fs.writeFile(path.join(to, `${id}.replay.json`), JSON.stringify(replay));
    }
    index.push(entry);
    existing.add(id);
    added.push(`${id}｜${agent} vs ${opp}｜勝方 ${replay.winner}`);
  }
  index.sort((a, b) => String(b.finishedAt || '').localeCompare(String(a.finishedAt || '')));
  if (!dryRun && added.length) {
    const tmp = `${indexPath}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(index, null, 2));
    await fs.rename(tmp, indexPath);
  }
  return { added, skipped, total: index.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const o = parseArgs(process.argv.slice(2));
  const r = await importMatches(o);
  console.log(`${o.dryRun ? '[預覽] ' : ''}匯入 ${r.added.length} 場，略過 ${r.skipped.length} 場，清單共 ${r.total} 筆`);
  for (const a of r.added) console.log(`  + ${a}`);
  for (const s of r.skipped) console.log(`  - ${s}`);
}
