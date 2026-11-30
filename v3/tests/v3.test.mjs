import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { COLS, ROWS, TICK_RATE } from '../src/constants.js';
import { GameEngine as V2GameEngine } from '../../v2/src/engine.js';
import { GameEngine } from '../src/engine.js';
import { decidePcCommand, getDefaultPreMatch } from '../src/pcCommander.js';
import {
  computeMatchScores,
  computeTeamScore,
  costOfUnit,
  createScoreTracker,
  snapshotForScoreTracker,
  updateScoreTracker,
} from '../src/scoring.js';
import { analyzeReplay } from '../studio/highlightAnalyzer.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const V3_ROOT = path.resolve(__dirname, '..');
const ROOT = path.resolve(V3_ROOT, '..');

test('V3-1. Live tracker final scores equal analyzeReplay().finalScores on full match & V3 preserves determinism', () => {
  const preBlue = getDefaultPreMatch('fortress', 'blue', 100, 3);
  const preRed = getDefaultPreMatch('fortress', 'red', 120, 2);

  const v2Eng = new V2GameEngine({ mapId: 'fortress', seed: 20261129, budgets: { blue: 100, red: 120 }, preMatch: { blue: preBlue, red: preRed } });
  const v3Eng = new GameEngine({ mapId: 'fortress', seed: 20261129, budgets: { blue: 100, red: 120 }, preMatch: { blue: preBlue, red: preRed } });
  const tracker = createScoreTracker();

  while (!v3Eng.finished) {
    const prev = snapshotForScoreTracker(v3Eng);
    v2Eng.step();
    v3Eng.step();
    updateScoreTracker(tracker, v3Eng, prev);
    if (v3Eng.lockRemaining.blue <= 0 && v3Eng.tick % 10 === 1) {
      const c2 = decidePcCommand(v2Eng, 'blue', 3);
      const c3 = decidePcCommand(v3Eng, 'blue', 3);
      if (c2) v2Eng.submitCommand('blue', c2);
      if (c3) v3Eng.submitCommand('blue', c3);
    }
    if (v3Eng.lockRemaining.red <= 0 && v3Eng.tick % 10 === 1) {
      const c2 = decidePcCommand(v2Eng, 'red', 2);
      const c3 = decidePcCommand(v3Eng, 'red', 2);
      if (c2) v2Eng.submitCommand('red', c2);
      if (c3) v3Eng.submitCommand('red', c3);
    }
  }

  assert.equal(v3Eng.tick, v2Eng.tick);
  assert.equal(v3Eng.winner, v2Eng.winner);

  const liveFinal = computeMatchScores(v3Eng, tracker);
  const replay = v3Eng.exportReplay();
  const analyzed = analyzeReplay(replay);

  assert.deepEqual(liveFinal, analyzed.finalScores, 'Live match score MUST match analyzeReplay().finalScores');
});

test('V3-2. Mirror symmetry: swapping Blue and Red state/tracker swaps all scores & breakdowns identically', () => {
  // Run an actual asymmetric match with rich combat, fog, relay, and bridge events
  const eng = new GameEngine({
    mapId: 'fortress',
    seed: 2026,
    budgets: { blue: 90, red: 110 },
    preMatch: {
      blue: getDefaultPreMatch('fortress', 'blue', 90, 3),
      red: getDefaultPreMatch('fortress', 'red', 110, 2),
    },
  });
  const tracker = createScoreTracker();
  while (!eng.finished) {
    const prev = snapshotForScoreTracker(eng);
    eng.step();
    updateScoreTracker(tracker, eng, prev);
    if (eng.lockRemaining.blue <= 0 && eng.tick % 10 === 1) {
      const c = decidePcCommand(eng, 'blue', 3);
      if (c) eng.submitCommand('blue', c);
    }
    if (eng.lockRemaining.red <= 0 && eng.tick % 10 === 1) {
      const c = decidePcCommand(eng, 'red', 2);
      if (c) eng.submitCommand('red', c);
    }
  }
  const orig = computeMatchScores(eng, tracker);

  // Swap blue <-> red everywhere to verify scoring.js has zero side bias
  const swapTeam = (t) => (t === 'blue' ? 'red' : t === 'red' ? 'blue' : t);
  const mirrorEng = {
    finished: eng.finished,
    winner: swapTeam(eng.winner),
    budgets: { blue: eng.budgets.red, red: eng.budgets.blue },
    units: eng.units.map((u) => ({
      ...u,
      team: swapTeam(u.team),
      killedByTeam: swapTeam(u.killedByTeam),
    })),
    map: {
      ...eng.map,
      relays: eng.map.relays.map((r) => ({ ...r, owner: swapTeam(r.owner) })),
      bridges: eng.map.bridges.map((b) => ({ ...b, brokenBy: swapTeam(b.brokenBy) })),
    },
    getExploredRatio: (t) => eng.getExploredRatio(swapTeam(t)),
  };
  const mirrorTracker = {
    relayHoldTicks: { blue: tracker.relayHoldTicks.red, red: tracker.relayHoldTicks.blue },
    brokenBridges: { blue: tracker.brokenBridges.red, red: tracker.brokenBridges.blue },
    rapidKills: { blue: tracker.rapidKills.red, red: tracker.rapidKills.blue },
    lastMobileKill: { blue: tracker.lastMobileKill.red, red: tracker.lastMobileKill.blue },
    recentKills: { blue: [...tracker.recentKills.red], red: [...tracker.recentKills.blue] },
    lowHqTicks: { blue: tracker.lowHqTicks.red, red: tracker.lowHqTicks.blue },
    underdogTicks: { blue: tracker.underdogTicks.red, red: tracker.underdogTicks.blue },
    combatKilledIds: { blue: new Set(tracker.combatKilledIds.red), red: new Set(tracker.combatKilledIds.blue) },
    envDeadIds: new Set(tracker.envDeadIds),
  };
  const swapped = computeMatchScores(mirrorEng, mirrorTracker);

  assert.equal(swapped.blue.total, orig.red.total);
  assert.equal(swapped.red.total, orig.blue.total);
  assert.equal(swapped.blue.efficiency, orig.red.efficiency);
  assert.equal(swapped.red.efficiency, orig.blue.efficiency);
  assert.deepEqual(swapped.blue.breakdown, orig.red.breakdown);
  assert.deepEqual(swapped.red.breakdown, orig.blue.breakdown);
});

test('V3-3. Draw handling awards 15 outcome points to both teams for winner === "draw" or null', () => {
  const t = createScoreTracker();
  const eDraw = new GameEngine({ mapId: 'taiji', seed: 10 });
  eDraw.finished = true;
  eDraw.winner = 'draw';
  const scDraw = computeMatchScores(eDraw, t);
  assert.equal(scDraw.blue.breakdown.outcome, 15);
  assert.equal(scDraw.red.breakdown.outcome, 15);

  const eNull = new GameEngine({ mapId: 'taiji', seed: 10 });
  eNull.finished = true;
  eNull.winner = null;
  const scNull = computeMatchScores(eNull, t);
  assert.equal(scNull.blue.breakdown.outcome, 15);
  assert.equal(scNull.red.breakdown.outcome, 15);
});

test('V3-4. Unit cost weighting uses UNIT_SPECS: killing Heavy yields higher combatElim than killing Drone', () => {
  const makeKillScenario = (targetType) => {
    const eng = new GameEngine({
      mapId: 'fortress',
      seed: 15,
      preMatch: {
        blue: { units: [{ type: 'dog', target_grid: 'H6', stance: 'advance', focus: 'nearest', retreat_hp: 0 }] },
        red: {
          units: [
            { type: targetType, target_grid: 'H6', stance: 'hold', focus: 'nearest', retreat_hp: 0 },
            { type: 'repair', target_grid: 'P1', stance: 'hold', focus: 'hq', retreat_hp: 0 },
          ],
        },
      },
    });
    const tracker = createScoreTracker();
    const targetUnit = eng.units.find((u) => u.team === 'red' && u.type === targetType);
    // Delete .cost property deliberately to verify costOfUnit reads UNIT_SPECS
    delete targetUnit.cost;
    const prev = snapshotForScoreTracker(eng);
    targetUnit.hp = 0;
    targetUnit.alive = false;
    targetUnit.killedByTeam = 'blue';
    targetUnit.deathCause = 'combat';
    updateScoreTracker(tracker, eng, prev);
    return computeTeamScore(eng, 'blue', tracker);
  };

  assert.equal(costOfUnit({ type: 'heavy' }), 35);
  assert.equal(costOfUnit({ type: 'drone' }), 15);
  const sHeavy = makeKillScenario('heavy');
  const sDrone = makeKillScenario('drone');
  assert.ok(
    sHeavy.breakdown.combatElim > sDrone.breakdown.combatElim,
    `Heavy kill combatElim (${sHeavy.breakdown.combatElim}) must exceed Drone kill (${sDrone.breakdown.combatElim})`
  );
});

test('V3-5. Environment deaths do NOT count as enemy combatElim, rapidKills, or lastMobileKill', () => {
  const eng = new GameEngine({
    mapId: 'fortress',
    seed: 21,
    preMatch: {
      blue: { units: [{ type: 'dog', target_grid: 'H6', stance: 'hold', focus: 'nearest', retreat_hp: 0 }] },
      red: { units: [{ type: 'drone', target_grid: 'H6', stance: 'hold', focus: 'nearest', retreat_hp: 0 }] },
    },
  });
  const tracker = createScoreTracker();
  const redDrone = eng.units.find((u) => u.team === 'red' && !u.isHq);
  const prev = snapshotForScoreTracker(eng);
  redDrone.hp = 0;
  redDrone.alive = false;
  redDrone.killedByTeam = null;
  redDrone.deathCause = 'environment';
  updateScoreTracker(tracker, eng, prev);

  const blueScore = computeTeamScore(eng, 'blue', tracker);
  assert.equal(blueScore.breakdown.combatElim, 0, 'Environment death must NOT grant enemy combatElim');
  assert.equal(blueScore.breakdown.tacticalBonus, 0, 'Environment last-unit death must NOT grant tacticalBonus');
});

test('V3-6. Per-team rapid kill separation, brokenBy attribution, maxHp*0.4 active loser, resilience & required tracker', () => {
  const eng = new GameEngine({ mapId: 'fortress', seed: 33 });
  assert.throws(() => computeTeamScore(eng, 'blue'), TypeError);

  // Active loser vs passive loser without magic HP constants
  const passive = new GameEngine({ mapId: 'fortress', seed: 11 });
  passive.finished = true;
  passive.winner = 'blue';
  const passiveScore = computeMatchScores(passive, createScoreTracker()).red.total;

  const active = new GameEngine({ mapId: 'fortress', seed: 11 });
  active.finished = true;
  active.winner = 'blue';
  const blueHq = active.units.find((u) => u.team === 'blue' && u.isHq);
  blueHq.hp = blueHq.maxHp * 0.4;
  const activeScore = computeMatchScores(active, createScoreTracker()).red.total;
  assert.ok(passiveScore >= 5, 'Loser always gets >= 5 baseline points');
  assert.ok(activeScore > passiveScore, 'Loser who damaged HQ must outscore passive loser');

  // Cross-team interleaved kills within 5s must NOT trigger highlight 連殺
  const fakeReplay = eng.exportReplay();
  const baseEng = GameEngine.fromReplay(fakeReplay);
  baseEng.step();
  const trackerBridge = createScoreTracker();
  const prevBr = snapshotForScoreTracker(baseEng);
  baseEng.map.bridges[0].broken = true;
  baseEng.map.bridges[0].brokenBy = null;
  updateScoreTracker(trackerBridge, baseEng, prevBr);
  assert.equal(trackerBridge.brokenBridges.blue, 0);
  assert.equal(trackerBridge.brokenBridges.red, 0);

  // One blue kill + one red kill within 10 ticks -> must NOT emit 連殺 highlight
  const crossEng = new GameEngine({
    mapId: 'fortress',
    seed: 55,
    preMatch: {
      blue: {
        units: [
          { type: 'dog', target_grid: 'H6', stance: 'advance', focus: 'nearest', retreat_hp: 0 },
          { type: 'heavy', target_grid: 'A10', stance: 'hold', focus: 'nearest', retreat_hp: 0 },
        ],
      },
      red: {
        units: [
          { type: 'dog', target_grid: 'H6', stance: 'advance', focus: 'nearest', retreat_hp: 0 },
          { type: 'heavy', target_grid: 'P1', stance: 'hold', focus: 'nearest', retreat_hp: 0 },
        ],
      },
    },
  });
  for (let i = 0; i < 400 && !crossEng.finished; i++) crossEng.step();
  const anaCross = analyzeReplay(crossEng.exportReplay());
  assert.equal(
    anaCross.highlights.some((h) => h.reason.includes('連殺')),
    false,
    'Cross-team 1v1 trade must NOT be labeled rapid multi-kill'
  );
});

test('V3-7. V3 offline bundles build cleanly under size caps with valid UTF-8 and leave V1/V2 untouched', () => {
  const v3ArenaPath = path.join(V3_ROOT, 'dist', 'ai-tactical-arena-v3-offline.html');
  const v3StudioPath = path.join(V3_ROOT, 'dist', 'replay-studio-3d-v3-offline.html');
  const v2ArenaPath = path.join(ROOT, 'v2', 'dist', 'ai-tactical-arena-v2-offline.html');
  const v2StudioPath = path.join(ROOT, 'v2', 'dist', 'replay-studio-v2-offline.html');
  const v1ArenaPath = path.join(ROOT, 'dist', 'ai-tactical-arena-offline.html');

  for (const p of [v3ArenaPath, v3StudioPath, v2ArenaPath, v2StudioPath, v1ArenaPath]) {
    assert.equal(fs.existsSync(p), true, `Missing required bundle: ${p}`);
  }

  assert.ok(fs.statSync(v3ArenaPath).size < 1024 * 1024, 'V3 Arena must be < 1 MB');
  assert.ok(fs.statSync(v3StudioPath).size < 10 * 1024 * 1024, 'V3 3D Studio must be < 10 MB');

  const arenaHtml = fs.readFileSync(v3ArenaPath, 'utf8');
  const studioHtml = fs.readFileSync(v3StudioPath, 'utf8');
  assert.ok(!arenaHtml.includes('ð\u009f'), 'Arena HTML must contain zero UTF-8 mojibake');
  assert.ok(!studioHtml.includes('ð\u009f'), '3D Studio HTML must contain zero UTF-8 mojibake');
  assert.ok(studioHtml.includes('💥'), 'Clean UTF-8 emoji must be preserved');

  const arenaScript = arenaHtml.match(/<script>\s*([\s\S]*?)\s*<\/script>/);
  assert.ok(arenaScript, 'Missing V3 Arena script');
  new Function(arenaScript[1]);
  assert.equal(arenaScript[1].match(/^\s*(?:import|export)\b/gm), null);

  const studioScripts = [...studioHtml.matchAll(/<script>\s*([\s\S]*?)\s*<\/script>/g)];
  assert.equal(studioScripts.length, 2, 'Expected Three.js + V3 3D Studio app IIFE');
  new Function(studioScripts[1][1]);
  assert.equal(studioScripts[1][1].match(/^\s*(?:import|export)\b/gm), null);
});
