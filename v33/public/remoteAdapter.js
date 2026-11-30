import {
  FOG_H,
  FOG_SUB,
  FOG_W,
  clamp,
} from '../../v3/src/constants.js';
import { createMapInstance } from '../../v3/src/maps.js';

export function decodeBase64ToUint8(b64) {
  if (!b64 || typeof b64 !== 'string') {
    return new Uint8Array(FOG_W * FOG_H);
  }
  if (typeof Buffer !== 'undefined') {
    return new Uint8Array(Buffer.from(b64, 'base64'));
  }
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

/**
 * Adapts server-filtered `state` payloads into the exact shape read by `TacticalRendererV2`.
 */
export class RemoteEngineAdapter {
  constructor(mapId = 'fortress') {
    this.mapId = mapId;
    this.seed = 20261125;
    this.map = createMapInstance(this.mapId);
    this.tick = 0;
    this.finished = false;
    this.winner = null;
    this.winReason = '';
    this.budgets = { ...this.map.defaultBudgets };
    this.hqState = {
      blue: { mode: 'focus_fire', radarGrid: this.map.hqs.blue },
      red: { mode: 'focus_fire', radarGrid: this.map.hqs.red },
    };
    this.lockRemaining = { blue: 0, red: 0 };
    this.inCombat = { blue: false, red: false };
    this.activeWeather = [];
    this.fx = [];
    this.wrecks = [];
    this.eventLog = [];
    this.units = [];
    this.fog = {
      blue: new Uint8Array(FOG_W * FOG_H),
      red: new Uint8Array(FOG_W * FOG_H),
    };
    this.scores = null;
  }

  updateFromServerState(s) {
    if (!s) return;
    if (!this.map || this.mapId !== s.mapId) {
      this.mapId = s.mapId || 'fortress';
      this.map = createMapInstance(this.mapId);
    }
    this.seed = s.seed ?? this.seed;
    this.tick = s.tick ?? 0;
    this.finished = Boolean(s.finished);
    this.winner = s.winner ?? null;
    this.winReason = s.winReason || '';
    if (s.budgets) this.budgets = { ...s.budgets };
    if (s.hqState) {
      this.hqState = {
        blue: { ...(s.hqState.blue || { mode: 'focus_fire', radarGrid: this.map.hqs.blue }) },
        red: { ...(s.hqState.red || { mode: 'focus_fire', radarGrid: this.map.hqs.red }) },
      };
    }
    if (s.lockRemaining) this.lockRemaining = { ...s.lockRemaining };
    if (s.inCombat) this.inCombat = { ...s.inCombat };

    if (Array.isArray(s.bridges)) {
      for (const sb of s.bridges) {
        const local = this.map.bridges.find((b) => b.id === sb.id);
        if (local) {
          local.hp = sb.hp;
          local.maxHp = sb.maxHp ?? local.maxHp;
          local.broken = Boolean(sb.broken);
          local.repairProgress = sb.repairProgress ?? 0;
          local.brokenBy = sb.brokenBy ?? null;
        }
      }
    }

    if (Array.isArray(s.relays)) {
      for (const sr of s.relays) {
        const local = this.map.relays.find((r) => r.id === sr.id);
        if (local) {
          local.owner = sr.owner ?? null;
          local.progress = sr.progress ?? 0;
          local.strikeCooldown = sr.strikeCooldown ?? 0;
        }
      }
    }

    this.activeWeather = Array.isArray(s.activeWeather) ? s.activeWeather : [];
    this.fx = Array.isArray(s.fx) ? s.fx : [];
    this.wrecks = Array.isArray(s.wrecks) ? s.wrecks : [];
    this.eventLog = Array.isArray(s.eventLog) ? s.eventLog : [];
    this.units = Array.isArray(s.units) ? s.units : [];
    if (s.fog) {
      this.fog = {
        blue: decodeBase64ToUint8(s.fog.blue),
        red: decodeBase64ToUint8(s.fog.red),
      };
    }
    if (s.scores) {
      this.scores = s.scores;
    }
  }

  isCellRevealed(team, wx, wy) {
    const arr = this.fog[team];
    if (!arr || arr.length === 0) return false;
    const fc = clamp(Math.floor(wx * FOG_SUB), 0, FOG_W - 1);
    const fr = clamp(Math.floor(wy * FOG_SUB), 0, FOG_H - 1);
    return arr[fr * FOG_W + fc] === 1;
  }

  getExploredRatio(team) {
    const arr = this.fog[team];
    if (!arr || arr.length === 0) return 0;
    let count = 0;
    for (let i = 0; i < arr.length; i++) count += arr[i];
    return count / arr.length;
  }
}
