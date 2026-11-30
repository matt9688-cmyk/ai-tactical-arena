import { TICK_RATE, UNIT_SPECS } from '../../v3/src/constants.js';
import { computeMatchScores, createScoreTracker, updateScoreTracker } from '../../v3/src/scoring.js';
import { GameEngineV31 } from '../engineV31.js';

export const RAPID_KILL_WINDOW_TICKS = 100;
export const MIN_HIGHLIGHT_TICKS = 50;
export const MAX_HIGHLIGHT_TICKS = 100;

export function clampHighlightSpan(startTick, endTick, focusTick, maxTotalTicks) {
  const bound = Math.max(0, maxTotalTicks);
  let s = Math.max(0, Math.min(bound, Math.floor(startTick)));
  let e = Math.max(s, Math.min(bound, Math.floor(endTick)));

  if (e - s > MAX_HIGHLIGHT_TICKS) {
    const f = Math.max(0, Math.min(bound, Math.floor(focusTick)));
    s = Math.max(0, Math.min(f - 65, bound - MAX_HIGHLIGHT_TICKS));
    e = Math.min(bound, s + MAX_HIGHLIGHT_TICKS);
  } else if (e - s < MIN_HIGHLIGHT_TICKS && bound >= MIN_HIGHLIGHT_TICKS) {
    const need = MIN_HIGHLIGHT_TICKS - (e - s);
    s = Math.max(0, s - Math.floor(need / 2));
    e = Math.min(bound, s + MIN_HIGHLIGHT_TICKS);
    s = Math.max(0, e - MIN_HIGHLIGHT_TICKS);
  }

  return { startTick: s, endTick: e };
}

export function analyzeReplay(replay) {
  const eng = GameEngineV31.fromReplay(replay);
  const commands = Array.isArray(replay.commands) ? replay.commands : [];
  let cmdIdx = 0;

  const events = [];
  const rawHighlights = [];
  const hpHistory = [];
  const scoreHistory = [];
  const scoreTracker = createScoreTracker();
  const recentKillsByTeam = { blue: [], red: [] };
  const seenWeatherIds = new Set();

  const snapshotTeamState = () => {
    const aliveMap = new Map();
    for (const u of eng.units) {
      aliveMap.set(u.id, u.alive);
    }
    const bridgeBroken = new Map(eng.map.bridges.map((b) => [b.id, b.broken]));
    const relayOwner = new Map(eng.map.relays.map((r) => [r.id, r.owner]));
    return { aliveMap, bridgeBroken, relayOwner };
  };

  const recordHpAndScores = () => {
    const bHq = eng.units.find((u) => u.team === 'blue' && u.isHq);
    const rHq = eng.units.find((u) => u.team === 'red' && u.isHq);
    const bArmy = eng.units
      .filter((u) => u.team === 'blue' && !u.isHq && u.alive)
      .reduce((s, u) => s + u.hp, 0);
    const rArmy = eng.units
      .filter((u) => u.team === 'red' && !u.isHq && u.alive)
      .reduce((s, u) => s + u.hp, 0);
    hpHistory.push({
      tick: eng.tick,
      blueHq: Math.round(bHq?.hp || 0),
      redHq: Math.round(rHq?.hp || 0),
      blueArmy: Math.round(bArmy),
      redArmy: Math.round(rArmy),
    });
    scoreHistory.push({
      tick: eng.tick,
      scores: computeMatchScores(eng, scoreTracker),
    });
  };

  const drainCommandsAtCurrentTick = () => {
    while (cmdIdx < commands.length && commands[cmdIdx].tick === eng.tick && !eng.finished) {
      eng.submitCommand(commands[cmdIdx].team, commands[cmdIdx].payload, false);
      cmdIdx++;
    }
  };

  recordHpAndScores();
  const targetMax = Math.max(0, replay.totalTicks || 0);

  while (!eng.finished && eng.tick < targetMax) {
    drainCommandsAtCurrentTick();
    if (eng.finished) {
      recordHpAndScores();
      break;
    }

    const prev = snapshotTeamState();
    eng.step();
    updateScoreTracker(scoreTracker, eng, prev);

    for (const u of eng.units) {
      if (prev.aliveMap.get(u.id) && !u.alive) {
        const remMobile = eng.units.filter((x) => x.team === u.team && !x.isHq && x.alive).length;
        const teamLabel = u.team === 'blue' ? '藍方' : '紅方';
        const sec = Number((eng.tick / TICK_RATE).toFixed(1));
        const killerTeam = u.killedByTeam;
        const isCombatKill =
          (killerTeam === 'blue' || killerTeam === 'red') && killerTeam !== u.team && u.deathCause !== 'environment';

        if (!u.isHq && remMobile === 0 && isCombatKill) {
          events.push({
            tick: eng.tick,
            sec,
            kind: 'last_mobile_kill',
            team: u.team,
            killedBy: killerTeam,
            text: `★ 關鍵擊殺！${teamLabel}最後一隻機動單位 ${u.id}(${UNIT_SPECS[u.type].shortZh}) 陣亡`,
          });
          rawHighlights.push({
            startTick: Math.max(0, eng.tick - 40),
            endTick: eng.tick + 45,
            focusTick: eng.tick,
            priority: 3,
            reason: `關鍵擊殺：${teamLabel}全軍覆沒`,
            focusX: u.x,
            focusY: u.y,
          });
        } else {
          events.push({
            tick: eng.tick,
            sec,
            kind: 'unit_kill',
            team: u.team,
            killedBy: isCombatKill ? killerTeam : null,
            cause: u.deathCause || (isCombatKill ? 'combat' : 'environment'),
            text: `${teamLabel} ${u.id}(${UNIT_SPECS[u.type].shortZh}) 被擊毀`,
          });
          if (isCombatKill) {
            const rk = recentKillsByTeam[killerTeam];
            rk.push({ tick: eng.tick, x: u.x, y: u.y });
            while (rk.length > 0 && eng.tick - rk[0].tick > RAPID_KILL_WINDOW_TICKS) {
              rk.shift();
            }
            if (rk.length >= 2) {
              const span = clampHighlightSpan(rk[0].tick - 15, eng.tick + 25, eng.tick, targetMax);
              const killerLabel = killerTeam === 'blue' ? '藍方' : '紅方';
              rawHighlights.push({
                startTick: span.startTick,
                endTick: span.endTick,
                focusTick: eng.tick,
                priority: 2,
                reason: `${killerLabel}短時間連殺 (${rk.length} 擊毀)`,
                focusX: u.x,
                focusY: u.y,
              });
            }
          }
        }
      }
    }

    for (const b of eng.map.bridges) {
      if (!prev.bridgeBroken.get(b.id) && b.broken) {
        events.push({
          tick: eng.tick,
          sec: Number((eng.tick / TICK_RATE).toFixed(1)),
          kind: 'bridge_broken',
          brokenBy: b.brokenBy || null,
          text: `💥 ${b.nameZh}(${b.grid}) 被轟斷！`,
        });
        rawHighlights.push({
          startTick: Math.max(0, eng.tick - 30),
          endTick: eng.tick + 40,
          focusTick: eng.tick,
          priority: 2,
          reason: `戰略斷橋：${b.nameZh}`,
          focusX: b.x,
          focusY: b.y,
        });
      }
    }

    for (const r of eng.map.relays) {
      if (prev.relayOwner.get(r.id) !== r.owner && r.owner) {
        events.push({
          tick: eng.tick,
          sec: Number((eng.tick / TICK_RATE).toFixed(1)),
          kind: 'relay_captured',
          team: r.owner,
          text: `🚩 ${r.owner === 'blue' ? '藍方' : '紅方'}佔領 ${r.nameZh}(${r.grid})`,
        });
      }
    }

    for (const w of eng.activeWeather) {
      if (!seenWeatherIds.has(w.id)) {
        seenWeatherIds.add(w.id);
        events.push({
          tick: eng.tick,
          sec: Number((eng.tick / TICK_RATE).toFixed(1)),
          kind: 'weather',
          text: `⚠ 天候：${w.nameZh} [${w.zoneLabel}]`,
        });
      }
    }

    if (eng.tick % TICK_RATE === 0 || eng.finished) {
      recordHpAndScores();
    }
  }

  // Drain terminal commands at targetMax (e.g. forfeit recorded at the final tick)
  drainCommandsAtCurrentTick();
  if (eng.finished) {
    events.push({
      tick: eng.tick,
      sec: Number((eng.tick / TICK_RATE).toFixed(1)),
      kind: 'match_end',
      text: `🏁 ${eng.winReason}`,
    });
  }

  if (scoreHistory.length === 0 || scoreHistory[scoreHistory.length - 1].tick !== eng.tick || eng.finished) {
    recordHpAndScores();
  }
  const finalScores = computeMatchScores(eng, scoreTracker);

  if (eng.tick > 60) {
    rawHighlights.push({
      startTick: Math.max(0, eng.tick - 60),
      endTick: eng.tick,
      focusTick: eng.tick,
      priority: 2,
      reason: '終局結算時刻',
      focusX: 8,
      focusY: 5,
    });
  }

  const clampedRaw = rawHighlights
    .map((h) => {
      const span = clampHighlightSpan(h.startTick, h.endTick, h.focusTick ?? h.endTick, eng.tick);
      return { ...h, startTick: span.startTick, endTick: span.endTick };
    })
    .sort((a, b) => a.startTick - b.startTick || b.priority - a.priority);

  const highlights = [];
  for (const h of clampedRaw) {
    const last = highlights[highlights.length - 1];
    if (last && h.startTick <= last.endTick + 10) {
      const combinedEnd = Math.max(last.endTick, h.endTick);
      if (combinedEnd - last.startTick <= MAX_HIGHLIGHT_TICKS) {
        last.endTick = combinedEnd;
        if (h.priority >= last.priority) {
          last.priority = h.priority;
          last.reason = h.reason;
          last.focusX = h.focusX;
          last.focusY = h.focusY;
          last.focusTick = h.focusTick;
        }
      } else if (h.priority > last.priority) {
        last.endTick = Math.max(last.startTick, h.startTick - 1);
        highlights.push({ ...h });
      } else {
        last.endTick = Math.min(combinedEnd, last.startTick + MAX_HIGHLIGHT_TICKS);
      }
    } else {
      highlights.push({ ...h });
    }
  }

  for (const h of highlights) {
    h.startTick = Math.max(0, Math.min(eng.tick, h.startTick));
    h.endTick = Math.max(h.startTick, Math.min(eng.tick, h.endTick));
    if (h.endTick - h.startTick > MAX_HIGHLIGHT_TICKS) {
      h.endTick = h.startTick + MAX_HIGHLIGHT_TICKS;
    }
  }

  const getHighlightAt = (tick) => {
    for (const h of highlights) {
      if (tick >= h.startTick && tick <= h.endTick) {
        return { active: true, reason: h.reason, focusX: h.focusX, focusY: h.focusY, priority: h.priority };
      }
    }
    return { active: false, reason: '', focusX: 8, focusY: 5, priority: 0 };
  };

  const getBestHighlightTick = () => {
    if (highlights.length === 0) return Math.floor(eng.tick * 0.35);
    const best = highlights.slice().sort((a, b) => b.priority - a.priority || a.startTick - b.startTick)[0];
    return Math.max(0, Math.floor((best.startTick + best.endTick) / 2) - 40);
  };

  const getScoreAt = (tick) => {
    for (let i = scoreHistory.length - 1; i >= 0; i--) {
      if (scoreHistory[i].tick <= tick) return scoreHistory[i].scores;
    }
    return scoreHistory[0]?.scores || finalScores;
  };

  return {
    totalTicks: eng.tick,
    winner: eng.winner,
    winReason: eng.winReason,
    events,
    highlights,
    hpHistory,
    scoreHistory,
    finalScores,
    getScoreAt,
    getHighlightAt,
    getBestHighlightTick,
  };
}
