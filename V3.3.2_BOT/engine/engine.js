import {
  BRIDGE_MAX_HP,
  BRIDGE_REPAIR_SEC,
  COLS,
  COMBAT_LOCK_SEC,
  DT,
  FOCUSES,
  FOG_H,
  FOG_SUB,
  FOG_W,
  HQ_MODES,
  MAX_MOBILE_UNITS,
  MAX_TICKS,
  MOBILE_TYPES,
  PEACE_LOCK_SEC,
  PRE_CAPTURE_LEAD_SEC,
  RELAY_CAPTURE_SEC,
  RELAY_RADIUS,
  RELAY_STRIKE_DAMAGE,
  RELAY_STRIKE_INTERVAL_SEC,
  ROWS,
  STANCES,
  TERRAIN_TYPES,
  TICK_RATE,
  UNIT_SPECS,
  WEATHER_META,
  clamp,
  colRowToGrid,
  dist,
  gridToCenter,
  gridToColRow,
  worldToColRow,
} from './constants.js';
import { MAPS, createMapInstance } from './maps.js';

export function mulberry32(seed) {
  let a = (seed >>> 0) || 1;
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function normalizeGridTarget(map, team, target) {
  if (!target || typeof target !== 'string') return null;
  const trimmed = target.trim().toUpperCase();
  const slot = map.slots[team].find((s) => s.id === trimmed);
  if (slot) return slot.grid;
  if (gridToColRow(trimmed)) return trimmed;
  return null;
}

export class GameEngine {
  constructor(config = {}) {
    this.configureMatch(config);
  }

  configureMatch(config = {}) {
    this.mapId = MAPS[config.mapId] ? config.mapId : 'fortress';
    this.seed = Number.isFinite(config.seed) ? Math.floor(config.seed) : 20261125;
    this.rng = mulberry32(this.seed);
    this.map = createMapInstance(this.mapId);

    const defBudgets = this.map.defaultBudgets;
    this.budgets = {
      blue: Number.isFinite(config.budgets?.blue) ? Math.max(15, Math.floor(config.budgets.blue)) : defBudgets.blue,
      red: Number.isFinite(config.budgets?.red) ? Math.max(15, Math.floor(config.budgets.red)) : defBudgets.red,
    };

    this.preMatch = {
      blue: this._normalizePreMatch('blue', config.preMatch?.blue),
      red: this._normalizePreMatch('red', config.preMatch?.red),
    };

    this.tick = 0;
    for (const br of this.map.bridges) {
      br.brokenBy = null;
      br.brokenById = null;
    }
    this.finished = false;
    this.winner = null;
    this.winReason = '';

    this.fog = {
      blue: new Uint8Array(FOG_W * FOG_H),
      red: new Uint8Array(FOG_W * FOG_H),
    };

    this.units = [];
    this.hqState = {
      blue: { mode: 'focus_fire', radarGrid: this.map.hqs.blue },
      red: { mode: 'focus_fire', radarGrid: this.map.hqs.red },
    };

    this.lockRemaining = { blue: 0, red: 0 };
    this.inCombat = { blue: false, red: false };
    this.combatExpireTick = { blue: -999, red: -999 };
    this.preCaptureSentForLock = { blue: false, red: false };
    this.preCaptureReady = { blue: false, red: false };

    this.activeWeather = [];
    this.nextWeatherTick = 24 * TICK_RATE;
    this.weatherCounter = 0;
    this.eventLog = [];
    this.fx = [];
    this.wrecks = [];

    this.replayCommands = [];

    this._spawnTeam('blue');
    this._spawnTeam('red');
    this._revealStaticVision();
  }

  _normalizePreMatch(team, raw) {
    const budget = this.budgets[team];
    const defaultSlots = this.map.slots[team];
    const fallbackRoster = this._buildDefaultRoster(budget);

    if (!raw || !Array.isArray(raw.units) || raw.units.length === 0) {
      return {
        hq: {
          mode: 'focus_fire',
          radar_grid: this.map.hqs[team],
        },
        units: fallbackRoster.map((type, idx) => ({
          type,
          target_grid: defaultSlots[idx % defaultSlots.length].grid,
          stance: type === 'heavy' ? 'advance' : type === 'repair' ? 'evade' : 'skirmish',
          focus: type === 'repair' ? 'support' : 'nearest',
          retreat_hp: type === 'drone' ? 20 : 25,
        })),
        thought: '預設標準開局配置',
      };
    }

    let spent = 0;
    const accepted = [];
    for (const item of raw.units) {
      if (accepted.length >= MAX_MOBILE_UNITS) break;
      const type = MOBILE_TYPES.includes(item?.type) ? item.type : null;
      if (!type) continue;
      const cost = UNIT_SPECS[type].cost;
      if (spent + cost > budget) continue;
      spent += cost;

      const resolvedGrid =
        normalizeGridTarget(this.map, team, item.target_grid) ||
        defaultSlots[accepted.length % defaultSlots.length].grid;
      const stance = STANCES.includes(item.stance) ? item.stance : 'skirmish';
      const focus = FOCUSES.includes(item.focus) ? item.focus : 'nearest';
      const retreatHp = clamp(Number.isFinite(item.retreat_hp) ? item.retreat_hp : 25, 0, 70);

      accepted.push({
        type,
        target_grid: resolvedGrid,
        stance,
        focus,
        retreat_hp: retreatHp,
      });
    }

    if (accepted.length === 0) {
      return this._normalizePreMatch(team, null);
    }

    const hqMode = HQ_MODES.includes(raw.hq?.mode) ? raw.hq.mode : 'focus_fire';
    const radarGrid = normalizeGridTarget(this.map, team, raw.hq?.radar_grid) || this.map.hqs[team];

    return {
      hq: { mode: hqMode, radar_grid: radarGrid },
      units: accepted,
      thought: typeof raw.thought === 'string' ? raw.thought.slice(0, 300) : '',
    };
  }

  _buildDefaultRoster(budget) {
    const roster = [];
    let rem = budget;
    if (rem >= 35) {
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
    return roster;
  }

  _spawnTeam(team) {
    const hqGrid = this.map.hqs[team];
    const hqPos = gridToCenter(hqGrid);
    const prefix = team === 'blue' ? 'B' : 'R';
    const cfg = this.preMatch[team];

    this.hqState[team] = {
      mode: cfg.hq.mode,
      radarGrid: cfg.hq.radar_grid,
    };

    const hqSpec = UNIT_SPECS.hq;
    this.units.push({
      id: `${prefix}0`,
      team,
      type: 'hq',
      isHq: true,
      x: hqPos.x,
      y: hqPos.y,
      hp: hqSpec.maxHp,
      maxHp: hqSpec.maxHp,
      cost: 0,
      targetGrid: hqGrid,
      stance: 'hold',
      focus: 'nearest',
      retreatHp: 0,
      alive: true,
      attackCooldown: 0,
      lastAttackTick: -999,
      lastDamageTick: -999,
      vx: 0,
      vy: 0,
      heading: team === 'blue' ? -Math.PI / 2 : Math.PI / 2,
      turretAngle: team === 'blue' ? -Math.PI / 2 : Math.PI / 2,
      animPhase: 0,
      shieldBroken: false,
      killedByTeam: null,
      killedById: null,
      deathCause: null,
    });

    const n = cfg.units.length;
    cfg.units.forEach((uCfg, idx) => {
      const angle = (idx / Math.max(1, n)) * Math.PI * 2;
      const offsetR = 0.28;
      let sx = clamp(hqPos.x + Math.cos(angle) * offsetR, 0.25, COLS - 0.25);
      let sy = clamp(hqPos.y + Math.sin(angle) * offsetR, 0.25, ROWS - 0.25);
      const cell = this._cellAt(sx, sy);
      if (cell.terrain === 'mountain' && UNIT_SPECS[uCfg.type].domain === 'ground') {
        sx = hqPos.x;
        sy = hqPos.y;
      }
      const spec = UNIT_SPECS[uCfg.type];
      this.units.push({
        id: `${prefix}${idx + 1}`,
        team,
        type: uCfg.type,
        isHq: false,
        x: sx,
        y: sy,
        hp: spec.maxHp,
        maxHp: spec.maxHp,
        cost: spec.cost,
        targetGrid: uCfg.target_grid,
        stance: uCfg.stance,
        focus: uCfg.focus,
        retreatHp: uCfg.retreat_hp,
        retreating: false,
        alive: true,
        attackCooldown: 0,
        lastAttackTick: -999,
        lastDamageTick: -999,
        vx: 0,
        vy: 0,
        heading: team === 'blue' ? -Math.PI / 2 : Math.PI / 2,
        turretAngle: team === 'blue' ? -Math.PI / 2 : Math.PI / 2,
        animPhase: idx * 0.9,
        shieldBroken: false,
        killedByTeam: null,
        killedById: null,
        deathCause: null,
      });
    });
  }

  _cellAt(x, y) {
    const cr = worldToColRow(x, y);
    return this.map.grid[cr.r][cr.c];
  }

  _bridgeAtCell(c, r) {
    return this.map.bridges.find((b) => b.c === c && b.r === r) || null;
  }

  _isWalkableFor(unit, c, r) {
    if (c < 0 || c >= COLS || r < 0 || r >= ROWS) return false;
    const cell = this.map.grid[r][c];
    const domain = UNIT_SPECS[unit.type].domain;
    if (domain === 'air') return true;
    if (domain === 'hover') {
      return cell.terrain !== 'plain' ? cell.terrain !== 'mountain' || true : true;
    }
    if (cell.terrain === 'mountain') return false;
    if (cell.terrain === 'bridge') {
      const br = this._bridgeAtCell(c, r);
      if (br && br.broken) return false;
    }
    return true;
  }

  _isPointInWeather(x, y, w) {
    if (w.type === 'sandstorm') return true;
    return x >= w.c0 && x <= w.c1 + 1 && y >= w.r0 && y <= w.r1 + 1;
  }

  _activeEffectsAt(x, y) {
    let rain = false;
    let staticStorm = false;
    let sandstorm = false;
    for (const w of this.activeWeather) {
      if (!this._isPointInWeather(x, y, w)) continue;
      if (w.type === 'rain') rain = true;
      else if (w.type === 'static') staticStorm = true;
      else if (w.type === 'sandstorm') sandstorm = true;
    }
    return { rain, staticStorm, sandstorm };
  }

  _effectiveVision(unit) {
    const spec = UNIT_SPECS[unit.type];
    const cell = this._cellAt(unit.x, unit.y);
    const tMeta = TERRAIN_TYPES[cell.terrain] || TERRAIN_TYPES.plain;
    const wx = this._activeEffectsAt(unit.x, unit.y);
    let vis = spec.vision * tMeta.visionMult;
    if (wx.sandstorm) vis *= 0.5;
    return Math.max(1.2, vis);
  }

  _effectiveRange(unit) {
    const spec = UNIT_SPECS[unit.type];
    if (!spec.range) return 0;
    const cell = this._cellAt(unit.x, unit.y);
    const tMeta = TERRAIN_TYPES[cell.terrain] || TERRAIN_TYPES.plain;
    const wx = this._activeEffectsAt(unit.x, unit.y);
    let r = spec.range * tMeta.rangeMult;
    if (wx.sandstorm && !unit.isHq && spec.range > 1.8) r *= 0.8;
    return r;
  }

  _revealCircle(team, wx, wy, radius) {
    const fogArr = this.fog[team];
    const minFc = Math.max(0, Math.floor((wx - radius) * FOG_SUB));
    const maxFc = Math.min(FOG_W - 1, Math.floor((wx + radius) * FOG_SUB));
    const minFr = Math.max(0, Math.floor((wy - radius) * FOG_SUB));
    const maxFr = Math.min(FOG_H - 1, Math.floor((wy + radius) * FOG_SUB));
    const r2 = radius * radius;
    for (let fr = minFr; fr <= maxFr; fr++) {
      const cy = (fr + 0.5) / FOG_SUB;
      const dy = cy - wy;
      for (let fc = minFc; fc <= maxFc; fc++) {
        const cx = (fc + 0.5) / FOG_SUB;
        const dx = cx - wx;
        if (dx * dx + dy * dy <= r2) {
          fogArr[fr * FOG_W + fc] = 1;
        }
      }
    }
  }

  _revealStaticVision() {
    for (const u of this.units) {
      if (!u.alive) continue;
      this._revealCircle(u.team, u.x, u.y, this._effectiveVision(u));
    }
    for (const team of ['blue', 'red']) {
      if (this.hqState[team].mode === 'radar_pulse') {
        const p = gridToCenter(this.hqState[team].radarGrid);
        if (p) this._revealCircle(team, p.x, p.y, 2.8);
      }
    }
  }

  isCellRevealed(team, wx, wy) {
    const fc = clamp(Math.floor(wx * FOG_SUB), 0, FOG_W - 1);
    const fr = clamp(Math.floor(wy * FOG_SUB), 0, FOG_H - 1);
    return this.fog[team][fr * FOG_W + fc] === 1;
  }

  getExploredRatio(team) {
    const arr = this.fog[team];
    let count = 0;
    for (let i = 0; i < arr.length; i++) count += arr[i];
    return count / arr.length;
  }

  _findEnemyVisible(team) {
    const enemyTeam = team === 'blue' ? 'red' : 'blue';
    const enemies = this.units.filter((u) => u.alive && u.team === enemyTeam);
    return enemies.filter((e) => this.isCellRevealed(team, e.x, e.y));
  }

  _canSeeEnemyLive(team) {
    const friendlies = this.units.filter((u) => u.alive && u.team === team);
    const enemies = this.units.filter((u) => u.alive && u.team !== team);
    for (const f of friendlies) {
      const vis = this._effectiveVision(f);
      for (const e of enemies) {
        if (dist(f.x, f.y, e.x, e.y) <= vis) return true;
      }
    }
    return false;
  }

  _updateWeather() {
    for (let i = this.activeWeather.length - 1; i >= 0; i--) {
      if (this.tick >= this.activeWeather[i].endTick) {
        this.activeWeather.splice(i, 1);
      }
    }

    if (this.tick >= this.nextWeatherTick && !this.finished) {
      this._triggerRandomWeather();
      const intervalSec = 30 + Math.floor(this.rng() * 11);
      this.nextWeatherTick = this.tick + intervalSec * TICK_RATE;
    }

    // Apply rain corrosion DoT
    for (const u of this.units) {
      if (!u.alive || u.isHq) continue;
      const wx = this._activeEffectsAt(u.x, u.y);
      if (wx.rain) {
        u.hp = Math.max(1, u.hp - 4 * DT);
      }
    }
  }

  _triggerRandomWeather() {
    const pool = ['rain', 'static', 'sandstorm', 'refog'];
    const type = pool[Math.floor(this.rng() * pool.length)];
    this.spawnWeatherEvent(type);
  }

  spawnWeatherEvent(type, customBounds = null) {
    const meta = WEATHER_META[type];
    if (!meta) return null;
    this.weatherCounter += 1;

    let c0 = 0;
    let r0 = 0;
    let c1 = COLS - 1;
    let r1 = ROWS - 1;

    if (type === 'rain') {
      c0 = customBounds?.c0 ?? Math.floor(this.rng() * (COLS - 4));
      r0 = customBounds?.r0 ?? Math.floor(this.rng() * (ROWS - 3));
      c1 = Math.min(COLS - 1, c0 + 4);
      r1 = Math.min(ROWS - 1, r0 + 3);
    } else if (type === 'static') {
      c0 = customBounds?.c0 ?? Math.floor(this.rng() * (COLS - 6));
      r0 = customBounds?.r0 ?? Math.floor(this.rng() * (ROWS - 4));
      c1 = Math.min(COLS - 1, c0 + 6);
      r1 = Math.min(ROWS - 1, r0 + 4);
    } else if (type === 'refog') {
      c0 = customBounds?.c0 ?? 4 + Math.floor(this.rng() * 3);
      r0 = customBounds?.r0 ?? 2 + Math.floor(this.rng() * 3);
      c1 = Math.min(COLS - 1, c0 + 5);
      r1 = Math.min(ROWS - 1, r0 + 4);
      this._applyRefog(c0, r0, c1, r1);
    }

    const ev = {
      id: `W${this.weatherCounter}`,
      type,
      nameZh: meta.nameZh,
      summaryZh: meta.summaryZh,
      c0,
      r0,
      c1,
      r1,
      zoneLabel: type === 'sandstorm' ? '全圖 A1-P10' : `${colRowToGrid(c0, r0)}-${colRowToGrid(c1, r1)}`,
      startTick: this.tick,
      endTick: this.tick + meta.duration * TICK_RATE,
    };

    // Replace existing same type to keep HUD readable
    this.activeWeather = this.activeWeather.filter((w) => w.type !== type);
    this.activeWeather.push(ev);

    this.eventLog.unshift({
      tick: this.tick,
      sec: Math.round(this.tick / TICK_RATE),
      text: `${ev.nameZh} (${ev.zoneLabel}): ${ev.summaryZh}`,
    });
    if (this.eventLog.length > 24) this.eventLog.length = 24;
    return ev;
  }

  _applyRefog(c0, r0, c1, r1) {
    const fc0 = c0 * FOG_SUB;
    const fc1 = (c1 + 1) * FOG_SUB - 1;
    const fr0 = r0 * FOG_SUB;
    const fr1 = (r1 + 1) * FOG_SUB - 1;
    for (const team of ['blue', 'red']) {
      const arr = this.fog[team];
      for (let fr = fr0; fr <= fr1; fr++) {
        for (let fc = fc0; fc <= fc1; fc++) {
          arr[fr * FOG_W + fc] = 0;
        }
      }
    }
  }

  _findPathNextStep(unit, destX, destY) {
    const start = worldToColRow(unit.x, unit.y);
    const goal = worldToColRow(destX, destY);
    if (start.c === goal.c && start.r === goal.r) {
      return { x: destX, y: destY };
    }

    if (UNIT_SPECS[unit.type].domain === 'air') {
      return { x: destX, y: destY };
    }

    const size = COLS * ROWS;
    const gScore = new Float64Array(size).fill(Infinity);
    const fScore = new Float64Array(size).fill(Infinity);
    const cameFrom = new Int16Array(size).fill(-1);
    const closed = new Uint8Array(size);
    const open = [];

    const startIdx = start.r * COLS + start.c;
    const goalIdx = goal.r * COLS + goal.c;
    gScore[startIdx] = 0;
    fScore[startIdx] = Math.abs(goal.c - start.c) + Math.abs(goal.r - start.r);
    open.push(startIdx);

    const dirs = [
      [1, 0, 1],
      [-1, 0, 1],
      [0, 1, 1],
      [0, -1, 1],
      [1, 1, 1.414],
      [-1, 1, 1.414],
      [1, -1, 1.414],
      [-1, -1, 1.414],
    ];

    let bestFallback = startIdx;
    let bestH = Infinity;

    while (open.length > 0) {
      let bestPos = 0;
      for (let i = 1; i < open.length; i++) {
        if (fScore[open[i]] < fScore[open[bestPos]]) bestPos = i;
      }
      const current = open[bestPos];
      open.splice(bestPos, 1);

      if (current === goalIdx) {
        bestFallback = current;
        break;
      }
      closed[current] = 1;

      const cc = current % COLS;
      const cr = Math.floor(current / COLS);
      const ch = Math.hypot(goal.c - cc, goal.r - cr);
      if (ch < bestH) {
        bestH = ch;
        bestFallback = current;
      }

      for (const [dc, dr, baseCost] of dirs) {
        const nc = cc + dc;
        const nr = cr + dr;
        if (nc < 0 || nc >= COLS || nr < 0 || nr >= ROWS) continue;
        const nIdx = nr * COLS + nc;
        if (closed[nIdx]) continue;
        if (!this._isWalkableFor(unit, nc, nr)) continue;

        // Prevent corner cutting across mountains/broken bridges
        if (dc !== 0 && dr !== 0) {
          if (!this._isWalkableFor(unit, cc + dc, cr) || !this._isWalkableFor(unit, cc, cr + dr)) {
            continue;
          }
        }

        const cell = this.map.grid[nr][nc];
        let stepCost = baseCost;
        const wx = this._activeEffectsAt(nc + 0.5, nr + 0.5);
        if (unit.stance === 'evade' && (wx.rain || wx.staticStorm)) {
          stepCost += 4.5;
        }
        if (cell.terrain === 'river' && UNIT_SPECS[unit.type].domain === 'ground') {
          const dirLen = Math.hypot(dc, dr) || 1;
          const dot = (dc / dirLen) * cell.fx + (dr / dirLen) * cell.fy;
          if (dot < -0.25) stepCost *= 1.85;
          else if (dot > 0.25) stepCost *= 0.85;
          else stepCost *= 1.25;
        }

        const tentative = gScore[current] + stepCost;
        if (tentative < gScore[nIdx]) {
          cameFrom[nIdx] = current;
          gScore[nIdx] = tentative;
          fScore[nIdx] = tentative + Math.hypot(goal.c - nc, goal.r - nr);
          if (!open.includes(nIdx)) open.push(nIdx);
        }
      }
    }

    let step = bestFallback;
    if (step === startIdx) return { x: destX, y: destY };
    while (cameFrom[step] !== -1 && cameFrom[step] !== startIdx) {
      step = cameFrom[step];
    }
    const sc = step % COLS;
    const sr = Math.floor(step / COLS);
    return { x: sc + 0.5, y: sr + 0.5 };
  }

  _moveUnitToward(unit, tx, ty) {
    const spec = UNIT_SPECS[unit.type];
    if (spec.speed <= 0) return;

    const waypoint = this._findPathNextStep(unit, tx, ty);
    const dx = waypoint.x - unit.x;
    const dy = waypoint.y - unit.y;
    const d = Math.hypot(dx, dy);
    if (d < 0.04) {
      unit.vx = 0;
      unit.vy = 0;
      return;
    }

    const ux = dx / d;
    const uy = dy / d;
    const cell = this._cellAt(unit.x, unit.y);
    const tMeta = TERRAIN_TYPES[cell.terrain] || TERRAIN_TYPES.plain;
    const wx = this._activeEffectsAt(unit.x, unit.y);

    let speed = spec.speed;
    if (spec.domain !== 'air') {
      speed *= tMeta.speedMult;
    }

    if (cell.terrain === 'river' && spec.domain !== 'air') {
      const dot = ux * cell.fx + uy * cell.fy;
      if (dot > 0.25) {
        speed *= wx.rain ? 1.35 : 1.25;
      } else if (dot < -0.25) {
        speed *= unit.type === 'heavy' ? 0.45 : 0.55;
      }
    }

    if (wx.rain && unit.type === 'heavy') {
      speed *= 0.6;
    }
    if (wx.staticStorm && unit.type === 'drone') {
      speed *= 0.8;
    }

    const stepDist = Math.min(d, speed * DT);
    const nx = clamp(unit.x + ux * stepDist, 0.2, COLS - 0.2);
    const ny = clamp(unit.y + uy * stepDist, 0.2, ROWS - 0.2);
    const cur = worldToColRow(unit.x, unit.y);
    const ncr = worldToColRow(nx, ny);
    if (this._isWalkableFor(unit, ncr.c, ncr.r) || (ncr.c === cur.c && ncr.r === cur.r)) {
      unit.vx = (nx - unit.x) / DT;
      unit.vy = (ny - unit.y) / DT;
      unit.heading = Math.atan2(uy, ux);
      unit.animPhase += DT * (4.5 + speed * 4.0);
      unit.x = nx;
      unit.y = ny;
    } else {
      unit.vx = 0;
      unit.vy = 0;
    }
  }

  _pickCombatTarget(unit) {
    const visibleEnemies = this._findEnemyVisible(unit.team);
    if (visibleEnemies.length === 0) return null;
    const range = this._effectiveRange(unit);
    const inRange = visibleEnemies.filter((e) => dist(unit.x, unit.y, e.x, e.y) <= range);
    const pool = inRange.length > 0 ? inRange : visibleEnemies;

    const score = (e) => {
      const d = dist(unit.x, unit.y, e.x, e.y);
      if (unit.focus === 'low_hp') return (e.hp / e.maxHp) * 100 + d;
      if (unit.focus === 'heavy') return (e.type === 'heavy' ? -50 : 0) + d;
      if (unit.focus === 'support') return (e.type === 'repair' || e.type === 'drone' ? -50 : 0) + d;
      if (unit.focus === 'hq') return (e.isHq ? -100 : 0) + d;
      return d;
    };

    let best = pool[0];
    let bestScore = score(best);
    for (let i = 1; i < pool.length; i++) {
      const s = score(pool[i]);
      if (s < bestScore) {
        bestScore = s;
        best = pool[i];
      }
    }
    return best;
  }

  _applyAttackDamage(attacker, target, baseDamage) {
    const targetCell = this._cellAt(target.x, target.y);
    const attackerCell = this._cellAt(attacker.x, attacker.y);
    const tMeta = TERRAIN_TYPES[targetCell.terrain] || TERRAIN_TYPES.plain;
    const wxAtk = this._activeEffectsAt(attacker.x, attacker.y);
    const wxTgt = this._activeEffectsAt(target.x, target.y);

    let dmg = baseDamage;
    if (attacker.type === 'dog' && (target.type === 'drone' || target.type === 'repair')) {
      dmg *= 1.25;
    }

    // High ground advantage: attacking uphill deals -20%, attacking from high ground deals +10%
    if (targetCell.terrain === 'high' && attackerCell.terrain !== 'high') {
      dmg *= 0.8;
    } else if (attackerCell.terrain === 'high' && targetCell.terrain !== 'high') {
      dmg *= 1.1;
    }

    // Rain reduces ranged damage
    if (wxAtk.rain && UNIT_SPECS[attacker.type].range > 1.8) {
      dmg *= 0.7;
    }

    // Terrain cover / turret damage mitigation
    dmg *= tMeta.damageTakenMult;

    // Unit armor (zeroed out inside static storm!)
    const armor = wxTgt.staticStorm ? 0 : UNIT_SPECS[target.type].armor;
    dmg *= 1 - armor;

    target.hp = Math.max(0, target.hp - dmg);
    attacker.lastAttackTick = this.tick;
    attacker.turretAngle = Math.atan2(target.y - attacker.y, target.x - attacker.x);
    target.lastDamageTick = this.tick;
    this.combatExpireTick[attacker.team] = this.tick + 3 * TICK_RATE;
    this.combatExpireTick[target.team] = this.tick + 3 * TICK_RATE;

    if (target.hp <= 0) {
      target.alive = false;
      target.killedByTeam = attacker.team;
      target.killedById = attacker.id;
      target.deathCause = 'combat';
      this.wrecks.push({
        x: target.x,
        y: target.y,
        type: target.type,
        heading: target.heading || 0,
        ttl: 18,
      });
      if (this.wrecks.length > 24) this.wrecks.shift();
      this.fx.push({
        type: 'explosion',
        x: target.x,
        y: target.y,
        color: target.team === 'blue' ? '#38bdf8' : '#f87171',
        ttl: 0.45,
      });
      this.fx.push({
        type: 'shockwave',
        x: target.x,
        y: target.y,
        maxR: target.isHq ? 1.8 : 0.95,
        color: '#fbbf24',
        ttl: 0.4,
      });
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + (this.tick % 5) * 0.2;
        this.fx.push({
          type: 'debris',
          x: target.x,
          y: target.y,
          vx: Math.cos(a) * 1.4,
          vy: Math.sin(a) * 1.4,
          color: k % 2 === 0 ? '#f97316' : '#475569',
          ttl: 0.45,
        });
      }
    }

    this.fx.push({
      type: 'muzzle',
      x: attacker.x + Math.cos(attacker.turretAngle) * 0.28,
      y: attacker.y + Math.sin(attacker.turretAngle) * 0.28,
      angle: attacker.turretAngle,
      color: attacker.team === 'blue' ? '#7dd3fc' : '#fda4af',
      ttl: 0.1,
    });
    this.fx.push({
      type: 'beam',
      x1: attacker.x,
      y1: attacker.y,
      x2: target.x,
      y2: target.y,
      color: attacker.team === 'blue' ? '#38bdf8' : '#fb7185',
      ttl: 0.14,
    });
  }

  _stepUnits() {
    for (const u of this.units) {
      if (!u.alive) continue;
      u.attackCooldown = Math.max(0, u.attackCooldown - DT);
      u.shieldBroken = this._activeEffectsAt(u.x, u.y).staticStorm;
      if (u.type === 'drone' || u.type === 'repair' || u.isHq) {
        u.animPhase += DT * (u.type === 'drone' ? 18 : 4.5);
      }

      const spec = UNIT_SPECS[u.type];

      if (u.isHq) {
        const mode = this.hqState[u.team].mode;
        // HQ Repair: passive slow repair up to 50% HP; active repair_aura heals up to 100% HP
        for (const ally of this.units) {
          if (!ally.alive || ally.team !== u.team || ally.isHq) continue;
          if (dist(u.x, u.y, ally.x, ally.y) <= 2.6) {
            if (mode === 'repair_aura') {
              if (ally.hp < ally.maxHp) {
                ally.hp = Math.min(ally.maxHp, ally.hp + 18 * DT);
              }
            } else if (ally.hp < ally.maxHp * 0.5) {
              ally.hp = Math.min(ally.maxHp * 0.5, ally.hp + 8 * DT);
            }
          }
        }
        // HQ Radar Pulse periodic FX
        if (mode === 'radar_pulse' && this.tick % 20 === 0) {
          const p = gridToCenter(this.hqState[u.team].radarGrid);
          if (p) {
            this.fx.push({
              type: 'radar',
              x: p.x,
              y: p.y,
              r: 2.8,
              color: u.team === 'blue' ? '#22d3ee' : '#f43f5e',
              ttl: 0.9,
            });
          }
        }
        // HQ Defense Turret
        const target = this._pickCombatTarget(u);
        if (target && dist(u.x, u.y, target.x, target.y) <= this._effectiveRange(u) && u.attackCooldown <= 0) {
          const dmgMult = mode === 'focus_fire' ? 1.35 : 1.0;
          this._applyAttackDamage(u, target, spec.dps * 0.5 * dmgMult);
          u.attackCooldown = 0.5;
        }
        continue;
      }

      // Check retreat condition with hysteresis (re-engage once healed up to ~50% HP)
      const hpRatio = u.hp / u.maxHp;
      if (u.retreatHp <= 0) {
        u.retreating = false;
      } else if (hpRatio <= u.retreatHp / 100) {
        u.retreating = true;
      } else if (u.retreating) {
        const resumeRatio = Math.min(0.5, Math.max(u.retreatHp / 100 + 0.15, 0.45));
        if (hpRatio >= resumeRatio) {
          u.retreating = false;
        }
      }
      const isRetreating = u.retreating;
      const myHq = this.units.find((x) => x.team === u.team && x.isHq);

      if (u.type === 'repair') {
        this._stepRepairUnit(u, isRetreating, myHq);
        continue;
      }

      // Check bridge destruction task for Heavy
      if (u.type === 'heavy' && !isRetreating && u.focus === 'bridge') {
        const intactBridges = this.map.bridges.filter((b) => !b.broken);
        if (intactBridges.length > 0) {
          const targetCenter = gridToCenter(u.targetGrid);
          let targetBridge = intactBridges[0];
          let bestDist = Infinity;
          for (const br of intactBridges) {
            const refDist = targetCenter ? dist(br.x, br.y, targetCenter.x, targetCenter.y) : dist(br.x, br.y, u.x, u.y);
            if (refDist < bestDist) {
              bestDist = refDist;
              targetBridge = br;
            }
          }
          const dBr = dist(u.x, u.y, targetBridge.x, targetBridge.y);
          if (dBr <= this._effectiveRange(u)) {
            if (u.attackCooldown <= 0) {
              targetBridge.hp = Math.max(0, targetBridge.hp - spec.bridgeDps * 0.5);
              u.attackCooldown = 0.5;
              this.fx.push({
                type: 'beam',
                x1: u.x,
                y1: u.y,
                x2: targetBridge.x,
                y2: targetBridge.y,
                color: '#f59e0b',
                ttl: 0.16,
              });
              if (targetBridge.hp <= 0) {
                targetBridge.broken = true;
                targetBridge.brokenBy = u.team;
                targetBridge.brokenById = u.id;
                targetBridge.repairProgress = 0;
                for (const gu of this.units) {
                  if (!gu.alive || gu.isHq || UNIT_SPECS[gu.type].domain !== 'ground') continue;
                  const gcr = worldToColRow(gu.x, gu.y);
                  if (gcr.c === targetBridge.c && gcr.r === targetBridge.r) {
                    const offsets = [
                      [0, -1], [0, 1], [-1, 0], [1, 0],
                      [-1, -1], [1, -1], [-1, 1], [1, 1],
                    ];
                    for (const [dc, dr] of offsets) {
                      const nc = targetBridge.c + dc;
                      const nr = targetBridge.r + dr;
                      if (this._isWalkableFor(gu, nc, nr)) {
                        gu.x = nc + 0.5;
                        gu.y = nr + 0.5;
                        break;
                      }
                    }
                  }
                }
                this.eventLog.unshift({
                  tick: this.tick,
                  sec: Math.round(this.tick / TICK_RATE),
                  brokenBy: u.team,
                  brokenById: u.id,
                  bridgeId: targetBridge.id,
                  text: `${targetBridge.nameZh} (${targetBridge.grid}) 已被 ${u.id} 摧毀！地面部隊暫時無法通行`,
                });
                this.fx.push({ type: 'explosion', x: targetBridge.x, y: targetBridge.y, color: '#f59e0b', ttl: 0.6 });
              }
            }
            continue;
          } else {
            this._moveUnitToward(u, targetBridge.x, targetBridge.y);
            continue;
          }
        }
      }

      const target = this._pickCombatTarget(u);
      const effRange = this._effectiveRange(u);

      // Movement logic
      if (isRetreating && myHq) {
        const allyRepair = this.units.find(
          (a) => a.alive && a.team === u.team && a.type === 'repair' && a.id !== u.id
        );
        const safeDest = allyRepair || myHq;
        if (dist(u.x, u.y, safeDest.x, safeDest.y) > 0.9) {
          this._moveUnitToward(u, safeDest.x, safeDest.y);
        }
      } else if (u.stance === 'hold') {
        const dest = gridToCenter(u.targetGrid);
        if (dest && dist(u.x, u.y, dest.x, dest.y) > 0.35) {
          this._moveUnitToward(u, dest.x, dest.y);
        }
      } else if (u.stance === 'evade') {
        const dest = gridToCenter(u.targetGrid);
        if (target && dist(u.x, u.y, target.x, target.y) < effRange * 0.85) {
          const ax = clamp(u.x + (u.x - target.x), 0.5, COLS - 0.5);
          const ay = clamp(u.y + (u.y - target.y), 0.5, ROWS - 0.5);
          this._moveUnitToward(u, ax, ay);
        } else if (dest && dist(u.x, u.y, dest.x, dest.y) > 0.35) {
          this._moveUnitToward(u, dest.x, dest.y);
        }
      } else if (u.stance === 'skirmish') {
        if (target && dist(u.x, u.y, target.x, target.y) <= effRange * 0.72) {
          const ax = clamp(u.x + (u.x - target.x), 0.5, COLS - 0.5);
          const ay = clamp(u.y + (u.y - target.y), 0.5, ROWS - 0.5);
          this._moveUnitToward(u, ax, ay);
        } else if (target && dist(u.x, u.y, target.x, target.y) <= effRange * 1.35) {
          this._moveUnitToward(u, target.x, target.y);
        } else {
          const dest = gridToCenter(u.targetGrid);
          if (dest && dist(u.x, u.y, dest.x, dest.y) > 0.35) {
            this._moveUnitToward(u, dest.x, dest.y);
          }
        }
      } else {
        // advance
        if (target && dist(u.x, u.y, target.x, target.y) > effRange * 0.85) {
          this._moveUnitToward(u, target.x, target.y);
        } else if (!target) {
          const dest = gridToCenter(u.targetGrid);
          if (dest && dist(u.x, u.y, dest.x, dest.y) > 0.35) {
            this._moveUnitToward(u, dest.x, dest.y);
          }
        }
      }

      // Attack if target in range
      if (target && dist(u.x, u.y, target.x, target.y) <= effRange && u.attackCooldown <= 0) {
        this._applyAttackDamage(u, target, spec.dps * 0.5);
        u.attackCooldown = 0.5;
      }
    }
  }

  _stepRepairUnit(u, isRetreating, myHq) {
    const spec = UNIT_SPECS.repair;
    if (isRetreating && myHq && dist(u.x, u.y, myHq.x, myHq.y) > 1.1) {
      this._moveUnitToward(u, myHq.x, myHq.y);
      return;
    }

    // Priority: repair broken bridge if focus === 'bridge' or ordered near one
    const brokenBridges = this.map.bridges.filter((b) => b.broken);
    if (brokenBridges.length > 0 && (u.focus === 'bridge' || brokenBridges.some((b) => b.grid === u.targetGrid))) {
      let br = brokenBridges.find((b) => b.grid === u.targetGrid) || brokenBridges[0];
      const d = dist(u.x, u.y, br.x, br.y);
      if (d <= spec.range) {
        br.repairProgress += DT;
        if (this.tick % 5 === 0) {
          this.fx.push({ type: 'heal', x1: u.x, y1: u.y, x2: br.x, y2: br.y, color: '#34d399', ttl: 0.25 });
          this.fx.push({ type: 'spark', x: br.x, y: br.y, color: '#6ee7b7', ttl: 0.22 });
        }
        if (br.repairProgress >= BRIDGE_REPAIR_SEC) {
          br.broken = false;
          br.brokenBy = null;
          br.brokenById = null;
          br.hp = BRIDGE_MAX_HP;
          br.repairProgress = 0;
          this.eventLog.unshift({
            tick: this.tick,
            sec: Math.round(this.tick / TICK_RATE),
            text: `${br.nameZh} (${br.grid}) 已被 ${u.id} 修復！`,
          });
        }
        return;
      } else {
        this._moveUnitToward(u, br.x, br.y);
        return;
      }
    }

    // Heal injured allies
    const injured = this.units
      .filter((a) => a.alive && a.team === u.team && a.id !== u.id && a.hp < a.maxHp)
      .sort((a, b) => {
        if (u.focus === 'heavy') {
          const ah = a.type === 'heavy' ? -1 : 0;
          const bh = b.type === 'heavy' ? -1 : 0;
          if (ah !== bh) return ah - bh;
        } else if (u.focus === 'hq') {
          if (a.isHq !== b.isHq) return a.isHq ? -1 : 1;
        }
        return a.hp / a.maxHp - b.hp / b.maxHp;
      });

    if (injured.length > 0) {
      const patient = injured[0];
      const d = dist(u.x, u.y, patient.x, patient.y);
      if (d <= spec.range) {
        patient.hp = Math.min(patient.maxHp, patient.hp + spec.healPerSec * DT);
        if (this.tick % 5 === 0) {
          this.fx.push({ type: 'heal', x1: u.x, y1: u.y, x2: patient.x, y2: patient.y, color: '#34d399', ttl: 0.25 });
          this.fx.push({ type: 'spark', x: patient.x, y: patient.y, color: '#6ee7b7', ttl: 0.2 });
        }
      } else if (u.stance !== 'hold') {
        this._moveUnitToward(u, patient.x, patient.y);
      }
      return;
    }

    // Otherwise follow targetGrid or strongest ally
    const dest = gridToCenter(u.targetGrid);
    if (dest && dist(u.x, u.y, dest.x, dest.y) > 0.45) {
      this._moveUnitToward(u, dest.x, dest.y);
    }
  }

  _updateRelays() {
    for (const relay of this.map.relays) {
      let blueCount = 0;
      let redCount = 0;
      for (const u of this.units) {
        if (!u.alive || !UNIT_SPECS[u.type].canCapture) continue;
        if (dist(u.x, u.y, relay.x, relay.y) <= RELAY_RADIUS) {
          if (u.team === 'blue') blueCount++;
          else redCount++;
        }
      }

      relay.contested = blueCount > 0 && redCount > 0;
      if (!relay.contested && (blueCount > 0 || redCount > 0)) {
        const capTeam = blueCount > 0 ? 'blue' : 'red';
        if (relay.owner !== capTeam) {
          if (relay.capturingTeam !== capTeam) {
            relay.capturingTeam = capTeam;
            relay.progress = 0;
          }
          relay.progress += DT;
          if (relay.progress >= RELAY_CAPTURE_SEC) {
            relay.owner = capTeam;
            relay.capturingTeam = null;
            relay.progress = 0;
            relay.strikeTimer = RELAY_STRIKE_INTERVAL_SEC - 0.5;
            this.eventLog.unshift({
              tick: this.tick,
              sec: Math.round(this.tick / TICK_RATE),
              text: `${capTeam === 'blue' ? '藍方' : '紅方'} 佔領了 ${relay.nameZh} (${relay.grid})！`,
            });
          }
        }
      }

      if (relay.owner) {
        relay.strikeTimer += DT;
        if (relay.strikeTimer >= RELAY_STRIKE_INTERVAL_SEC) {
          relay.strikeTimer = 0;
          const enemyTeam = relay.owner === 'blue' ? 'red' : 'blue';
          const enemyHq = this.units.find((u) => u.team === enemyTeam && u.isHq && u.alive);
          if (enemyHq) {
            enemyHq.hp = Math.max(0, enemyHq.hp - RELAY_STRIKE_DAMAGE);
            this.fx.push({
              type: 'orbital',
              x1: relay.x,
              y1: relay.y,
              x2: enemyHq.x,
              y2: enemyHq.y,
              color: relay.owner === 'blue' ? '#38bdf8' : '#fb7185',
              ttl: 0.65,
            });
            if (enemyHq.hp <= 0) {
              enemyHq.alive = false;
              enemyHq.killedByTeam = relay.owner;
              enemyHq.killedById = relay.id;
              enemyHq.deathCause = 'orbital';
            }
          }
        }
      }
    }
  }

  _updateLocksAndCombat() {
    for (const team of ['blue', 'red']) {
      const seesEnemy = this._canSeeEnemyLive(team);
      const recentCombat = this.tick <= this.combatExpireTick[team];
      this.inCombat[team] = seesEnemy || recentCombat;

      if (this.lockRemaining[team] > 0) {
        const prev = this.lockRemaining[team];
        this.lockRemaining[team] = Math.max(0, prev - DT);
        if (!this.preCaptureSentForLock[team] && this.lockRemaining[team] <= PRE_CAPTURE_LEAD_SEC) {
          this.preCaptureSentForLock[team] = true;
          this.preCaptureReady[team] = true;
        }
      }
    }
  }

  _updateFx() {
    for (let i = this.fx.length - 1; i >= 0; i--) {
      const f = this.fx[i];
      if (f.type === 'debris') {
        f.x += f.vx * DT;
        f.y += f.vy * DT;
      }
      f.ttl -= DT;
      if (f.ttl <= 0) this.fx.splice(i, 1);
    }
    for (let i = this.wrecks.length - 1; i >= 0; i--) {
      this.wrecks[i].ttl -= DT;
      if (this.wrecks[i].ttl <= 0) this.wrecks.splice(i, 1);
    }
  }

  _checkVictory() {
    const blueHq = this.units.find((u) => u.team === 'blue' && u.isHq);
    const redHq = this.units.find((u) => u.team === 'red' && u.isHq);

    if (!blueHq.alive && !redHq.alive) {
      this.finished = true;
      this.winner = 'draw';
      this.winReason = '雙方主營同時被摧毀';
      return;
    }
    if (!redHq.alive) {
      this.finished = true;
      this.winner = 'blue';
      this.winReason = '藍方摧毀紅方主營';
      return;
    }
    if (!blueHq.alive) {
      this.finished = true;
      this.winner = 'red';
      this.winReason = '紅方摧毀藍方主營';
      return;
    }

    if (this.tick >= MAX_TICKS) {
      this.finished = true;
      if (Math.abs(blueHq.hp - redHq.hp) > 1e-3) {
        this.winner = blueHq.hp > redHq.hp ? 'blue' : 'red';
        this.winReason = `時間到｜依主營剩餘血量判定 (${Math.round(blueHq.hp)} vs ${Math.round(redHq.hp)})`;
        return;
      }
      const blueVal = this.units
        .filter((u) => u.alive && u.team === 'blue' && !u.isHq)
        .reduce((s, u) => s + u.cost, 0);
      const redVal = this.units
        .filter((u) => u.alive && u.team === 'red' && !u.isHq)
        .reduce((s, u) => s + u.cost, 0);
      if (blueVal !== redVal) {
        this.winner = blueVal > redVal ? 'blue' : 'red';
        this.winReason = `時間到｜依存活部隊價值判定 (${blueVal} vs ${redVal})`;
        return;
      }
      const blueFog = this.getExploredRatio('blue');
      const redFog = this.getExploredRatio('red');
      if (Math.abs(blueFog - redFog) > 0.001) {
        this.winner = blueFog > redFog ? 'blue' : 'red';
        this.winReason = `時間到｜依地圖探索率判定 (${Math.round(blueFog * 100)}% vs ${Math.round(redFog * 100)}%)`;
        return;
      }
      this.winner = 'draw';
      this.winReason = '時間到｜各項指標完全平手';
    }
  }

  step() {
    if (this.finished) return;
    this.tick += 1;

    this._updateWeather();
    this._stepUnits();
    this._updateRelays();
    this._revealStaticVision();
    this._updateLocksAndCombat();
    this._updateFx();
    this._checkVictory();
  }

  consumePreCaptureFlag(team) {
    const v = this.preCaptureReady[team];
    this.preCaptureReady[team] = false;
    return v;
  }

  submitCommand(team, payload, record = true) {
    if (this.finished) {
      return { accepted: false, status: 'finished', lockRemaining: 0 };
    }
    if (this.lockRemaining[team] > 0.001) {
      return {
        accepted: false,
        status: 'locked',
        lockRemaining: Number(this.lockRemaining[team].toFixed(2)),
      };
    }

    const cleanPayload = this._applyCommandPayload(team, payload || {});
    const lockSec = this.inCombat[team] ? COMBAT_LOCK_SEC : PEACE_LOCK_SEC;
    this.lockRemaining[team] = lockSec;
    this.preCaptureSentForLock[team] = false;
    this.preCaptureReady[team] = false;

    if (record) {
      this.replayCommands.push({
        tick: this.tick,
        team,
        payload: cleanPayload,
      });
    }

    return {
      accepted: true,
      status: 'accepted',
      lockSeconds: lockSec,
      inCombat: this.inCombat[team],
    };
  }

  _applyCommandPayload(team, payload) {
    const appliedUnits = [];
    if (payload.hq && typeof payload.hq === 'object') {
      if (HQ_MODES.includes(payload.hq.mode)) {
        this.hqState[team].mode = payload.hq.mode;
      }
      const rGrid = normalizeGridTarget(this.map, team, payload.hq.radar_grid);
      if (rGrid) {
        this.hqState[team].radarGrid = rGrid;
      }
    }

    if (Array.isArray(payload.units)) {
      for (const cmd of payload.units) {
        if (!cmd || typeof cmd.id !== 'string') continue;
        const unit = this.units.find(
          (u) => u.alive && !u.isHq && u.team === team && u.id.toUpperCase() === cmd.id.toUpperCase()
        );
        if (!unit) continue;
        const nextGrid = normalizeGridTarget(this.map, team, cmd.target_grid);
        if (nextGrid) unit.targetGrid = nextGrid;
        if (STANCES.includes(cmd.stance)) unit.stance = cmd.stance;
        if (FOCUSES.includes(cmd.focus)) unit.focus = cmd.focus;
        if (Number.isFinite(cmd.retreat_hp)) unit.retreatHp = clamp(cmd.retreat_hp, 0, 70);
        appliedUnits.push({
          id: unit.id,
          target_grid: unit.targetGrid,
          stance: unit.stance,
          focus: unit.focus,
          retreat_hp: unit.retreatHp,
        });
      }
    }

    return {
      thought: typeof payload.thought === 'string' ? payload.thought.slice(0, 300) : '',
      hq: {
        mode: this.hqState[team].mode,
        radar_grid: this.hqState[team].radarGrid,
      },
      units: appliedUnits,
    };
  }

  getTeamUnits(team) {
    return this.units.filter((u) => u.team === team);
  }

  getTeamSnapshot(team) {
    return {
      tick: this.tick,
      seconds: Number((this.tick / TICK_RATE).toFixed(1)),
      lockRemaining: Number(this.lockRemaining[team].toFixed(2)),
      inCombat: this.inCombat[team],
      exploredPct: Math.round(this.getExploredRatio(team) * 100),
      hq: { ...this.hqState[team] },
      units: this.units
        .filter((u) => u.team === team)
        .map((u) => ({
          id: u.id,
          type: u.type,
          alive: u.alive,
          hp: Math.round(u.hp),
          maxHp: u.maxHp,
          grid: colRowToGrid(Math.floor(u.x), Math.floor(u.y)),
          targetGrid: u.targetGrid,
          stance: u.stance,
          focus: u.focus,
          retreatHp: u.retreatHp,
        })),
    };
  }

  exportReplay() {
    return {
      version: 1,
      mapId: this.mapId,
      seed: this.seed,
      budgets: { ...this.budgets },
      preMatch: structuredClone(this.preMatch),
      totalTicks: this.tick,
      winner: this.winner,
      winReason: this.winReason,
      commands: structuredClone(this.replayCommands),
    };
  }

  static fromReplay(replay) {
    return new GameEngine({
      mapId: replay.mapId,
      seed: replay.seed,
      budgets: replay.budgets,
      preMatch: replay.preMatch,
    });
  }

  seekToTick(targetTick, replayCommands) {
    const cmds = Array.isArray(replayCommands) ? replayCommands : this.replayCommands;
    const saved = structuredClone(cmds);
    this.configureMatch({
      mapId: this.mapId,
      seed: this.seed,
      budgets: this.budgets,
      preMatch: this.preMatch,
    });
    this.replayCommands = saved;

    let cmdIdx = 0;
    const clampedTarget = clamp(Math.floor(targetTick), 0, MAX_TICKS);
    while (this.tick < clampedTarget && !this.finished) {
      while (cmdIdx < saved.length && saved[cmdIdx].tick === this.tick) {
        this.submitCommand(saved[cmdIdx].team, saved[cmdIdx].payload, false);
        cmdIdx++;
      }
      this.step();
    }
  }
}
