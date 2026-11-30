/**
 * V3.3.2_BOT 每 10 秒戰報（只含己方迷霧內資訊，規則同 V3.2 serializeStateForRole／PC Bot）。
 *
 * 揭露規則：
 * - 己方單位：全部欄位
 * - 敵方機動單位：只有所在格已探開（isCellRevealed）才列出；不含目標格／姿態／集火／撤退線
 * - 敵方主營：位置固定公開；血量在迷霧中只給 25% 區間（與 V3.2 相同）
 * - 攻擊己方單位的敵人：在迷霧中的只給「數量」，不給編號、兵種、位置
 * - 中繼點：持有方公開；佔領進度、爭奪中、佔領方只在該格已探開時提供
 * - 橋樑、天候：公開（與 JSON 模式、畫面上方公告一致）
 * - 事件：只列出己方可見的事件（同 V3.2 isEventVisibleToTeam）
 */
import {
  MATCH_DURATION_SEC,
  RELAY_CAPTURE_SEC,
  RELAY_RADIUS,
  RELAY_STRIKE_INTERVAL_SEC,
  TICK_RATE,
  UNIT_SPECS,
  WEATHER_META,
  colRowToGrid,
  dist,
  gridToColRow,
} from '../engine/constants.js';
import { MAPS } from '../engine/maps.js';

export const REPORT_VERSION = 'bot-report-1';
export const ENGAGE_WINDOW_SEC = 3;
export const ZH = { blue: '藍方', red: '紅方' };
const TYPE_ZH = { hq: '主營', heavy: '重裝兵', dog: '機器狗', repair: '維修工蜂', drone: '無人機' };
const WEATHER_NAMES = Object.values(WEATHER_META || {}).map((m) => m.nameZh).filter(Boolean);

const r1 = (n) => Math.round(n * 10) / 10;
const gridOf = (u) => colRowToGrid(u.x, u.y);

export function isEventVisibleToTeam(engine, ev, team) {
  const txt = String(ev?.text || '');
  if (!txt) return false;
  if (WEATHER_NAMES.some((name) => txt.includes(name))) return true;
  if (ev.brokenBy === team) return true;
  const coordMatch = txt.match(/\(([A-P]\d{1,2})\)/);
  if (coordMatch) {
    const cr = gridToColRow(coordMatch[1]);
    if (cr) return engine.isCellRevealed(team, cr.c + 0.5, cr.r + 0.5);
  }
  const teamZh = ZH[team];
  const idPrefix = team === 'blue' ? /\bB\d+\b/ : /\bR\d+\b/;
  return txt.includes(teamZh) || idPrefix.test(txt);
}

/** 每方一個追蹤器：記住上一份戰報時的血量，用來算「這 10 秒損失多少」。 */
export function createReportTracker() {
  return { lastTick: 0, lastHp: {}, lastEventTick: -1 };
}

function unitStatus(engine, u, engaged) {
  if (!u.alive) return 'dead';
  if (u.retreating) return 'retreating';
  if (UNIT_SPECS[u.type]?.canCapture) {
    const relay = engine.map.relays.find((r) => r.owner !== u.team && dist(u.x, u.y, r.x, r.y) <= RELAY_RADIUS);
    if (relay) return 'capturing';
  }
  if (engaged) return 'engaged';
  const tc = gridToColRow(u.targetGrid);
  if (tc && dist(u.x, u.y, tc.c + 0.5, tc.r + 0.5) > 0.75) return 'moving';
  return 'idle';
}

const STATUS_ZH = { dead: '陣亡', retreating: '撤退回血', capturing: '佔領中', engaged: '交戰', moving: '移動', idle: '待命' };

/**
 * 產生某一方的戰報。
 * @param {import('../engine/engineBot.js').GameEngineBot} engine
 * @param {'blue'|'red'} team
 * @param {ReturnType<typeof createReportTracker>} tracker 會被更新
 */
export function buildReport(engine, team, tracker = createReportTracker()) {
  const enemy = team === 'blue' ? 'red' : 'blue';
  const now = engine.tick;
  const since = tracker.lastTick;
  const engageFrom = now - ENGAGE_WINDOW_SEC * TICK_RATE;
  const hits = (engine.hitLog || []).filter((h) => h.tick > since && h.tick <= now);
  const recentHits = (engine.hitLog || []).filter((h) => h.tick > engageFrom && h.tick <= now);
  const revealed = (u) => engine.isCellRevealed(team, u.x, u.y);
  const byId = new Map(engine.units.map((u) => [u.id, u]));

  const own = engine.units
    .filter((u) => u.team === team && !u.isHq)
    .map((u) => {
      const inHits = hits.filter((h) => h.targetId === u.id);
      const outHits = hits.filter((h) => h.attackerId === u.id);
      const attackerIds = [...new Set(inHits.map((h) => h.attackerId))];
      const visibleAttackers = attackerIds.filter((id) => byId.get(id) && byId.get(id).alive && revealed(byId.get(id)));
      const engaged =
        u.alive && recentHits.some((h) => h.targetId === u.id || h.attackerId === u.id);
      const prevHp = tracker.lastHp[u.id] ?? u.maxHp;
      const status = unitStatus(engine, u, engaged);
      return {
        id: u.id,
        type: u.type,
        alive: u.alive,
        hp: Math.round(u.hp),
        maxHp: u.maxHp,
        hpPct: Math.round((u.hp / u.maxHp) * 100),
        grid: gridOf(u),
        targetGrid: u.targetGrid,
        stance: u.stance,
        focus: u.focus,
        retreatHp: u.retreatHp,
        status,
        engaged,
        attackersLast10s: attackerIds.length,
        attackersVisible: visibleAttackers.map((id) => ({ id, type: byId.get(id).type, grid: gridOf(byId.get(id)) })),
        attackersHidden: attackerIds.length - visibleAttackers.length,
        dmgTakenLast10s: Math.round(inHits.reduce((s, h) => s + h.dmg, 0)),
        dmgDealtLast10s: Math.round(outHits.reduce((s, h) => s + h.dmg, 0)),
        killsLast10s: outHits.filter((h) => h.killed).length,
        hpChangeLast10s: Math.round(u.hp - prevHp),
      };
    });

  const myHq = engine.units.find((u) => u.team === team && u.isHq);
  const enemyHq = engine.units.find((u) => u.team === enemy && u.isHq);
  const enemyHqVisible = enemyHq && revealed(enemyHq);
  const quant = (u) => {
    const step = Math.max(1, u.maxHp / 4);
    return u.alive ? Math.min(u.maxHp, Math.ceil(u.hp / step) * step) : 0;
  };

  const enemies = engine.units
    .filter((u) => u.team === enemy && !u.isHq && u.alive && revealed(u))
    .map((u) => ({
      id: u.id,
      type: u.type,
      hp: Math.round(u.hp),
      maxHp: u.maxHp,
      grid: gridOf(u),
      engaged: recentHits.some((h) => h.targetId === u.id || h.attackerId === u.id),
    }));

  const relays = engine.map.relays.map((r) => {
    const vis = engine.isCellRevealed(team, r.x, r.y);
    const out = { id: r.id, name: r.nameZh, grid: r.grid, owner: r.owner || null, visible: vis };
    if (vis) {
      out.contested = Boolean(r.contested);
      out.capturingTeam = r.capturingTeam || null;
      out.captureProgressSec = r1(r.progress || 0);
      out.captureNeedSec = RELAY_CAPTURE_SEC;
    }
    if (r.owner === team || vis) {
      out.nextStrikeInSec = r.owner ? r1(Math.max(0, RELAY_STRIKE_INTERVAL_SEC - (r.strikeTimer || 0))) : null;
    }
    return out;
  });

  const events = (engine.eventLog || [])
    .filter((ev) => ev.tick > since && ev.tick <= now && isEventVisibleToTeam(engine, ev, team))
    .map((ev) => ({ sec: ev.sec, text: ev.text }))
    .reverse();

  const report = {
    version: REPORT_VERSION,
    team,
    mapId: engine.mapId,
    tick: now,
    seconds: r1(now / TICK_RATE),
    secondsLeft: r1(Math.max(0, MATCH_DURATION_SEC - now / TICK_RATE)),
    windowSec: r1((now - since) / TICK_RATE),
    lockRemaining: Number((engine.lockRemaining[team] || 0).toFixed(2)),
    inCombat: Boolean(engine.inCombat[team]),
    exploredPct: Math.round(engine.getExploredRatio(team) * 100),
    hq: {
      own: {
        id: myHq.id,
        grid: gridOf(myHq),
        hp: Math.round(myHq.hp),
        maxHp: myHq.maxHp,
        hpChangeLast10s: Math.round(myHq.hp - (tracker.lastHp[myHq.id] ?? myHq.maxHp)),
        mode: engine.hqState[team].mode,
        radarGrid: engine.hqState[team].radarGrid,
      },
      enemy: {
        id: enemyHq.id,
        grid: gridOf(enemyHq),
        hp: enemyHqVisible ? Math.round(enemyHq.hp) : quant(enemyHq),
        maxHp: enemyHq.maxHp,
        hpQuantized: !enemyHqVisible,
      },
    },
    own,
    enemiesVisible: enemies,
    relays,
    bridges: engine.map.bridges.map((b) => ({ id: b.id, name: b.nameZh, grid: b.grid, broken: Boolean(b.broken), hp: Math.round(b.hp ?? 0) })),
    weather: (engine.activeWeather || []).map((w) => ({
      type: w.type,
      name: w.nameZh,
      zone: w.zoneLabel,
      secondsLeft: r1(Math.max(0, (w.endTick - now) / TICK_RATE)),
    })),
    events,
  };

  // 更新追蹤器
  tracker.lastTick = now;
  for (const u of engine.units) if (u.team === team) tracker.lastHp[u.id] = u.hp;
  return report;
}

/** 戰報轉成給模型看的中文文字（JSON 附在後面）。 */
export function reportToText(rep) {
  const L = [];
  const me = ZH[rep.team];
  L.push(`【戰報】第 ${rep.seconds} 秒（剩 ${rep.secondsLeft} 秒）｜你是${me}｜開圖 ${rep.exploredPct}%`);
  L.push(
    `指令鎖定剩 ${rep.lockRemaining} 秒；${rep.inCombat ? '交戰中（送出後鎖 10 秒）' : '未交戰（送出後鎖 3 秒）'}`
  );
  const h = rep.hq;
  L.push(
    `己方主營 ${h.own.grid} HP ${h.own.hp}/${h.own.maxHp}（近 ${rep.windowSec} 秒 ${h.own.hpChangeLast10s >= 0 ? '+' : ''}${h.own.hpChangeLast10s}）模式 ${h.own.mode} 雷達 ${h.own.radarGrid}`
  );
  L.push(`敵方主營 ${h.enemy.grid} HP ${h.enemy.hpQuantized ? `約 ≤${h.enemy.hp}（在迷霧中，25% 區間）` : h.enemy.hp}/${h.enemy.maxHp}`);
  L.push('中繼點：');
  for (const r of rep.relays) {
    const owner = r.owner ? ZH[r.owner] : '中立';
    const extra = r.visible
      ? `${r.contested ? '｜爭奪中（佔領暫停）' : ''}${r.capturingTeam ? `｜${ZH[r.capturingTeam]}佔領中 ${r.captureProgressSec}/${r.captureNeedSec} 秒` : ''}`
      : '｜（迷霧中，看不到進度）';
    const strike = r.nextStrikeInSec != null ? `｜下次軌道打擊 ${r.nextStrikeInSec} 秒後` : '';
    L.push(`- ${r.id} ${r.name} ${r.grid}：${owner}持有${extra}${strike}`);
  }
  L.push('己方單位：');
  for (const u of rep.own) {
    if (!u.alive) {
      L.push(`- ${u.id} ${TYPE_ZH[u.type]}：陣亡`);
      continue;
    }
    const atk =
      u.attackersLast10s > 0
        ? `受 ${u.attackersLast10s} 單位攻擊（${[
            ...u.attackersVisible.map((a) => `${a.id}${TYPE_ZH[a.type]}@${a.grid}`),
            ...(u.attackersHidden ? [`迷霧中 ${u.attackersHidden} 個`] : []),
          ].join('、')}）承傷 ${u.dmgTakenLast10s}`
        : '未受攻擊';
    L.push(
      `- ${u.id} ${TYPE_ZH[u.type]} HP ${u.hp}/${u.maxHp}（${u.hpPct}%，近期 ${u.hpChangeLast10s >= 0 ? '+' : ''}${u.hpChangeLast10s}）@${u.grid}→${u.targetGrid}｜${STATUS_ZH[u.status]}${u.engaged ? '' : ''}｜${atk}｜輸出 ${u.dmgDealtLast10s}${u.killsLast10s ? ` 擊殺 ${u.killsLast10s}` : ''}｜${u.stance}/${u.focus}/撤${u.retreatHp}%`
    );
  }
  L.push(rep.enemiesVisible.length ? '視野內敵軍：' : '視野內敵軍：無');
  for (const e of rep.enemiesVisible) {
    L.push(`- ${e.id} ${TYPE_ZH[e.type]} HP ${e.hp}/${e.maxHp} @${e.grid}${e.engaged ? '｜交戰中' : ''}`);
  }
  const broken = rep.bridges.filter((b) => b.broken);
  L.push(`橋樑：${rep.bridges.map((b) => `${b.name}${b.grid}${b.broken ? '（已斷）' : ''}`).join('、')}`);
  if (rep.weather.length) L.push(`天候：${rep.weather.map((w) => `${w.name} ${w.zone} 剩 ${w.secondsLeft} 秒`).join('；')}`);
  if (rep.events.length) {
    L.push('本期事件：');
    for (const ev of rep.events) L.push(`- ${ev.sec}s ${ev.text}`);
  }
  void broken;
  return L.join('\n');
}

/** 開局資訊（文字模式取代「戰前地形圖」）。 */
export function buildPreMatchInfo(engine, team) {
  const def = MAPS[engine.mapId];
  return {
    team,
    mapId: engine.mapId,
    mapName: def.nameZh,
    budget: engine.budgets[team],
    hqs: { own: def.hqs[team], enemy: def.hqs[team === 'blue' ? 'red' : 'blue'] },
    slots: (def.slots[team] || []).map((s) => ({ id: s.id, grid: s.grid, label: s.label })),
    relays: def.relays.map((r) => ({ id: r.id, name: r.nameZh, grid: r.grid })),
    bridges: def.bridges.map((b) => ({ id: b.id, name: b.nameZh, grid: b.grid })),
  };
}
