/**
 * V3.0 Tactical Match Scoring Module (Spectator / Post-Match Analytics ONLY).
 * NOTE: Scores are strictly for spectator display & post-match review — do NOT feed directly
 * as RL/Agent reward without re-weighting outcome & HQ damage.
 */
import { TICK_RATE, UNIT_SPECS, clamp } from './constants.js';

export const SCORE_WEIGHTS = {
  outcome: 25,
  hqDamage: 25,
  combatElim: 20,
  mapControl: 15,
  survival: 10,
  tacticalBonus: 5,
};

// Empirically calibrated from 200 deterministic PC vs PC matches (p90=90, p75=76, p50=56, p25=29)
export const GRADE_THRESHOLDS = {
  SPlus: 90,
  S: 76,
  A: 60,
  B: 45,
  C: 28,
};

export function costOfUnit(u) {
  if (!u) return 10;
  return UNIT_SPECS[u.type]?.cost ?? u.cost ?? 10;
}

export function getScoreGrade(score) {
  const s = Number(score) || 0;
  if (s >= GRADE_THRESHOLDS.SPlus) return { grade: 'S+', color: '#fde047' };
  if (s >= GRADE_THRESHOLDS.S) return { grade: 'S', color: '#fbbf24' };
  if (s >= GRADE_THRESHOLDS.A) return { grade: 'A', color: '#38bdf8' };
  if (s >= GRADE_THRESHOLDS.B) return { grade: 'B', color: '#34d399' };
  if (s >= GRADE_THRESHOLDS.C) return { grade: 'C', color: '#cbd5e1' };
  return { grade: 'D', color: '#f87171' };
}

export function createScoreTracker() {
  return {
    relayHoldTicks: { blue: 0, red: 0 },
    brokenBridges: { blue: 0, red: 0 },
    rapidKills: { blue: 0, red: 0 },
    lastMobileKill: { blue: false, red: false },
    recentKills: { blue: [], red: [] },
    lowHqTicks: { blue: 0, red: 0 },
    underdogTicks: { blue: 0, red: 0 },
    combatKilledIds: { blue: new Set(), red: new Set() },
    envDeadIds: new Set(),
  };
}

export function cloneScoreTracker(t) {
  return {
    relayHoldTicks: { ...t.relayHoldTicks },
    brokenBridges: { ...t.brokenBridges },
    rapidKills: { ...t.rapidKills },
    lastMobileKill: { ...t.lastMobileKill },
    recentKills: { blue: [...t.recentKills.blue], red: [...t.recentKills.red] },
    lowHqTicks: { ...t.lowHqTicks },
    underdogTicks: { ...t.underdogTicks },
    combatKilledIds: { blue: new Set(t.combatKilledIds.blue), red: new Set(t.combatKilledIds.red) },
    envDeadIds: new Set(t.envDeadIds),
  };
}

export function snapshotForScoreTracker(engine) {
  const aliveMap = new Map();
  for (const u of engine.units) {
    aliveMap.set(u.id, u.alive);
  }
  const bridgeBroken = new Map((engine.map?.bridges || []).map((b) => [b.id, b.broken]));
  return { aliveMap, bridgeBroken };
}

export function updateScoreTracker(tracker, engine, prevState) {
  if (!tracker || !engine) return;

  // Normalized relay hold ticks (owning 1/2 relays = 0.5/tick; prevents multi-relay double saturation)
  const relays = engine.map?.relays || [];
  if (relays.length > 0) {
    let blueOwned = 0;
    let redOwned = 0;
    for (const r of relays) {
      if (r.owner === 'blue') blueOwned += 1;
      else if (r.owner === 'red') redOwned += 1;
    }
    tracker.relayHoldTicks.blue += blueOwned / relays.length;
    tracker.relayHoldTicks.red += redOwned / relays.length;
  }

  // Kill attribution using engine metadata (environment deaths never credit enemy!)
  if (prevState?.aliveMap) {
    for (const u of engine.units) {
      if (prevState.aliveMap.get(u.id) && !u.alive) {
        const killerTeam = u.killedByTeam;
        const cause = u.deathCause;
        if ((killerTeam === 'blue' || killerTeam === 'red') && killerTeam !== u.team && cause !== 'environment') {
          tracker.combatKilledIds[killerTeam].add(u.id);
          const remMobile = engine.units.filter((x) => x.team === u.team && !x.isHq && x.alive).length;
          if (!u.isHq && remMobile === 0) {
            tracker.lastMobileKill[killerTeam] = true;
          }
          const rk = tracker.recentKills[killerTeam];
          rk.push(engine.tick);
          while (rk.length > 0 && engine.tick - rk[0] > 100) {
            rk.shift();
          }
          if (rk.length >= 2) {
            tracker.rapidKills[killerTeam] += 1;
          }
        } else {
          tracker.envDeadIds.add(u.id);
        }
      }
    }
  }

  // Bridge destruction attribution using engine brokenBy metadata only
  if (prevState?.bridgeBroken) {
    for (const b of engine.map?.bridges || []) {
      if (!prevState.bridgeBroken.get(b.id) && b.broken) {
        if (b.brokenBy === 'blue' || b.brokenBy === 'red') {
          tracker.brokenBridges[b.brokenBy] += 1;
        }
      }
    }
  }

  // Resilience: low HQ (< 30%) survival duration OR outnumbered mobile cost (< 50%) survival
  for (const t of ['blue', 'red']) {
    const hq = engine.units.find((u) => u.team === t && u.isHq);
    if (hq?.alive && hq.maxHp > 0 && hq.hp / hq.maxHp < 0.3) {
      tracker.lowHqTicks[t] += 1;
    }
  }
  let blueAliveCost = 0;
  let redAliveCost = 0;
  for (const u of engine.units) {
    if (!u.alive || u.isHq) continue;
    if (u.team === 'blue') blueAliveCost += costOfUnit(u);
    else if (u.team === 'red') redAliveCost += costOfUnit(u);
  }
  if (blueAliveCost > 0 && redAliveCost > 0) {
    if (blueAliveCost / redAliveCost < 0.5) tracker.underdogTicks.blue += 1;
    else if (redAliveCost / blueAliveCost < 0.5) tracker.underdogTicks.red += 1;
  }
}

export function computeTeamScore(engine, team, tracker) {
  if (!tracker) {
    throw new TypeError('computeTeamScore requires a valid scoreTracker');
  }
  const enemyTeam = team === 'blue' ? 'red' : 'blue';
  const units = engine?.units || [];

  const ownHq = units.find((u) => u.team === team && u.isHq);
  const enemyHq = units.find((u) => u.team === enemyTeam && u.isHq);

  // 1. Outcome (max 25, guaranteed 5 pt loser baseline, 15 pt draw including null winner when finished)
  let outcome = 0;
  if (engine?.finished) {
    const isDraw = !engine.winner || engine.winner === 'draw';
    outcome = isDraw ? 15 : engine.winner === team ? 25 : 5;
  }

  // 2. Enemy HQ damage (max 25)
  const enemyHqDmgRatio = enemyHq && enemyHq.maxHp > 0 ? clamp((enemyHq.maxHp - enemyHq.hp) / enemyHq.maxHp, 0, 1) : 0;
  const hqDamage = Math.round(25 * enemyHqDmgRatio);

  // 3. Enemy mobile unit attrition (max 20) — reads UNIT_SPECS cost, excludes env deaths, weighted for underdog budget
  const enemyMobiles = units.filter((u) => u.team === enemyTeam && !u.isHq);
  const ownB = Math.max(15, engine?.budgets?.[team] || 100);
  const enemyB = Math.max(15, engine?.budgets?.[enemyTeam] || 100);
  const underdogMult = ownB < enemyB ? Math.min(1.25, enemyB / ownB) : 1.0;

  let combatElim = 0;
  if (enemyMobiles.length > 0) {
    const totalCost = enemyMobiles.reduce((s, u) => s + costOfUnit(u), 0) || 1;
    const deadCost = enemyMobiles
      .filter((u) => !u.alive && tracker.combatKilledIds[team].has(u.id))
      .reduce((s, u) => s + costOfUnit(u), 0);
    const totalHp = enemyMobiles.reduce((s, u) => s + (u.maxHp || 1), 0) || 1;
    const lostHp = enemyMobiles.reduce((s, u) => {
      if (u.alive) return s + Math.max(0, (u.maxHp || 0) - u.hp);
      return s + (tracker.combatKilledIds[team].has(u.id) ? u.maxHp || 0 : 0);
    }, 0);
    combatElim = Math.round(clamp(((deadCost / totalCost) * 14 + (lostHp / totalHp) * 6) * underdogMult, 0, 20));
  }

  // 4. Map & Relay control (max 15; relay requires 60s full normalized hold)
  const explored = typeof engine?.getExploredRatio === 'function' ? engine.getExploredRatio(team) : 0;
  const explorePts = Math.round(clamp(explored * 7, 0, 7));
  const relayPts = Math.round(clamp((tracker.relayHoldTicks[team] / (60 * TICK_RATE)) * 8, 0, 8));
  const mapControl = Math.min(15, explorePts + relayPts);

  // 5. Survival & Resilience (max 10; low-HQ or outnumbered persistence — never penalizes fast wins)
  const ownHqRatio = ownHq && ownHq.maxHp > 0 && ownHq.alive ? clamp(ownHq.hp / ownHq.maxHp, 0, 1) : 0;
  const ownMobiles = units.filter((u) => u.team === team && !u.isHq);
  const ownMobRatio =
    ownMobiles.length > 0
      ? ownMobiles.reduce((s, u) => s + (u.alive ? Math.max(0, u.hp) : 0), 0) /
        (ownMobiles.reduce((s, u) => s + (u.maxHp || 1), 0) || 1)
      : 0;
  const resilience = clamp(
    Math.max(
      tracker.lowHqTicks[team] / (30 * TICK_RATE),
      tracker.underdogTicks[team] / (45 * TICK_RATE)
    ),
    0,
    1
  );
  const survival = Math.round(clamp(ownHqRatio * 4 + ownMobRatio * 3 + resilience * 3, 0, 10));

  // 6. Tactical Bonus (max 5)
  const lastKillPts = tracker.lastMobileKill[team] ? 3 : 0;
  const rapidPts = Math.min(2, tracker.rapidKills[team] * 2);
  const bridgePts = Math.min(2, tracker.brokenBridges[team] * 2);
  const tacticalBonus = Math.min(5, lastKillPts + rapidPts + bridgePts);

  const total = Math.min(100, outcome + hqDamage + combatElim + mapControl + survival + tacticalBonus);
  const provisional = !engine?.finished;
  const gradeScore = provisional ? Math.round((total / 75) * 100) : total;
  const { grade, color } = getScoreGrade(gradeScore);

  const avgB = (ownB + enemyB) / 2;
  const efficiency = Number((total / Math.max(0.5, ownB / avgB)).toFixed(1));

  return {
    team,
    total,
    provisional,
    efficiency,
    grade,
    color,
    breakdown: {
      outcome,
      hqDamage,
      combatElim,
      mapControl,
      survival,
      tacticalBonus,
    },
  };
}

export function computeMatchScores(engine, tracker) {
  return {
    blue: computeTeamScore(engine, 'blue', tracker),
    red: computeTeamScore(engine, 'red', tracker),
  };
}
