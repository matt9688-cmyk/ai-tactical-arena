import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import {
  MATCH_DURATION_SEC,
  TICK_RATE,
  UNIT_SPECS,
  WEATHER_META,
  gridToColRow,
} from '../v3/src/constants.js';
import { MAPS } from '../v3/src/maps.js';
import { decidePcCommand, getDefaultPreMatch } from '../v3/src/pcCommander.js';
import {
  computeMatchScores,
  createScoreTracker,
  snapshotForScoreTracker,
  updateScoreTracker,
} from '../v3/src/scoring.js';
import { GameEngineV31 } from './engineV31.js';

// V3.3: 純視覺模式的無頭渲染器（延遲載入；一般房間完全不需要 @napi-rs/canvas）
let headlessRendererModule = null;
async function loadHeadlessRenderer() {
  if (!headlessRendererModule) headlessRendererModule = import('./vision/headlessRenderer.mjs');
  const mod = await headlessRendererModule;
  return mod.createHeadlessRenderer();
}

const ROOM_CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CONTROLLERS = new Set(['human', 'pc1', 'pc2', 'pc3', 'ws_agent']);
// V3.3.4：預設不再自動刪除舊回放（原本超過 100 場會刪檔）。需要上限時設環境變數 MAX_RETAINED_REPLAYS。
const MAX_RETAINED_REPLAYS = Math.max(0, Number(process.env.MAX_RETAINED_REPLAYS) || 0);
// V3.3.4：回放清單上限（原本 30 筆，超過的看不到）
const MAX_LISTED_REPLAYS = Math.max(1, Number(process.env.MAX_LISTED_REPLAYS) || 500);
const WEATHER_NAMES = Object.values(WEATHER_META || {})
  .map((w) => w.nameZh)
  .filter(Boolean);

function randomRoomCode(existing) {
  for (let attempt = 0; attempt < 40; attempt++) {
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += ROOM_CODE_CHARS[crypto.randomInt(0, ROOM_CODE_CHARS.length)];
    }
    if (!existing.has(code)) return code;
  }
  return crypto.randomBytes(3).toString('hex').toUpperCase();
}

function serializeUnit(u) {
  return {
    id: u.id,
    team: u.team,
    type: u.type,
    isHq: Boolean(u.isHq),
    x: Number(u.x.toFixed(3)),
    y: Number(u.y.toFixed(3)),
    hp: Number(u.hp.toFixed(1)),
    maxHp: u.maxHp,
    cost: u.cost ?? UNIT_SPECS[u.type]?.cost ?? 10,
    alive: Boolean(u.alive),
    heading: Number((u.heading || 0).toFixed(3)),
    turretAngle: Number((u.turretAngle || 0).toFixed(3)),
    animPhase: Number((u.animPhase || 0).toFixed(2)),
    shieldBroken: Boolean(u.shieldBroken),
    targetGrid: u.targetGrid,
    stance: u.stance,
    focus: u.focus,
    retreatHp: u.retreatHp,
    lastAttackTick: u.lastAttackTick ?? -999,
    lastDamageTick: u.lastDamageTick ?? -999,
  };
}

const FX_CLIP_STEP = 0.25; // cells per sample when clipping a beam to the revealed area

/**
 * V3.2: Clip a line effect (beam / heal / orbital) to the part the team can actually see.
 * - Both ends revealed  -> returned unchanged.
 * - Neither end revealed -> null (not sent; matches V3.1 behaviour).
 * - One end in fog -> that end is pulled back to the last revealed sample along the line,
 *   so the client sees the beam enter from the fog edge but never learns the hidden position.
 */
export function clipSegmentToRevealed(engine, team, f) {
  const startVis = engine.isCellRevealed(team, f.x1, f.y1);
  const endVis = engine.isCellRevealed(team, f.x2, f.y2);
  if (startVis && endVis) return f;
  if (!startVis && !endVis) return null;

  const dx = f.x2 - f.x1;
  const dy = f.y2 - f.y1;
  const len = Math.hypot(dx, dy);
  const steps = Math.max(1, Math.ceil(len / FX_CLIP_STEP));
  // Walk from the visible end toward the hidden end; keep the last visible sample.
  const [vx, vy, hx, hy] = startVis ? [f.x1, f.y1, f.x2, f.y2] : [f.x2, f.y2, f.x1, f.y1];
  let lastX = vx;
  let lastY = vy;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const px = vx + (hx - vx) * t;
    const py = vy + (hy - vy) * t;
    if (!engine.isCellRevealed(team, px, py)) break;
    lastX = px;
    lastY = py;
  }
  const out = { ...f, clipped: true };
  if (startVis) {
    out.x2 = Number(lastX.toFixed(3));
    out.y2 = Number(lastY.toFixed(3));
  } else {
    out.x1 = Number(lastX.toFixed(3));
    out.y1 = Number(lastY.toFixed(3));
  }
  return out;
}

function isEventVisibleToTeam(engine, ev, team) {
  const txt = String(ev?.text || '');
  if (!txt) return false;
  if (WEATHER_NAMES.some((name) => txt.includes(name))) return true;
  if (ev.brokenBy === team) return true;

  const coordMatch = txt.match(/\(([A-P]\d{1,2})\)/);
  if (coordMatch) {
    const cr = gridToColRow(coordMatch[1]);
    if (cr) {
      return engine.isCellRevealed(team, cr.c + 0.5, cr.r + 0.5);
    }
  }

  const teamZh = team === 'blue' ? '藍方' : '紅方';
  const idPrefix = team === 'blue' ? /\bB\d+\b/ : /\bR\d+\b/;
  return txt.includes(teamZh) || idPrefix.test(txt);
}

/**
 * Serializes engine state specifically for a role ('blue', 'red', or 'spectator').
 * Enforces strict server-side fog-of-war anti-cheat during active matches:
 * - Unrevealed enemy mobile units stripped
 * - Visible enemy units strip command fields (targetGrid, stance, focus, retreatHp)
 * - Fogged enemy HQ HP quantized to 25% steps
 * - Fogged relay progress & enemy fog events redacted
 * - `scores` strictly omitted when `includeScores === false` (WS AI agents)
 */
export function serializeStateForRole(engine, scoreTracker, role, { includeScores = true } = {}) {
  if (!engine) return null;
  const fullReveal = role === 'spectator' || Boolean(engine.finished);
  const team = role === 'red' ? 'red' : 'blue';
  const enemy = team === 'blue' ? 'red' : 'blue';

  const units = [];
  for (const u of engine.units) {
    const revealed = fullReveal || u.team === team || engine.isCellRevealed(team, u.x, u.y);
    if (!revealed && !u.isHq) continue;

    const pub = serializeUnit(u);
    if (!fullReveal && u.team !== team) {
      delete pub.targetGrid;
      delete pub.stance;
      delete pub.focus;
      delete pub.retreatHp;
      if (u.isHq && !revealed) {
        const step = Math.max(1, u.maxHp / 4);
        pub.hp = u.alive ? Math.min(u.maxHp, Math.ceil(u.hp / step) * step) : 0;
        pub.hpQuantized = true;
      }
    }
    units.push(pub);
  }

  let fog;
  if (fullReveal) {
    fog = {
      blue: Buffer.from(engine.fog.blue).toString('base64'),
      red: Buffer.from(engine.fog.red).toString('base64'),
    };
  } else {
    const zeroFog = Buffer.alloc(engine.fog[enemy].length).toString('base64');
    fog = {
      [team]: Buffer.from(engine.fog[team]).toString('base64'),
      [enemy]: zeroFog,
    };
  }

  const hqState = fullReveal
    ? {
        blue: { ...engine.hqState.blue },
        red: { ...engine.hqState.red },
      }
    : {
        [team]: { ...engine.hqState[team] },
        [enemy]: { mode: 'focus_fire', radarGrid: '' },
      };

  const lockRemaining = fullReveal
    ? {
        blue: Number(engine.lockRemaining.blue.toFixed(2)),
        red: Number(engine.lockRemaining.red.toFixed(2)),
      }
    : {
        [team]: Number(engine.lockRemaining[team].toFixed(2)),
        [enemy]: 0,
      };

  const inCombat = fullReveal
    ? { blue: Boolean(engine.inCombat.blue), red: Boolean(engine.inCombat.red) }
    : { [team]: Boolean(engine.inCombat[team]), [enemy]: false };

  const fx = [];
  for (const f of engine.fx || []) {
    if (fullReveal) {
      fx.push(f);
    } else if (f.x != null && f.y != null) {
      if (engine.isCellRevealed(team, f.x, f.y)) fx.push(f);
    } else if (f.x1 != null && f.y1 != null && f.x2 != null && f.y2 != null) {
      // V3.2: a beam whose endpoint sits in fog must not reveal that endpoint (e.g. a shooter hidden in fog).
      const clipped = clipSegmentToRevealed(engine, team, f);
      if (clipped) fx.push(clipped);
    }
  }

  const wrecks = [];
  for (const w of engine.wrecks || []) {
    if (fullReveal || engine.isCellRevealed(team, w.x, w.y)) {
      wrecks.push(w);
    }
  }

  const relays = (engine.map?.relays || []).map((r) => {
    const rVis = fullReveal || engine.isCellRevealed(team, r.x, r.y);
    return {
      id: r.id,
      owner: r.owner || null,
      progress: rVis ? Number((r.progress ?? 0).toFixed(2)) : 0,
      strikeCooldown: rVis ? Number((r.strikeCooldown ?? 0).toFixed(2)) : 0,
    };
  });

  const eventLog = fullReveal
    ? (engine.eventLog || []).slice(0, 15)
    : (engine.eventLog || []).filter((ev) => isEventVisibleToTeam(engine, ev, team)).slice(0, 15);

  const state = {
    type: 'state',
    mapId: engine.mapId,
    seed: engine.seed,
    tick: engine.tick,
    maxTicks: MATCH_DURATION_SEC * TICK_RATE,
    finished: Boolean(engine.finished),
    winner: engine.winner,
    winReason: engine.winReason || '',
    budgets: { ...engine.budgets },
    hqState,
    lockRemaining,
    inCombat,
    bridges: (engine.map?.bridges || []).map((b) => ({
      id: b.id,
      hp: Number((b.hp ?? 0).toFixed(1)),
      maxHp: b.maxHp,
      broken: Boolean(b.broken),
      repairProgress: Number((b.repairProgress ?? 0).toFixed(2)),
      brokenBy: b.brokenBy || null,
    })),
    relays,
    activeWeather: (engine.activeWeather || []).map((w) => ({ ...w })),
    fx,
    wrecks,
    eventLog,
    units,
    fog,
  };

  // Only attach scores on full reveal (spectators or finished match) to prevent active-match HP/attrition side-channel leaks
  if (includeScores && scoreTracker && fullReveal) {
    state.scores = computeMatchScores(engine, scoreTracker);
  }

  return state;
}

export class RoomManager {
  constructor({
    replaysDir,
    tickIntervalMs = 50,
    maxRooms = 20,
    disconnectGraceMs = 60_000,
    agentDisconnectGraceMs = 15_000,
    lobbyDisconnectGraceMs = 15_000,
    emptyRoomGraceMs = 5 * 60_000,
    maxPauseMs = 60_000,
  } = {}) {
    this.replaysDir = replaysDir || path.resolve('v33/replays');
    this.tickIntervalMs = Math.max(5, Number(tickIntervalMs) || 50);
    this.maxRooms = Math.max(1, Number(maxRooms) || 20);
    this.disconnectGraceMs = Math.max(20, Number(disconnectGraceMs) || 60_000);
    this.agentDisconnectGraceMs = Math.max(20, Number(agentDisconnectGraceMs) || 15_000);
    this.lobbyDisconnectGraceMs = Math.max(20, Number(lobbyDisconnectGraceMs) || 15_000);
    this.emptyRoomGraceMs = Math.max(50, Number(emptyRoomGraceMs) || 5 * 60_000);
    // V3.2: a single pause in a competitive room auto-resumes after this long
    this.maxPauseMs = Math.max(20, Number(maxPauseMs) || 60_000);
    this.rooms = new Map();
    this.clientMembership = new Map();
    this.disconnectTimers = new Map();
    this.emptyRoomTimers = new Map();
    this._indexQueue = Promise.resolve();
    this.visionRenderer = null;
    this.visionRendererPromise = null;
    this.visionRendererError = null;
    this.destroyed = false;
  }

  _createSeat(controller = 'human') {
    return {
      controller: CONTROLLERS.has(controller) ? controller : 'human',
      clientId: null,
      conn: null,
      playerName: controller.startsWith('pc') ? controller.toUpperCase() : '',
      isAgent: false,
      tokenConsumed: false,
      ready: controller.startsWith('pc'),
      preMatch: null,
      reconnectToken: null,
      disconnectedAt: null,
    };
  }

  _clearDisconnectTimer(roomCode, team) {
    const key = `${roomCode}:${team}`;
    const t = this.disconnectTimers.get(key);
    if (t) {
      clearTimeout(t);
      this.disconnectTimers.delete(key);
    }
  }

  _clearEmptyRoomTimer(roomCode) {
    const t = this.emptyRoomTimers.get(roomCode);
    if (t) {
      clearTimeout(t);
      this.emptyRoomTimers.delete(roomCode);
    }
  }

  _scheduleEmptyRoomExpiry(room) {
    this._clearEmptyRoomTimer(room.code);
    const t = setTimeout(() => {
      this.emptyRoomTimers.delete(room.code);
      const r = this.rooms.get(room.code);
      if (!r) return;
      const hasAny = ['blue', 'red'].some((team) => r.seats[team].clientId !== null) || r.spectators.size > 0;
      if (!hasAny) {
        if (r.timer) {
          clearInterval(r.timer);
          r.timer = null;
        }
        this._clearPauseTimer(r);
        this.rooms.delete(r.code);
      }
    }, this.emptyRoomGraceMs);
    t.unref?.();
    this.emptyRoomTimers.set(room.code, t);
  }

  _buildLobbyPreviewEngine(room) {
    const preBlue =
      room.seats.blue.preMatch || getDefaultPreMatch(room.mapId, 'blue', room.budgets.blue, 2);
    const preRed =
      room.seats.red.preMatch || getDefaultPreMatch(room.mapId, 'red', room.budgets.red, 2);
    room.engine = new GameEngineV31({
      mapId: room.mapId,
      seed: room.seed,
      budgets: room.budgets,
      preMatch: { blue: preBlue, red: preRed },
    });
    room.scoreTracker = createScoreTracker();
    room.lastBroadcastTick = -1;
    room.lastEventCount = 0;
  }

  /** V3.3: 預先載入無頭渲染器（只做一次，所有房間共用）。 */
  _ensureVisionRenderer() {
    if (this.visionRenderer || this.visionRendererPromise) return this.visionRendererPromise;
    this.visionRendererPromise = loadHeadlessRenderer()
      .then((r) => {
        this.visionRenderer = r;
        return r;
      })
      .catch((err) => {
        this.visionRendererError = err.message;
        this.visionRendererPromise = null;
        return null;
      });
    return this.visionRendererPromise;
  }

  /**
   * V3.3: 開局配兵請求。純視覺房間會附上己方視角的戰前地形圖（JPEG），
   * 一般房間維持 V3.1 格式（含 slots 座標）。
   */
  async _sendPreMatchRequest(room, conn, team) {
    const base = {
      type: 'pre_match_request',
      roomCode: room.code,
      team,
      mapId: room.mapId,
      budget: room.budgets[team],
    };
    if (!room.visionOnly) {
      conn.sendJson({ ...base, slots: MAPS[room.mapId].slots[team] });
      return;
    }
    const renderer = this.visionRenderer || (await this._ensureVisionRenderer());
    if (!renderer || !conn.isOpen() || !room.engine) {
      conn.sendJson({ ...base, vision: true, image_b64: null, error: this.visionRendererError || 'renderer unavailable' });
      return;
    }
    const shot = renderer.captureTeamFrame(room.engine, team);
    conn.sendJson({
      ...base,
      vision: true,
      image_mime: 'image/jpeg',
      image_b64: shot.base64,
      // 坑位代號 P1–P6 的格子名稱屬於公開規則（規則書第六節），不含任何敵情
      slot_ids: (MAPS[room.mapId].slots[team] || []).map((s) => ({ id: s.id, grid: s.grid })),
    });
  }

  _isPvpRoom(room) {
    return room.seats.blue.controller === 'human' && room.seats.red.controller === 'human';
  }

  _isCompetitiveRoom(room) {
    const b = room.seats.blue.controller;
    const r = room.seats.red.controller;
    const isNonPc = (c) => c === 'human' || c === 'ws_agent';
    if (isNonPc(b) && isNonPc(r)) return true;
    const hostMem = room.hostClientId ? this.clientMembership.get(room.hostClientId) : null;
    if (hostMem && (hostMem.role === 'blue' || hostMem.role === 'red')) {
      const opp = hostMem.role === 'blue' ? r : b;
      if (isNonPc(opp)) return true;
    }
    return false;
  }

  _roomSummary(room) {
    return {
      code: room.code,
      name: room.name,
      hostClientId: room.hostClientId,
      status: room.status,
      mapId: room.mapId,
      mapNameZh: MAPS[room.mapId]?.nameZh || room.mapId,
      budgets: { ...room.budgets },
      seed: room.seed,
      isPrivate: Boolean(room.isPrivate),
      visionOnly: Boolean(room.visionOnly),
      allowSpectators: Boolean(room.allowSpectators),
      spectatorDelaySec: room.spectatorDelaySec,
      pauseQuota: { ...room.pauseQuota },
      pauseEndsAt: room.pauseEndsAt || null,
      isPvp: this._isPvpRoom(room),
      isCompetitive: this._isCompetitiveRoom(room),
      lastReplayId: room.lastReplayId || null,
      spectatorCount: room.spectators.size,
      seats: {
        blue: {
          controller: room.seats.blue.controller,
          occupied: Boolean(room.seats.blue.clientId),
          connected: Boolean(room.seats.blue.conn && room.seats.blue.conn.isOpen()),
          playerName:
            room.seats.blue.playerName ||
            (room.seats.blue.controller.startsWith('pc') ? room.seats.blue.controller.toUpperCase() : ''),
          ready: Boolean(room.seats.blue.ready),
          hasPreMatch: Boolean(room.seats.blue.preMatch),
        },
        red: {
          controller: room.seats.red.controller,
          occupied: Boolean(room.seats.red.clientId),
          connected: Boolean(room.seats.red.conn && room.seats.red.conn.isOpen()),
          playerName:
            room.seats.red.playerName ||
            (room.seats.red.controller.startsWith('pc') ? room.seats.red.controller.toUpperCase() : ''),
          ready: Boolean(room.seats.red.ready),
          hasPreMatch: Boolean(room.seats.red.preMatch),
        },
      },
    };
  }

  _forEachRoomMember(room, fn) {
    for (const team of ['blue', 'red']) {
      const s = room.seats[team];
      if (s.conn && s.conn.isOpen()) {
        fn(s.conn, team, s.isAgent);
      }
    }
    for (const sp of room.spectators.values()) {
      if (sp.conn && sp.conn.isOpen()) {
        fn(sp.conn, 'spectator', false);
      }
    }
  }

  _broadcastRoomUpdate(room) {
    const summary = this._roomSummary(room);
    this._forEachRoomMember(room, (conn) => {
      const msg = { type: 'room_update', room: summary };
      if (conn.id === room.hostClientId) {
        msg.agentTokens = { ...room.agentTokens };
      }
      conn.sendJson(msg);
    });
  }

  /** V3.3: 該席位是否為「純視覺 AI」— 是的話伺服器絕不下發任何 state JSON。 */
  _isVisionAgentSeat(room, team) {
    return Boolean(room.visionOnly && (team === 'blue' || team === 'red') && room.seats[team].isAgent);
  }

  _sendStateToConn(room, conn, role, isAgent) {
    if (isAgent && room.visionOnly) return; // V3.3: vision-only agents never receive state JSON
    const state = serializeStateForRole(room.engine, room.scoreTracker, role, {
      includeScores: !isAgent,
    });
    if (state) conn.sendJson(state);
  }

  _broadcastState(room, { forceReliable = false } = {}) {
    if (!room.engine) return;
    const sendFn = (conn, payload) =>
      forceReliable ? conn.sendJson(payload) : conn.sendJsonIfReady(payload);

    for (const team of ['blue', 'red']) {
      const seat = room.seats[team];
      if (this._isVisionAgentSeat(room, team)) continue; // V3.3: image-only channel
      if (seat.conn && seat.conn.isOpen()) {
        const state = serializeStateForRole(room.engine, room.scoreTracker, team, {
          includeScores: !seat.isAgent,
        });
        sendFn(seat.conn, state);
      }
    }

    if (room.spectators.size > 0) {
      const spectState = serializeStateForRole(room.engine, room.scoreTracker, 'spectator', {
        includeScores: true,
      });
      if (room.status === 'running' && room.spectatorDelaySec > 0) {
        const tick = room.engine.tick;
        const newThoughts = room.pendingSpectatorThoughts.splice(0);
        const last = room.spectatorBuffer[room.spectatorBuffer.length - 1];
        if (last && last.tick === tick) {
          last.state = spectState;
          if (newThoughts.length > 0) last.thoughts.push(...newThoughts);
        } else {
          room.spectatorBuffer.push({ tick, state: spectState, thoughts: newThoughts });
        }

        const releaseTick = tick - room.spectatorDelaySec * TICK_RATE;
        let latestToSend = null;
        const thoughtsToSend = [];
        while (room.spectatorBuffer.length > 0 && room.spectatorBuffer[0].tick <= releaseTick) {
          const item = room.spectatorBuffer.shift();
          latestToSend = item.state;
          if (item.thoughts?.length) thoughtsToSend.push(...item.thoughts);
        }
        if (latestToSend || thoughtsToSend.length > 0) {
          for (const sp of room.spectators.values()) {
            if (!sp.conn || !sp.conn.isOpen()) continue;
            if (latestToSend) sp.conn.sendJsonIfReady(latestToSend);
            for (const th of thoughtsToSend) sp.conn.sendJson(th);
          }
        }
      } else {
        for (const sp of room.spectators.values()) {
          if (sp.conn && sp.conn.isOpen()) sendFn(sp.conn, spectState);
        }
      }
    }
  }

  _assignHostIfNeeded(room) {
    if (room.hostClaimRequired) {
      room.hostClientId = null;
      return;
    }
    const curMember = room.hostClientId ? this.clientMembership.get(room.hostClientId) : null;
    if (curMember && curMember.roomCode === room.code) return;
    if (room.seats.blue.clientId && !room.seats.blue.isAgent && room.seats.blue.conn) {
      room.hostClientId = room.seats.blue.clientId;
      return;
    }
    if (room.seats.red.clientId && !room.seats.red.isAgent && room.seats.red.conn) {
      room.hostClientId = room.seats.red.clientId;
      return;
    }
    for (const cid of room.spectators.keys()) {
      room.hostClientId = cid;
      return;
    }
    room.hostClientId = null;
  }

  _maybeCleanupRoom(room) {
    if (!room) return;
    const hasSeat = ['blue', 'red'].some((t) => room.seats[t].clientId !== null);
    if (!hasSeat && room.spectators.size === 0) {
      if (room.timer) {
        clearInterval(room.timer);
        room.timer = null;
      }
      this._clearPauseTimer(room);
      this._clearDisconnectTimer(room.code, 'blue');
      this._clearDisconnectTimer(room.code, 'red');
      this._clearEmptyRoomTimer(room.code);
      this.rooms.delete(room.code);
    }
  }

  _initRoomRecord(opts = {}, hostClientId = null) {
    if (this.rooms.size >= this.maxRooms) {
      return { ok: false, error: 'SERVER_FULL', message: `已達伺服器房間數上限 (${this.maxRooms})` };
    }

    const mapId = MAPS[opts.mapId] ? opts.mapId : 'fortress';
    const defBudgets = MAPS[mapId].defaultBudgets;
    const budgets = {
      blue: Math.max(15, Math.min(200, Math.floor(Number(opts.budgets?.blue) || defBudgets.blue))),
      red: Math.max(15, Math.min(200, Math.floor(Number(opts.budgets?.red) || defBudgets.red))),
    };
    const blueCtrl = CONTROLLERS.has(opts.blueController) ? opts.blueController : 'human';
    const redCtrl = CONTROLLERS.has(opts.redController) ? opts.redController : 'human';
    const code = randomRoomCode(this.rooms);
    const playerName = String(opts.playerName || '指揮官').trim().slice(0, 24) || '指揮官';
    const roomName = String(opts.name || `${playerName} 的戰術房`).trim().slice(0, 40) || `房間 ${code}`;

    const hasHuman = blueCtrl === 'human' || redCtrl === 'human';
    const defaultDelay = hasHuman ? 15 : 0;
    const rawDelay = opts.spectatorDelaySec;
    const spectatorDelaySec = Number.isFinite(Number(rawDelay))
      ? Math.max(0, Math.min(60, Math.floor(Number(rawDelay))))
      : defaultDelay;

    const room = {
      code,
      name: roomName,
      hostClientId,
      status: 'lobby',
      mapId,
      budgets,
      seed: Number.isFinite(opts.seed) ? Math.floor(opts.seed) : (Date.now() & 0x7fffffff) || 12345,
      createdAt: new Date().toISOString(),
      isPrivate: Boolean(opts.isPrivate),
      // V3.3: 純視覺房間 — 外部 WS AI 只收到己方迷霧視角 JPEG 與己方單位回執
      visionOnly: Boolean(opts.visionOnly),
      allowSpectators: opts.allowSpectators !== false,
      spectatorDelaySec,
      pauseQuota: { blue: 2, red: 2 },
      agentTokens: {
        blue: crypto.randomBytes(12).toString('hex'),
        red: crypto.randomBytes(12).toString('hex'),
      },
      hostToken: crypto.randomBytes(12).toString('hex'),
      hostClaimRequired: false,
      lastReplayId: null,
      seats: {
        blue: this._createSeat(blueCtrl),
        red: this._createSeat(redCtrl),
      },
      spectators: new Map(),
      spectatorBuffer: [],
      pendingSpectatorThoughts: [],
      engine: null,
      scoreTracker: null,
      timer: null,
      lastBroadcastTick: -1,
      lastEventCount: 0,
      pcLastDecisionTick: { blue: -999, red: -999 },
      chat: [],
    };

    room.seats.blue.preMatch = getDefaultPreMatch(mapId, 'blue', budgets.blue, 2);
    room.seats.red.preMatch = getDefaultPreMatch(mapId, 'red', budgets.red, 2);
    this.rooms.set(code, room);
    this._buildLobbyPreviewEngine(room);
    if (room.visionOnly) this._ensureVisionRenderer();
    return { ok: true, room };
  }

  createEmptyRoom(opts = {}) {
    const created = this._initRoomRecord(opts, null);
    if (!created.ok) return created;
    created.room.hostClaimRequired = true;
    this._scheduleEmptyRoomExpiry(created.room);
    return {
      ok: true,
      room: this._roomSummary(created.room),
      agentTokens: { ...created.room.agentTokens },
      hostToken: created.room.hostToken,
    };
  }

  claimHost(client, hostToken) {
    const mem = this.clientMembership.get(client.id);
    if (!mem) return { ok: false, error: 'NOT_IN_ROOM' };
    const room = this.rooms.get(mem.roomCode);
    if (!room) return { ok: false, error: 'ROOM_NOT_FOUND' };
    if (!hostToken || hostToken !== room.hostToken) {
      return { ok: false, error: 'INVALID_HOST_TOKEN', message: '房主權杖無效' };
    }
    room.hostClientId = client.id;
    room.hostClaimRequired = false;
    this._broadcastRoomUpdate(room);
    return { ok: true, room: this._roomSummary(room), agentTokens: { ...room.agentTokens } };
  }

  createRoom(client, opts = {}) {
    if (this.clientMembership.has(client.id)) {
      this.leaveRoom(client);
    }

    const created = this._initRoomRecord(opts, client.id);
    if (!created.ok) return created;
    const room = created.room;
    const playerName = String(opts.playerName || '指揮官').trim().slice(0, 24) || '指揮官';

    let joinRole = opts.joinRole;
    if (!joinRole || joinRole === 'auto') {
      joinRole =
        room.seats.blue.controller === 'human'
          ? 'blue'
          : room.seats.red.controller === 'human'
            ? 'red'
            : 'spectator';
    }

    const res = this.joinRoom(client, { roomCode: room.code, role: joinRole, playerName });
    if (!res.ok) {
      return this.joinRoom(client, { roomCode: room.code, role: 'spectator', playerName });
    }
    return { ...res, created: true };
  }

  joinRoom(client, { roomCode, role = 'auto', playerName = '玩家', agentToken = '', hostToken = '' } = {}) {
    const code = String(roomCode || '').trim().toUpperCase();
    const room = this.rooms.get(code);
    if (!room) {
      return { ok: false, error: 'ROOM_NOT_FOUND', message: `找不到房間 ${code}` };
    }

    if (this.clientMembership.has(client.id)) {
      const prev = this.clientMembership.get(client.id);
      if (prev.roomCode === code) {
        const msg = {
          ok: true,
          role: prev.role,
          room: this._roomSummary(room),
          reconnectToken:
            prev.role === 'blue' || prev.role === 'red' ? room.seats[prev.role].reconnectToken : null,
        };
        if (client.id === room.hostClientId) msg.agentTokens = { ...room.agentTokens };
        return msg;
      }
      this.leaveRoom(client);
    }

    const cleanName = String(playerName || '玩家').trim().slice(0, 24) || '玩家';
    const reqRole = String(role || 'auto').toLowerCase();
    let assignedRole = null;
    let isAgent = false;

    if (reqRole === 'agent_blue' || reqRole === 'agent_red') {
      const team = reqRole === 'agent_blue' ? 'blue' : 'red';
      const seat = room.seats[team];
      if (seat.controller !== 'ws_agent') {
        return { ok: false, error: 'SEAT_NOT_AGENT', message: `${team} 席位目前設定為 ${seat.controller}` };
      }
      if (room.status !== 'lobby') {
        return { ok: false, error: 'MATCH_IN_PROGRESS', message: '對戰進行中不允許外部 Agent 加入' };
      }
      if (seat.clientId || seat.tokenConsumed) {
        return { ok: false, error: 'SEAT_TAKEN', message: `${team} 席位已有 Agent 登入（若需重連請使用 rejoin）` };
      }
      if (!agentToken || agentToken !== room.agentTokens[team]) {
        return { ok: false, error: 'INVALID_AGENT_TOKEN', message: '外部 Agent Token 無效或缺失' };
      }
      assignedRole = team;
      isAgent = true;
    } else if (reqRole === 'blue' || reqRole === 'red') {
      if (room.status !== 'lobby') {
        return { ok: false, error: 'MATCH_IN_PROGRESS', message: '對戰進行中不可加入參戰席位（請使用重連憑證）' };
      }
      const seat = room.seats[reqRole];
      if (seat.controller !== 'human') {
        return { ok: false, error: 'SEAT_NOT_HUMAN', message: `${reqRole} 席位目前設定為 ${seat.controller}` };
      }
      if (seat.clientId) {
        return { ok: false, error: 'SEAT_TAKEN', message: `${reqRole} 席位已有玩家` };
      }
      assignedRole = reqRole;
    } else if (reqRole === 'auto') {
      if (room.status === 'lobby' && room.seats.blue.controller === 'human' && !room.seats.blue.clientId) {
        assignedRole = 'blue';
      } else if (room.status === 'lobby' && room.seats.red.controller === 'human' && !room.seats.red.clientId) {
        assignedRole = 'red';
      } else {
        if (!room.allowSpectators) {
          return { ok: false, error: 'SPECTATORS_DISABLED', message: '參戰席位已滿且房主已關閉觀戰' };
        }
        assignedRole = 'spectator';
      }
    } else if (reqRole === 'spectator') {
      if (!room.allowSpectators) {
        return { ok: false, error: 'SPECTATORS_DISABLED', message: '房主已關閉此房間的觀戰功能' };
      }
      assignedRole = 'spectator';
    } else {
      return { ok: false, error: 'INVALID_ROLE', message: `不支援的角色: ${reqRole}` };
    }

    this._clearEmptyRoomTimer(room.code);

    if (hostToken && hostToken === room.hostToken && !isAgent) {
      room.hostClientId = client.id;
      room.hostClaimRequired = false;
    }

    let reconnectToken = null;
    if (assignedRole === 'blue' || assignedRole === 'red') {
      this._clearDisconnectTimer(room.code, assignedRole);
      const seat = room.seats[assignedRole];
      reconnectToken = crypto.randomBytes(12).toString('hex');
      seat.clientId = client.id;
      seat.conn = client;
      seat.isAgent = isAgent;
      if (isAgent) seat.tokenConsumed = true;
      seat.playerName = cleanName;
      seat.disconnectedAt = null;
      seat.reconnectToken = reconnectToken;
      if (!isAgent && !room.hostClientId && !room.hostClaimRequired) {
        room.hostClientId = client.id;
      }
    } else {
      room.spectators.set(client.id, { conn: client, playerName: cleanName });
      if (!room.hostClientId && !room.hostClaimRequired) {
        room.hostClientId = client.id;
      }
    }

    this.clientMembership.set(client.id, { roomCode: room.code, role: assignedRole, isAgent });

    const joinPayload = {
      type: 'joined',
      roomCode: room.code,
      role: assignedRole,
      isAgent,
      reconnectToken,
      room: this._roomSummary(room),
      preMatch: assignedRole === 'blue' || assignedRole === 'red' ? room.seats[assignedRole].preMatch : null,
      chat: room.chat.slice(-20),
    };
    if (client.id === room.hostClientId) {
      joinPayload.agentTokens = { ...room.agentTokens };
    }
    client.sendJson(joinPayload);

    if (!(assignedRole === 'spectator' && room.status === 'running' && room.spectatorDelaySec > 0)) {
      this._sendStateToConn(room, client, assignedRole, isAgent);
    }
    this._broadcastRoomUpdate(room);

    if (isAgent && room.status === 'lobby') {
      this._sendPreMatchRequest(room, client, assignedRole).catch(() => {});
    }

    const res = { ok: true, role: assignedRole, isAgent, reconnectToken, room: this._roomSummary(room) };
    if (client.id === room.hostClientId) res.agentTokens = { ...room.agentTokens };
    return res;
  }

  rejoinRoom(client, { roomCode, reconnectToken } = {}) {
    const code = String(roomCode || '').trim().toUpperCase();
    const room = this.rooms.get(code);
    if (!room) {
      return { ok: false, error: 'ROOM_NOT_FOUND', message: `找不到房間 ${code}` };
    }
    if (!reconnectToken) {
      return { ok: false, error: 'INVALID_TOKEN', message: '缺少重連憑證' };
    }

    for (const team of ['blue', 'red']) {
      const seat = room.seats[team];
      if (seat.reconnectToken && seat.reconnectToken === reconnectToken) {
        this._clearDisconnectTimer(code, team);
        this._clearEmptyRoomTimer(code);
        if (this.clientMembership.has(client.id)) {
          this.leaveRoom(client);
        }
        const prevClientId = seat.clientId;
        if (prevClientId && prevClientId !== client.id) {
          this.clientMembership.delete(prevClientId);
          if (room.hostClientId === prevClientId) room.hostClientId = client.id;
        }
        seat.clientId = client.id;
        seat.conn = client;
        seat.disconnectedAt = null;
        this.clientMembership.set(client.id, { roomCode: code, role: team, isAgent: seat.isAgent });

        const joinPayload = {
          type: 'joined',
          rejoined: true,
          roomCode: code,
          role: team,
          isAgent: seat.isAgent,
          reconnectToken: seat.reconnectToken,
          room: this._roomSummary(room),
          preMatch: seat.preMatch,
          chat: room.chat.slice(-20),
        };
        if (client.id === room.hostClientId) {
          joinPayload.agentTokens = { ...room.agentTokens };
        }
        client.sendJson(joinPayload);
        this._sendStateToConn(room, client, team, seat.isAgent);
        this._broadcastRoomUpdate(room);
        this._broadcastChatSystem(room, `${seat.playerName} (${team === 'blue' ? '藍方' : '紅方'}) 已重新連線！`);
        return { ok: true, role: team, room: this._roomSummary(room) };
      }
    }

    return { ok: false, error: 'TOKEN_EXPIRED', message: '重連憑證已失效或席位已被接管' };
  }

  leaveRoom(client) {
    const mem = this.clientMembership.get(client.id);
    if (!mem) return { ok: false };
    const room = this.rooms.get(mem.roomCode);
    this.clientMembership.delete(client.id);
    if (!room) return { ok: true };

    if (mem.role === 'spectator') {
      room.spectators.delete(client.id);
    } else if (mem.role === 'blue' || mem.role === 'red') {
      const seat = room.seats[mem.role];
      if (seat.clientId === client.id) {
        this._clearDisconnectTimer(room.code, mem.role);
        // V3.2: remember who was seated before clearing, so the replay/戰報 keeps the real name
        const leaverName = this._rememberPlayerName(room, mem.role);
        seat.clientId = null;
        seat.conn = null;
        seat.playerName = seat.controller.startsWith('pc') ? seat.controller.toUpperCase() : '';
        seat.ready = seat.controller.startsWith('pc');
        seat.isAgent = false;
        seat.tokenConsumed = false;
        seat.reconnectToken = null;
        seat.disconnectedAt = null;
        if (seat.controller === 'ws_agent') {
          room.agentTokens[mem.role] = crypto.randomBytes(12).toString('hex');
        }

        if (room.status === 'running' || room.status === 'paused') {
          room.engine?.submitCommand(
            mem.role,
            { forfeit: true, reason: `${mem.role === 'blue' ? '藍方' : '紅方'}${leaverName ? ` ${leaverName} ` : ''}主動離開對戰判負` },
            true
          );
          this._finishMatch(room).catch(() => {});
        }
      }
    }

    this._assignHostIfNeeded(room);
    this._broadcastRoomUpdate(room);
    this._maybeCleanupRoom(room);
    return { ok: true };
  }

  switchSeat(client, targetRole) {
    const mem = this.clientMembership.get(client.id);
    if (!mem) return { ok: false, error: 'NOT_IN_ROOM' };
    const room = this.rooms.get(mem.roomCode);
    if (!room) return { ok: false, error: 'ROOM_NOT_FOUND' };
    if (room.status !== 'lobby') return { ok: false, error: 'MATCH_IN_PROGRESS' };
    if (mem.isAgent) return { ok: false, error: 'AGENT_CANNOT_SWITCH' };

    const target = String(targetRole || '').toLowerCase();
    if (target === mem.role) return { ok: true, role: target };

    const playerName =
      mem.role === 'spectator'
        ? room.spectators.get(client.id)?.playerName || '玩家'
        : room.seats[mem.role].playerName || '玩家';

    if (target === 'blue' || target === 'red') {
      const seat = room.seats[target];
      if (seat.controller !== 'human') return { ok: false, error: 'SEAT_NOT_HUMAN' };
      if (seat.clientId) return { ok: false, error: 'SEAT_TAKEN' };
    } else if (target === 'spectator') {
      if (!room.allowSpectators) return { ok: false, error: 'SPECTATORS_DISABLED' };
    } else {
      return { ok: false, error: 'INVALID_ROLE' };
    }

    if (mem.role === 'spectator') {
      room.spectators.delete(client.id);
    } else {
      const prevSeat = room.seats[mem.role];
      prevSeat.clientId = null;
      prevSeat.conn = null;
      prevSeat.playerName = '';
      prevSeat.ready = false;
      prevSeat.reconnectToken = null;
      prevSeat.disconnectedAt = null;
    }

    let reconnectToken = null;
    if (target === 'spectator') {
      room.spectators.set(client.id, { conn: client, playerName });
    } else {
      const nextSeat = room.seats[target];
      reconnectToken = crypto.randomBytes(12).toString('hex');
      nextSeat.clientId = client.id;
      nextSeat.conn = client;
      nextSeat.playerName = playerName;
      nextSeat.ready = false;
      nextSeat.reconnectToken = reconnectToken;
    }

    this.clientMembership.set(client.id, { roomCode: room.code, role: target, isAgent: false });
    const joinPayload = {
      type: 'joined',
      roomCode: room.code,
      role: target,
      isAgent: false,
      reconnectToken,
      room: this._roomSummary(room),
      preMatch: target === 'blue' || target === 'red' ? room.seats[target].preMatch : null,
    };
    if (client.id === room.hostClientId) {
      joinPayload.agentTokens = { ...room.agentTokens };
    }
    client.sendJson(joinPayload);
    this._sendStateToConn(room, client, target, false);
    this._broadcastRoomUpdate(room);
    return { ok: true, role: target };
  }

  updateConfig(client, cfg = {}) {
    const mem = this.clientMembership.get(client.id);
    if (!mem) return { ok: false, error: 'NOT_IN_ROOM' };
    const room = this.rooms.get(mem.roomCode);
    if (!room) return { ok: false, error: 'ROOM_NOT_FOUND' };
    if (room.hostClientId !== client.id) return { ok: false, error: 'NOT_HOST' };
    if (room.status !== 'lobby') return { ok: false, error: 'MATCH_IN_PROGRESS' };

    if (typeof cfg.isPrivate === 'boolean') room.isPrivate = cfg.isPrivate;
    if (typeof cfg.visionOnly === 'boolean') {
      room.visionOnly = cfg.visionOnly;
      if (room.visionOnly) this._ensureVisionRenderer();
    }
    if (typeof cfg.allowSpectators === 'boolean') room.allowSpectators = cfg.allowSpectators;
    if (Number.isFinite(Number(cfg.spectatorDelaySec))) {
      room.spectatorDelaySec = Math.max(0, Math.min(60, Math.floor(Number(cfg.spectatorDelaySec))));
    }

    if (cfg.mapId && MAPS[cfg.mapId] && cfg.mapId !== room.mapId) {
      room.mapId = cfg.mapId;
      room.budgets = { ...MAPS[cfg.mapId].defaultBudgets };
      room.seats.blue.preMatch = getDefaultPreMatch(room.mapId, 'blue', room.budgets.blue, 2);
      room.seats.red.preMatch = getDefaultPreMatch(room.mapId, 'red', room.budgets.red, 2);
      for (const t of ['blue', 'red']) {
        if (!room.seats[t].controller.startsWith('pc')) room.seats[t].ready = false;
      }
    }

    if (cfg.budgets) {
      const oldBlue = room.budgets.blue;
      const oldRed = room.budgets.red;
      if (Number.isFinite(Number(cfg.budgets.blue))) {
        room.budgets.blue = Math.max(15, Math.min(200, Math.floor(Number(cfg.budgets.blue))));
      }
      if (Number.isFinite(Number(cfg.budgets.red))) {
        room.budgets.red = Math.max(15, Math.min(200, Math.floor(Number(cfg.budgets.red))));
      }
      if (room.budgets.blue !== oldBlue) {
        room.seats.blue.preMatch = getDefaultPreMatch(room.mapId, 'blue', room.budgets.blue, 2);
        if (!room.seats.blue.controller.startsWith('pc')) room.seats.blue.ready = false;
      }
      if (room.budgets.red !== oldRed) {
        room.seats.red.preMatch = getDefaultPreMatch(room.mapId, 'red', room.budgets.red, 2);
        if (!room.seats.red.controller.startsWith('pc')) room.seats.red.ready = false;
      }
    }

    if (cfg.controllers) {
      for (const team of ['blue', 'red']) {
        const nextCtrl = cfg.controllers[team];
        if (!nextCtrl || !CONTROLLERS.has(nextCtrl)) continue;
        const seat = room.seats[team];
        if (seat.controller !== nextCtrl) {
          this._clearDisconnectTimer(room.code, team);

          // Evict any prior occupant/stale clientId cleanly (even if currently disconnected)
          if (seat.clientId) {
            const oldId = seat.clientId;
            const oldConn = seat.conn;
            const oldName = seat.playerName || '玩家';
            const wasAgent = seat.isAgent;

            if (oldConn && !wasAgent && room.allowSpectators && oldConn.isOpen()) {
              room.spectators.set(oldId, { conn: oldConn, playerName: oldName });
              this.clientMembership.set(oldId, { roomCode: room.code, role: 'spectator', isAgent: false });
              const joinPayload = {
                type: 'joined',
                roomCode: room.code,
                role: 'spectator',
                isAgent: false,
                room: this._roomSummary(room),
              };
              if (oldId === room.hostClientId) joinPayload.agentTokens = { ...room.agentTokens };
              oldConn.sendJson(joinPayload);
            } else {
              this.clientMembership.delete(oldId);
              if (oldConn && oldConn.isOpen()) {
                oldConn.sendJson({ type: 'error', error: 'CONTROLLER_CHANGED', message: '房主已切換此席位控制器' });
                if (wasAgent) oldConn.close(1000, 'Controller changed');
              }
            }
          }

          seat.controller = nextCtrl;
          seat.clientId = null;
          seat.conn = null;
          seat.isAgent = false;
          seat.tokenConsumed = false;
          seat.reconnectToken = null;
          seat.disconnectedAt = null;
          room.agentTokens[team] = crypto.randomBytes(12).toString('hex');
          seat.ready = nextCtrl.startsWith('pc');
          if (nextCtrl.startsWith('pc')) {
            const lvl = Number(nextCtrl.slice(2)) || 2;
            seat.playerName = nextCtrl.toUpperCase();
            seat.preMatch = getDefaultPreMatch(room.mapId, team, room.budgets[team], lvl);
          } else {
            seat.playerName = '';
          }
        }
      }
    }

    this._assignHostIfNeeded(room);
    this._buildLobbyPreviewEngine(room);
    this._broadcastRoomUpdate(room);
    this._broadcastState(room, { forceReliable: true });
    return { ok: true, room: this._roomSummary(room) };
  }

  submitPreMatch(client, { preMatch, ready } = {}) {
    const mem = this.clientMembership.get(client.id);
    if (!mem) return { ok: false, error: 'NOT_IN_ROOM' };
    if (mem.role !== 'blue' && mem.role !== 'red') {
      return { ok: false, error: 'NOT_SEATED_COMMANDER' };
    }
    const room = this.rooms.get(mem.roomCode);
    if (!room) return { ok: false, error: 'ROOM_NOT_FOUND' };
    if (room.status !== 'lobby') return { ok: false, error: 'MATCH_ALREADY_STARTED' };

    const seat = room.seats[mem.role];
    if (seat.clientId !== client.id) return { ok: false, error: 'STALE_SEAT' };

    let preMatchChanged = false;
    if (preMatch && Array.isArray(preMatch.units) && preMatch.units.length > 0) {
      const tmp = new GameEngineV31({
        mapId: room.mapId,
        seed: room.seed,
        budgets: room.budgets,
        preMatch: { [mem.role]: preMatch },
      });
      seat.preMatch = tmp.preMatch[mem.role];
      preMatchChanged = true;
    }
    if (typeof ready === 'boolean') {
      seat.ready = ready;
    } else if (mem.isAgent) {
      seat.ready = true;
    }

    if (preMatchChanged) {
      this._buildLobbyPreviewEngine(room);
    }
    this._broadcastRoomUpdate(room);
    if (preMatchChanged) {
      this._broadcastState(room, { forceReliable: true });
    }
    return { ok: true, preMatch: seat.preMatch, ready: seat.ready };
  }

  setReady(client, ready) {
    return this.submitPreMatch(client, { ready: Boolean(ready) });
  }

  startMatch(client) {
    const mem = this.clientMembership.get(client.id);
    if (!mem) return { ok: false, error: 'NOT_IN_ROOM' };
    const room = this.rooms.get(mem.roomCode);
    if (!room) return { ok: false, error: 'ROOM_NOT_FOUND' };
    if (room.hostClientId !== client.id) return { ok: false, error: 'NOT_HOST' };
    if (room.status !== 'lobby') {
      return { ok: false, error: 'INVALID_STATE', message: '只有大廳待機狀態可開始對戰' };
    }
    if (room.visionOnly && !this.visionRenderer) {
      this._ensureVisionRenderer();
      return {
        ok: false,
        error: this.visionRendererError ? 'VISION_RENDERER_UNAVAILABLE' : 'VISION_RENDERER_LOADING',
        message: this.visionRendererError || '純視覺渲染器載入中，請稍候再開始',
      };
    }

    for (const team of ['blue', 'red']) {
      const s = room.seats[team];
      const teamZh = team === 'blue' ? '藍方' : '紅方';
      if (s.controller === 'human') {
        if (!s.conn || !s.conn.isOpen()) {
          return { ok: false, error: 'PLAYER_MISSING', team, message: `${teamZh}玩家尚未加入連線` };
        }
        if (!s.ready) {
          return { ok: false, error: 'NOT_READY', team, message: `${teamZh}尚未按下準備就緒` };
        }
      } else if (s.controller === 'ws_agent') {
        if (!s.conn || !s.conn.isOpen()) {
          return { ok: false, error: 'AGENT_MISSING', team, message: `${teamZh}外部 WS AI 尚未連線` };
        }
      }
      if (!s.preMatch) {
        const lvl = s.controller.startsWith('pc') ? Number(s.controller.slice(2)) || 2 : 2;
        s.preMatch = getDefaultPreMatch(room.mapId, team, room.budgets[team], lvl);
      }
    }

    room.seed = (Date.now() & 0x7fffffff) || 12345;
    room.engine = new GameEngineV31({
      mapId: room.mapId,
      seed: room.seed,
      budgets: room.budgets,
      preMatch: {
        blue: room.seats.blue.preMatch,
        red: room.seats.red.preMatch,
      },
    });
    room.scoreTracker = createScoreTracker();
    room.status = 'running';
    room.pauseQuota = { blue: 2, red: 2 };
    room.spectatorBuffer = [];
    room.pendingSpectatorThoughts = [];
    room.lastBroadcastTick = -1;
    room.lastEventCount = 0;
    room.pcLastDecisionTick = { blue: -999, red: -999 };
    room.lastReplayId = null;
    room.finalPlayerNames = {};
    this._clearPauseTimer(room);

    if (room.timer) {
      clearInterval(room.timer);
      room.timer = null;
    }

    const startPayload = {
      type: 'match_start',
      roomCode: room.code,
      mapId: room.mapId,
      seed: room.seed,
      budgets: { ...room.budgets },
      spectatorDelaySec: room.spectatorDelaySec,
    };
    this._forEachRoomMember(room, (conn) => conn.sendJson(startPayload));
    this._broadcastRoomUpdate(room);
    this._broadcastState(room, { forceReliable: false });
    this._broadcastChatSystem(
      room,
      `對戰開始！地圖：${room.engine.map.nameZh}｜預算 ${room.budgets.blue} vs ${room.budgets.red}`
    );

    room.timer = setInterval(() => this._stepRoom(room), this.tickIntervalMs);
    return { ok: true, seed: room.seed };
  }

  _stepRoom(room) {
    if (this.destroyed || room.status !== 'running' || !room.engine) return;
    const engine = room.engine;
    const prev = snapshotForScoreTracker(engine);
    engine.step();
    updateScoreTracker(room.scoreTracker, engine, prev);

    for (const team of ['blue', 'red']) {
      const seat = room.seats[team];
      if (seat.controller.startsWith('pc')) {
        const lvl = Number(seat.controller.slice(2)) || 2;
        const intervalTicks = (lvl === 1 ? 12 : lvl === 2 ? 8 : 5) * TICK_RATE;
        if (
          engine.lockRemaining[team] <= 0.01 &&
          engine.tick >= 20 &&
          engine.tick - room.pcLastDecisionTick[team] >= intervalTicks
        ) {
          room.pcLastDecisionTick[team] = engine.tick;
          const cmd = decidePcCommand(engine, team, lvl);
          if (cmd) {
            const res = engine.submitCommand(team, cmd);
            if (res.accepted && cmd.thought && engine.tick % 120 < 40) {
              this._broadcastThought(room, team, `[PC ${team === 'blue' ? '藍' : '紅'}] ${cmd.thought}`);
            }
          }
        }
      } else if (seat.controller === 'ws_agent' && seat.conn && seat.conn.isOpen()) {
        const preTrigger = engine.consumePreCaptureFlag(team);
        const periodicReady = engine.lockRemaining[team] <= 0.01 && engine.tick % 20 === 2;
        if ((preTrigger || periodicReady) && this._isVisionAgentSeat(room, team)) {
          // V3.3 純視覺：只送己方迷霧視角 JPEG + 己方單位回執，不含任何敵方或地圖 JSON
          if (this.visionRenderer) {
            const shot = this.visionRenderer.captureTeamFrame(engine, team);
            seat.conn.sendJsonIfReady({
              type: 'frame',
              vision: true,
              tick: engine.tick,
              seconds: Number((engine.tick / TICK_RATE).toFixed(1)),
              lock_remaining: Number(engine.lockRemaining[team].toFixed(2)),
              in_combat: engine.inCombat[team],
              image_mime: 'image/jpeg',
              image_b64: shot.base64,
              own: engine.getTeamSnapshot(team),
            });
          }
        } else if (preTrigger || periodicReady) {
          seat.conn.sendJsonIfReady({
            type: 'frame',
            tick: engine.tick,
            seconds: Number((engine.tick / TICK_RATE).toFixed(1)),
            lock_remaining: Number(engine.lockRemaining[team].toFixed(2)),
            in_combat: engine.inCombat[team],
            snapshot: engine.getTeamSnapshot(team),
            state: serializeStateForRole(engine, room.scoreTracker, team, { includeScores: false }),
          });
        }
      }
    }

    const eventsChanged = engine.eventLog.length !== room.lastEventCount;
    if (eventsChanged) {
      room.lastEventCount = engine.eventLog.length;
    }

    if (engine.finished) {
      this._finishMatch(room).catch(() => {});
      return;
    }

    if (eventsChanged || engine.tick - room.lastBroadcastTick >= 2) {
      room.lastBroadcastTick = engine.tick;
      this._broadcastState(room, { forceReliable: false });
    }
  }

  _broadcastThought(room, team, text) {
    const payload = { type: 'thought', team, text, tick: room.engine?.tick || 0 };
    for (const t of ['blue', 'red']) {
      const s = room.seats[t];
      if (!s.conn || !s.conn.isOpen()) continue;
      if (room.status === 'running' && t !== team) continue;
      s.conn.sendJson(payload);
    }
    if (room.spectators.size > 0) {
      if (room.status === 'running' && room.spectatorDelaySec > 0) {
        room.pendingSpectatorThoughts.push(payload);
      } else {
        for (const sp of room.spectators.values()) {
          if (sp.conn && sp.conn.isOpen()) sp.conn.sendJson(payload);
        }
      }
    }
  }

  _broadcastChatSystem(room, text) {
    const entry = {
      sender: '系統',
      role: 'system',
      text,
      ts: new Date().toISOString(),
    };
    room.chat.push(entry);
    if (room.chat.length > 80) room.chat.shift();
    this._forEachRoomMember(room, (conn) => conn.sendJson({ type: 'chat', ...entry }));
  }

  submitCommand(client, payload = {}) {
    const mem = this.clientMembership.get(client.id);
    if (!mem) return { ok: false, error: 'NOT_IN_ROOM' };
    if (mem.role !== 'blue' && mem.role !== 'red') {
      return { ok: false, error: 'SPECTATOR_CANNOT_COMMAND' };
    }
    const room = this.rooms.get(mem.roomCode);
    if (!room || !room.engine) return { ok: false, error: 'ROOM_NOT_FOUND' };
    if (room.status !== 'running') return { ok: false, error: 'MATCH_NOT_RUNNING' };

    const seat = room.seats[mem.role];
    if (seat.clientId !== client.id) return { ok: false, error: 'STALE_SEAT' };

    // Prevent regular command packet from secretly invoking forfeit bypass without calling forfeit()
    const cleanPayload = { ...payload };
    delete cleanPayload.forfeit;

    const res = room.engine.submitCommand(mem.role, cleanPayload, true);
    client.sendJson({ type: 'ack', ...res });
    if (res.accepted) {
      if (cleanPayload.thought) {
        this._broadcastThought(
          room,
          mem.role,
          `[${seat.playerName || (mem.role === 'blue' ? '藍' : '紅')}] ${String(cleanPayload.thought).slice(0, 120)}`
        );
      }
      room.lastBroadcastTick = room.engine.tick;
      this._broadcastState(room, { forceReliable: false });
    }
    return { ok: true, ...res };
  }

  togglePause(client) {
    const mem = this.clientMembership.get(client.id);
    if (!mem) return { ok: false, error: 'NOT_IN_ROOM' };
    const room = this.rooms.get(mem.roomCode);
    if (!room) return { ok: false, error: 'ROOM_NOT_FOUND' };
    if (room.status !== 'running' && room.status !== 'paused') {
      return { ok: false, error: 'INVALID_STATE' };
    }

    const isComp = this._isCompetitiveRoom(room);
    if (isComp) {
      if (mem.role !== 'blue' && mem.role !== 'red') {
        return { ok: false, error: 'SPECTATOR_CANNOT_PAUSE' };
      }
      if (room.seats[mem.role].clientId !== client.id) {
        return { ok: false, error: 'STALE_SEAT' };
      }
      if (room.status === 'running') {
        if (room.pauseQuota[mem.role] <= 0) {
          return { ok: false, error: 'PAUSE_QUOTA_EXCEEDED', message: '本局暫停次數已用完 (限 2 次)' };
        }
        room.pauseQuota[mem.role] -= 1;
      }
    } else if (room.hostClientId !== client.id) {
      return { ok: false, error: 'NOT_HOST' };
    }

    room.status = room.status === 'running' ? 'paused' : 'running';
    this._clearPauseTimer(room);
    if (room.status === 'paused' && isComp) {
      // V3.2: competitive pauses are time-boxed so a player cannot stall indefinitely
      room.pauseEndsAt = Date.now() + this.maxPauseMs;
      room.pauseTimer = setTimeout(() => this._autoResume(room), this.maxPauseMs);
      room.pauseTimer.unref?.();
    }
    this._broadcastRoomUpdate(room);
    const actor = mem.role === 'blue' ? '藍方' : mem.role === 'red' ? '紅方' : '房主';
    const limitNote =
      room.status === 'paused' && isComp ? `（最長 ${Math.ceil(this.maxPauseMs / 1000)} 秒後自動恢復）` : '';
    this._broadcastChatSystem(room, `${actor}${room.status === 'paused' ? '暫停了對戰' : '恢復了對戰'}${limitNote}`);
    return { ok: true, status: room.status, pauseQuota: { ...room.pauseQuota }, pauseEndsAt: room.pauseEndsAt || null };
  }

  _clearPauseTimer(room) {
    if (room.pauseTimer) {
      clearTimeout(room.pauseTimer);
      room.pauseTimer = null;
    }
    room.pauseEndsAt = null;
  }

  /**
   * V3.2: snapshot a seat's display name while a match is live, so clearing the seat
   * (leave / disconnect timeout) does not turn the replay player into "HUMAN".
   */
  _rememberPlayerName(room, team) {
    const seat = room.seats[team];
    const name = seat.playerName || '';
    if (name && (room.status === 'running' || room.status === 'paused')) {
      room.finalPlayerNames = room.finalPlayerNames || {};
      room.finalPlayerNames[team] = name;
    }
    return name;
  }

  _autoResume(room) {
    room.pauseTimer = null;
    room.pauseEndsAt = null;
    if (this.destroyed || !this.rooms.has(room.code) || room.status !== 'paused') return;
    room.status = 'running';
    this._broadcastRoomUpdate(room);
    this._broadcastChatSystem(room, '暫停時間已到，系統自動恢復對戰');
  }

  forfeit(client) {
    const mem = this.clientMembership.get(client.id);
    if (!mem) return { ok: false, error: 'NOT_IN_ROOM' };
    if (mem.role !== 'blue' && mem.role !== 'red') return { ok: false, error: 'SPECTATOR_CANNOT_FORFEIT' };
    const room = this.rooms.get(mem.roomCode);
    if (!room || !room.engine) return { ok: false, error: 'ROOM_NOT_FOUND' };
    if (room.status !== 'running' && room.status !== 'paused') {
      return { ok: false, error: 'MATCH_NOT_RUNNING' };
    }
    if (room.seats[mem.role].clientId !== client.id) {
      return { ok: false, error: 'STALE_SEAT' };
    }

    const res = room.engine.submitCommand(
      mem.role,
      { forfeit: true, reason: `${mem.role === 'blue' ? '藍方' : '紅方'}投降｜${mem.role === 'blue' ? '紅方' : '藍方'}獲勝` },
      true
    );
    this._finishMatch(room).catch(() => {});
    return { ok: true, winner: res.winner };
  }

  spawnWeather(client, weatherType) {
    const mem = this.clientMembership.get(client.id);
    if (!mem) return { ok: false, error: 'NOT_IN_ROOM' };
    const room = this.rooms.get(mem.roomCode);
    if (!room || !room.engine) return { ok: false, error: 'ROOM_NOT_FOUND' };
    if (this._isCompetitiveRoom(room)) {
      return { ok: false, error: 'WEATHER_DISABLED_IN_COMPETITIVE', message: '對戰競技房停用手動天候工具' };
    }
    if (room.hostClientId !== client.id) return { ok: false, error: 'NOT_HOST' };
    if (room.status !== 'running') return { ok: false, error: 'MATCH_NOT_RUNNING' };

    room.engine.spawnWeatherEvent(weatherType);
    this._broadcastState(room, { forceReliable: false });
    return { ok: true };
  }

  rematch(client) {
    const mem = this.clientMembership.get(client.id);
    if (!mem) return { ok: false, error: 'NOT_IN_ROOM' };
    const room = this.rooms.get(mem.roomCode);
    if (!room) return { ok: false, error: 'ROOM_NOT_FOUND' };
    if (room.hostClientId !== client.id) return { ok: false, error: 'NOT_HOST' };
    if (room.status !== 'finished') {
      return { ok: false, error: 'MATCH_NOT_FINISHED', message: '僅限完賽後可開啟下一局' };
    }

    if (room.timer) {
      clearInterval(room.timer);
      room.timer = null;
    }
    room.status = 'lobby';
    room.spectatorBuffer = [];
    room.pendingSpectatorThoughts = [];
    for (const team of ['blue', 'red']) {
      const seat = room.seats[team];
      seat.ready = seat.controller.startsWith('pc') || (seat.isAgent && Boolean(seat.conn && seat.conn.isOpen()));
    }
    this._buildLobbyPreviewEngine(room);
    this._broadcastRoomUpdate(room);
    this._broadcastState(room, { forceReliable: true });
    return { ok: true };
  }

  sendChat(client, text) {
    const mem = this.clientMembership.get(client.id);
    if (!mem) return { ok: false, error: 'NOT_IN_ROOM' };
    const room = this.rooms.get(mem.roomCode);
    if (!room) return { ok: false, error: 'ROOM_NOT_FOUND' };
    const clean = String(text || '').trim().slice(0, 240);
    if (!clean) return { ok: false, error: 'EMPTY_CHAT' };

    let sender = '觀戰者';
    if (mem.role === 'blue' || mem.role === 'red') {
      sender = room.seats[mem.role].playerName || (mem.role === 'blue' ? '藍方' : '紅方');
    } else {
      sender = room.spectators.get(client.id)?.playerName || '觀戰者';
    }

    const entry = {
      sender,
      role: mem.role,
      text: clean,
      ts: new Date().toISOString(),
    };
    room.chat.push(entry);
    if (room.chat.length > 80) room.chat.shift();
    this._forEachRoomMember(room, (conn) => conn.sendJson({ type: 'chat', ...entry }));
    return { ok: true };
  }

  _updateReplayIndex(summaryEntry) {
    const run = async () => {
      await fs.mkdir(this.replaysDir, { recursive: true });
      const indexPath = path.join(this.replaysDir, 'index.json');
      let list = [];
      try {
        const raw = await fs.readFile(indexPath, 'utf8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) list = parsed;
      } catch {
        list = [];
      }

      list = [summaryEntry, ...list.filter((x) => x.id !== summaryEntry.id)];
      if (MAX_RETAINED_REPLAYS > 0 && list.length > MAX_RETAINED_REPLAYS) {
        const evicted = list.splice(MAX_RETAINED_REPLAYS);
        for (const old of evicted) {
          if (old?.id && /^[A-Za-z0-9._-]+$/.test(old.id)) {
            fs.unlink(path.join(this.replaysDir, `${old.id}.replay.json`)).catch(() => {});
          }
        }
      }
      const tmpPath = path.join(this.replaysDir, `index.json.tmp.${crypto.randomBytes(6).toString('hex')}`);
      await fs.writeFile(tmpPath, JSON.stringify(list, null, 2), 'utf8');
      await fs.rename(tmpPath, indexPath);
    };

    const next = this._indexQueue.then(run, run);
    this._indexQueue = next.catch(() => {});
    return next;
  }

  async _finishMatch(room) {
    if (room.status === 'finished') return;
    room.status = 'finished';
    if (room.timer) {
      clearInterval(room.timer);
      room.timer = null;
    }
    this._clearPauseTimer(room);

    const engine = room.engine;
    const finalScores = computeMatchScores(engine, room.scoreTracker);
    const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    const replayId = `match-${stamp}-${room.code}-${engine.mapId}`;
    room.lastReplayId = replayId;

    const replay = engine.exportReplay();
    const nameFor = (team) =>
      room.seats[team].playerName || room.finalPlayerNames?.[team] || room.seats[team].controller.toUpperCase();
    replay.players = {
      blue: nameFor('blue'),
      red: nameFor('red'),
    };
    replay.meta = {
      version: '3.3',
      replayId,
      roomCode: room.code,
      roomName: room.name,
      bluePlayer: replay.players.blue,
      redPlayer: replay.players.red,
      finalScores,
      finishedAt: new Date().toISOString(),
    };

    try {
      await fs.mkdir(this.replaysDir, { recursive: true });
      const outFile = path.join(this.replaysDir, `${replayId}.replay.json`);
      await fs.writeFile(outFile, JSON.stringify(replay, null, 2), 'utf8');
      await this._updateReplayIndex({
        id: replayId,
        mapId: replay.mapId,
        mapNameZh: MAPS[replay.mapId]?.nameZh || replay.mapId,
        winner: replay.winner,
        totalTicks: replay.totalTicks,
        bluePlayer: replay.players.blue,
        redPlayer: replay.players.red,
        scores: finalScores,
        finishedAt: replay.meta.finishedAt,
      });
    } catch {
      // Non-fatal on read-only fs
    }

    room.spectatorBuffer = [];
    room.pendingSpectatorThoughts = [];
    this._broadcastRoomUpdate(room);
    this._broadcastState(room, { forceReliable: true });

    this._forEachRoomMember(room, (conn, _role, isAgent) => {
      if (isAgent) {
        conn.sendJson({
          type: 'match_end',
          winner: engine.winner,
          winReason: engine.winReason,
          replayId,
        });
      } else {
        conn.sendJson({
          type: 'match_end',
          winner: engine.winner,
          winReason: engine.winReason,
          scores: finalScores,
          replayId,
          studioUrl: `/v33/studio3d/?replay=${encodeURIComponent(replayId)}`,
        });
      }
    });

    this._broadcastChatSystem(
      room,
      `對戰結束：${engine.winReason}｜評分 藍 ${finalScores.blue.total}分[${finalScores.blue.grade}] vs 紅 ${finalScores.red.total}分[${finalScores.red.grade}]`
    );

    // V3.2: room-leak fix. When a match ends because the last participant left or timed out
    // (e.g. human vs PC), nobody remains to trigger _maybeCleanupRoom. Schedule expiry so the
    // finished room does not stay in memory forever and count against maxRooms.
    if (this._isRoomEmpty(room) && this.rooms.get(room.code) === room) {
      this._scheduleEmptyRoomExpiry(room);
    }
  }

  _isRoomEmpty(room) {
    return !['blue', 'red'].some((t) => room.seats[t].clientId !== null) && room.spectators.size === 0;
  }

  handleDisconnect(client) {
    const mem = this.clientMembership.get(client.id);
    if (!mem) return;
    const room = this.rooms.get(mem.roomCode);
    this.clientMembership.delete(client.id);
    if (!room) return;

    if (mem.role === 'spectator') {
      room.spectators.delete(client.id);
      this._assignHostIfNeeded(room);
      this._broadcastRoomUpdate(room);
      this._maybeCleanupRoom(room);
      return;
    }

    const team = mem.role;
    const seat = room.seats[team];
    if (seat.clientId !== client.id) return;

    if (seat.isAgent && room.status !== 'running' && room.status !== 'paused') {
      seat.clientId = null;
      seat.conn = null;
      seat.isAgent = false;
      seat.tokenConsumed = false;
      seat.ready = false;
      seat.playerName = '';
      seat.reconnectToken = null;
      seat.disconnectedAt = null;
      room.agentTokens[team] = crypto.randomBytes(12).toString('hex');

      this._assignHostIfNeeded(room);
      this._broadcastRoomUpdate(room);
      this._maybeCleanupRoom(room);
      return;
    }

    seat.conn = null;
    seat.disconnectedAt = Date.now();
    this._assignHostIfNeeded(room);
    this._broadcastRoomUpdate(room);
    const graceMs =
      room.status === 'running' || room.status === 'paused'
        ? seat.isAgent
          ? this.agentDisconnectGraceMs
          : this.disconnectGraceMs
        : this.lobbyDisconnectGraceMs;
    this._broadcastChatSystem(
      room,
      `${seat.playerName || team} 暫時斷線（保留席位 ${Math.ceil(graceMs / 1000)} 秒供重連）`
    );

    this._clearDisconnectTimer(room.code, team);
    const timer = setTimeout(() => {
      this.disconnectTimers.delete(`${room.code}:${team}`);
      const r = this.rooms.get(room.code);
      if (!r) return;
      const s = r.seats[team];
      if (!s.conn && s.disconnectedAt) {
        const oldId = s.clientId;
        if (oldId) this.clientMembership.delete(oldId);
        // V3.2: keep the disconnected player's name for the replay before clearing the seat
        const timedOutName = this._rememberPlayerName(r, team);
        s.clientId = null;
        s.playerName = '';
        s.isAgent = false;
        s.tokenConsumed = false;
        s.ready = false;
        s.reconnectToken = null;
        s.disconnectedAt = null;
        r.agentTokens[team] = crypto.randomBytes(12).toString('hex');

        if (r.status === 'running' || r.status === 'paused') {
          r.engine?.submitCommand(
            team,
            { forfeit: true, reason: `${team === 'blue' ? '藍方' : '紅方'}${timedOutName ? ` ${timedOutName} ` : ''}斷線逾時判負` },
            true
          );
          this._finishMatch(r).catch(() => {});
        } else {
          this._assignHostIfNeeded(r);
          this._broadcastRoomUpdate(r);
          this._maybeCleanupRoom(r);
        }
      }
    }, graceMs);
    timer.unref?.();
    this.disconnectTimers.set(`${room.code}:${team}`, timer);
  }

  listRooms() {
    return Array.from(this.rooms.values())
      .filter((r) => !r.isPrivate)
      .map((r) => this._roomSummary(r));
  }

  async listReplays() {
    const indexPath = path.join(this.replaysDir, 'index.json');
    try {
      const raw = await fs.readFile(indexPath, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.slice(0, MAX_LISTED_REPLAYS);
    } catch {
      // Fallback one-time scan to build index.json
    }

    try {
      const files = await fs.readdir(this.replaysDir);
      const replayFiles = files
        .filter((f) => f.endsWith('.replay.json'))
        .sort()
        .reverse()
        .slice(0, MAX_LISTED_REPLAYS);

      const out = [];
      for (const f of replayFiles) {
        const id = f.replace(/\.replay\.json$/, '');
        try {
          const raw = await fs.readFile(path.join(this.replaysDir, f), 'utf8');
          const parsed = JSON.parse(raw);
          out.push({
            id,
            mapId: parsed.mapId,
            mapNameZh: MAPS[parsed.mapId]?.nameZh || parsed.mapId,
            winner: parsed.winner,
            totalTicks: parsed.totalTicks,
            bluePlayer: parsed.meta?.bluePlayer || parsed.players?.blue || '藍方',
            redPlayer: parsed.meta?.redPlayer || parsed.players?.red || '紅方',
            scores: parsed.meta?.finalScores || null,
            finishedAt: parsed.meta?.finishedAt || null,
          });
        } catch {
          // skip corrupt
        }
      }
      if (out.length > 0) {
        await fs.writeFile(indexPath, JSON.stringify(out, null, 2), 'utf8').catch(() => {});
      }
      return out;
    } catch {
      return [];
    }
  }

  async getReplay(id) {
    if (!id || !/^[A-Za-z0-9._-]+$/.test(id) || id.includes('..')) {
      return null;
    }
    const cleanId = id.replace(/\.replay\.json$/, '');
    const filePath = path.join(this.replaysDir, `${cleanId}.replay.json`);
    const resolvedDir = path.resolve(this.replaysDir);
    const resolvedFile = path.resolve(filePath);
    if (!resolvedFile.startsWith(resolvedDir + path.sep)) return null;
    try {
      const txt = await fs.readFile(resolvedFile, 'utf8');
      return JSON.parse(txt);
    } catch {
      return null;
    }
  }

  destroy() {
    this.destroyed = true;
    for (const room of this.rooms.values()) {
      if (room.timer) {
        clearInterval(room.timer);
        room.timer = null;
      }
      this._clearPauseTimer(room);
    }
    for (const t of this.disconnectTimers.values()) clearTimeout(t);
    for (const t of this.emptyRoomTimers.values()) clearTimeout(t);
    this.disconnectTimers.clear();
    this.emptyRoomTimers.clear();
    this.rooms.clear();
    this.clientMembership.clear();
  }
}
