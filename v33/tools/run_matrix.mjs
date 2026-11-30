/**
 * V3.3.1 測試組合腳本：一次跑完「對手等級 × AI 所在方」的組合，每組 N 場，最後產出比較表。
 *
 * 用法（專案根目錄）：
 *   node v33/tools/run_matrix.mjs [選項]
 *
 * 選項：
 *   --map ID             地圖（預設 taiji：100 vs 100、180° 對稱，最公平）
 *   --opponents LIST     對手，逗號分隔（預設 pc1,pc2）
 *   --sides LIST         AI 所在方，逗號分隔（預設 blue,red）
 *   --matches N          每組場數（預設 3）
 *   --agent CMD          AI 指令（預設 "node v33/agents/vision_agent.mjs"）
 *   --env K=V,...        只給 AI 的環境變數（例：AI_PROVIDER=gemini,AI_MODEL=gemini-3.5-flash）
 *   --strategy PATH      戰術提示詞（預設 v33/AI_STRATEGY_PROMPT.md）
 *   --no-strategy        不用戰術提示詞（做對照組）
 *   --tick MS            預設 50（正常速度；接真實模型請勿加速）
 *   --out DIR            輸出資料夾（預設 v33/records/matrix-<時間>）
 *
 * 每組的完整紀錄由 run_series.mjs 產生（每場 match.md、圖片、決策 JSONL、回放、傷害分析），
 * 本腳本只負責排程與彙整：matrix-summary.md、matrix.json。
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SERIES = path.join(__dirname, 'run_series.mjs');

function parseArgs(argv) {
  const o = {
    map: 'taiji',
    opponents: ['pc1', 'pc2'],
    sides: ['blue', 'red'],
    matches: 3,
    agent: `node ${path.join(__dirname, '..', 'agents', 'vision_agent.mjs')}`,
    env: '',
    strategy: null,
    noStrategy: false,
    tick: 50,
    out: '',
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const v = () => argv[++i];
    if (a === '--map') o.map = v();
    else if (a === '--opponents') o.opponents = v().split(',').map((s) => s.trim()).filter((s) => /^pc[123]$/.test(s));
    else if (a === '--sides') o.sides = v().split(',').map((s) => s.trim()).filter((s) => s === 'blue' || s === 'red');
    else if (a === '--matches') o.matches = Math.max(1, Math.min(10, Number(v()) || 3));
    else if (a === '--agent') o.agent = v();
    else if (a === '--env') o.env = v();
    else if (a === '--strategy') o.strategy = v();
    else if (a === '--no-strategy') o.noStrategy = true;
    else if (a === '--tick') o.tick = Math.max(5, Number(v()) || 50);
    else if (a === '--out') o.out = v();
    else throw new Error(`未知參數 ${a}`);
  }
  if (!o.opponents.length || !o.sides.length) throw new Error('opponents 與 sides 不可為空');
  return o;
}

const opt = parseArgs(process.argv.slice(2));
const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const outDir = path.resolve(opt.out || path.join(__dirname, '..', 'records', `matrix-${stamp}`));
await fs.mkdir(outDir, { recursive: true });

const combos = opt.opponents.flatMap((pc) => opt.sides.map((side) => ({ pc, side, id: `${opt.map}-${pc}-ai${side}` })));
const estMin = Math.round((combos.length * opt.matches * (opt.tick >= 50 ? 300 : 40)) / 60);
console.log(`[matrix] ${combos.length} 組 × ${opt.matches} 場 = ${combos.length * opt.matches} 場｜預估約 ${estMin} 分鐘｜輸出 ${outDir}`);

function runSeries(args) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [SERIES, ...args], { stdio: ['ignore', 'pipe', 'pipe'] });
    let log = '';
    child.stdout.on('data', (d) => {
      log += d;
      process.stdout.write(String(d).split('\n').filter((l) => l.startsWith('[series] 第')).map((l) => `  ${l}\n`).join(''));
    });
    child.stderr.on('data', (d) => (log += d));
    child.on('exit', (code) => resolve({ code, log }));
  });
}

const comboResults = [];
for (const c of combos) {
  const dir = path.join(outDir, c.id);
  console.log(`[matrix] ▶ ${c.id}：AI 在${c.side === 'blue' ? '藍' : '紅'}方 vs ${c.pc.toUpperCase()}`);
  const args = ['--matches', String(opt.matches), '--map', opt.map, '--tick', String(opt.tick), '--out', dir];
  if (c.side === 'blue') args.push('--blue', opt.agent, '--red', c.pc, ...(opt.env ? ['--blue-env', opt.env] : []));
  else args.push('--blue', c.pc, '--red', opt.agent, ...(opt.env ? ['--red-env', opt.env] : []));
  if (opt.noStrategy) args.push('--no-strategy');
  else if (opt.strategy) args.push('--strategy', opt.strategy);

  const { code, log } = await runSeries(args);
  await fs.writeFile(path.join(dir, 'series.stdout.log'), log).catch(() => {});
  const matches = [];
  for (let i = 1; i <= opt.matches; i++) {
    const f = path.join(dir, `match-${String(i).padStart(2, '0')}`, 'match.json');
    if (existsSync(f)) matches.push(JSON.parse(await fs.readFile(f, 'utf8')));
  }
  comboResults.push({ ...c, exitCode: code, matches });
}

// ---------------------------------------------------------------------------
// 彙整
// ---------------------------------------------------------------------------
const avg = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null);
const fmt = (v, d = 0) => (v === null || v === undefined || Number.isNaN(v) ? '-' : Number(v).toFixed(d));

function aggregate(c) {
  const ai = c.side;
  const opp = ai === 'blue' ? 'red' : 'blue';
  const ms = c.matches;
  const wins = ms.filter((m) => m.winner === ai).length;
  const losses = ms.filter((m) => m.winner === opp).length;
  const st = (m) => m.agentStats?.[ai] || {};
  const dm = (m, t) => m.damage?.teams?.[t] || {};
  return {
    played: ms.length,
    failed: opt.matches - ms.length,
    wins,
    losses,
    draws: ms.length - wins - losses,
    winRate: ms.length ? wins / ms.length : null,
    aiScore: avg(ms.map((m) => m.scores?.[ai]?.total).filter(Number.isFinite)),
    oppScore: avg(ms.map((m) => m.scores?.[opp]?.total).filter(Number.isFinite)),
    aiHqEnd: avg(ms.map((m) => dm(m, ai).endHp).filter(Number.isFinite)),
    oppHqEnd: avg(ms.map((m) => dm(m, opp).endHp).filter(Number.isFinite)),
    aiRelayTaken: avg(ms.map((m) => dm(m, ai).relayDamage).filter(Number.isFinite)),
    aiRelayHold: avg(ms.map((m) => dm(m, ai).relayHoldSec).filter(Number.isFinite)),
    oppRelayHold: avg(ms.map((m) => dm(m, opp).relayHoldSec).filter(Number.isFinite)),
    aiUnitsLost: avg(ms.map((m) => dm(m, ai).unitsLost).filter(Number.isFinite)),
    decisions: avg(ms.map((m) => st(m).decisions).filter(Number.isFinite)),
    latency: avg(ms.map((m) => st(m).avgLatencyMs).filter(Number.isFinite)),
    invalid: ms.reduce((s, m) => s + (st(m).invalid || 0), 0),
    errors: ms.reduce((s, m) => s + (st(m).errors || 0), 0),
    violations: ms.reduce((s, m) => s + (st(m).violations || 0), 0),
    thoughtTokens: avg(ms.map((m) => st(m).thoughtTokens).filter(Number.isFinite)),
    cost: ms.some((m) => Number.isFinite(st(m).costUsd)) ? ms.reduce((s, m) => s + (Number(st(m).costUsd) || 0), 0) : null,
    agent: ms.find((m) => st(m).agent) ? st(ms.find((m) => st(m).agent)).agent : '',
  };
}

const rows = comboResults.map((c) => ({ ...c, agg: aggregate(c) }));
const all = rows.flatMap((r) => r.matches.map((m) => ({ m, side: r.side })));
const allWins = all.filter(({ m, side }) => m.winner === side).length;
const agentName = rows.map((r) => r.agg.agent).find(Boolean) || opt.agent;

const md = [
  `# 測試組合總表（${stamp}）`,
  '',
  '| 項目 | 內容 |',
  '|---|---|',
  `| AI | ${agentName} |`,
  `| 戰術提示詞 | ${opt.noStrategy ? '無（只有規則書）' : opt.strategy ? path.basename(opt.strategy) : 'AI_STRATEGY_PROMPT.md（預設）'} |`,
  `| 地圖 | ${opt.map} |`,
  `| 組合 | 對手 ${opt.opponents.map((p) => p.toUpperCase()).join('、')} × AI 在 ${opt.sides.map((s) => (s === 'blue' ? '藍方' : '紅方')).join('、')}，每組 ${opt.matches} 場 |`,
  `| 總計 | ${all.length} 場完成（AI 勝 ${allWins}），${rows.reduce((s, r) => s + r.agg.failed, 0)} 場失敗 |`,
  `| tick | ${opt.tick}ms${opt.tick < 50 ? '（加速，僅供流程測試，結果不代表實力）' : '（正常速度）'} |`,
  `| 估算費用合計 | ${rows.some((r) => r.agg.cost !== null) ? `US$${rows.reduce((s, r) => s + (r.agg.cost || 0), 0).toFixed(3)}（依 token 與牌價估算，實際以 Google 帳單為準）` : '-'} |`,
  '',
  '## 勝負與評分',
  '',
  '| 組合 | 對手 | AI 方 | 完成/失敗 | AI 勝-負-和 | AI 勝率 | AI 平均評分 | 對手平均評分 | 紀錄 |',
  '|---|---|---|---|---|---:|---:|---:|---|',
  ...rows.map(
    (r) =>
      `| ${r.id} | ${r.pc.toUpperCase()} | ${r.side === 'blue' ? '藍' : '紅'} | ${r.agg.played}/${r.agg.failed} | ${r.agg.wins}-${r.agg.losses}-${r.agg.draws} | ${r.agg.winRate === null ? '-' : `${Math.round(r.agg.winRate * 100)}%`} | ${fmt(r.agg.aiScore, 1)} | ${fmt(r.agg.oppScore, 1)} | [series-summary](${r.id}/series-summary.md) |`
  ),
  '',
  '## 中繼點與主營（場均）',
  '',
  '| 組合 | AI 主營期末 | 對手主營期末 | AI 被中繼打擊傷害 | AI 持有中繼點 | 對手持有中繼點 | AI 機動單位陣亡 |',
  '|---|---:|---:|---:|---:|---:|---:|',
  ...rows.map(
    (r) =>
      `| ${r.id} | ${fmt(r.agg.aiHqEnd)} | ${fmt(r.agg.oppHqEnd)} | ${fmt(r.agg.aiRelayTaken)} | ${fmt(r.agg.aiRelayHold, 1)}s | ${fmt(r.agg.oppRelayHold, 1)}s | ${fmt(r.agg.aiUnitsLost, 1)} |`
  ),
  '',
  '## AI 執行穩定度（場均／合計）',
  '',
  '| 組合 | 場均決策次數 | 平均延遲 | 場均思考 token | 格式不合法（合計） | 錯誤（合計） | 違規收到 JSON（合計） | 估算費用（合計） |',
  '|---|---:|---:|---:|---:|---:|---:|---:|',
  ...rows.map((r) => `| ${r.id} | ${fmt(r.agg.decisions, 1)} | ${fmt(r.agg.latency)}ms | ${fmt(r.agg.thoughtTokens)} | ${r.agg.invalid} | ${r.agg.errors} | ${r.agg.violations} | ${r.agg.cost === null ? '-' : `US$${r.agg.cost.toFixed(3)}`} |`),
  '',
  '「AI 持有中繼點」為場均持有秒數；太極地圖有兩個中繼點，兩個都持有時秒數會重複計算。',
  '',
].join('\n');

await fs.writeFile(path.join(outDir, 'matrix-summary.md'), md);
await fs.writeFile(
  path.join(outDir, 'matrix.json'),
  JSON.stringify({ stamp, options: opt, combos: rows.map(({ matches, ...r }) => ({ ...r, matchIds: matches.map((m) => m.replayId) })) }, null, 2)
);
console.log(md);
console.log(`[matrix] 完成：${outDir}`);
process.exit(rows.some((r) => r.agg.failed > 0) ? 1 : 0);
