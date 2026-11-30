/**
 * V3.3.1 回放傷害來源分析：重新模擬回放，拆解雙方主營血量變化的來源。
 *
 * 用法：node V3.3.2_BOT/tools/analyze_damage.mjs <replay.json> [--md]
 *
 * 輸出：
 * - 每方主營：開局 / 期末血量、中繼點軌道打擊次數與傷害、其他傷害（交戰／砲擊）估計、回血合計
 * - 中繼點：雙方持有秒數、易手次數、首次佔領時間
 * - 機動單位：雙方陣亡數
 * - 每 30 秒主營血量時間軸
 * - reproduced：重算結果（勝方、雙方主營血量）是否與回放紀錄一致（確保分析可信）
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TICK_RATE } from '../engine/constants.js';
import { GameEngineV31 } from '../engine/engineV31.js';

const TEAMS = ['blue', 'red'];
const ZH = { blue: '藍方', red: '紅方' };

export function analyzeHqDamage(replay) {
  const eng = GameEngineV31.fromReplay(replay);
  const cmds = [...(replay.commands || [])].sort((a, b) => a.tick - b.tick);
  const total = Math.max(0, replay.totalTicks || 0);
  const hq = Object.fromEntries(TEAMS.map((t) => [t, eng.units.find((u) => u.isHq && u.team === t)]));
  const stat = Object.fromEntries(
    TEAMS.map((t) => [
      t,
      { startHp: hq[t].hp, maxHp: hq[t].maxHp, relayStrikes: 0, relayDamage: 0, otherDamage: 0, healed: 0, unitsLost: 0, relayHoldTicks: 0 },
    ])
  );
  const relays = Object.fromEntries((eng.map.relays || []).map((r) => [r.id, { id: r.id, grid: r.grid, name: r.nameZh, flips: 0, firstCapture: null, lastOwner: r.owner || null }]));
  const seenFx = new WeakSet();
  const timeline = [];
  const snap = () => timeline.push({ sec: Math.round(eng.tick / TICK_RATE), blue: Math.round(hq.blue.hp), red: Math.round(hq.red.hp) });
  snap();

  let ci = 0;
  const alivePrev = new Map(eng.units.map((u) => [u.id, u.alive]));
  const applyCmdsAtTick = () => {
    while (ci < cmds.length && cmds[ci].tick === eng.tick) {
      eng.submitCommand(cmds[ci].team, cmds[ci].payload, false);
      ci++;
    }
  };

  while (eng.tick < total && !eng.finished) {
    applyCmdsAtTick();
    if (eng.finished) break;
    const before = { blue: hq.blue.hp, red: hq.red.hp };
    eng.step();

    // 新出現的軌道打擊特效 → 被打的是 x2,y2 那一方的主營（引擎在同一段程式扣 RELAY_STRIKE_DAMAGE）
    const strikes = { blue: 0, red: 0 };
    for (const f of eng.fx) {
      if (f.type !== 'orbital' || seenFx.has(f)) continue;
      seenFx.add(f);
      const victim = TEAMS.find((t) => Math.abs(hq[t].x - f.x2) < 0.01 && Math.abs(hq[t].y - f.y2) < 0.01);
      if (victim) strikes[victim] += 1;
    }
    for (const t of TEAMS) {
      const delta = hq[t].hp - before[t]; // 負值＝本 tick 淨損失
      const relayDmg = Math.min(strikes[t] * 60, Math.max(0, before[t]));
      stat[t].relayStrikes += strikes[t];
      stat[t].relayDamage += relayDmg;
      // 同一 tick 內：淨變化 = 回血 - 中繼打擊 - 其他傷害；回血與其他傷害同時發生時只能看到淨值（估計值）
      const rest = delta + relayDmg;
      if (rest < 0) stat[t].otherDamage += -rest;
      else stat[t].healed += rest;
    }
    for (const r of eng.map.relays || []) {
      const rec = relays[r.id];
      if (r.owner) stat[r.owner].relayHoldTicks += 1;
      if (r.owner !== rec.lastOwner) {
        if (r.owner) {
          rec.flips += 1;
          if (rec.firstCapture === null) rec.firstCapture = { team: r.owner, sec: Number((eng.tick / TICK_RATE).toFixed(1)) };
        }
        rec.lastOwner = r.owner || null;
      }
    }
    for (const u of eng.units) {
      if (!u.isHq && alivePrev.get(u.id) && !u.alive) stat[u.team].unitsLost += 1;
      alivePrev.set(u.id, u.alive);
    }
    if (eng.tick % (30 * TICK_RATE) === 0) snap();
  }
  // 最後一個 tick 上的指令（例如投降）也要套用
  applyCmdsAtTick();
  if (timeline[timeline.length - 1].sec !== Math.round(eng.tick / TICK_RATE)) snap();

  // 回放沒有存主營血量；以勝方、結束 tick 與勝負原因（含時間到的血量）比對
  const reproduced = eng.winner === replay.winner && eng.tick === total && (eng.winReason || '') === (replay.winReason || '');
  const out = {
    reproduced,
    recomputed: { winner: eng.winner, winReason: eng.winReason, ticks: eng.tick },
    recorded: { winner: replay.winner, winReason: replay.winReason, ticks: total },
    teams: Object.fromEntries(
      TEAMS.map((t) => {
        const s = stat[t];
        const endHp = Math.round(hq[t].alive ? hq[t].hp : 0);
        const lost = Math.round(s.startHp - endHp);
        return [
          t,
          {
            startHp: Math.round(s.startHp),
            endHp,
            netLoss: lost,
            relayStrikes: s.relayStrikes,
            relayDamage: Math.round(s.relayDamage),
            relayShareOfDamage: s.relayDamage + s.otherDamage > 0 ? Number((s.relayDamage / (s.relayDamage + s.otherDamage)).toFixed(3)) : 0,
            otherDamageApprox: Math.round(s.otherDamage),
            healedApprox: Math.round(s.healed),
            relayHoldSec: Number((s.relayHoldTicks / TICK_RATE).toFixed(1)),
            unitsLost: s.unitsLost,
          },
        ];
      })
    ),
    relays: Object.values(relays).map(({ lastOwner, ...r }) => ({ ...r, finalOwner: lastOwner })),
    timeline,
  };
  return out;
}

export function damageReportMd(a) {
  const t = a.teams;
  const row = (k) => `| ${ZH[k]} | ${t[k].startHp} → ${t[k].endHp} | ${t[k].netLoss} | ${t[k].relayStrikes} 次 / ${t[k].relayDamage} | ${Math.round(t[k].relayShareOfDamage * 100)}% | ${t[k].otherDamageApprox} | ${t[k].healedApprox} | ${t[k].relayHoldSec}s | ${t[k].unitsLost} |`;
  return [
    '## 主營傷害來源（回放重算）',
    '',
    a.reproduced
      ? `重算結果與紀錄一致（勝方 ${a.recorded.winner}、${a.recorded.ticks} ticks），以下數字可信。`
      : `⚠ 重算結果與紀錄不一致（紀錄 ${a.recorded.winner}／重算 ${a.recomputed.winner}），以下數字僅供參考。`,
    '',
    '| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |',
    '|---|---|---:|---|---:|---:|---:|---:|---:|',
    row('blue'),
    row('red'),
    '',
    '| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |',
    '|---|---|---:|---|',
    ...a.relays.map((r) => `| ${r.name || r.id}（${r.grid}） | ${r.firstCapture ? `${ZH[r.firstCapture.team]} @ ${r.firstCapture.sec}s` : '無'} | ${r.flips} | ${r.finalOwner ? ZH[r.finalOwner] : '中立'} |`),
    '',
    '| 秒 | ' + a.timeline.map((x) => x.sec).join(' | ') + ' |',
    '|---|' + a.timeline.map(() => '---:').join('|') + '|',
    '| 藍方主營 | ' + a.timeline.map((x) => x.blue).join(' | ') + ' |',
    '| 紅方主營 | ' + a.timeline.map((x) => x.red).join(' | ') + ' |',
    '',
    '「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。',
    '',
  ].join('\n');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const file = process.argv[2];
  if (!file) {
    console.error('用法: node V3.3.2_BOT/tools/analyze_damage.mjs <replay.json> [--md]');
    process.exit(2);
  }
  const replay = JSON.parse(fs.readFileSync(file, 'utf8'));
  const a = analyzeHqDamage(replay);
  console.log(process.argv.includes('--md') ? damageReportMd(a) : JSON.stringify(a, null, 2));
}
