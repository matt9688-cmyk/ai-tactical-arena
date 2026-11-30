/**
 * V3.3.2_BOT 模式 C（同步回合）連戰：每 10 秒遊戲暫停，把己方迷霧內戰報交給 AI，
 * 雙方指令都回來（或逾時）後才繼續。AI 的回應速度不影響比賽結果。
 *
 * 用法（在 V3.3.2_BOT 資料夾）：
 *   node tools/run_bot_series.mjs [選項]
 *
 * 選項：
 *   --matches N        場數（預設 3，上限 20）
 *   --map ID           fortress | taiji（預設 taiji）
 *   --blue SPEC        ai | external | pc1 | pc2 | pc3（預設 ai）
 *   --red  SPEC        同上（預設 pc2）
 *   --blue-env K=V,..  藍方 AI 設定，例：AI_PROVIDER=gemini,AI_MODEL=gemini-3.6-flash,AI_THINKING_LEVEL=medium
 *   --red-env  K=V,..  紅方 AI 設定（金鑰不可放這裡，只讀環境變數）
 *   --interval SEC     戰報間隔秒數（預設 10）
 *   --seed N           第 1 場的亂數種子（預設 20261201；第 i 場 = N + i - 1）
 *   --strategy PATH    戰術提示詞（預設 BOT_STRATEGY_PROMPT.md）；--no-strategy 不使用
 *   --rules PATH       規則書（預設 BOT_RULES.md）
 *   --external-timeout SEC  external 每回合等待上限（預設 600）
 *   --out DIR          紀錄輸出資料夾（預設 records/<時間>）
 */
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MAX_TICKS, TICK_RATE } from '../engine/constants.js';
import { GameEngineBot } from '../engine/engineBot.js';
import { MAPS } from '../engine/maps.js';
import { getDefaultPreMatch } from '../engine/pcCommander.js';
import { buildPreMatchInfo, buildReport, createReportTracker, REPORT_VERSION } from '../bot/report.mjs';
import { ExternalPlayer, ModelPlayer, PcPlayer, isPcSpec } from '../bot/players.mjs';
import { buildSystemPrompt, resolveAgentConfig } from '../agents/text_agent.mjs';
import { analyzeHqDamage, damageReportMd } from './analyze_damage.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const TEAMS = ['blue', 'red'];
const ZH = { blue: '藍方', red: '紅方' };
export const BOT_VERSION = 'V3.3.2_BOT-r1.1';

export function parseKv(s) {
  return Object.fromEntries(
    String(s || '')
      .split(',')
      .filter(Boolean)
      .map((p) => [p.slice(0, p.indexOf('=')).trim(), p.slice(p.indexOf('=') + 1).trim()])
  );
}

export function defaultOptions() {
  const strat = path.join(ROOT, 'BOT_STRATEGY_PROMPT.md');
  return {
    matches: 3,
    map: 'taiji',
    blue: 'ai',
    red: 'pc2',
    blueEnv: {},
    redEnv: {},
    interval: 10,
    seed: 20261201,
    rules: path.join(ROOT, 'BOT_RULES.md'),
    strategy: existsSync(strat) ? strat : '',
    externalTimeout: 600,
    out: '',
    quiet: false,
  };
}

export function parseArgs(argv) {
  const o = defaultOptions();
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const v = () => argv[++i];
    if (a === '--matches') o.matches = Math.max(1, Math.min(20, Number(v()) || 3));
    else if (a === '--map') o.map = v();
    else if (a === '--blue') o.blue = v();
    else if (a === '--red') o.red = v();
    else if (a === '--blue-env') o.blueEnv = parseKv(v());
    else if (a === '--red-env') o.redEnv = parseKv(v());
    else if (a === '--interval') o.interval = Math.max(2, Math.min(60, Number(v()) || 10));
    else if (a === '--seed') o.seed = Math.floor(Number(v()) || 20261201);
    else if (a === '--strategy') o.strategy = path.resolve(v());
    else if (a === '--no-strategy') o.strategy = '';
    else if (a === '--rules') o.rules = path.resolve(v());
    else if (a === '--external-timeout') o.externalTimeout = Math.max(10, Number(v()) || 600);
    else if (a === '--out') o.out = v();
    else if (a === '--quiet') o.quiet = true;
    else throw new Error(`未知參數 ${a}`);
  }
  if (!MAPS[o.map]) throw new Error(`未知地圖 ${o.map}`);
  for (const s of [o.blue, o.red]) if (!isPcSpec(s) && s !== 'ai' && s !== 'external') throw new Error(`不支援的參賽者 ${s}`);
  if (isPcSpec(o.blue) && isPcSpec(o.red)) throw new Error('至少一方必須是 AI（ai 或 external）');
  return o;
}

function makePlayer(spec, team, opt, prompt, matchDir) {
  if (isPcSpec(spec)) return new PcPlayer(Number(spec.slice(2)));
  if (spec === 'external') {
    const env = team === 'blue' ? opt.blueEnv : opt.redEnv;
    return new ExternalPlayer(path.join(matchDir, 'external'), {
      timeoutSec: opt.externalTimeout,
      name: env.AGENT_NAME || 'external',
      systemPrompt: prompt.system,
    });
  }
  const cfg = resolveAgentConfig(team === 'blue' ? opt.blueEnv : opt.redEnv);
  if (cfg.provider !== 'mock' && cfg.provider !== 'ollama' && !cfg.apiKey) {
    throw new Error(`${ZH[team]}缺少 API 金鑰（${cfg.provider}）：請設定環境變數，不要寫在指令列`);
  }
  return new ModelPlayer(cfg, prompt.system);
}

/** 單場：回傳紀錄物件，並寫入 matchDir */
export async function runMatch(opt, idx, outDir, prompt) {
  const matchDir = path.join(outDir, `match-${String(idx).padStart(2, '0')}`);
  await fs.mkdir(matchDir, { recursive: true });
  const seed = opt.seed + idx - 1;
  const players = { blue: makePlayer(opt.blue, 'blue', opt, prompt, matchDir), red: makePlayer(opt.red, 'red', opt, prompt, matchDir) };
  const logs = { blue: [], red: [] };
  const wall0 = Date.now();

  // 1) 開局配兵（雙方同時、互不知道對方配置）
  const probe = new GameEngineBot({ mapId: opt.map, seed });
  const budgets = { ...probe.budgets };
  const preMatch = {};
  const prematchFallback = { blue: false, red: false };
  await Promise.all(
    TEAMS.map(async (team) => {
      const info = buildPreMatchInfo(probe, team);
      const r = await players[team].preMatch(info);
      if (r.entry) logs[team].push({ ...r.entry, tick: 0, seconds: 0 });
      if (r.preMatch) preMatch[team] = r.preMatch;
      else {
        preMatch[team] = getDefaultPreMatch(opt.map, team, budgets[team], 2);
        prematchFallback[team] = players[team].kind !== 'pc';
      }
    })
  );

  // 2) 對戰：每 tick 推進；PC 依原節奏行動；每 interval 秒暫停等 AI
  const engine = new GameEngineBot({ mapId: opt.map, seed, budgets, preMatch });
  const trackers = { blue: createReportTracker(), red: createReportTracker() };
  const pending = { blue: null, red: null };
  const intervalTicks = Math.round(opt.interval * TICK_RATE);
  const aiTeams = TEAMS.filter((t) => players[t].kind !== 'pc');
  let rounds = 0;

  const applyPending = (team) => {
    const p = pending[team];
    if (!p || engine.finished) return;
    if (engine.lockRemaining[team] > 0.001) return;
    const res = engine.submitCommand(team, p.command);
    p.logEntry.ack = res.status;
    p.logEntry.appliedTick = engine.tick;
    p.logEntry.appliedSec = Number((engine.tick / TICK_RATE).toFixed(2));
    pending[team] = null;
  };

  while (!engine.finished && engine.tick < MAX_TICKS) {
    engine.step();
    for (const team of TEAMS) {
      if (players[team].kind === 'pc') players[team].tick(engine, team);
      else applyPending(team);
    }
    if (engine.finished) break;
    if (engine.tick % intervalTicks === 0 && aiTeams.length) {
      rounds += 1;
      const reports = Object.fromEntries(aiTeams.map((t) => [t, buildReport(engine, t, trackers[t])]));
      // 遊戲暫停：雙方同時決策，互相看不到對方本回合的指令
      const results = await Promise.all(aiTeams.map((t) => players[t].decide(reports[t])));
      aiTeams.forEach((team, i) => {
        const { command, entry } = results[i];
        const logEntry = { ...entry, round: rounds, tick: engine.tick, seconds: reports[team].seconds, report: reports[team] };
        logs[team].push(logEntry);
        if (command) {
          if (pending[team]) pending[team].logEntry.ack = 'superseded';
          pending[team] = { command, logEntry };
          applyPending(team);
          if (pending[team]) logEntry.ack = 'deferred_locked';
        }
      });
      if (!opt.quiet) {
        // r1.1：有 external 參賽者時，終端機只顯示秒數，避免洩漏迷霧中的敵方主營精確血量
        if (aiTeams.some((t) => players[t].kind === 'external')) {
          console.log(`[bot] 第 ${idx} 場 ${reports[aiTeams[0]].seconds}s`);
        } else {
          const hp = (t) => Math.round(engine.units.find((u) => u.isHq && u.team === t).hp);
          console.log(`[bot] 第 ${idx} 場 ${reports[aiTeams[0]].seconds}s｜主營 藍 ${hp('blue')} / 紅 ${hp('red')}`);
        }
      }
    }
  }

  // 3) 紀錄與回放驗證
  const replay = engine.exportReplay();
  const damage = analyzeHqDamage(replay);
  const hqEnd = Object.fromEntries(TEAMS.map((t) => [t, Math.round(engine.units.find((u) => u.isHq && u.team === t).hp)]));
  const agentStats = Object.fromEntries(TEAMS.map((t) => [t, summarizeLog(players[t], logs[t], prematchFallback[t])]));
  const rec = {
    version: BOT_VERSION,
    mode: 'C-lockstep',
    reportVersion: REPORT_VERSION,
    index: idx,
    map: opt.map,
    seed,
    budgets,
    intervalSec: opt.interval,
    players: Object.fromEntries(TEAMS.map((t) => [t, { spec: t === 'blue' ? opt.blue : opt.red, kind: players[t].kind, name: players[t].name }])),
    aiTeams,
    rules: { file: path.basename(opt.rules), sha: prompt.rulesSha },
    strategy: opt.strategy ? { file: path.basename(opt.strategy), sha: prompt.strategySha } : null,
    winner: engine.winner,
    winReason: engine.winReason,
    ticks: engine.tick,
    seconds: Number((engine.tick / TICK_RATE).toFixed(1)),
    hqEnd,
    rounds,
    wallSec: Number(((Date.now() - wall0) / 1000).toFixed(1)),
    preMatch,
    damage,
    agentStats,
  };
  await fs.writeFile(path.join(matchDir, 'replay.json'), JSON.stringify(replay));
  await fs.writeFile(path.join(matchDir, 'match.json'), JSON.stringify(rec, null, 2));
  for (const t of aiTeams) {
    await fs.writeFile(path.join(matchDir, `decisions-${t}.jsonl`), logs[t].map((e) => JSON.stringify(e)).join('\n') + '\n');
  }
  await fs.writeFile(path.join(matchDir, 'match.md'), matchMd(rec, logs));
  return rec;
}

function summarizeLog(player, entries, prematchFallback) {
  if (player.kind === 'pc') return { kind: 'pc', agent: player.name };
  const d = entries.filter((e) => e.kind === 'decision');
  const lat = d.map((e) => e.latencyMs).filter(Number.isFinite);
  const sum = (k) => entries.reduce((s, e) => s + (Number(e[k]) || 0), 0);
  return {
    kind: player.kind,
    agent: player.name,
    thinkingLevel: player.cfg?.thinkingLabel ?? null,
    decisions: d.length,
    valid: d.filter((e) => e.valid).length,
    invalid: d.filter((e) => e.valid === false && !e.error).length,
    errors: entries.filter((e) => e.error).length,
    accepted: d.filter((e) => e.ack === 'accepted').length,
    deferred: d.filter((e) => e.appliedTick != null && e.appliedTick !== e.tick).length,
    superseded: d.filter((e) => e.ack === 'superseded').length,
    truncated: entries.filter((e) => e.stopReason === 'max_tokens').length,
    prematchFallback,
    avgLatencyMs: lat.length ? Math.round(lat.reduce((a, b) => a + b, 0) / lat.length) : null,
    maxLatencyMs: lat.length ? Math.max(...lat) : null,
    promptTokens: sum('promptTokens'),
    cachedTokens: sum('cachedTokens'),
    completionTokens: sum('completionTokens'),
    thoughtTokens: sum('thoughtTokens'),
    costUsd: entries.some((e) => Number.isFinite(e.costUsd)) ? Number(entries.reduce((s, e) => s + (Number(e.costUsd) || 0), 0).toFixed(5)) : null,
  };
}

const esc = (s) => String(s ?? '').replace(/\|/g, '／').replace(/\n/g, ' ');

function matchMd(rec, logs) {
  const winZh = rec.winner === 'draw' ? '平手' : ZH[rec.winner] || rec.winner;
  const L = [
    `# 第 ${rec.index} 場｜${rec.version}｜模式 C 同步回合（文字戰報）`,
    '',
    '| 項目 | 內容 |',
    '|---|---|',
    `| 地圖 / 種子 | ${rec.map} / ${rec.seed} |`,
    `| 預算 | 藍 ${rec.budgets.blue} vs 紅 ${rec.budgets.red} |`,
    `| 藍方 | ${rec.players.blue.name}（${rec.players.blue.kind}） |`,
    `| 紅方 | ${rec.players.red.name}（${rec.players.red.kind}） |`,
    `| 規則書 | ${rec.rules.file}（sha ${rec.rules.sha}） |`,
    `| 戰術提示詞 | ${rec.strategy ? `${rec.strategy.file}（sha ${rec.strategy.sha}）` : '無'} |`,
    `| 戰報 | 每 ${rec.intervalSec} 秒，共 ${rec.rounds} 回合（${rec.reportVersion}，只含迷霧內資訊） |`,
    `| 結果 | **${winZh}**｜${esc(rec.winReason)} |`,
    `| 時長 | ${rec.seconds} 秒（實際花費 ${rec.wallSec} 秒） |`,
    `| 主營剩餘 | 藍 ${rec.hqEnd.blue} / 紅 ${rec.hqEnd.red} |`,
    `| 回放重算一致 | ${rec.damage.reproduced ? '是' : '**否**'} |`,
    '',
    damageReportMd(rec.damage),
    '',
    '## AI 統計',
    '',
    '| 方 | 名稱 | 思考強度 | 決策 | 有效 | 格式錯 | 呼叫錯誤 | 解鎖後才生效 | 被下一回合取代 | 截斷 | 開局用預設 | 平均延遲 | 輸入/快取/輸出/思考 tokens | 估算費用 |',
    '|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|',
  ];
  for (const t of rec.aiTeams) {
    const s = rec.agentStats[t];
    L.push(
      `| ${ZH[t]} | ${esc(s.agent)} | ${s.thinkingLevel || '預設'} | ${s.decisions} | ${s.valid} | ${s.invalid} | ${s.errors} | ${s.deferred} | ${s.superseded} | ${s.truncated} | ${s.prematchFallback ? '是' : '否'} | ${s.avgLatencyMs ?? '-'}ms | ${s.promptTokens} / ${s.cachedTokens} / ${s.completionTokens} / ${s.thoughtTokens} | ${s.costUsd == null ? '-' : `US$${s.costUsd.toFixed(4)}`} |`
    );
  }
  for (const t of rec.aiTeams) {
    L.push('', `## ${ZH[t]}：戰報 → 指令`, '', '| 秒 | 己方主營 | 中繼點 | 視野內敵軍 | 受攻擊單位 | AI 想法 | 指令 | 結果 |', '|---:|---:|---|---:|---|---|---|---|');
    for (const e of logs[t].filter((x) => x.kind === 'decision')) {
      const r = e.report;
      const relays = r.relays.map((x) => `${x.grid}:${x.owner ? ZH[x.owner][0] : '中'}${x.contested ? '⚔' : ''}`).join(' ');
      const hit = r.own.filter((u) => u.alive && u.attackersLast10s > 0).map((u) => `${u.id}←${u.attackersLast10s}`).join(' ') || '-';
      const cmd = e.command
        ? [e.command.hq ? `HQ ${e.command.hq.mode}` : '', ...(e.command.units || []).map((u) => `${u.id}→${u.target_grid || '='} ${u.stance || ''}`)].filter(Boolean).join('；')
        : '-';
      const result = e.error ? `錯誤：${esc(e.error).slice(0, 60)}` : e.valid ? `${e.ack || '-'}${e.appliedSec && e.appliedSec !== e.seconds ? `@${e.appliedSec}s` : ''}` : '格式錯';
      L.push(`| ${e.seconds} | ${r.hq.own.hp} | ${relays} | ${r.enemiesVisible.length} | ${hit} | ${esc(e.command?.thought || '').slice(0, 80)} | ${esc(cmd).slice(0, 160)} | ${result} |`);
    }
  }
  L.push('', '檔案：`replay.json`（可用 GameEngineV31 重算）、`decisions-<方>.jsonl`（每回合完整戰報、提示詞、模型原始回覆、token）。', '');
  return L.join('\n');
}

export async function runSeries(opt) {
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const outDir = path.resolve(opt.out || path.join(ROOT, 'records', stamp));
  await fs.mkdir(outDir, { recursive: true });
  const prompt = buildSystemPrompt(opt.rules, opt.strategy);
  const recs = [];
  for (let i = 1; i <= opt.matches; i++) {
    const rec = await runMatch(opt, i, outDir, prompt);
    recs.push(rec);
    if (!opt.quiet) console.log(`[bot] 第 ${i} 場結束：${rec.winner}｜${rec.winReason}`);
  }
  const summary = { version: BOT_VERSION, options: { ...opt, blueEnv: opt.blueEnv, redEnv: opt.redEnv }, matches: recs.map(slim) };
  await fs.writeFile(path.join(outDir, 'series.json'), JSON.stringify(summary, null, 2));
  await fs.writeFile(path.join(outDir, 'series-summary.md'), seriesMd(recs));
  return { outDir, recs };
}

export function slim(r) {
  return {
    index: r.index,
    seed: r.seed,
    winner: r.winner,
    winReason: r.winReason,
    seconds: r.seconds,
    hqEnd: r.hqEnd,
    reproduced: r.damage.reproduced,
    relayHoldSec: Object.fromEntries(TEAMS.map((t) => [t, r.damage.teams[t].relayHoldSec])),
    players: r.players,
    aiTeams: r.aiTeams,
    agentStats: r.agentStats,
  };
}

function seriesMd(recs) {
  const L = ['# 連戰摘要（' + BOT_VERSION + '，模式 C 同步回合）', '', '| 場 | 種子 | 藍方 | 紅方 | 勝方 | 原因 | 主營 藍/紅 | 守中繼點秒 藍/紅 | 費用 | 重算一致 |', '|---:|---:|---|---|---|---|---|---|---:|---|'];
  let cost = 0;
  for (const r of recs) {
    const c = r.aiTeams.reduce((s, t) => s + (Number(r.agentStats[t].costUsd) || 0), 0);
    cost += c;
    L.push(
      `| ${r.index} | ${r.seed} | ${esc(r.players.blue.name)} | ${esc(r.players.red.name)} | ${r.winner === 'draw' ? '平手' : ZH[r.winner]} | ${esc(r.winReason)} | ${r.hqEnd.blue}/${r.hqEnd.red} | ${r.damage.teams.blue.relayHoldSec}/${r.damage.teams.red.relayHoldSec} | US$${c.toFixed(4)} | ${r.damage.reproduced ? '是' : '否'} |`
    );
  }
  L.push('', `總費用（估算）：US$${cost.toFixed(4)}`, '');
  return L.join('\n');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const opt = parseArgs(process.argv.slice(2));
  console.log(`[bot] ${BOT_VERSION}｜${opt.matches} 場｜${opt.map}｜藍=${opt.blue}｜紅=${opt.red}｜每 ${opt.interval} 秒同步回合`);
  const { outDir } = await runSeries(opt);
  console.log(`[bot] 紀錄：${outDir}`);
}
