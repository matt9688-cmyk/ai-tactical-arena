import {
  MAX_MOBILE_UNITS,
  colRowToGrid,
  dist,
  gridToCenter,
} from './constants.js';
import { MAPS } from './maps.js';

export function getDefaultPreMatch(mapId, team, budget, level = 2) {
  const mapDef = MAPS[mapId] || MAPS.fortress;
  const slots = mapDef.slots[team];
  const roster = [];
  let rem = budget;

  if (level >= 2 && rem >= 35) {
    roster.push('heavy');
    rem -= 35;
  }
  if (rem >= 35 && (level === 3 || rem >= 85)) {
    roster.push('heavy');
    rem -= 35;
  }
  if (rem >= 20) {
    roster.push('dog');
    rem -= 20;
  }
  if (rem >= 15) {
    roster.push('repair');
    rem -= 15;
  }
  if (rem >= 15) {
    roster.push('drone');
    rem -= 15;
  }
  while (roster.length < MAX_MOBILE_UNITS && rem >= 15) {
    if (rem >= 20 && roster.filter((t) => t === 'dog').length < 2) {
      roster.push('dog');
      rem -= 20;
    } else {
      roster.push('drone');
      rem -= 15;
    }
  }

  const relayGrid = mapDef.relays[team === 'blue' ? 0 : mapDef.relays.length - 1].grid;

  const units = roster.map((type, idx) => {
    let targetGrid = slots[idx % slots.length].grid;
    let stance = 'skirmish';
    let focus = 'nearest';
    let retreatHp = 25;

    if (type === 'heavy') {
      targetGrid = level >= 2 ? slots[0].grid : relayGrid;
      stance = level >= 3 ? 'hold' : 'advance';
      focus = 'heavy';
      retreatHp = 20;
    } else if (type === 'dog') {
      targetGrid = relayGrid;
      stance = 'advance';
      focus = 'support';
      retreatHp = 25;
    } else if (type === 'drone') {
      targetGrid = mapDef.relays[0].grid;
      stance = 'skirmish';
      focus = 'support';
      retreatHp = 20;
    } else if (type === 'repair') {
      targetGrid = slots[0].grid;
      stance = 'evade';
      focus = 'heavy';
      retreatHp = 35;
    }

    return {
      type,
      target_grid: targetGrid,
      stance,
      focus,
      retreat_hp: retreatHp,
    };
  });

  return {
    hq: {
      mode: level >= 3 ? 'radar_pulse' : 'focus_fire',
      radar_grid: relayGrid,
    },
    units,
    thought: `PC 指揮官 Lv.${level} 戰前部陣完成（預算 ${budget} 點）`,
  };
}

export function decidePcCommand(engine, team, level = 2) {
  const units = engine.units.filter((u) => u.alive && !u.isHq && u.team === team);
  if (units.length === 0) return null;

  const enemyTeam = team === 'blue' ? 'red' : 'blue';
  const enemyHq = engine.units.find((u) => u.team === enemyTeam && u.isHq);
  const myHq = engine.units.find((u) => u.team === team && u.isHq);
  const visibleEnemies = engine.units.filter(
    (u) => u.alive && u.team === enemyTeam && engine.isCellRevealed(team, u.x, u.y)
  );

  // Pick unowned/contested relay
  const relays = engine.map.relays;
  const targetRelay =
    relays.find((r) => r.owner !== team) || relays[0];

  const brokenBridge = engine.map.bridges.find((b) => b.broken);
  const intactBridge = engine.map.bridges.find((b) => !b.broken);

  const rainActive = engine.activeWeather.find((w) => w.type === 'rain');
  const staticActive = engine.activeWeather.find((w) => w.type === 'static');
  const lastStand = Boolean(myHq && myHq.hp / myHq.maxHp < 0.4);

  const commands = [];
  const notes = [];
  if (lastStand) {
    notes.push('主營低於40%，全軍外出鎖敵決戰！');
  }

  for (const u of units) {
    let targetGrid = u.targetGrid;
    let stance = u.stance;
    let focus = u.focus;
    let retreatHp = u.retreatHp;

    if (lastStand && u.type !== 'repair') {
      const closestEnemy = visibleEnemies
        .slice()
        .sort((a, b) => dist(u.x, u.y, a.x, a.y) - dist(u.x, u.y, b.x, b.y))[0];
      targetGrid = closestEnemy
        ? colRowToGrid(closestEnemy.x, closestEnemy.y)
        : targetRelay.owner !== team
        ? targetRelay.grid
        : enemyHq
        ? colRowToGrid(enemyHq.x, enemyHq.y)
        : targetRelay.grid;
      stance = 'advance';
      focus = closestEnemy ? 'low_hp' : 'hq';
      retreatHp = 0;
    } else if (level === 1) {
      // Lv.1: Straightforward push toward relay or enemy HQ
      targetGrid = engine.tick > 900 && enemyHq ? colRowToGrid(enemyHq.x, enemyHq.y) : targetRelay.grid;
      stance = u.type === 'repair' ? 'evade' : 'advance';
      focus = 'nearest';
      retreatHp = 15;
    } else if (level === 2) {
      // Lv.2: Captures relays, retreats injured units, focuses low HP
      if (u.type === 'drone') {
        targetGrid = visibleEnemies.length === 0 && enemyHq ? colRowToGrid(enemyHq.x, enemyHq.y) : targetRelay.grid;
        stance = 'skirmish';
        focus = 'support';
      } else if (u.type === 'repair') {
        targetGrid = brokenBridge ? brokenBridge.grid : targetRelay.grid;
        focus = brokenBridge ? 'bridge' : 'heavy';
        stance = 'evade';
      } else if (u.type === 'dog') {
        targetGrid = targetRelay.grid;
        stance = 'advance';
        focus = 'low_hp';
      } else {
        targetGrid = targetRelay.owner === team && enemyHq ? colRowToGrid(enemyHq.x, enemyHq.y) : targetRelay.grid;
        stance = 'advance';
        focus = 'low_hp';
      }
      retreatHp = 28;
    } else {
      // Lv.3: Reads terrain, weather, bridge status & counter-targets
      const inRain = rainActive && engine._isPointInWeather(u.x, u.y, rainActive);
      const inStatic = staticActive && engine._isPointInWeather(u.x, u.y, staticActive);

      if (u.type === 'repair') {
        if (brokenBridge) {
          targetGrid = brokenBridge.grid;
          focus = 'bridge';
          notes.push(`工蜂 ${u.id} 前往修復 ${brokenBridge.grid}`);
        } else {
          const hurtHeavy = units.find((a) => a.type === 'heavy' && a.hp < a.maxHp * 0.85);
          targetGrid = hurtHeavy ? colRowToGrid(hurtHeavy.x, hurtHeavy.y) : targetRelay.grid;
          focus = myHq && myHq.hp < 700 ? 'hq' : 'heavy';
        }
        stance = 'evade';
        retreatHp = 35;
      } else if (u.type === 'drone') {
        // Scout unrevealed areas or harass enemy repair
        const enemyRepair = visibleEnemies.find((e) => e.type === 'repair');
        if (enemyRepair) {
          targetGrid = colRowToGrid(enemyRepair.x, enemyRepair.y);
          focus = 'support';
          stance = 'skirmish';
        } else {
          targetGrid = enemyHq && engine.getExploredRatio(team) < 0.72 ? colRowToGrid(enemyHq.x, enemyHq.y) : targetRelay.grid;
          stance = inStatic ? 'evade' : 'skirmish';
          focus = 'support';
        }
        retreatHp = 25;
      } else if (u.type === 'heavy') {
        if (inRain || inStatic) {
          stance = 'evade';
          const safeSlot = engine.map.slots[team][0].grid;
          targetGrid = safeSlot;
          notes.push(`重裝 ${u.id} 避開惡劣天氣區`);
        } else if (
          intactBridge &&
          targetRelay.owner === team &&
          visibleEnemies.length > 0 &&
          dist(u.x, u.y, intactBridge.x, intactBridge.y) < 3.0
        ) {
          targetGrid = intactBridge.grid;
          focus = 'bridge';
          stance = 'hold';
          notes.push(`重裝 ${u.id} 執行斷橋封鎖 ${intactBridge.grid}`);
        } else {
          targetGrid = targetRelay.owner === team && enemyHq ? colRowToGrid(enemyHq.x, enemyHq.y) : targetRelay.grid;
          stance = visibleEnemies.length > 0 ? 'skirmish' : 'advance';
          focus = staticActive ? 'heavy' : 'low_hp';
        }
        retreatHp = 25;
      } else {
        // dog
        const enemySupport = visibleEnemies.find((e) => e.type === 'repair' || e.type === 'drone');
        if (targetRelay.owner !== team) {
          targetGrid = targetRelay.grid;
          stance = 'advance';
          focus = 'support';
        } else if (enemySupport) {
          targetGrid = colRowToGrid(enemySupport.x, enemySupport.y);
          stance = 'advance';
          focus = 'support';
        } else {
          targetGrid = enemyHq ? colRowToGrid(enemyHq.x, enemyHq.y) : targetRelay.grid;
          stance = 'skirmish';
          focus = 'low_hp';
        }
        retreatHp = 28;
      }
    }

    commands.push({
      id: u.id,
      target_grid: targetGrid,
      stance,
      focus,
      retreat_hp: retreatHp,
    });
  }

  let hqMode = 'focus_fire';
  let radarGrid = targetRelay.grid;
  if (level >= 3) {
    if (myHq && myHq.hp < myHq.maxHp * 0.7 && visibleEnemies.some((e) => dist(e.x, e.y, myHq.x, myHq.y) <= 3.2)) {
      hqMode = 'focus_fire';
    } else if (engine.getExploredRatio(team) < 0.75) {
      hqMode = 'radar_pulse';
      radarGrid = targetRelay.grid;
    } else {
      hqMode = 'repair_aura';
    }
  }

  const thought =
    notes.length > 0
      ? `Lv.${level}: ${notes.join('；')}`
      : `Lv.${level}: 目標鎖定 ${targetRelay.grid}，動態調整陣型與集火優先級`;

  return {
    thought,
    hq: { mode: hqMode, radar_grid: radarGrid },
    units: commands,
  };
}
