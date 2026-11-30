import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { existsSync, readdirSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TICK_RATE } from '../engine/constants.js';
import { GameEngineBot } from '../engine/engineBot.js';
import { GameEngineV31 } from '../engine/engineV31.js';
import { decidePcCommand } from '../engine/pcCommander.js';
import { buildReport, createReportTracker, reportToText } from '../bot/report.mjs';
import { buildAnthropicBody, createModelClient, resolveAgentConfig, sanitizeCommand } from '../agents/text_agent.mjs';
import { defaultOptions, runSeries } from '../tools/run_bot_series.mjs';
import { runMatrix, parseMatrixArgs } from '../tools/run_bot_matrix.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = (p) => fs.mkdtemp(path.join(os.tmpdir(), p));
const opts = (o) => ({ ...defaultOptions(), quiet: true, ...o });

/** 讓雙方都由 PC2 打一局，每 interval 秒產生一次雙方戰報（用來檢查迷霧與欄位） */
function playPcVsPc(seed, { mapId = 'taiji', every = 10, until = 240 } = {}) {
  const eng = new GameEngineBot({ mapId, seed });
  const trackers = { blue: createReportTracker(), red: createReportTracker() };
  const last = { blue: -999, red: -999 };
  const snaps = [];
  while (!eng.finished && eng.tick < until * TICK_RATE) {
    eng.step();
    for (const t of ['blue', 'red']) {
      if (eng.lockRemaining[t] <= 0.01 && eng.tick >= 20 && eng.tick - last[t] >= 8 * TICK_RATE) {
        last[t] = eng.tick;
        const c = decidePcCommand(eng, t, 2);
        if (c) eng.submitCommand(t, c);
      }
    }
    if (eng.tick % (every * TICK_RATE) === 0) {
      for (const t of ['blue', 'red']) snaps.push({ t, rep: buildReport(eng, t, trackers[t]), eng });
    }
  }
  return { eng, snaps };
}

test('BOT-1: 戰報只含迷霧內敵軍，且不洩漏敵方參數', () => {
  let hiddenSeen = 0;
  let quantizedSeen = 0;
  for (const seed of [20261201, 20261205, 7]) {
    const eng = new GameEngineBot({ mapId: 'fortress', seed });
    const tr = { blue: createReportTracker(), red: createReportTracker() };
    const last = { blue: -999, red: -999 };
    while (!eng.finished && eng.tick < 240 * TICK_RATE) {
      eng.step();
      for (const t of ['blue', 'red']) {
        if (eng.lockRemaining[t] <= 0.01 && eng.tick >= 20 && eng.tick - last[t] >= 8 * TICK_RATE) {
          last[t] = eng.tick;
          const c = decidePcCommand(eng, t, 2);
          if (c) eng.submitCommand(t, c);
        }
      }
      if (eng.tick % (10 * TICK_RATE) !== 0) continue;
      for (const team of ['blue', 'red']) {
        const rep = buildReport(eng, team, tr[team]);
        const enemyTeam = team === 'blue' ? 'red' : 'blue';
        const shouldSee = eng.units.filter((u) => u.team === enemyTeam && !u.isHq && u.alive && eng.isCellRevealed(team, u.x, u.y)).map((u) => u.id).sort();
        const hidden = eng.units.filter((u) => u.team === enemyTeam && !u.isHq && u.alive && !eng.isCellRevealed(team, u.x, u.y));
        hiddenSeen += hidden.length;
        assert.deepEqual(rep.enemiesVisible.map((e) => e.id).sort(), shouldSee, `t=${eng.tick} ${team}`);
        for (const e of rep.enemiesVisible) {
          for (const k of ['targetGrid', 'stance', 'focus', 'retreatHp']) assert.equal(e[k], undefined, `敵方 ${k} 不可出現`);
        }
        // 迷霧中的敵人不可以任何形式出現在戰報 JSON 裡（含攻擊者名單）
        const json = JSON.stringify(rep.own) + JSON.stringify(rep.enemiesVisible);
        for (const h of hidden) assert.ok(!json.includes(`"${h.id}"`), `迷霧中的 ${h.id} 洩漏`);
        const ehq = eng.units.find((u) => u.isHq && u.team === enemyTeam);
        if (!eng.isCellRevealed(team, ehq.x, ehq.y)) {
          quantizedSeen++;
          assert.equal(rep.hq.enemy.hpQuantized, true);
          assert.equal(rep.hq.enemy.hp % 600, 0, '25% 區間');
        }
        for (const r of rep.relays) if (!r.visible) assert.equal(r.captureProgressSec, undefined);
        assert.ok(rep.own.every((u) => u.id.startsWith(team === 'blue' ? 'B' : 'R')));
      }
    }
  }
  assert.ok(hiddenSeen > 0, '測試必須涵蓋「有敵人在迷霧中」的情況');
  assert.ok(quantizedSeen > 0, '測試必須涵蓋「敵方主營在迷霧中」的情況');
});

test('BOT-2: 交戰欄位與引擎紀錄一致（受幾單位攻擊、承傷、是否交戰）', () => {
  const { snaps } = playPcVsPc(20261203);
  let engagedCount = 0;
  for (const { rep } of snaps) {
    for (const u of rep.own) {
      assert.equal(u.attackersLast10s, u.attackersVisible.length + u.attackersHidden);
      if (u.attackersLast10s > 0) assert.ok(u.dmgTakenLast10s > 0);
      if (!u.alive) assert.equal(u.status, 'dead');
      if (u.engaged) engagedCount++;
      assert.ok(['dead', 'retreating', 'capturing', 'engaged', 'moving', 'idle'].includes(u.status));
    }
    assert.ok(rep.windowSec > 0 && rep.windowSec <= 10);
  }
  assert.ok(engagedCount > 0, '整局至少出現一次交戰');
  const text = reportToText(snaps[6].rep);
  assert.ok(text.includes('【戰報】') && text.includes('中繼點') && text.includes('己方單位'));
});

test('BOT-3: 加了交戰紀錄的引擎與原引擎結果完全相同（回放可重算）', () => {
  const { eng } = playPcVsPc(20261207);
  const replay = eng.exportReplay();
  const re = GameEngineV31.fromReplay(replay);
  re.seekToTick(replay.totalTicks, replay.commands);
  assert.equal(re.winner, eng.winner);
  assert.equal(re.tick, eng.tick);
  for (const u of eng.units) {
    const v = re.units.find((x) => x.id === u.id);
    assert.equal(Math.round(v.hp * 1000), Math.round(u.hp * 1000), u.id);
  }
});

test('BOT-4: 模式 C 連戰（mock）— 紀錄齊全、回放一致、同種子結果可重現', async () => {
  const a = await tmp('bot4a-');
  const b = await tmp('bot4b-');
  const o = { matches: 2, blue: 'ai', red: 'pc2', blueEnv: { AI_PROVIDER: 'mock', AGENT_NAME: 'mock-text' } };
  const r1 = await runSeries(opts({ ...o, out: a }));
  const r2 = await runSeries(opts({ ...o, out: b }));
  for (const f of ['series-summary.md', 'series.json', 'match-01/match.md', 'match-01/match.json', 'match-01/replay.json', 'match-01/decisions-blue.jsonl']) {
    assert.ok(existsSync(path.join(a, f)), f);
  }
  assert.ok(r1.recs.every((r) => r.damage.reproduced));
  assert.deepEqual(r1.recs.map((r) => [r.seed, r.winner, r.ticks, r.hqEnd]), r2.recs.map((r) => [r.seed, r.winner, r.ticks, r.hqEnd]));
  const st = r1.recs[0].agentStats.blue;
  assert.equal(st.agent, 'mock-text');
  assert.ok(st.decisions >= 10 && st.valid === st.decisions && st.errors === 0);
  const md = await fs.readFile(path.join(a, 'match-01', 'match.md'), 'utf8');
  assert.ok(md.includes('模式 C 同步回合') && md.includes('BOT_RULES.md') && md.includes('戰報 → 指令'));
  const line = (await fs.readFile(path.join(a, 'match-01', 'decisions-blue.jsonl'), 'utf8')).split('\n').filter(Boolean)[1];
  const e = JSON.parse(line);
  assert.ok(e.report && e.promptText.includes('【戰報】') && e.command);
  await fs.rm(a, { recursive: true, force: true });
  await fs.rm(b, { recursive: true, force: true });
});

test('BOT-5: AI 回應速度不影響結果（同步回合）', async () => {
  const run = async (delay) => {
    const out = await tmp('bot5-');
    const o = opts({ matches: 1, blue: 'ai', red: 'pc1', blueEnv: { AI_PROVIDER: 'mock' }, out, seed: 99 });
    // 以包裝的 mock 模擬慢模型
    const { ModelPlayer } = await import('../bot/players.mjs');
    const orig = ModelPlayer.prototype.decide;
    ModelPlayer.prototype.decide = async function (rep) {
      await new Promise((r) => setTimeout(r, delay));
      return orig.call(this, rep);
    };
    try {
      const { recs } = await runSeries(o);
      return recs[0];
    } finally {
      ModelPlayer.prototype.decide = orig;
      await fs.rm(out, { recursive: true, force: true });
    }
  };
  const fast = await run(0);
  const slow = await run(40);
  assert.deepEqual([fast.winner, fast.ticks, fast.hqEnd], [slow.winner, slow.ticks, slow.hqEnd]);
});

test('BOT-6: 鎖定中的指令在解鎖瞬間生效（短間隔觸發）', async () => {
  const out = await tmp('bot6-');
  const { recs } = await runSeries(opts({ matches: 1, blue: 'ai', red: 'pc2', blueEnv: { AI_PROVIDER: 'mock' }, interval: 2, out }));
  const lines = (await fs.readFile(path.join(out, 'match-01', 'decisions-blue.jsonl'), 'utf8')).split('\n').filter(Boolean).map((l) => JSON.parse(l));
  const decs = lines.filter((e) => e.kind === 'decision');
  const deferred = decs.filter((e) => e.appliedTick != null && e.appliedTick > e.tick);
  const superseded = decs.filter((e) => e.ack === 'superseded');
  assert.ok(deferred.length + superseded.length > 0, '2 秒間隔一定會碰到交戰鎖 10 秒');
  for (const e of deferred) assert.equal(e.ack, 'accepted');
  assert.ok(recs[0].damage.reproduced);
  await fs.rm(out, { recursive: true, force: true });
});

test('BOT-7: external 參賽者（桌面 AI 用）— 寫出戰報檔、讀回指令檔', async () => {
  const out = await tmp('bot7-');
  const dir = path.join(out, 'match-01', 'external');
  let answered = 0;
  const responder = setInterval(async () => {
    if (!existsSync(dir)) return;
    for (const f of readdirSync(dir).filter((x) => x.endsWith('.report.md'))) {
      const cmd = path.join(dir, f.replace('.report.md', '.cmd.json'));
      if (existsSync(cmd)) continue;
      const body = f.includes('prematch')
        ? { thought: 'ext', hq: { mode: 'focus_fire', radar_grid: 'P3' }, units: [{ type: 'dog', target_grid: 'P3', stance: 'advance', focus: 'low_hp', retreat_hp: 30 }, { type: 'heavy', target_grid: 'P3', stance: 'advance', focus: 'low_hp', retreat_hp: 30 }] }
        : { thought: 'ext hold', units: [{ id: 'B1', target_grid: 'P3', stance: 'hold' }, { id: 'R1', target_grid: 'A1' }] };
      await fs.writeFile(cmd, JSON.stringify(body));
      answered++;
    }
  }, 30);
  try {
    const { recs } = await runSeries(opts({ matches: 1, blue: 'external', red: 'pc2', blueEnv: { AGENT_NAME: 'desktop-ai' }, out, externalTimeout: 20 }));
    const r = recs[0];
    assert.equal(r.players.blue.kind, 'external');
    assert.equal(r.preMatch.blue.units.length, 2, '開局使用外部指令');
    assert.ok(r.agentStats.blue.decisions >= 5 && r.agentStats.blue.errors === 0);
    assert.ok(existsSync(path.join(dir, 'RULES.md')));
    const first = JSON.parse((await fs.readFile(path.join(out, 'match-01', 'decisions-blue.jsonl'), 'utf8')).split('\n')[1]);
    assert.ok(first.notes.some((n) => n.includes('R1')), '對方單位編號會被拒絕');
    assert.ok(answered >= 6);
  } finally {
    clearInterval(responder);
    await fs.rm(out, { recursive: true, force: true });
  }
});

test('BOT-8: 模型設定 — 金鑰只讀環境變數；Claude 文字請求含 effort 與快取', async (t) => {
  const cfg = resolveAgentConfig({ AI_PROVIDER: 'anthropic', AI_MODEL: 'claude-haiku-5-5', AI_EFFORT: 'medium', ANTHROPIC_API_KEY: 'from-cli' }, { ANTHROPIC_API_KEY: 'from-env' });
  assert.equal(cfg.apiKey, 'from-env', '--blue-env 裡的金鑰被忽略');
  assert.equal(cfg.thinkingLabel, 'effort:medium');
  assert.deepEqual([cfg.price.input, cfg.price.output], [0.1, 0.5]);
  const body = buildAnthropicBody({ model: 'claude-haiku-5-5', system: 'R', text: 'T', effort: 'medium' });
  assert.deepEqual(body.output_config, { effort: 'medium' });
  assert.equal(body.messages[0].content, 'T', '純文字，沒有圖片');
  assert.equal(body.system[0].cache_control.type, 'ephemeral');

  const realFetch = globalThis.fetch;
  t.after(() => (globalThis.fetch = realFetch));
  const seen = [];
  globalThis.fetch = async (url, init) => {
    seen.push({ url: String(url), headers: init.headers, body: JSON.parse(init.body) });
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: '{"units":[]}' }] } }], usageMetadata: { promptTokenCount: 2000, candidatesTokenCount: 200, thoughtsTokenCount: 800 } }), { status: 200 });
  };
  const g = createModelClient({ provider: 'gemini', model: 'gemini-3.6-flash', apiKey: 'k', thinkingLevel: 'medium' });
  const res = await g({ system: 'S', text: 'T' });
  assert.equal(res.thoughtTokens, 800);
  assert.deepEqual(seen[0].body.generationConfig.thinkingConfig, { thinkingLevel: 'medium' });
  assert.equal(seen[0].body.contents[0].parts.length, 1, '沒有 inlineData 圖片');
  assert.ok(!seen[0].url.includes('key='));

  assert.equal(resolveAgentConfig({}, {}).provider, 'mock', '未設定時預設 mock');
  const bad = sanitizeCommand({ units: [{ id: 'R1' }, { id: 'B2', stance: 'fly' }] }, ['B1', 'B2']);
  assert.equal(bad.command.units.length, 1);
  assert.equal(bad.command.units[0].stance, undefined);
});

test('BOT-9: 缺金鑰時直接停止，不會開打', async () => {
  const out = await tmp('bot9-');
  const saved = { a: process.env.ANTHROPIC_API_KEY, b: process.env.AI_API_KEY };
  delete process.env.ANTHROPIC_API_KEY;
  delete process.env.AI_API_KEY;
  try {
    await assert.rejects(runSeries(opts({ matches: 1, blue: 'ai', red: 'pc2', blueEnv: { AI_PROVIDER: 'anthropic', AI_MODEL: 'claude-haiku-5-5' }, out })), /缺少 API 金鑰/);
  } finally {
    if (saved.a !== undefined) process.env.ANTHROPIC_API_KEY = saved.a;
    if (saved.b !== undefined) process.env.AI_API_KEY = saved.b;
    await fs.rm(out, { recursive: true, force: true });
  }
});

test('BOT-10: 12 場矩陣（PC1/PC2 × 藍/紅 × 3，mock）與 AI 對 AI', async () => {
  const out = await tmp('bot10-');
  const o = parseMatrixArgs(['--env', 'AI_PROVIDER=mock,AGENT_NAME=mock-text', '--out', out, '--quiet']);
  const { combos, total } = await runMatrix(o);
  assert.equal(total.m, 12);
  assert.deepEqual(combos.map((c) => c.name), ['pc1-aiblue', 'pc1-aired', 'pc2-aiblue', 'pc2-aired']);
  assert.ok(combos.every((c) => c.reproducedAll && c.errors === 0));
  assert.deepEqual(combos[0].seeds, combos[3].seeds, '各組使用相同種子');
  const md = await fs.readFile(path.join(out, 'matrix-summary.md'), 'utf8');
  assert.ok(md.includes('pc2-aired') && md.includes('/ 12 場'));

  const vs = path.join(out, 'aivai');
  const { recs } = await runSeries(opts({ matches: 2, blue: 'ai', red: 'ai', blueEnv: { AI_PROVIDER: 'mock', AGENT_NAME: 'mock-A' }, redEnv: { AI_PROVIDER: 'mock', AGENT_NAME: 'mock-B' }, out: vs }));
  assert.deepEqual(recs[0].aiTeams, ['blue', 'red']);
  assert.equal(recs[0].agentStats.red.agent, 'mock-B');
  assert.ok(existsSync(path.join(vs, 'match-01', 'decisions-red.jsonl')));
  await fs.rm(out, { recursive: true, force: true });
});

test('BOT-11: 回放可匯入 3D 工作室（重算一致才匯入、id 只用英數字、不重複）', async () => {
  const { importMatches } = await import('../tools/import_to_studio.mjs');
  const src = await tmp('bot11src-');
  const dst = await tmp('bot11dst-');
  await runSeries(opts({ matches: 2, blue: 'ai', red: 'pc2', blueEnv: { AI_PROVIDER: 'mock', AGENT_NAME: 'mock 中文名' }, out: path.join(src, 'pc2-aiblue') }));
  const r1 = await importMatches({ from: src, to: dst });
  assert.equal(r1.added.length, 2);
  const idx = JSON.parse(await fs.readFile(path.join(dst, 'index.json'), 'utf8'));
  assert.ok(idx.every((x) => /^[A-Za-z0-9._-]+$/.test(x.id)));
  const rep = JSON.parse(await fs.readFile(path.join(dst, `${idx[0].id}.replay.json`), 'utf8'));
  assert.ok(rep.players && rep.meta && rep.meta.mode === 'C-lockstep');
  const r2 = await importMatches({ from: src, to: dst });
  assert.equal(r2.added.length, 0, '重複執行不會重複匯入');
  await fs.rm(src, { recursive: true, force: true });
  await fs.rm(dst, { recursive: true, force: true });
});
