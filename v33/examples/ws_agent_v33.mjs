/**
 * V3.3 外部 WebSocket AI Agent 範例（Token 驗證 + 伺服器權威霧限）
 * 用法：node v33/examples/ws_agent_v33.mjs <ROOM_CODE> <AGENT_TOKEN> [blue|red] [ws://localhost:8787]
 */
const roomCode = (process.argv[2] || '').trim().toUpperCase();
const agentToken = (process.argv[3] || '').trim();
const team = process.argv[4] === 'red' ? 'red' : 'blue';
const baseWs = (process.argv[5] || 'ws://localhost:8787').replace(/\/+$/, '');

if (!roomCode || !agentToken) {
  console.error(
    '用法: node v33/examples/ws_agent_v33.mjs <ROOM_CODE> <AGENT_TOKEN> [blue|red] [ws://localhost:8787]'
  );
  process.exit(1);
}

const url = `${baseWs}/ws`;
console.log(`[Bot V3.3] 連線至 ${url} 並驗證房間 ${roomCode} (${team}) ...`);
const ws = new WebSocket(url);

let lastCmdSec = -99;

ws.addEventListener('open', () => {
  ws.send(
    JSON.stringify({
      type: 'join_room',
      roomCode,
      role: `agent_${team}`,
      agentToken,
      playerName: `V31-Bot-${team}`,
    })
  );
});

ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data);

  if (msg.type === 'joined') {
    console.log(`[Bot V3.3] 驗證成功，已進入房間 ${msg.roomCode} (${msg.role})，地圖=${msg.room?.mapId}`);
  } else if (msg.type === 'pre_match_request') {
    const slots = msg.slots || [];
    const relaySlot = slots.find((s) => s.id === 'P3')?.grid || 'H6';
    const turretSlot = slots.find((s) => s.id === 'P1')?.grid || (team === 'blue' ? 'D9' : 'E2');
    const payload = {
      thought: 'V3.3 連線 AI：重裝守砲台 + 雙狗突襲中繼點 + 工蜂支援',
      hq: { mode: 'radar_pulse', radar_grid: relaySlot },
      units: [
        { type: 'heavy', target_grid: turretSlot, stance: 'hold', focus: 'heavy', retreat_hp: 25 },
        { type: 'dog', target_grid: relaySlot, stance: 'advance', focus: 'support', retreat_hp: 25 },
        { type: 'dog', target_grid: relaySlot, stance: 'advance', focus: 'low_hp', retreat_hp: 25 },
        { type: 'repair', target_grid: turretSlot, stance: 'evade', focus: 'heavy', retreat_hp: 35 },
      ],
    };
    ws.send(JSON.stringify({ type: 'pre_match_submit', preMatch: payload, ready: true }));
    console.log('[Bot V3.3] 已提交開局配兵並就緒');
  } else if (msg.type === 'frame') {
    if (msg.lock_remaining <= 0.05 && msg.seconds - lastCmdSec >= 2) {
      lastCmdSec = msg.seconds;
      const prefix = team === 'blue' ? 'B' : 'R';
      const visibleEnemies = (msg.state?.units || []).filter((u) => u.team !== team && !u.isHq && u.alive);
      ws.send(
        JSON.stringify({
          type: 'command',
          payload: {
            thought: `Bot V3.3 t=${msg.seconds}s：視野敵軍 ${visibleEnemies.length} 隻，推進控點`,
            hq: { mode: msg.in_combat ? 'focus_fire' : 'radar_pulse', radar_grid: 'H6' },
            units: [
              { id: `${prefix}1`, target_grid: 'H6', stance: 'skirmish', focus: 'low_hp', retreat_hp: 25 },
              { id: `${prefix}2`, target_grid: 'H6', stance: 'advance', focus: 'support', retreat_hp: 25 },
              { id: `${prefix}3`, target_grid: 'H6', stance: 'advance', focus: 'low_hp', retreat_hp: 25 },
            ],
          },
        })
      );
    }
  } else if (msg.type === 'ack') {
    console.log(`[Bot V3.3] 指令回執: ${msg.status} (lock=${msg.lockSeconds ?? msg.lockRemaining}s)`);
  } else if (msg.type === 'match_end') {
    console.log(`[Bot V3.3] 對戰結束！勝方: ${msg.winner} (${msg.winReason}) replayId=${msg.replayId}`);
    ws.close();
  } else if (msg.type === 'error') {
    console.error(`[Bot V3.3] 錯誤: ${msg.error} - ${msg.message}`);
  }
});
