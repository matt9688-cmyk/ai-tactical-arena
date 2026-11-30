/**
 * V3.3 自動連戰腳本：外部 AI vs PC Bot（第一部分）或 AI vs AI（第二部分），逐場留下紀錄。
 *
 * 用法（專案根目錄）：
 *   node v33/tools/run_series.mjs [選項]
 *
 * 選項：
 *   --matches N        場數（預設 3，上限 10）
 *   --map ID           fortress | taiji（預設 fortress）
 *   --blue CMD|pcN     藍方：Agent 指令（預設 "node v33/agents/vision_agent.mjs"），或 pc1 / pc2 / pc3
 *   --red  CMD|pcN     紅方：pc1 / pc2 / pc3（預設 pc2），或 Agent 指令（AI vs AI）
 *   --strategy PATH    戰術提示詞（預設 v33/AI_STRATEGY_PROMPT.md），傳給所有 Agent 的 STRATEGY_PATH
 *   --no-strategy      不使用戰術提示詞（只有規則書）
 *   --blue-env K=V,..  只給藍方 Agent 的環境變數（例：AI_PROVIDER=gemini,AI_MODEL=gemini-4-neon）
 *   --red-env  K=V,..  只給紅方 Agent 的環境變數
 *   --tick MS          模擬一個 tick 的毫秒數（預設 50＝正常速度；接真實模型時請勿加速）
 *   --json             改用 V3.2 JSON 模式（非純視覺，只供比較）
 *   --out DIR          紀錄輸出資料夾（預設 v33/records/<時間>）
 *
 * Agent 會自動收到參數：<ROOM_CODE> <AGENT_TOKEN> <blue|red> <ws_url>，
 * 以及環境變數 AGENT_LOG（決策 JSONL）與 AGENT_FRAMES_DIR（每次決策當下的圖片）。
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createOnlineServer } from '../server.mjs';
import { analyzeHqDamage, damageReportMd } from './analyze_damage.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function parseArgs(argv) {
  const defaultStrategy = path.join(__dirname, '..', 'AI_STRATEGY_PROMPT.md');
  const o = {
    matches: 3,
    map: 'fortress',
    blue: `node ${path.join(__dirname, '..', 'agents', 'vision_agent.mjs')}`,
    red: 'pc2',
    tick: 50,
    vision: true,
    blueEnv: {},
    redEnv: {},
    out: '',
    strategy: existsSync(defaultStrategy) ? defaultStrategy : '',
  };
  const kv = (s) => Object.fromEntries(String(s || '').split(',').filter(Boolean).map((p) => [p.slice(0, p.indexOf('=')), p.slice(p.indexOf('=') + 1)]));
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const v = () => argv[++i];
    if (a === '--matches') o.matches = Math.max(1, Math.min(10, Number(v()) || 3));
    else if (a === '--map') o.map = v();
    else if (a === '--blue') o.blue = v();
    else if (a === '--red') o.red = v();
    else if (a === '--tick') o.tick = Math.max(5, Number(v()) || 50);
    else if (a === '--json') o.vision = false;
    else if (a === '--blue-env') o.blueEnv = kv(v());
    else if (a === '--red-env') o.redEnv = kv(v());
    else if (a === '--out') o.out = v();
    else if (a === '--strategy') o.strategy = path.resolve(v());
    else if (a === '--no-strategy') o.strategy = '';
    else throw new Error(`未知參數 ${a}`);
  }
  return o;
}

const opt = parseArgs(process.argv.slice(2));
const isPc = (v) => /^pc[123]$/.test(v);
const redIsPc = isPc(opt.red);
const blueIsPc = isPc(opt.blue);
if (blueIsPc && redIsPc) throw new Error('至少一方必須是 Agent');
const strategyEnv = { STRATEGY_PATH: opt.strategy || 'none' };
const strategyLabel = opt.strategy ? path.basename(opt.strategy) : '無（只有規則書）';
const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const outDir = path.resolve(opt.out || path.join(__dirname, '..', 'records', stamp));
await fs.mkdir(outDir, { recursive: true });

const { server, roomManager, close } = createOnlineServer({ replaysDir: path.join(outDir, 'replays'), tickIntervalMs: opt.tick });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const { port } = server.address();
const httpBase = `http://127.0.0.1:${port}`;
const wsBase = `ws://127.0.0.1:${port}`;
const modeZh = opt.vision ? '純視覺（只看圖）' : 'JSON（非純視覺）';
console.log(`[series] ${opt.matches} 場｜${opt.map}｜藍=${opt.blue}｜紅=${opt.red}｜${modeZh}｜戰術提示詞 ${strategyLabel}｜tick ${opt.tick}ms`);

function openWs(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    const q = [];
    const waiters = [];
    ws.addEventListener('message', (ev) => {
      const m = JSON.parse(ev.data);
      const i = waiters.findIndex((w) => w.pred(m));
      if (i >= 0) waiters.splice(i, 1)[0].res(m);
      else q.push(m);
    });
    ws.addEventListener('open', () =>
      resolve({
        send: (o) => ws.send(JSON.stringify(o)),
        close: () => ws.close(),
        waitFor: (pred, ms = 20000) => {
          const i = q.findIndex(pred);
          if (i >= 0) return Promise.resolve(q.splice(i, 1)[0]);
          return new Promise((res, rej) => {
            const t = setTimeout(() => rej(new Error('等待逾時')), ms);
            waiters.push({ pred, res: (m) => (clearTimeout(t), res(m)) });
          });
        },
      })
    );
    ws.addEventListener('error', reject);
  });
}

function spawnAgent(cmd, extraEnv, args, tag) {
  const parts = cmd.split(' ').filter(Boolean);
  const lines = [];
  const child = spawn(parts[0], [...parts.slice(1), ...args], { stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, ...extraEnv } });
  child.stdout.on('data', (d) => lines.push(...String(d).trim().split('\n')));
  child.stderr.on('data', (d) => lines.push(...String(d).trim().split('\n').map((l) => `[stderr] ${l}`)));
  const exited = new Promise((r) => child.on('exit', (code) => r(code)));
  return { child, lines, exited, tag };
}

function readJsonl(file) {
  if (!existsSync(file)) return [];
  return readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
}

function summarizeAgent(entries) {
  const decisions = entries.filter((e) => e.kind === 'decision');
  const lat = decisions.map((e) => e.latencyMs).filter((x) => Number.isFinite(x));
  const sum = (k) => entries.reduce((s, e) => s + (Number(e[k]) || 0), 0);
  return {
    agent: entries.find((e) => e.agent)?.agent || '',
    decisions: decisions.length,
    sent: decisions.filter((e) => e.sent).length,
    accepted: decisions.filter((e) => e.ack === 'accepted' || e.ack === 'ok').length,
    lockedRejected: decisions.filter((e) => e.ack === 'locked').length,
    invalid: decisions.filter((e) => e.valid === false).length,
    errors: entries.filter((e) => e.error).length,
    violations: entries.filter((e) => e.kind === 'violation').length,
    prematchFallback: entries.some((e) => e.kind === 'prematch' && e.fallback),
    avgLatencyMs: lat.length ? Math.round(lat.reduce((a, b) => a + b, 0) / lat.length) : null,
    maxLatencyMs: lat.length ? Math.max(...lat) : null,
    promptTokens: sum('promptTokens'),
    completionTokens: sum('completionTokens'),
    thoughtTokens: sum('thoughtTokens'),
    cachedTokens: sum('cachedTokens'),
    // 費用：只有在已知牌價時才有值（mock 或未知模型為 null）
    costUsd: entries.some((e) => Number.isFinite(e.costUsd)) ? Number(entries.reduce((s, e) => s + (Number(e.costUsd) || 0), 0).toFixed(4)) : null,
    thinkingLevel: entries.find((e) => e.kind === 'start')?.thinkingLevel ?? null,
  };
}

async function playOne(idx) {
  const nn = String(idx).padStart(2, '0');
  const matchDir = path.join(outDir, `match-${nn}`);
  await fs.mkdir(matchDir, { recursive: true });

  const created = await (
    await fetch(`${httpBase}/api/rooms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mapId: opt.map,
        blueController: blueIsPc ? opt.blue : 'ws_agent',
        redController: redIsPc ? opt.red : 'ws_agent',
        visionOnly: opt.vision,
        spectatorDelaySec: 0,
        name: `series-${idx}`,
      }),
    })
  ).json();
  if (!created.ok) throw new Error(`建房失敗 ${created.error}`);
  const code = created.room.code;

  const host = await openWs(`${wsBase}/ws`);
  await host.waitFor((m) => m.type === 'welcome');
  host.send({ type: 'join_room', roomCode: code, role: 'spectator', playerName: 'SeriesHost', hostToken: created.hostToken });
  await host.waitFor((m) => m.type === 'joined');

  const sides = [];
  if (!blueIsPc) sides.push({ team: 'blue', cmd: opt.blue, env: opt.blueEnv });
  if (!redIsPc) sides.push({ team: 'red', cmd: opt.red, env: opt.redEnv });
  const agents = sides.map((s) =>
    spawnAgent(
      s.cmd,
      { ...strategyEnv, ...s.env, AGENT_LOG: path.join(matchDir, `agent-${s.team}.jsonl`), AGENT_FRAMES_DIR: path.join(matchDir, `frames-${s.team}`) },
      [code, created.agentTokens[s.team], s.team, wsBase],
      s.team
    )
  );

  const room = roomManager.rooms.get(code);
  const t0 = Date.now();
  const readyAll = () => sides.every((s) => room.seats[s.team].conn && room.seats[s.team].ready);
  while (!readyAll()) {
    if (Date.now() - t0 > 90_000) throw new Error('Agent 未在 90 秒內入座並完成開局配兵');
    await new Promise((r) => setTimeout(r, 100));
  }
  // 純視覺渲染器可能仍在載入：重試開局
  let started = false;
  for (let i = 0; i < 50 && !started; i++) {
    host.send({ type: 'start_match' });
    const r = await host.waitFor((m) => m.type === 'match_start' || m.type === 'error', 5000).catch(() => null);
    if (r?.type === 'match_start') started = true;
    else await new Promise((res) => setTimeout(res, 200));
  }
  if (!started) throw new Error('無法開局（渲染器或席位未就緒）');

  const end = await host.waitFor((m) => m.type === 'match_end', 15 * 60_000);
  const wallSec = Number(((Date.now() - t0) / 1000).toFixed(1));
  await Promise.race([Promise.all(agents.map((a) => a.exited)), new Promise((r) => setTimeout(r, 3000))]);
  for (const a of agents) a.child.kill();
  host.close();

  const replay = await roomManager.getReplay(end.replayId);
  const agentStats = {};
  const agentDecisions = {};
  for (const a of agents) {
    const entries = readJsonl(path.join(matchDir, `agent-${a.tag}.jsonl`));
    agentStats[a.tag] = summarizeAgent(entries);
    agentDecisions[a.tag] = entries.filter((e) => e.kind === 'decision' || e.kind === 'prematch');
    await fs.writeFile(path.join(matchDir, `agent-${a.tag}.stdout.log`), a.lines.join('\n'));
  }

  let damage = null;
  try {
    damage = replay ? analyzeHqDamage(replay) : null;
  } catch (err) {
    damage = { error: err.message };
  }

  const rec = {
    match: idx,
    roomCode: code,
    map: opt.map,
    mode: opt.vision ? 'vision-only' : 'json',
    blue: opt.blue,
    red: opt.red,
    winner: end.winner,
    winReason: end.winReason,
    gameSeconds: Number(((replay?.totalTicks || 0) / 20).toFixed(1)),
    wallSeconds: wallSec,
    scores: end.scores,
    agentStats,
    aiTeams: sides.map((s) => s.team),
    strategy: opt.strategy ? { file: path.basename(opt.strategy) } : null,
    damage,
    replayId: end.replayId,
  };
  await fs.writeFile(path.join(matchDir, 'match.json'), JSON.stringify(rec, null, 2));

  const sc = (t) => end.scores?.[t];
  const bd = (t) => sc(t)?.breakdown || {};
  const md = [
    `# 第 ${idx} 場紀錄`,
    '',
    '| 項目 | 內容 |',
    '|---|---|',
    `| 房間 | ${code} |`,
    `| 模式 | ${modeZh} |`,
    `| 地圖 | ${opt.map} |`,
    `| 藍方 | ${blueIsPc ? opt.blue.toUpperCase() : agentStats.blue?.agent || opt.blue} |`,
    `| 紅方 | ${redIsPc ? opt.red.toUpperCase() : agentStats.red?.agent || opt.red} |`,
    `| 戰術提示詞 | ${strategyLabel} |`,
    `| 勝方 | ${end.winner}（${end.winReason}） |`,
    `| 遊戲時間 / 實際耗時 | ${rec.gameSeconds}s / ${wallSec}s |`,
    ...['blue', 'red'].map((t) => `| ${t === 'blue' ? '藍' : '紅'}方評分 | ${sc(t)?.total}分 [${sc(t)?.grade}] 營${bd(t).hqDamage}/殲${bd(t).combatElim}/控${bd(t).mapControl}/存${bd(t).survival}/賞${bd(t).tacticalBonus}/勝${bd(t).outcome} |`),
    `| 回放檔 | \`replays/${end.replayId}.replay.json\` |`,
    '',
    damage && !damage.error ? damageReportMd(damage) : `## 主營傷害來源\n\n分析失敗：${damage?.error || '找不到回放'}\n`,
    '## AI 統計',
    '',
    '| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 思考強度 | 輸入 / 快取 / 輸出 / 思考 token | 估算費用 |',
    '|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|---|---:|',
    ...Object.entries(agentStats).map(([t, s]) => `| ${t} | ${s.decisions} | ${s.sent} | ${s.accepted} | ${s.lockedRejected} | ${s.invalid} | ${s.errors} | ${s.violations} | ${s.prematchFallback ? '是' : '否'} | ${s.avgLatencyMs ?? '-'}ms | ${s.maxLatencyMs ?? '-'}ms | ${s.thinkingLevel || '預設'} | ${s.promptTokens} / ${s.cachedTokens} / ${s.completionTokens} / ${s.thoughtTokens} | ${s.costUsd === null ? '-' : `US$${s.costUsd.toFixed(3)}`} |`),
    '',
    ...Object.entries(agentDecisions).flatMap(([t, list]) => [
      `## ${t === 'blue' ? '藍' : '紅'}方 AI 決策紀錄（看到的圖 → 下的參數）`,
      '',
      '| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |',
      '|---:|---|---:|---|---|---|',
      ...list.map((e) => {
        const cmd = e.command
          ? (e.command.units || []).map((u) => `${u.id || u.type}→${u.target_grid || ''}/${u.stance || ''}/${u.focus || ''}`).join('；') + (e.command.hq ? `｜HQ ${e.command.hq.mode}@${e.command.hq.radar_grid}` : '')
          : '';
        const result = e.error ? `錯誤：${e.error}` : e.kind === 'prematch' ? (e.fallback ? '開局（預設）' : '開局') : e.ack || (e.sent ? '已送出' : '未送出');
        const img = e.frameFile ? `[${e.frameFile}](frames-${t}/${e.frameFile})` : '-';
        return `| ${e.seconds ?? 0} | ${img} | ${e.latencyMs ?? '-'}ms | ${result} | ${String(e.command?.thought || '').replace(/\|/g, '/')} | ${cmd.replace(/\|/g, '/')} |`;
      }),
      '',
    ]),
  ].join('\n');
  await fs.writeFile(path.join(matchDir, 'match.md'), md);
  const ai = sides[0].team;
  const as = agentStats[ai];
  console.log(
    `[series] 第 ${idx} 場：${end.winner} 勝｜藍 ${sc('blue')?.total}[${sc('blue')?.grade}] vs 紅 ${sc('red')?.total}[${sc('red')?.grade}]｜${rec.gameSeconds}s｜AI(${ai}) 決策 ${as?.decisions} 次，違規 ${as?.violations}`
  );
  return rec;
}

const results = [];
for (let i = 1; i <= opt.matches; i++) {
  try {
    results.push(await playOne(i));
  } catch (err) {
    console.error(`[series] 第 ${i} 場失敗：${err.message}`);
    results.push({ match: i, error: err.message });
  }
}

const blueWins = results.filter((x) => x.winner === 'blue').length;
const redWins = results.filter((x) => x.winner === 'red').length;
const firstOk = results.find((r) => r.agentStats);
const sideName = (t) =>
  (t === 'blue' ? blueIsPc : redIsPc) ? opt[t].toUpperCase() : firstOk?.agentStats?.[t]?.agent || opt[t];
const aiOf = (x) => (x.aiTeams || [])[0];
const aiCell = (x, f) => {
  const s = x.agentStats?.[aiOf(x)];
  return s ? f(s) : '-';
};
const dmg = (x, t) => x.damage?.teams?.[t];
const costOf = (x) => {
  const vals = Object.values(x.agentStats || {}).map((s) => s.costUsd).filter((v) => Number.isFinite(v));
  return vals.length ? vals.reduce((a, b) => a + b, 0) : null;
};
const matchCost = (x) => (costOf(x) === null ? '-' : `US$${costOf(x).toFixed(3)}`);
const totalCost = results.map(costOf).filter((v) => v !== null);
const summary = [
  `# 連戰總結（${stamp}）`,
  '',
  '| 項目 | 內容 |',
  '|---|---|',
  `| 模式 | ${modeZh} |`,
  `| 地圖 | ${opt.map} |`,
  `| 藍方 | ${sideName('blue')} |`,
  `| 紅方 | ${sideName('red')} |`,
  `| 戰術提示詞 | ${strategyLabel} |`,
  `| 場數 | ${opt.matches}（藍勝 ${blueWins}／紅勝 ${redWins}／其他 ${opt.matches - blueWins - redWins}） |`,
  `| tick | ${opt.tick}ms${opt.tick < 50 ? '（加速，僅供流程測試）' : '（正常速度）'} |`,
  `| 估算費用合計 | ${totalCost.length ? `US$${totalCost.reduce((a, b) => a + b, 0).toFixed(3)}（依紀錄中的 token 與牌價估算，實際以 Google 帳單為準）` : '-'} |`,
  '',
  '| 場次 | 勝方 | 原因 | 秒數 | 藍評分 | 紅評分 | 藍主營 | 紅主營 | 藍被中繼打擊 | 紅被中繼打擊 | AI 決策 | AI 平均延遲 | 違規 | 費用（全部 AI） | 紀錄 |',
  '|---:|---|---|---:|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|',
  ...results.map((x) =>
    x.error
      ? `| ${x.match} | 失敗 | ${x.error} | | | | | | | | | | | | |`
      : `| ${x.match} | ${x.winner} | ${x.winReason} | ${x.gameSeconds} | ${x.scores?.blue?.total} [${x.scores?.blue?.grade}] | ${x.scores?.red?.total} [${x.scores?.red?.grade}] | ${dmg(x, 'blue')?.endHp ?? '-'} | ${dmg(x, 'red')?.endHp ?? '-'} | ${dmg(x, 'blue')?.relayDamage ?? '-'} | ${dmg(x, 'red')?.relayDamage ?? '-'} | ${aiCell(x, (s) => s.decisions)} | ${aiCell(x, (s) => `${s.avgLatencyMs ?? '-'}ms`)} | ${(x.agentStats.blue?.violations || 0) + (x.agentStats.red?.violations || 0)} | ${matchCost(x)} | [match-${String(x.match).padStart(2, '0')}/match.md](match-${String(x.match).padStart(2, '0')}/match.md) |`
  ),
  '',
].join('\n');
await fs.writeFile(path.join(outDir, 'series-summary.md'), summary);
console.log(summary);
console.log(`[series] 紀錄資料夾：${outDir}`);
await close();
process.exit(results.some((r) => r.error) ? 1 : 0);
