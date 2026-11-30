import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { createOnlineServer } from '../server.mjs';
import { RemoteEngineAdapter } from '../public/remoteAdapter.js';
import { FOG_H, FOG_SUB, FOG_W, clamp } from '../../v3/src/constants.js';
import { GameEngineV31 } from '../engineV31.js';
import { analyzeReplay } from '../studio/highlightAnalyzerV31.js';
import { clipSegmentToRevealed, serializeStateForRole } from '../roomManager.js';
import { spawn } from 'node:child_process';
import { getDefaultPreMatch } from '../../v3/src/pcCommander.js';
import { createHeadlessRenderer, buildTeamViewEngine } from '../vision/headlessRenderer.mjs';
import {
  sanitizePreMatch,
  sanitizeCommand,
  extractJson,
  findVisionViolation,
  buildSystemPrompt,
  createModelClient,
  estimateCostUsd,
  resolvePrice,
  buildGeminiGenerationConfig,
  buildAnthropicBody,
  parseAnthropicUsage,
} from '../agents/vision_agent.mjs';
import { analyzeHqDamage, damageReportMd } from '../tools/analyze_damage.mjs';
import { decidePcCommand } from '../../v3/src/pcCommander.js';
import { loadImage } from '@napi-rs/canvas';

function connectWs(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    const queue = [];
    const waiters = [];

    const dispatch = (msg) => {
      for (let i = 0; i < waiters.length; i++) {
        if (waiters[i].pred(msg)) {
          const w = waiters.splice(i, 1)[0];
          clearTimeout(w.timer);
          w.resolve(msg);
          return;
        }
      }
      queue.push(msg);
    };

    ws.addEventListener('message', (ev) => {
      try {
        dispatch(JSON.parse(ev.data));
      } catch {
        // ignore
      }
    });

    const helper = {
      ws,
      send(obj) {
        ws.send(JSON.stringify(obj));
      },
      waitFor(pred, timeoutMs = 4000, label = 'message') {
        for (let i = 0; i < queue.length; i++) {
          if (pred(queue[i])) {
            return Promise.resolve(queue.splice(i, 1)[0]);
          }
        }
        return new Promise((res, rej) => {
          const timer = setTimeout(() => {
            const idx = waiters.findIndex((x) => x.resolve === res);
            if (idx >= 0) waiters.splice(idx, 1);
            rej(new Error(`Timed out waiting for ${label}`));
          }, timeoutMs);
          waiters.push({ pred, resolve: res, timer });
        });
      },
      drain(pred = () => true) {
        const matched = [];
        for (let i = queue.length - 1; i >= 0; i--) {
          if (pred(queue[i])) matched.unshift(queue.splice(i, 1)[0]);
        }
        return matched;
      },
      close() {
        try {
          ws.close();
        } catch {
          // ignore
        }
      },
    };

    ws.addEventListener('open', () => resolve(helper));
    ws.addEventListener('error', (err) => reject(err));
  });
}

async function startTestServer(t, opts = {}) {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'arena-v33-test-'));
  const { server, roomManager, close } = createOnlineServer({
    replaysDir: tmpDir,
    tickIntervalMs: 10,
    ...opts,
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseHttp = `http://127.0.0.1:${port}`;
  const baseWs = `ws://127.0.0.1:${port}/ws`;

  t.after(async () => {
    await close();
    await fs.rm(tmpDir, { recursive: true, force: true });
  });

  return { baseHttp, baseWs, port, roomManager, tmpDir };
}

test('V31-1: Public vs private rooms, POST /api/rooms persistence (#12), seat management & chat', async (t) => {
  const { baseHttp, baseWs } = await startTestServer(t);

  // #12 POST /api/rooms persists empty room until clients join
  const postRes = await fetch(`${baseHttp}/api/rooms`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mapId: 'taiji', isPrivate: false, blueController: 'human', redController: 'human' }),
  });
  assert.equal(postRes.status, 201);
  const postJson = await postRes.json();
  assert.equal(postJson.ok, true);
  assert.ok(postJson.agentTokens?.blue);

  const listAfterPost = await (await fetch(`${baseHttp}/api/rooms`)).json();
  assert.equal(listAfterPost.rooms.length, 1);
  assert.equal(listAfterPost.rooms[0].code, postJson.room.code);

  const c1 = await connectWs(baseWs);
  const c2 = await connectWs(baseWs);
  const c3 = await connectWs(baseWs);
  const c4 = await connectWs(baseWs);
  t.after(() => {
    c1.close();
    c2.close();
    c3.close();
    c4.close();
  });

  await c1.waitFor((m) => m.type === 'welcome');
  // Create a private room -> must NOT appear in /api/rooms (#11)
  c1.send({
    type: 'create_room',
    mapId: 'taiji',
    isPrivate: true,
    blueController: 'human',
    redController: 'human',
    playerName: 'Alice',
  });
  const j1 = await c1.waitFor((m) => m.type === 'joined');
  assert.equal(j1.role, 'blue');
  const privCode = j1.roomCode;

  const listWithPriv = await (await fetch(`${baseHttp}/api/rooms`)).json();
  assert.equal(listWithPriv.rooms.some((r) => r.code === privCode), false, 'Private room hidden from list');

  c2.send({ type: 'join_room', roomCode: privCode, role: 'auto', playerName: 'Bob' });
  const j2 = await c2.waitFor((m) => m.type === 'joined');
  assert.equal(j2.role, 'red');

  c3.send({ type: 'join_room', roomCode: privCode, role: 'auto', playerName: 'Spec' });
  const j3 = await c3.waitFor((m) => m.type === 'joined');
  assert.equal(j3.role, 'spectator');

  c4.send({ type: 'join_room', roomCode: privCode, role: 'red', playerName: 'Intruder' });
  const errMsg = await c4.waitFor((m) => m.type === 'error');
  assert.equal(errMsg.error, 'SEAT_TAKEN');

  c2.send({ type: 'switch_seat', role: 'spectator' });
  const j2Spec = await c2.waitFor((m) => m.type === 'joined' && m.role === 'spectator');
  assert.equal(j2Spec.role, 'spectator');

  c1.send({ type: 'chat', text: 'HFGL!' });
  const chatSeen = await c3.waitFor((m) => m.type === 'chat' && m.text === 'HFGL!');
  assert.equal(chatSeen.sender, 'Alice');
});

test('V31-2: Anti-cheat fog, command redaction (#2), HQ bucket (#5), relay (#4), eventLog (#3) & spectator delay (#1)', async (t) => {
  const { baseWs, roomManager } = await startTestServer(t);
  const blue = await connectWs(baseWs);
  const red = await connectWs(baseWs);
  const spec = await connectWs(baseWs);
  const specDisallowed = await connectWs(baseWs);
  t.after(() => {
    blue.close();
    red.close();
    spec.close();
    specDisallowed.close();
  });

  await blue.waitFor((m) => m.type === 'welcome');
  blue.send({
    type: 'create_room',
    mapId: 'fortress',
    budgets: { blue: 100, red: 120 },
    blueController: 'human',
    redController: 'human',
    spectatorDelaySec: 15,
    playerName: 'BlueCmd',
  });
  const jb = await blue.waitFor((m) => m.type === 'joined');
  const code = jb.roomCode;

  red.send({ type: 'join_room', roomCode: code, role: 'red', playerName: 'RedCmd' });
  await red.waitFor((m) => m.type === 'joined');

  spec.send({ type: 'join_room', roomCode: code, role: 'spectator', playerName: 'Obs' });
  await spec.waitFor((m) => m.type === 'joined');

  // Both ready required (#9)
  blue.send({ type: 'set_ready', ready: true });
  red.send({ type: 'set_ready', ready: true });
  await blue.waitFor((m) => m.type === 'room_update' && m.room.seats.red.ready);

  blue.drain();
  red.drain();
  spec.drain();

  blue.send({ type: 'start_match' });
  const sb = await blue.waitFor((m) => m.type === 'state' && m.tick === 0);
  const sr = await red.waitFor((m) => m.type === 'state' && m.tick === 0);

  // #1 Spectator must NOT receive live match frames while spectatorDelaySec=15 is active
  await spec.waitFor((m) => m.type === 'match_start');
  await new Promise((r) => setTimeout(r, 60));
  const specLiveFrames = spec.drain((m) => m.type === 'state');
  assert.equal(specLiveFrames.length, 0, 'Delayed spectator must not get real-time match frames');

  // #2 Unrevealed enemy mobile units stripped; fogged enemy HQ has quantized HP (#5)
  assert.equal(sb.units.filter((u) => u.team === 'red' && !u.isHq).length, 0);
  assert.equal(sr.units.filter((u) => u.team === 'blue' && !u.isHq).length, 0);
  const redHqSeenByBlue = sb.units.find((u) => u.team === 'red' && u.isHq);
  assert.ok(redHqSeenByBlue);
  assert.equal(redHqSeenByBlue.hpQuantized, true);
  assert.equal('targetGrid' in redHqSeenByBlue, false);
  assert.equal('stance' in redHqSeenByBlue, false);
  assert.equal('focus' in redHqSeenByBlue, false);
  assert.equal('retreatHp' in redHqSeenByBlue, false);

  // Directly test serializeStateForRole with a visible enemy unit + fogged relay + fogged enemy event (#2, #3, #4)
  const room = roomManager.rooms.get(code);
  const eng = room.engine;
  const r1 = eng.units.find((u) => u.team === 'red' && !u.isHq);
  // Reveal r1's cell to Blue temporarily & advance a fogged relay + log enemy fogged event
  const fc = clamp(Math.floor(r1.x * FOG_SUB), 0, FOG_W - 1);
  const fr = clamp(Math.floor(r1.y * FOG_SUB), 0, FOG_H - 1);
  eng.fog.blue[fr * FOG_W + fc] = 1;
  const rel0 = eng.map.relays[0];
  const rfc = clamp(Math.floor(rel0.x * FOG_SUB), 0, FOG_W - 1);
  const rfr = clamp(Math.floor(rel0.y * FOG_SUB), 0, FOG_H - 1);
  eng.fog.blue[rfr * FOG_W + rfc] = 0;
  rel0.progress = 0.65;
  eng.eventLog.unshift({ tick: eng.tick, sec: 1, text: '紅方佔領 西北哨站(A1) 進度 90%' });
  eng.eventLog.unshift({ tick: eng.tick, sec: 1, text: '區域性暴雨 (北側河川): 部隊減速！' });

  const { serializeStateForRole } = await import('../roomManager.js');
  const filteredBlue = serializeStateForRole(eng, room.scoreTracker, 'blue');
  const visibleR1 = filteredBlue.units.find((u) => u.id === r1.id);
  assert.ok(visibleR1);
  assert.equal('targetGrid' in visibleR1, false, '#2 enemy targetGrid stripped even when visible');
  assert.equal('stance' in visibleR1, false, '#2 enemy stance stripped');
  assert.equal(filteredBlue.relays[0].progress, 0, '#4 fogged relay progress redacted');
  assert.equal(
    filteredBlue.eventLog.some((e) => e.text.includes('紅方佔領')),
    false,
    '#3 fogged enemy event filtered out'
  );
  assert.equal(
    filteredBlue.eventLog.some((e) => e.text.includes('區域性暴雨')),
    true,
    '#3 global weather event preserved'
  );

  // Test allowSpectators=false blocks spectator joins (#1)
  const noSpecHost = await connectWs(baseWs);
  t.after(() => noSpecHost.close());
  await noSpecHost.waitFor((m) => m.type === 'welcome');
  noSpecHost.send({ type: 'create_room', allowSpectators: false, playerName: 'NoSpec' });
  const jns = await noSpecHost.waitFor((m) => m.type === 'joined');
  specDisallowed.send({ type: 'join_room', roomCode: jns.roomCode, role: 'spectator' });
  const specErr = await specDisallowed.waitFor((m) => m.type === 'error');
  assert.equal(specErr.error, 'SPECTATORS_DISABLED');

  const adapter = new RemoteEngineAdapter('fortress');
  adapter.updateFromServerState(sb);
  assert.ok(adapter.getExploredRatio('blue') > 0);
  assert.equal(adapter.getExploredRatio('red'), 0);
});

test('V31-3: PvP permissions (#8,#9,#10), forfeit replay reproduction (#13), V3.0 scores & replay index (#23)', async (t) => {
  const { baseHttp, baseWs, tmpDir } = await startTestServer(t);
  const blue = await connectWs(baseWs);
  const red = await connectWs(baseWs);
  t.after(() => {
    blue.close();
    red.close();
  });

  await blue.waitFor((m) => m.type === 'welcome');
  blue.send({
    type: 'create_room',
    mapId: 'taiji',
    budgets: { blue: 100, red: 100 },
    blueController: 'human',
    redController: 'human',
    playerName: 'PlayerBlue',
  });
  const jb = await blue.waitFor((m) => m.type === 'joined');
  const code = jb.roomCode;

  // Cannot start before red joins (#9) — Blue readies up first, Red is still missing
  blue.send({ type: 'set_ready', ready: true });
  await blue.waitFor((m) => m.type === 'room_update' && m.room.seats.blue.ready);
  blue.send({ type: 'start_match' });
  const errMissing = await blue.waitFor((m) => m.type === 'error');
  assert.equal(errMissing.error, 'PLAYER_MISSING');

  red.send({ type: 'join_room', roomCode: code, role: 'red', playerName: 'PlayerRed' });
  await red.waitFor((m) => m.type === 'joined');

  // Cannot start before both ready (#9)
  blue.send({ type: 'start_match' });
  const errReady = await blue.waitFor((m) => m.type === 'error');
  assert.equal(errReady.error, 'NOT_READY');

  blue.send({
    type: 'pre_match_submit',
    ready: true,
    preMatch: {
      hq: { mode: 'radar_pulse', radar_grid: 'H6' },
      units: [
        { type: 'heavy', target_grid: 'F5', stance: 'advance', focus: 'heavy', retreat_hp: 25 },
        { type: 'dog', target_grid: 'H6', stance: 'advance', focus: 'support', retreat_hp: 20 },
      ],
    },
  });
  red.send({ type: 'set_ready', ready: true });
  await blue.waitFor((m) => m.type === 'room_update' && m.room.seats.red.ready && m.room.seats.blue.ready);

  blue.send({ type: 'start_match' });
  await blue.waitFor((m) => m.type === 'match_start');
  await blue.waitFor((m) => m.type === 'state' && m.tick >= 2);

  // Host cannot spawn weather or rematch mid-match in competitive PvP (#8, #10)
  blue.send({ type: 'spawn_weather', weatherType: 'rain' });
  const weatherErr = await blue.waitFor((m) => m.type === 'error');
  assert.equal(weatherErr.error, 'WEATHER_DISABLED_IN_COMPETITIVE');

  blue.send({ type: 'rematch' });
  const rematchErr = await blue.waitFor((m) => m.type === 'error');
  assert.equal(rematchErr.error, 'MATCH_NOT_FINISHED');

  // PvP 2-pause quota per side (#10)
  for (let i = 0; i < 2; i++) {
    red.send({ type: 'toggle_pause' });
    await red.waitFor((m) => m.type === 'room_update' && m.room.status === 'paused');
    red.send({ type: 'toggle_pause' });
    await red.waitFor((m) => m.type === 'room_update' && m.room.status === 'running');
  }
  red.send({ type: 'toggle_pause' });
  const pauseErr = await red.waitFor((m) => m.type === 'error');
  assert.equal(pauseErr.error, 'PAUSE_QUOTA_EXCEEDED');

  // Red forfeits -> Blue wins + V3.0 scores + index.json + full 3D replay fidelity (#13, #23)
  red.send({ type: 'forfeit' });
  const endBlue = await blue.waitFor((m) => m.type === 'match_end');
  assert.equal(endBlue.winner, 'blue');
  assert.ok(endBlue.scores.blue.total > endBlue.scores.red.total);
  assert.equal(endBlue.scores.blue.breakdown.outcome, 25);
  assert.equal(endBlue.scores.red.breakdown.outcome, 5);

  const indexRaw = await fs.readFile(path.join(tmpDir, 'index.json'), 'utf8');
  const indexArr = JSON.parse(indexRaw);
  assert.equal(indexArr[0].id, endBlue.replayId);

  const listRes = await fetch(`${baseHttp}/api/replays`);
  assert.equal(listRes.status, 200);
  const listJson = await listRes.json();
  assert.equal(listJson.replays[0].id, endBlue.replayId);

  const repData = await (await fetch(`${baseHttp}/api/replays/${encodeURIComponent(endBlue.replayId)}`)).json();
  assert.equal(repData.meta.version, '3.3');

  // #13 Replaying via GameEngineV31 & Studio3D highlightAnalyzerV31 reproduces forfeit outcome accurately
  const replayed = GameEngineV31.fromReplay(repData);
  replayed.seekToTick(repData.totalTicks, repData.commands);
  assert.equal(replayed.finished, true);
  assert.equal(replayed.winner, 'blue');

  const analysis = analyzeReplay(repData);
  assert.equal(analysis.winner, 'blue');
  assert.equal(analysis.finalScores.blue.breakdown.outcome, 25);
  assert.equal(analysis.finalScores.red.breakdown.outcome, 5);

  // Rematch allowed once finished (#8)
  blue.send({ type: 'rematch' });
  const backToLobby = await blue.waitFor((m) => m.type === 'room_update' && m.room.status === 'lobby');
  assert.equal(backToLobby.room.status, 'lobby');
});

test('V31-4: WS Agent token auth (#6), eviction prevents dual-control, & anti-reward-hacking', async (t) => {
  const { baseWs } = await startTestServer(t);
  const host = await connectWs(baseWs);
  const rogue = await connectWs(baseWs);
  t.after(() => {
    host.close();
    rogue.close();
  });

  await host.waitFor((m) => m.type === 'welcome');
  host.send({
    type: 'create_room',
    mapId: 'fortress',
    budgets: { blue: 100, red: 120 },
    blueController: 'ws_agent',
    redController: 'pc2',
    joinRole: 'spectator',
    spectatorDelaySec: 0,
    playerName: 'HostObs',
  });
  const jHost = await host.waitFor((m) => m.type === 'joined');
  const code = jHost.roomCode;
  const blueToken = jHost.agentTokens.blue;
  assert.ok(blueToken);

  // Rogue without valid agentToken rejected (#6)
  await rogue.waitFor((m) => m.type === 'welcome');
  rogue.send({ type: 'join_room', roomCode: code, role: 'agent_blue', agentToken: 'wrong-token', playerName: 'Rogue' });
  const errTok = await rogue.waitFor((m) => m.type === 'error');
  assert.equal(errTok.error, 'INVALID_AGENT_TOKEN');

  // Cannot inject agent_* via URL query params (#21)
  const urlBot = await connectWs(`${baseWs}?room=${code}&role=agent_blue`);
  t.after(() => urlBot.close());
  const errUrl = await urlBot.waitFor((m) => m.type === 'error');
  assert.equal(errUrl.error, 'USE_JOIN_MESSAGE');

  // Authorized bot authenticates via join_room message
  const bot1 = await connectWs(baseWs);
  t.after(() => bot1.close());
  await bot1.waitFor((m) => m.type === 'welcome');
  bot1.send({ type: 'join_room', roomCode: code, role: 'agent_blue', agentToken: blueToken, playerName: 'Bot1' });
  await bot1.waitFor((m) => m.type === 'joined');
  await bot1.waitFor((m) => m.type === 'pre_match_request');

  // Authorized bot2 trying to hijack already-occupied/consumed ws_agent seat must be rejected (#6)
  const bot2 = await connectWs(baseWs);
  t.after(() => bot2.close());
  await bot2.waitFor((m) => m.type === 'welcome');
  bot2.send({ type: 'join_room', roomCode: code, role: 'agent_blue', agentToken: blueToken, playerName: 'Hijacker' });
  const hijackErr = await bot2.waitFor((m) => m.type === 'error');
  assert.equal(hijackErr.error, 'SEAT_TAKEN');

  bot1.send({
    type: 'pre_match_submit',
    preMatch: {
      hq: { mode: 'radar_pulse', radar_grid: 'H6' },
      units: [
        { type: 'heavy', target_grid: 'D9', stance: 'hold', focus: 'heavy', retreat_hp: 25 },
        { type: 'dog', target_grid: 'H6', stance: 'advance', focus: 'support', retreat_hp: 20 },
      ],
    },
  });
  await bot1.waitFor((m) => m.type === 'pre_match_ack');

  host.send({ type: 'start_match' });
  const frameMsg = await bot1.waitFor((m) => m.type === 'frame');
  assert.equal('scores' in frameMsg, false);
  assert.equal('scores' in frameMsg.state, false);

  bot1.send({
    type: 'command',
    payload: { units: [{ id: 'B1', target_grid: 'H6', stance: 'advance', focus: 'nearest', retreat_hp: 25 }] },
  });
  const botAck = await bot1.waitFor((m) => m.type === 'ack');
  assert.equal(botAck.accepted, true);

  bot1.send({ type: 'forfeit' });
  const endBot = await bot1.waitFor((m) => m.type === 'match_end');
  const endHost = await host.waitFor((m) => m.type === 'match_end');
  assert.equal('scores' in endBot, false);
  assert.ok(endHost.scores);
});

test('V31-5: No mid-match seat joins (#7), controller cleanup (#16), rejoin & disconnect-timeout forfeit (#7)', async (t) => {
  const { baseWs, roomManager } = await startTestServer(t, { disconnectGraceMs: 120 });
  const host = await connectWs(baseWs);
  const red = await connectWs(baseWs);
  const latePlayer = await connectWs(baseWs);
  t.after(() => {
    host.close();
    red.close();
    latePlayer.close();
  });

  // #16 Controller switch during lobby disconnect clears stale clientId completely
  await host.waitFor((m) => m.type === 'welcome');
  host.send({ type: 'create_room', blueController: 'human', redController: 'human', playerName: 'HostBlue' });
  const jh = await host.waitFor((m) => m.type === 'joined');
  const code = jh.roomCode;

  red.send({ type: 'join_room', roomCode: code, role: 'red', playerName: 'TempRed' });
  await red.waitFor((m) => m.type === 'joined');
  red.close();
  await host.waitFor((m) => m.type === 'room_update' && !m.room.seats.red.connected);

  host.send({ type: 'update_config', config: { controllers: { red: 'pc2' } } });
  await host.waitFor((m) => m.type === 'room_update' && m.room.seats.red.controller === 'pc2');
  const roomObj = roomManager.rooms.get(code);
  assert.equal(roomObj.seats.red.clientId, null, '#16 PC seat has no stale disconnected clientId');

  // Rejoin + running match anti-join + disconnect forfeit
  host.send({ type: 'set_ready', ready: true });
  await host.waitFor((m) => m.type === 'room_update' && m.room.seats.blue.ready);
  host.send({ type: 'start_match' });
  await host.waitFor((m) => m.type === 'match_start');

  // Cannot join blue/red during running match (#7)
  latePlayer.send({ type: 'join_room', roomCode: code, role: 'blue', playerName: 'Late' });
  const errMid = await latePlayer.waitFor((m) => m.type === 'error');
  assert.equal(errMid.error, 'MATCH_IN_PROGRESS');

  // Abrupt disconnect + rejoin within grace period
  const { reconnectToken } = jh;
  host.close();
  await new Promise((r) => setTimeout(r, 30));
  const blue2 = await connectWs(baseWs);
  t.after(() => blue2.close());
  await blue2.waitFor((m) => m.type === 'welcome');
  blue2.send({ type: 'rejoin', roomCode: code, reconnectToken });
  const rejoined = await blue2.waitFor((m) => m.type === 'joined');
  assert.equal(rejoined.rejoined, true);

  // Drop again and let 120ms disconnect grace expire -> automatic forfeit (#7)
  blue2.close();
  const lateSpec = await connectWs(baseWs);
  t.after(() => lateSpec.close());
  await lateSpec.waitFor((m) => m.type === 'welcome');
  // Wait for disconnect timeout to trigger forfeit & save replay
  await new Promise((r) => setTimeout(r, 220));
  assert.equal(roomObj.status, 'finished');
  assert.equal(roomObj.engine.winner, 'red');
});

test('V31-6: Origin check (#17), 128KB payload cap (#19), rate limit (#20), heartbeat (#14), static & XSS audit (#22)', async (t) => {
  const { baseHttp, port } = await startTestServer(t, {
    maxMsgsPerSec: 6,
    heartbeatIntervalMs: 50,
    heartbeatTimeoutMs: 120,
  });

  // #17 Cross-origin WebSocket upgrade must return 403
  await new Promise((resolve, reject) => {
    const sock = net.connect(port, '127.0.0.1', () => {
      const key = crypto.randomBytes(16).toString('base64');
      sock.write(
        [
          'GET /ws HTTP/1.1',
          `Host: 127.0.0.1:${port}`,
          'Origin: https://evil.example',
          'Upgrade: websocket',
          'Connection: Upgrade',
          `Sec-WebSocket-Key: ${key}`,
          'Sec-WebSocket-Version: 13',
          '',
          '',
        ].join('\r\n')
      );
    });
    let head = '';
    sock.on('data', (d) => {
      head += d.toString('utf8');
      if (head.includes('\r\n')) {
        sock.destroy();
        assert.ok(head.startsWith('HTTP/1.1 403'), `Expected 403, got: ${head}`);
        resolve();
      }
    });
    sock.on('error', reject);
  });

  // #14 Server-initiated heartbeat closes unresponsive half-open WS client
  await new Promise((resolve, reject) => {
    let rawSock;
    const timer = setTimeout(() => {
      rawSock?.destroy();
      reject(new Error('Heartbeat did not close silent client'));
    }, 1000);
    rawSock = net.connect(port, '127.0.0.1', () => {
      const key = crypto.randomBytes(16).toString('base64');
      rawSock.write(
        [
          'GET /ws HTTP/1.1',
          `Host: 127.0.0.1:${port}`,
          'Upgrade: websocket',
          'Connection: Upgrade',
          `Sec-WebSocket-Key: ${key}`,
          'Sec-WebSocket-Version: 13',
          '',
          '',
        ].join('\r\n')
      );
    });
    rawSock.resume();
    rawSock.once('close', () => {
      clearTimeout(timer);
      resolve();
    });
    rawSock.once('error', () => {
      clearTimeout(timer);
      resolve();
    });
  });

  // #19 Oversized > 128 KB payload closed cleanly
  const bigClient = await connectWs(`ws://127.0.0.1:${port}/ws`);
  t.after(() => bigClient.close());
  await bigClient.waitFor((m) => m.type === 'welcome');
  await new Promise((resolve) => {
    bigClient.ws.addEventListener('close', () => resolve(), { once: true });
    bigClient.send({ type: 'chat', text: 'A'.repeat(140 * 1024) });
  });

  // #20 Per-connection rate limit
  const spammer = await connectWs(`ws://127.0.0.1:${port}/ws`);
  t.after(() => spammer.close());
  await spammer.waitFor((m) => m.type === 'welcome');
  for (let i = 0; i < 10; i++) spammer.send({ type: 'list_rooms' });
  const rateErr = await spammer.waitFor((m) => m.type === 'error' && m.error === 'RATE_LIMITED');
  assert.equal(rateErr.error, 'RATE_LIMITED');

  // Static routes + path traversal + #22 XSS audit
  const okRoutes = [
    '/',
    '/api/health',
    '/styles.css',
    '/app.js',
    '/remoteAdapter.js',
    '/v33/engineV31.js',
    '/v33/studio/highlightAnalyzerV31.js',
    '/renderer-v2.js',
    '/aiClient.js',
    '/src/engine.js',
    '/src/scoring.js',
    '/v33/studio3d/',
    '/v33/studio3d/studio3dApp.js',
    '/v3/studio3d/renderer3d.js',
    '/v2/vendor/three.min.js',
  ];
  for (const r of okRoutes) {
    const res = await fetch(`${baseHttp}${r}`);
    assert.equal(res.status, 200, `Expected 200 for ${r}, got ${res.status}`);
  }

  const bad1 = await fetch(`${baseHttp}/../../package.json`);
  assert.ok(bad1.status === 403 || bad1.status === 404);

  const appSrc = await fs.readFile(path.resolve('v33/public/app.js'), 'utf8');
  const studioSrc = await fs.readFile(path.resolve('v33/studio3d/studio3dApp.js'), 'utf8');
  assert.equal(appSrc.includes('innerHTML'), false, '#22 app.js must avoid innerHTML completely');
  assert.ok(!appSrc.includes('Ã') && !appSrc.includes('ð\u009f'), 'app.js clean UTF-8');
  assert.ok(!studioSrc.includes('Ã') && !studioSrc.includes('ð\u009f'), 'studio3dApp.js clean UTF-8');
});

test('V31-7: Live score hiding (A), eventLog positive/negative fog filter (#3), and getTeamSnapshot unit isolation', async (t) => {
  const { baseWs, roomManager } = await startTestServer(t);
  const blue = await connectWs(baseWs);
  const red = await connectWs(baseWs);
  t.after(() => {
    blue.close();
    red.close();
  });

  await blue.waitFor((m) => m.type === 'welcome');
  blue.send({ type: 'create_room', mapId: 'fortress', playerName: 'BlueA' });
  const jb = await blue.waitFor((m) => m.type === 'joined');
  const code = jb.roomCode;

  red.send({ type: 'join_room', roomCode: code, role: 'red', playerName: 'RedA' });
  await red.waitFor((m) => m.type === 'joined');

  blue.send({ type: 'set_ready', ready: true });
  red.send({ type: 'set_ready', ready: true });
  await blue.waitFor((m) => m.type === 'room_update' && m.room.seats.red.ready);

  blue.drain();
  red.drain();
  blue.send({ type: 'start_match' });

  const stateBlue = await blue.waitFor((m) => m.type === 'state' && m.tick >= 1);
  const stateRed = await red.waitFor((m) => m.type === 'state' && m.tick >= 1);
  assert.equal('scores' in stateBlue, false, 'A: active match state must NOT include scores for Blue');
  assert.equal('scores' in stateRed, false, 'A: active match state must NOT include scores for Red');

  const room = roomManager.rooms.get(code);
  const eng = room.engine;

  // Verify getTeamSnapshot strictly returns only own team units
  const snapBlue = eng.getTeamSnapshot('blue');
  assert.ok(snapBlue.units.length > 0);
  assert.ok(snapBlue.units.every((u) => u.id.startsWith('B')), 'getTeamSnapshot only includes friendly units');

  // Verify coordinate-based event filter both ALLOWS revealed coords (H10) and HIDES fogged coords (A1)
  eng.eventLog.unshift({ tick: eng.tick, sec: 1, text: '我軍防線(H10)遭遇試探' });
  eng.eventLog.unshift({ tick: eng.tick, sec: 1, text: '敵方行動(A1)偵測異常' });
  const { serializeStateForRole } = await import('../roomManager.js');
  const filteredBlue = serializeStateForRole(eng, room.scoreTracker, 'blue');
  assert.equal(filteredBlue.eventLog.some((e) => e.text.includes('(H10)')), true, 'Revealed coord event preserved');
  assert.equal(filteredBlue.eventLog.some((e) => e.text.includes('(A1)')), false, 'Fogged coord event hidden');

  // Verify final scores appear on match_end and finished state
  red.send({ type: 'forfeit' });
  const endMsg = await blue.waitFor((m) => m.type === 'match_end');
  const finState = await blue.waitFor((m) => m.type === 'state' && m.finished);
  assert.ok(endMsg.scores && finState.scores);
});

test('V31-8: Tick-based spectator delay under event bursts (B,E), competitive Bot fairness (C), & API hostToken (#12)', async (t) => {
  const { baseHttp, baseWs, roomManager } = await startTestServer(t);

  // #12 POST /api/rooms requires hostToken to claim host; random spectator cannot hijack agentTokens
  const postRes = await (
    await fetch(`${baseHttp}/api/rooms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mapId: 'taiji',
        blueController: 'human',
        redController: 'ws_agent',
        spectatorDelaySec: 1, // 20 ticks delay
      }),
    })
  ).json();
  assert.ok(postRes.hostToken);
  const apiCode = postRes.room.code;

  const randoSpec = await connectWs(baseWs);
  t.after(() => randoSpec.close());
  await randoSpec.waitFor((m) => m.type === 'welcome');
  randoSpec.send({ type: 'join_room', roomCode: apiCode, role: 'spectator', playerName: 'Rando' });
  const jr = await randoSpec.waitFor((m) => m.type === 'joined');
  assert.equal(jr.room.hostClientId, null, '#12 random spectator must NOT become host');
  assert.equal('agentTokens' in jr, false, '#12 random spectator must NOT receive agentTokens');

  const trueHost = await connectWs(baseWs);
  t.after(() => trueHost.close());
  await trueHost.waitFor((m) => m.type === 'welcome');
  trueHost.send({ type: 'join_room', roomCode: apiCode, role: 'blue', hostToken: postRes.hostToken, playerName: 'Host' });
  const jth = await trueHost.waitFor((m) => m.type === 'joined');
  assert.ok(jth.agentTokens?.red, 'Authorized host receives agentTokens');

  const bot = await connectWs(baseWs);
  t.after(() => bot.close());
  await bot.waitFor((m) => m.type === 'welcome');
  bot.send({ type: 'join_room', roomCode: apiCode, role: 'agent_red', agentToken: jth.agentTokens.red, playerName: 'BotRed' });
  await bot.waitFor((m) => m.type === 'joined');

  trueHost.send({ type: 'set_ready', ready: true });
  await trueHost.waitFor((m) => m.type === 'room_update' && m.room.seats.blue.ready);
  randoSpec.drain();

  trueHost.send({ type: 'start_match' });
  await randoSpec.waitFor((m) => m.type === 'match_start');

  // Immediately burst commands while tick < 20 -> B & E: delay must remain >= 20 ticks and buffer <= 21 entries
  for (let i = 0; i < 4; i++) {
    trueHost.send({ type: 'command', payload: { thought: `Burst ${i}`, units: [] } });
    await trueHost.waitFor((m) => m.type === 'ack');
  }
  const roomObj = roomManager.rooms.get(apiCode);
  if (roomObj.engine.tick < 20) {
    assert.equal(randoSpec.drain((m) => m.type === 'state').length, 0, 'B: burst events must not accelerate spectator delay');
  }
  assert.ok(roomObj.spectatorBuffer.length <= 25, 'E: per-tick buffer deduplication bounds size');

  // C: Human vs WS Agent room is competitive -> weather disabled & pause quota enforced
  trueHost.send({ type: 'spawn_weather', weatherType: 'rain' });
  const wErr = await trueHost.waitFor((m) => m.type === 'error');
  assert.equal(wErr.error, 'WEATHER_DISABLED_IN_COMPETITIVE');

  // Wait for tick >= 20 -> delayed spectator state arrives cleanly with scores
  const delayedSpecState = await randoSpec.waitFor((m) => m.type === 'state', 3000, 'delayed spectator frame');
  assert.ok(delayedSpecState.scores);
});

test('V31-9: External WS Agent disconnect grace period, rejoin recovery, & timeout forfeit (D)', async (t) => {
  const { baseWs, roomManager } = await startTestServer(t, { agentDisconnectGraceMs: 140 });
  const host = await connectWs(baseWs);
  t.after(() => host.close());
  await host.waitFor((m) => m.type === 'welcome');

  host.send({
    type: 'create_room',
    mapId: 'taiji',
    blueController: 'ws_agent',
    redController: 'pc2',
    joinRole: 'spectator',
    spectatorDelaySec: 0,
    playerName: 'HostSpec',
  });
  const jh = await host.waitFor((m) => m.type === 'joined');
  const code = jh.roomCode;

  const bot1 = await connectWs(baseWs);
  t.after(() => bot1.close());
  await bot1.waitFor((m) => m.type === 'welcome');
  bot1.send({ type: 'join_room', roomCode: code, role: 'agent_blue', agentToken: jh.agentTokens.blue, playerName: 'BotD' });
  const jb = await bot1.waitFor((m) => m.type === 'joined');
  const botReconnect = jb.reconnectToken;

  host.send({ type: 'start_match' });
  await host.waitFor((m) => m.type === 'match_start');

  // Drop bot1 -> match MUST stay running during grace window (D)
  bot1.close();
  await new Promise((r) => setTimeout(r, 40));
  const roomObj = roomManager.rooms.get(code);
  assert.equal(roomObj.status, 'running', 'D: agent disconnect must not forfeit immediately');

  // Rejoin with reconnectToken within 140ms
  const botRejoined = await connectWs(baseWs);
  t.after(() => botRejoined.close());
  await botRejoined.waitFor((m) => m.type === 'welcome');
  botRejoined.send({ type: 'rejoin', roomCode: code, reconnectToken: botReconnect });
  const jr = await botRejoined.waitFor((m) => m.type === 'joined');
  assert.equal(jr.rejoined, true);
  assert.equal(jr.isAgent, true);

  botRejoined.send({ type: 'command', payload: { units: [{ id: 'B1', target_grid: 'H6', stance: 'advance' }] } });
  const ack = await botRejoined.waitFor((m) => m.type === 'ack');
  assert.equal(ack.accepted, true);

  // Drop again and let 140ms grace expire -> automatic forfeit
  botRejoined.close();
  await new Promise((r) => setTimeout(r, 240));
  assert.equal(roomObj.status, 'finished');
  assert.equal(roomObj.engine.winner, 'red');
});

test('V31-10: DNS rebinding block (#17), POST /api/rooms rate limit (#20), & concurrent index.json (#23)', async (t) => {
  const { baseHttp, port, roomManager, tmpDir } = await startTestServer(t, { maxRoomCreatesPerMin: 3 });

  // #17 Reject untrusted Host header on HTTP (DNS rebinding) with 421
  await new Promise((resolve, reject) => {
    const sock = net.connect(port, '127.0.0.1', () => {
      sock.write(`GET /api/rooms HTTP/1.1\r\nHost: evil.attacker:${port}\r\nConnection: close\r\n\r\n`);
    });
    let resText = '';
    sock.on('data', (d) => (resText += d.toString('utf8')));
    sock.on('end', () => {
      assert.ok(resText.startsWith('HTTP/1.1 421'), `Expected 421 for untrusted Host, got: ${resText.slice(0, 40)}`);
      resolve();
    });
    sock.on('error', reject);
  });

  // #17 Reject untrusted Host+Origin pair (matching Host & Origin from evil DNS rebinding) on WS upgrade with 403
  await new Promise((resolve, reject) => {
    const sock = net.connect(port, '127.0.0.1', () => {
      const key = crypto.randomBytes(16).toString('base64');
      sock.write(
        [
          'GET /ws HTTP/1.1',
          `Host: evil.attacker:${port}`,
          `Origin: http://evil.attacker:${port}`,
          'Upgrade: websocket',
          'Connection: Upgrade',
          `Sec-WebSocket-Key: ${key}`,
          'Sec-WebSocket-Version: 13',
          '',
          '',
        ].join('\r\n')
      );
    });
    let head = '';
    sock.on('data', (d) => {
      head += d.toString('utf8');
      if (head.includes('\r\n')) {
        sock.destroy();
        assert.ok(head.startsWith('HTTP/1.1 403'), `Expected 403 on DNS rebinding WS upgrade, got: ${head}`);
        resolve();
      }
    });
    sock.on('error', reject);
  });

  // #20 POST /api/rooms per-IP rate limit -> 4th call returns 429
  for (let i = 0; i < 3; i++) {
    const r = await fetch(`${baseHttp}/api/rooms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mapId: 'fortress' }),
    });
    assert.equal(r.status, 201);
  }
  const r4 = await fetch(`${baseHttp}/api/rooms`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mapId: 'fortress' }),
  });
  assert.equal(r4.status, 429);

  // #23 Concurrent _updateReplayIndex writes never lose entries
  await Promise.all(
    Array.from({ length: 10 }, (_, idx) =>
      roomManager._updateReplayIndex({
        id: `concurrent-match-${idx}`,
        mapId: 'fortress',
        winner: 'blue',
        totalTicks: 100 + idx,
      })
    )
  );
  const idxData = JSON.parse(await fs.readFile(path.join(tmpDir, 'index.json'), 'utf8'));
  assert.equal(idxData.length, 10, '#23 all 10 concurrent replay index entries persisted without lost updates');
});

// ============================================================================
// V3.2 regression tests (2026-11-30)
// ============================================================================

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitUntil(fn, timeoutMs = 3000, label = 'condition') {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const v = await fn();
    if (v) return v;
    await sleep(15);
  }
  throw new Error(`Timed out waiting for ${label}`);
}

async function startHumanVsPc(t, baseWs, playerName) {
  const c = await connectWs(baseWs);
  t.after(() => c.close());
  await c.waitFor((m) => m.type === 'welcome');
  c.send({ type: 'create_room', blueController: 'human', redController: 'pc2', playerName });
  const joined = await c.waitFor((m) => m.type === 'joined');
  c.send({ type: 'set_ready', ready: true });
  await c.waitFor((m) => m.type === 'room_update' && m.room.seats.blue.ready);
  c.send({ type: 'start_match' });
  await c.waitFor((m) => m.type === 'match_start');
  return { c, code: joined.roomCode, reconnectToken: joined.reconnectToken };
}

test('V32-1: Room leak fix — finished room with no members is cleaned up and frees maxRooms', async (t) => {
  const { baseWs, roomManager } = await startTestServer(t, {
    maxRooms: 1,
    disconnectGraceMs: 60,
    emptyRoomGraceMs: 120,
  });

  const { c, code } = await startHumanVsPc(t, baseWs, 'LeakTester');
  const room = roomManager.rooms.get(code);
  assert.ok(room, 'room exists while running');

  // Human drops; grace expires -> forfeit -> match finishes with nobody left in the room
  c.close();
  await waitUntil(() => room.status === 'finished', 2000, 'forfeit after disconnect timeout');
  assert.equal(room.engine.winner, 'red');

  // V3.1 bug: room stayed forever. V3.2: expiry scheduled and room is removed.
  await waitUntil(() => !roomManager.rooms.has(code), 2000, 'finished empty room cleanup');

  // maxRooms = 1 slot is free again
  const c2 = await connectWs(baseWs);
  t.after(() => c2.close());
  await c2.waitFor((m) => m.type === 'welcome');
  c2.send({ type: 'create_room', blueController: 'human', redController: 'pc1', playerName: 'Next' });
  const j2 = await c2.waitFor((m) => m.type === 'joined' || m.type === 'error');
  assert.equal(j2.type, 'joined', 'server must not be stuck at SERVER_FULL');
});

test('V32-2: Replay keeps real player name on leave_room and on disconnect-timeout forfeit', async (t) => {
  const { baseWs, roomManager } = await startTestServer(t, { disconnectGraceMs: 60, emptyRoomGraceMs: 5000 });

  // (a) explicit leave_room during a live match
  const a = await startHumanVsPc(t, baseWs, 'Alice');
  const roomA = roomManager.rooms.get(a.code);
  a.c.send({ type: 'leave_room' });
  await waitUntil(() => roomA.status === 'finished' && roomA.lastReplayId, 2000, 'leave forfeit');
  const repA = await waitUntil(() => roomManager.getReplay(roomA.lastReplayId), 2000, 'replay A on disk');
  assert.equal(repA.players.blue, 'Alice', 'replay.players.blue must not fall back to HUMAN');
  assert.equal(repA.meta.bluePlayer, 'Alice');
  assert.ok(repA.winReason.includes('Alice'), 'forfeit reason names the leaver');
  assert.equal(repA.meta.version, '3.3');

  // (b) abrupt disconnect -> grace timeout forfeit
  const b = await startHumanVsPc(t, baseWs, 'Bob');
  const roomB = roomManager.rooms.get(b.code);
  b.c.close();
  await waitUntil(() => roomB.status === 'finished' && roomB.lastReplayId, 2000, 'timeout forfeit');
  const repB = await waitUntil(() => roomManager.getReplay(roomB.lastReplayId), 2000, 'replay B on disk');
  assert.equal(repB.players.blue, 'Bob');
  assert.ok(repB.winReason.includes('Bob'));

  // Replay index entry also carries the real name.
  // _finishMatch writes the replay file first and index.json second (clients only get match_end
  // after both), so wait for the index entry instead of racing the second write.
  const idxB = await waitUntil(
    async () => (await roomManager.listReplays()).find((x) => x.id === roomB.lastReplayId),
    2000,
    'index.json entry for replay B'
  );
  assert.equal(idxB.bluePlayer, 'Bob');
});

test('V32-3: Competitive pause auto-resumes after maxPauseMs; manual resume clears the timer', async (t) => {
  const { baseWs, roomManager } = await startTestServer(t, { maxPauseMs: 120 });
  const blue = await connectWs(baseWs);
  const red = await connectWs(baseWs);
  t.after(() => {
    blue.close();
    red.close();
  });
  await blue.waitFor((m) => m.type === 'welcome');
  blue.send({ type: 'create_room', blueController: 'human', redController: 'human', playerName: 'P1' });
  const jb = await blue.waitFor((m) => m.type === 'joined');
  await red.waitFor((m) => m.type === 'welcome');
  red.send({ type: 'join_room', roomCode: jb.roomCode, role: 'red', playerName: 'P2' });
  await red.waitFor((m) => m.type === 'joined');
  blue.send({ type: 'set_ready', ready: true });
  red.send({ type: 'set_ready', ready: true });
  const room = roomManager.rooms.get(jb.roomCode);
  await waitUntil(() => room.seats.blue.ready && room.seats.red.ready, 2000, 'both ready');
  blue.send({ type: 'start_match' });
  await blue.waitFor((m) => m.type === 'match_start');

  // Blue pauses -> time-boxed
  blue.send({ type: 'toggle_pause' });
  await waitUntil(() => room.status === 'paused', 1000, 'paused');
  assert.ok(room.pauseEndsAt > Date.now() - 5, 'pauseEndsAt published');
  const tickAtPause = room.engine.tick;
  await sleep(60);
  assert.equal(room.engine.tick, tickAtPause, 'engine does not advance while paused');

  // Nobody resumes -> automatic resume after 120 ms
  await waitUntil(() => room.status === 'running', 1500, 'auto resume');
  assert.equal(room.pauseTimer, null);
  assert.equal(room.pauseQuota.blue, 1, 'quota still consumed');
  await waitUntil(() => room.engine.tick > tickAtPause, 1000, 'engine advancing again');

  // Red pauses then resumes manually -> timer cleared, no later surprise toggle
  red.send({ type: 'toggle_pause' });
  await waitUntil(() => room.status === 'paused', 1000, 'red paused');
  red.send({ type: 'toggle_pause' });
  await waitUntil(() => room.status === 'running', 1000, 'red resumed');
  assert.equal(room.pauseTimer, null);
  await sleep(200);
  assert.equal(room.status, 'running', 'stale auto-resume timer must not fire');
});

test('V32-4: Beam fx with an endpoint in fog is clipped and never reveals the hidden position', () => {
  // Pure helper: revealed region is x < 5
  const fakeEngine = { isCellRevealed: (_team, x) => x < 5 };
  const both = { type: 'beam', x1: 1, y1: 1, x2: 3, y2: 1 };
  assert.equal(clipSegmentToRevealed(fakeEngine, 'blue', both), both, 'fully visible beam unchanged');
  assert.equal(clipSegmentToRevealed(fakeEngine, 'blue', { type: 'beam', x1: 6, y1: 1, x2: 9, y2: 1 }), null);

  const fromFog = clipSegmentToRevealed(fakeEngine, 'blue', { type: 'beam', x1: 9, y1: 2, x2: 2, y2: 2 });
  assert.equal(fromFog.clipped, true);
  assert.equal(fromFog.x2, 2, 'visible impact point kept');
  assert.ok(fromFog.x1 < 5 && fromFog.x1 >= 4.5, `shooter end pulled to fog edge, got ${fromFog.x1}`);

  const intoFog = clipSegmentToRevealed(fakeEngine, 'blue', { type: 'beam', x1: 2, y1: 2, x2: 9, y2: 2 });
  assert.equal(intoFog.x1, 2);
  assert.ok(intoFog.x2 < 5, 'hidden target end pulled to fog edge');

  // Integration through serializeStateForRole with the real engine
  const eng = new GameEngineV31({ mapId: 'fortress', seed: 7 });
  let hidden = null;
  let shown = null;
  for (let y = 0.5; y < 10 && !(hidden && shown); y += 1) {
    for (let x = 0.5; x < 16; x += 1) {
      if (!hidden && !eng.isCellRevealed('blue', x, y)) hidden = { x, y };
      if (!shown && eng.isCellRevealed('blue', x, y)) shown = { x, y };
    }
  }
  assert.ok(hidden && shown, 'map has both revealed and fogged cells for blue at tick 0');
  eng.fx.push({ type: 'beam', x1: hidden.x, y1: hidden.y, x2: shown.x, y2: shown.y, color: '#f00', ttl: 1 });
  const st = serializeStateForRole(eng, null, 'blue');
  const beam = st.fx.find((f) => f.type === 'beam');
  assert.ok(beam, 'beam into visible area still shown');
  assert.ok(!(beam.x1 === hidden.x && beam.y1 === hidden.y), 'exact hidden shooter coordinates not sent');
  assert.ok(eng.isCellRevealed('blue', beam.x1, beam.y1), 'sent start point lies in revealed area');
  const spec = serializeStateForRole(eng, null, 'spectator');
  const specBeam = spec.fx.find((f) => f.type === 'beam');
  assert.equal(specBeam.x1, hidden.x, 'spectator (full reveal) sees the unclipped beam');
});

test('V32-5: Legacy /v31/* URLs 301-redirect to /v33/*; version strings report 3.3', async (t) => {
  const { baseHttp } = await startTestServer(t);
  const r1 = await fetch(`${baseHttp}/v31/studio3d/?replay=abc`, { redirect: 'manual' });
  assert.equal(r1.status, 301);
  assert.equal(r1.headers.get('location'), '/v33/studio3d/?replay=abc');
  const r2 = await fetch(`${baseHttp}/v31/engineV31.js`, { redirect: 'manual' });
  assert.equal(r2.headers.get('location'), '/v33/engineV31.js');
  const r3 = await fetch(`${baseHttp}/v32/studio3d/?replay=x`, { redirect: 'manual' });
  assert.equal(r3.headers.get('location'), '/v33/studio3d/?replay=x', 'V3.2 links redirect too');
  const ok = await fetch(`${baseHttp}/v33/studio3d/`);
  assert.equal(ok.status, 200);
  const health = await (await fetch(`${baseHttp}/api/health`)).json();
  assert.equal(health.version, '3.3');
});

// ============================================================================
// V3.3 純視覺模式測試（2026-11-30）
// ============================================================================

function runNode(args, env = {}, timeoutMs = 170_000) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, args, { env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    child.stdout.on('data', (d) => (out += d));
    child.stderr.on('data', (d) => (out += d));
    const timer = setTimeout(() => child.kill(), timeoutMs);
    child.on('exit', (code) => {
      clearTimeout(timer);
      resolve({ code, out });
    });
  });
}

test('V33-1: Vision-only room — agent receives only JPEG + own receipt, never any state JSON', async (t) => {
  const { baseHttp, baseWs, roomManager } = await startTestServer(t, { tickIntervalMs: 10 });
  const created = await (
    await fetch(`${baseHttp}/api/rooms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mapId: 'fortress', blueController: 'ws_agent', redController: 'pc2', visionOnly: true }),
    })
  ).json();
  assert.equal(created.room.visionOnly, true);

  const host = await connectWs(baseWs);
  const agent = await connectWs(baseWs);
  t.after(() => {
    host.close();
    agent.close();
  });
  const seen = [];
  agent.ws.addEventListener('message', (ev) => seen.push(JSON.parse(ev.data)));

  await host.waitFor((m) => m.type === 'welcome');
  host.send({ type: 'join_room', roomCode: created.room.code, role: 'spectator', hostToken: created.hostToken });
  await host.waitFor((m) => m.type === 'joined');

  await agent.waitFor((m) => m.type === 'welcome');
  agent.send({ type: 'join_room', roomCode: created.room.code, role: 'agent_blue', agentToken: created.agentTokens.blue });
  const pre = await agent.waitFor((m) => m.type === 'pre_match_request', 8000, 'vision pre_match_request');
  assert.equal(pre.vision, true);
  assert.ok(pre.image_b64?.startsWith('/9j/'), 'pre-match terrain image is a JPEG');
  assert.equal(pre.slots, undefined, 'no V3.1 slots object (labels/coordinates JSON) in vision mode');
  assert.deepEqual(pre.slot_ids.map((x) => x.id), ['P1', 'P2', 'P3', 'P4', 'P5', 'P6']);

  agent.send({ type: 'pre_match_submit', preMatch: getDefaultPreMatch('fortress', 'blue', 100, 2), ready: true });
  await waitUntil(() => roomManager.rooms.get(created.room.code).seats.blue.ready, 2000, 'agent ready');
  let started = false;
  for (let i = 0; i < 40 && !started; i++) {
    host.send({ type: 'start_match' });
    const r = await host.waitFor((m) => m.type === 'match_start' || m.type === 'error', 3000).catch(() => null);
    started = r?.type === 'match_start';
    if (!started) await sleep(100);
  }
  assert.ok(started, 'match started once renderer is ready');

  // Collect several frames
  const frames = [];
  for (let i = 0; i < 4; i++) frames.push(await agent.waitFor((m) => m.type === 'frame', 8000, `frame ${i}`));
  for (const f of frames) {
    assert.equal(f.vision, true);
    assert.equal(f.state, undefined, 'frame must not carry state JSON');
    assert.equal(f.snapshot, undefined, 'frame must not carry V3.1 snapshot field');
    assert.ok(f.image_b64.startsWith('/9j/'));
    assert.ok(f.own.units.every((u) => /^B\d$/.test(u.id)), 'own receipt contains only blue units');
    assert.deepEqual(Object.keys(f).sort(), ['image_b64', 'image_mime', 'in_combat', 'lock_remaining', 'own', 'seconds', 'tick', 'type', 'vision']);
  }
  const img = await loadImage(Buffer.from(frames[0].image_b64, 'base64'));
  assert.equal(img.width, 816);
  assert.equal(img.height, 480);

  // Over the whole session so far the agent never received a state message
  assert.equal(seen.filter((m) => m.type === 'state').length, 0, 'no state messages to a vision agent');
  const health = await (await fetch(`${baseHttp}/api/health`)).json();
  assert.equal(health.visionRenderer, 'ready');
});

test('V33-2: Rendered image leaks nothing from fog — hidden enemy moves & same-bucket HQ HP give identical pixels', async () => {
  const mk = () => {
    const e = new GameEngineV31({
      mapId: 'fortress',
      seed: 99,
      preMatch: { blue: getDefaultPreMatch('fortress', 'blue', 100, 2), red: getDefaultPreMatch('fortress', 'red', 120, 2) },
    });
    for (let i = 0; i < 60; i++) e.step();
    return e;
  };
  const r = await createHeadlessRenderer();
  const a = mk();
  const b = mk();
  assert.equal(r.captureTeamFrame(a, 'blue').base64, r.captureTeamFrame(b, 'blue').base64, 'deterministic rendering');

  // Find a red mobile unit that blue cannot see, and two fogged cells
  const hiddenRed = b.units.find((u) => u.team === 'red' && !u.isHq && u.alive && !b.isCellRevealed('blue', u.x, u.y));
  assert.ok(hiddenRed, 'there is a red unit hidden in fog at tick 60');
  const fogCells = [];
  const visCells = [];
  for (let y = 0.5; y < 10; y += 1) for (let x = 0.5; x < 16; x += 1) (b.isCellRevealed('blue', x, y) ? visCells : fogCells).push({ x, y });
  const otherFog = fogCells.find((c) => Math.hypot(c.x - hiddenRed.x, c.y - hiddenRed.y) > 2);
  hiddenRed.x = otherFog.x;
  hiddenRed.y = otherFog.y;
  assert.equal(r.captureTeamFrame(a, 'blue').base64, r.captureTeamFrame(b, 'blue').base64, 'moving a hidden enemy inside fog changes nothing in blue view');

  // Enemy HQ (in fog) HP change inside the same 25% bucket -> identical; across buckets -> different
  const hqA = a.units.find((u) => u.team === 'red' && u.isHq);
  const hqB = b.units.find((u) => u.team === 'red' && u.isHq);
  assert.equal(a.isCellRevealed('blue', hqA.x, hqA.y), false, 'red HQ is in blue fog');
  hqA.hp = hqA.maxHp * 0.8;
  hqB.hp = hqB.maxHp * 0.9;
  assert.equal(r.captureTeamFrame(a, 'blue').base64, r.captureTeamFrame(b, 'blue').base64, 'same bucket (75–100%) → same image');
  hqB.hp = hqB.maxHp * 0.6;
  assert.notEqual(r.captureTeamFrame(a, 'blue').base64, r.captureTeamFrame(b, 'blue').base64, 'different bucket → visible change');
  assert.equal(hqB.hp, hqB.maxHp * 0.6, 'view proxy never mutates the real engine');
  assert.equal(buildTeamViewEngine(a, 'blue').units.find((u) => u.isHq && u.team === 'red').hp, hqA.maxHp);

  // Sanity: moving that enemy into a revealed cell DOES change the picture
  hiddenRed.x = visCells[0].x;
  hiddenRed.y = visCells[0].y;
  hqB.hp = hqB.maxHp * 0.8;
  assert.notEqual(r.captureTeamFrame(a, 'blue').base64, r.captureTeamFrame(b, 'blue').base64, 'visible enemy is drawn');
});

test('V33-3: vision_agent sanitizers & self-check', () => {
  const pm = sanitizePreMatch(
    {
      hq: { mode: 'hack', radar_grid: 'Z99' },
      units: [
        { type: 'heavy', target_grid: 'p1', stance: 'hold', focus: 'heavy', retreat_hp: 99 },
        { type: 'heavy', target_grid: 'P2' },
        { type: 'heavy', target_grid: 'P3' },
        { type: 'tank', target_grid: 'A1' },
        { type: 'dog', target_grid: 'H6', stance: 'charge' },
      ],
    },
    100
  );
  assert.equal(pm.spent, 90, 'third heavy dropped by budget (35+35+20)');
  assert.deepEqual(pm.preMatch.units.map((u) => u.type), ['heavy', 'heavy', 'dog']);
  assert.equal(pm.preMatch.units[0].target_grid, 'P1');
  assert.equal(pm.preMatch.units[0].retreat_hp, 70);
  assert.equal(pm.preMatch.units[2].stance, 'skirmish');
  assert.deepEqual(pm.preMatch.hq, { mode: 'focus_fire', radar_grid: 'H6' });

  const cmd = sanitizeCommand({ units: [{ id: 'b1', target_grid: 'H6' }, { id: 'R1', target_grid: 'A1' }], extra: 1 }, ['B1', 'B2']);
  assert.deepEqual(cmd.command.units.map((u) => u.id), ['B1'], 'enemy / unknown ids are dropped');
  assert.equal(cmd.command.extra, undefined);

  assert.deepEqual(extractJson('好的：\n```json\n{"a":1}\n```'), { a: 1 });
  assert.throws(() => extractJson('no json here'));

  assert.ok(findVisionViolation({ type: 'state' }));
  assert.ok(findVisionViolation({ type: 'frame', vision: true, state: {} }));
  assert.ok(findVisionViolation({ type: 'frame', snapshot: {} }));
  assert.ok(findVisionViolation({ type: 'pre_match_request', slots: [] }));
  assert.equal(findVisionViolation({ type: 'frame', vision: true, image_b64: 'x', own: { units: [] } }), null);
});

test('V33-4: vision_agent refuses to play in a non-vision (JSON) room', async (t) => {
  const { baseHttp, baseWs } = await startTestServer(t);
  const created = await (
    await fetch(`${baseHttp}/api/rooms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mapId: 'fortress', blueController: 'ws_agent', redController: 'pc1', visionOnly: false }),
    })
  ).json();
  const logFile = path.join(os.tmpdir(), `v33-violation-${Date.now()}.jsonl`);
  const res = await runNode(
    [path.resolve('v33/agents/vision_agent.mjs'), created.room.code, created.agentTokens.blue, 'blue', baseWs.replace(/\/ws$/, '')],
    { AI_PROVIDER: 'mock', AGENT_LOG: logFile },
    20_000
  );
  assert.equal(res.code, 3, `agent must exit with violation code 3, got ${res.code}\n${res.out}`);
  const lines = (await fs.readFile(logFile, 'utf8')).trim().split('\n').map((l) => JSON.parse(l));
  assert.ok(lines.some((l) => l.kind === 'violation'));
  await fs.rm(logFile, { force: true });
});

test('V33-5: run_series end-to-end (mock vision AI vs PC2, accelerated) writes per-match records with frames', async () => {
  const out = await fs.mkdtemp(path.join(os.tmpdir(), 'v33-series-'));
  const res = await runNode([path.resolve('v33/tools/run_series.mjs'), '--matches', '1', '--tick', '8', '--out', out], { AI_PROVIDER: 'mock' });
  assert.equal(res.code, 0, res.out.slice(-2000));
  const summary = await fs.readFile(path.join(out, 'series-summary.md'), 'utf8');
  assert.ok(summary.includes('純視覺（只看圖）'));
  const rec = JSON.parse(await fs.readFile(path.join(out, 'match-01', 'match.json'), 'utf8'));
  assert.equal(rec.mode, 'vision-only');
  assert.ok(rec.agentStats.blue.decisions >= 3);
  assert.equal(rec.agentStats.blue.violations, 0);
  assert.equal(rec.agentStats.blue.lockedRejected, 0, 'agent waits for server-side unlock (no locked rejections)');
  const frames = await fs.readdir(path.join(out, 'match-01', 'frames-blue'));
  assert.ok(frames.includes('prematch.jpg'));
  assert.ok(frames.filter((f) => f.startsWith('frame-')).length >= 3);
  const md = await fs.readFile(path.join(out, 'match-01', 'match.md'), 'utf8');
  assert.ok(md.includes('看到的圖 → 下的參數'));
  await fs.rm(out, { recursive: true, force: true });
});

// ============================================================================
// V3.3.1 測試：傷害來源分析、戰術提示詞、AI 在紅方、測試組合（2026-11-30）
// ============================================================================

test('V331-1: analyze_damage reproduces the real Gemini match (NZXLA7) — 100% of blue HQ loss from relay strikes', async () => {
  const replay = JSON.parse(await fs.readFile(path.resolve('v33/tests/fixtures/NZXLA7-gemini35flash-vs-pc2.replay.json'), 'utf8'));
  const a = analyzeHqDamage(replay);
  assert.equal(a.reproduced, true, 'deterministic re-simulation matches winner, ticks and winReason');
  assert.equal(a.recomputed.winReason, '時間到｜依主營剩餘血量判定 (1140 vs 2400)');
  assert.equal(a.teams.blue.endHp, 1140);
  assert.equal(a.teams.red.endHp, 2400);
  assert.equal(a.teams.blue.relayStrikes, 21);
  assert.equal(a.teams.blue.relayDamage, 1260);
  assert.equal(a.teams.blue.otherDamageApprox, 0, 'red never hit the blue HQ directly');
  assert.equal(a.teams.blue.relayShareOfDamage, 1);
  assert.equal(a.teams.red.relayHoldSec, 123.5);
  assert.deepEqual(a.relays[0].firstCapture, { team: 'red', sec: 116.5 });
  const md = damageReportMd(a);
  assert.ok(md.includes('21 次 / 1260'));
});

test('V331-2: analyze_damage accounting identity on a fresh PC vs PC match', () => {
  const eng = new GameEngineV31({
    mapId: 'taiji',
    seed: 4242,
    preMatch: { blue: getDefaultPreMatch('taiji', 'blue', 100, 2), red: getDefaultPreMatch('taiji', 'red', 100, 3) },
  });
  while (!eng.finished) {
    eng.step();
    for (const [team, lvl] of [['blue', 2], ['red', 3]]) {
      if (eng.lockRemaining[team] <= 0.01 && eng.tick % 40 === 1) {
        const c = decidePcCommand(eng, team, lvl);
        if (c) eng.submitCommand(team, c);
      }
    }
  }
  const replay = eng.exportReplay();
  const a = analyzeHqDamage(replay);
  assert.equal(a.reproduced, true);
  for (const t of ['blue', 'red']) {
    const s = a.teams[t];
    const hq = eng.units.find((u) => u.isHq && u.team === t);
    assert.equal(s.endHp, Math.round(hq.alive ? hq.hp : 0), `${t} end HP matches the live engine`);
    assert.ok(s.relayDamage <= s.relayStrikes * 60 && s.relayDamage >= (s.relayStrikes - 1) * 60, 'relay damage = 60 per strike (last may be capped at 0 HP)');
    assert.ok(Math.abs(s.netLoss - (s.relayDamage + s.otherDamageApprox - s.healedApprox)) <= 2, `${t}: netLoss = relay + other − healed`);
  }
});

test('V331-3: buildSystemPrompt appends the strategy file and reports both hashes', async () => {
  const rules = path.resolve('v33/AI_COMMANDER_RULES.md');
  const strat = path.resolve('v33/AI_STRATEGY_PROMPT.md');
  const only = buildSystemPrompt(rules, '');
  assert.equal(only.strategySha, null);
  assert.equal(only.system, await fs.readFile(rules, 'utf8'));
  const both = buildSystemPrompt(rules, strat);
  assert.ok(both.system.startsWith(only.system));
  assert.ok(both.system.includes('戰術守則'));
  assert.equal(both.rulesSha, only.rulesSha);
  assert.equal(both.strategySha, crypto.createHash('sha256').update(await fs.readFile(strat, 'utf8')).digest('hex').slice(0, 12));
});

test('V331-4: run_series with AI on RED vs PC1 — damage analysis + strategy provenance in records', async () => {
  const out = await fs.mkdtemp(path.join(os.tmpdir(), 'v331-series-'));
  const res = await runNode(
    [path.resolve('v33/tools/run_series.mjs'), '--matches', '1', '--map', 'taiji', '--blue', 'pc1', '--red', `node ${path.resolve('v33/agents/vision_agent.mjs')}`, '--tick', '8', '--out', out],
    { AI_PROVIDER: 'mock' }
  );
  assert.equal(res.code, 0, res.out.slice(-2000));
  const rec = JSON.parse(await fs.readFile(path.join(out, 'match-01', 'match.json'), 'utf8'));
  assert.deepEqual(rec.aiTeams, ['red']);
  assert.equal(rec.agentStats.red.violations, 0);
  assert.equal(rec.damage.reproduced, true);
  assert.equal(rec.strategy.file, 'AI_STRATEGY_PROMPT.md');
  const start = JSON.parse((await fs.readFile(path.join(out, 'match-01', 'agent-red.jsonl'), 'utf8')).split('\n')[0]);
  assert.equal(start.kind, 'start');
  assert.equal(start.strategyFile, 'AI_STRATEGY_PROMPT.md');
  assert.match(start.strategySha, /^[0-9a-f]{12}$/);
  const md = await fs.readFile(path.join(out, 'match-01', 'match.md'), 'utf8');
  assert.ok(md.includes('主營傷害來源（回放重算）'));
  assert.ok(md.includes('| 紅方 | mock:mock |'));
  await fs.rm(out, { recursive: true, force: true });
});

test('V331-5: run_matrix (PC1 × AI blue/red, 1 match each, --no-strategy) writes a comparison table', async () => {
  const out = await fs.mkdtemp(path.join(os.tmpdir(), 'v331-matrix-'));
  const res = await runNode(
    [path.resolve('v33/tools/run_matrix.mjs'), '--opponents', 'pc1', '--sides', 'blue,red', '--matches', '1', '--tick', '6', '--no-strategy', '--out', out],
    { AI_PROVIDER: 'mock' }
  );
  assert.equal(res.code, 0, res.out.slice(-2000));
  const md = await fs.readFile(path.join(out, 'matrix-summary.md'), 'utf8');
  assert.ok(md.includes('| taiji-pc1-aiblue | PC1 | 藍 | 1/0 |'));
  assert.ok(md.includes('| taiji-pc1-aired | PC1 | 紅 | 1/0 |'));
  assert.ok(md.includes('無（只有規則書）'));
  const j = JSON.parse(await fs.readFile(path.join(out, 'matrix.json'), 'utf8'));
  assert.equal(j.combos.length, 2);
  const rec = JSON.parse(await fs.readFile(path.join(out, 'taiji-pc1-aired', 'match-01', 'match.json'), 'utf8'));
  assert.equal(rec.strategy, null, '--no-strategy is honoured');
  await fs.rm(out, { recursive: true, force: true });
});

// ============================================================================
// V3.3.2 測試：思考 token、思考強度、費用估算（2026-11-30）
// ============================================================================

test('V332-1: price presets, env override and cost formula (thinking billed as output, cache discounted)', () => {
  const h = resolvePrice('gemini-4-hydrogen', {});
  assert.deepEqual({ i: h.input, o: h.output, c: h.cached, src: h.source }, { i: 1.5, o: 7.5, c: 0.075, src: 'preset' });
  const n = resolvePrice('gemini-4-neon', {});
  assert.equal(n.input, 3);
  assert.equal(n.output, 15);
  assert.equal(resolvePrice('unknown-model', {}), null, 'unknown model without env price → no cost');
  const o = resolvePrice('gemini-4-neon', { AI_PRICE_INPUT: '2', AI_PRICE_OUTPUT: '10' });
  assert.deepEqual({ i: o.input, o: o.output, c: o.cached, src: o.source }, { i: 2, o: 10, c: 0.15, src: 'env' });

  // 6,000 input (1,000 cached) + 400 visible + 2,000 thinking on Neon
  const gem = estimateCostUsd({ promptTokens: 6000, cachedTokens: 1000, completionTokens: 400, thoughtTokens: 2000 }, n);
  assert.ok(Math.abs(gem - (5000 * 3 + 1000 * 0.15 + 2400 * 15) / 1e6) < 1e-12);
  // OpenAI-style: reasoning already inside completion → not double counted
  const oai = estimateCostUsd({ promptTokens: 6000, completionTokens: 2400, thoughtTokens: 2000, thoughtsIncludedInCompletion: true }, n);
  assert.ok(Math.abs(oai - (6000 * 3 + 2400 * 15) / 1e6) < 1e-12);
  assert.equal(estimateCostUsd({ promptTokens: 1 }, null), null);
});

test('V332-2: Gemini client sends thinkingLevel only when set, and parses thought/cached tokens', async (t) => {
  const realFetch = globalThis.fetch;
  t.after(() => (globalThis.fetch = realFetch));
  const bodies = [];
  globalThis.fetch = async (url, init) => {
    bodies.push({ url: String(url), headers: init.headers, body: JSON.parse(init.body) });
    return new Response(
      JSON.stringify({
        candidates: [{ content: { parts: [{ text: '{"units":[]}' }] } }],
        usageMetadata: { promptTokenCount: 6100, candidatesTokenCount: 380, thoughtsTokenCount: 1500, cachedContentTokenCount: 4096 },
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  };
  const low = createModelClient({ provider: 'gemini', model: 'gemini-4-neon', apiKey: 'k', thinkingLevel: 'low' });
  const res = await low({ system: 'S', text: 'T', imageB64: 'AAA' });
  assert.equal(res.thoughtTokens, 1500);
  assert.equal(res.cachedTokens, 4096);
  assert.equal(res.completionTokens, 380);
  assert.ok(bodies[0].url.endsWith('/models/gemini-4-neon:generateContent'));
  assert.equal(bodies[0].headers['x-goog-api-key'], 'k', 'key sent in header, not in URL');
  assert.ok(!bodies[0].url.includes('key='));
  assert.deepEqual(bodies[0].body.generationConfig.thinkingConfig, { thinkingLevel: 'low' });
  assert.equal(bodies[0].body.contents[0].parts[1].inlineData.mimeType, 'image/jpeg');

  const def = createModelClient({ provider: 'gemini', model: 'gemini-4-hydrogen', apiKey: 'k' });
  await def({ system: 'S', text: 'T', imageB64: 'AAA' });
  assert.equal(bodies[1].body.generationConfig.thinkingConfig, undefined, 'no thinkingConfig → model default');
  assert.deepEqual(buildGeminiGenerationConfig(''), { responseMimeType: 'application/json', temperature: 0.4 });

  const cost = estimateCostUsd(res, resolvePrice('gemini-4-neon', {}));
  assert.ok(cost > 0.03 && cost < 0.04, `one Neon call with 1.5k thinking ≈ US$0.035, got ${cost}`);
});

test('V332-3: AI vs AI (two mock agents with per-side env) — both sides recorded, names distinct, 0 violations', async () => {
  const out = await fs.mkdtemp(path.join(os.tmpdir(), 'v332-aivai-'));
  const agent = `node ${path.resolve('v33/agents/vision_agent.mjs')}`;
  const res = await runNode(
    [
      path.resolve('v33/tools/run_series.mjs'),
      '--matches', '1', '--map', 'taiji', '--tick', '8', '--out', out,
      '--blue', agent, '--red', agent,
      '--blue-env', 'AI_PROVIDER=mock,AGENT_NAME=mock-hydrogen',
      '--red-env', 'AI_PROVIDER=mock,AGENT_NAME=mock-neon',
    ],
    {}
  );
  assert.equal(res.code, 0, res.out.slice(-2000));
  const rec = JSON.parse(await fs.readFile(path.join(out, 'match-01', 'match.json'), 'utf8'));
  assert.deepEqual(rec.aiTeams, ['blue', 'red']);
  assert.equal(rec.agentStats.blue.agent, 'mock-hydrogen');
  assert.equal(rec.agentStats.red.agent, 'mock-neon');
  assert.equal(rec.agentStats.blue.violations + rec.agentStats.red.violations, 0);
  assert.ok(rec.agentStats.blue.decisions >= 3 && rec.agentStats.red.decisions >= 3);
  assert.equal(rec.damage.reproduced, true);
  const md = await fs.readFile(path.join(out, 'match-01', 'match.md'), 'utf8');
  assert.ok(md.includes('| 藍方 | mock-hydrogen |') && md.includes('| 紅方 | mock-neon |'));
  await fs.rm(out, { recursive: true, force: true });
});

test('V333-1: Claude client sends output_config.effort + cache_control on system, key only in header', async (t) => {
  const realFetch = globalThis.fetch;
  t.after(() => (globalThis.fetch = realFetch));
  const bodies = [];
  globalThis.fetch = async (url, init) => {
    bodies.push({ url: String(url), headers: init.headers, body: JSON.parse(init.body) });
    return new Response(
      JSON.stringify({
        content: [{ type: 'thinking', thinking: '...' }, { type: 'text', text: '{"units":[]}' }],
        stop_reason: 'end_turn',
        usage: { input_tokens: 1200, cache_read_input_tokens: 4000, cache_creation_input_tokens: 0, output_tokens: 900 },
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  };
  const med = createModelClient({ provider: 'anthropic', model: 'claude-haiku-5-5', apiKey: 'k', effort: 'medium' });
  const res = await med({ system: 'RULES', text: 'T', imageB64: 'AAA' });
  const b = bodies[0];
  assert.ok(b.url.endsWith('/v1/messages') && !b.url.includes('k='));
  assert.equal(b.headers['x-api-key'], 'k');
  assert.equal(b.headers['anthropic-version'], '2026-10-21');
  assert.deepEqual(b.body.output_config, { effort: 'medium' });
  assert.equal(b.body.max_tokens, 8000, 'room for adaptive thinking');
  assert.deepEqual(b.body.system, [{ type: 'text', text: 'RULES', cache_control: { type: 'ephemeral' } }]);
  assert.equal(b.body.messages[0].content[0].type, 'image');
  assert.equal(res.text, '{"units":[]}', 'thinking blocks ignored');
  assert.equal(res.stopReason, 'end_turn');

  const def = createModelClient({ provider: 'anthropic', model: 'claude-haiku-5-5', apiKey: 'k', promptCache: false });
  await def({ system: 'RULES', text: 'T', imageB64: 'AAA' });
  assert.equal(bodies[1].body.output_config, undefined, 'no effort → model default');
  assert.equal(bodies[1].body.system, 'RULES');
  assert.equal(buildAnthropicBody({ model: 'm', system: 's', text: 't', imageB64: 'x', effort: 'low' }).output_config.effort, 'low');
});

test('V333-2: Claude usage parsing and Haiku 5.5 cost (cache read/write priced separately)', () => {
  const u = parseAnthropicUsage({ input_tokens: 1200, cache_read_input_tokens: 4000, cache_creation_input_tokens: 0, output_tokens: 900 });
  assert.deepEqual(
    { p: u.promptTokens, c: u.cachedTokens, w: u.cacheWriteTokens, o: u.completionTokens, inc: u.thoughtsIncludedInCompletion },
    { p: 5200, c: 4000, w: 0, o: 900, inc: true }
  );
  const price = resolvePrice('claude-haiku-5-5', {});
  assert.deepEqual([price.input, price.output, price.cached, price.cacheWrite], [0.1, 0.5, 0.01, 0.125]);
  // 1200×0.10 + 4000×0.01 + 900×0.50 = 120 + 40 + 450 = 610 / 1e6
  assert.ok(Math.abs(estimateCostUsd(u, price) - 0.00061) < 1e-9);
  // 第一次呼叫：4000 寫入快取
  const first = parseAnthropicUsage({ input_tokens: 1200, cache_read_input_tokens: 0, cache_creation_input_tokens: 4000, output_tokens: 900 });
  // 1200×0.10 + 4000×0.125 + 900×0.50 = 120 + 500 + 450 = 1070 / 1e6
  assert.ok(Math.abs(estimateCostUsd(first, price) - 0.00107) < 1e-9);
  // Gemini 計費不受影響（沒有 cacheWriteTokens）
  const g = resolvePrice('gemini-4-neon', {});
  assert.equal(estimateCostUsd({ promptTokens: 1e6, completionTokens: 0 }, g), 3);
});

test('V333-3: vision agent with AI_PROVIDER=anthropic vs PC2 through a fake Claude endpoint — effort logged, cost recorded', async (t) => {
  const http = await import('node:http');
  const seen = [];
  const fake = http.createServer((req, res) => {
    let raw = '';
    req.on('data', (c) => (raw += c));
    req.on('end', () => {
      const body = JSON.parse(raw);
      seen.push({ headers: req.headers, body });
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          content: [{ type: 'text', text: '{"units":[]}' }],
          stop_reason: 'end_turn',
          usage: { input_tokens: 1500, cache_read_input_tokens: seen.length > 1 ? 3000 : 0, cache_creation_input_tokens: seen.length > 1 ? 0 : 3000, output_tokens: 600 },
        })
      );
    });
  });
  await new Promise((r) => fake.listen(0, '127.0.0.1', r));
  t.after(() => fake.close());
  const out = await fs.mkdtemp(path.join(os.tmpdir(), 'v333-claude-'));
  const agent = `node ${path.resolve('v33/agents/vision_agent.mjs')}`;
  const res = await runNode(
    [
      path.resolve('v33/tools/run_series.mjs'),
      '--matches', '1', '--map', 'taiji', '--tick', '8', '--out', out,
      '--blue', agent, '--red', 'pc2',
      '--blue-env', `AI_PROVIDER=anthropic,AI_MODEL=claude-haiku-5-5,AI_EFFORT=medium,AGENT_NAME=claude-haiku-5-5,AI_BASE_URL=http://127.0.0.1:${fake.address().port}`,
    ],
    { ANTHROPIC_API_KEY: 'test-key' }
  );
  assert.equal(res.code, 0, res.out.slice(-2000));
  assert.ok(seen.length >= 3);
  assert.ok(seen.every((s) => s.headers['x-api-key'] === 'test-key' && s.body.output_config?.effort === 'medium'));
  const rec = JSON.parse(await fs.readFile(path.join(out, 'match-01', 'match.json'), 'utf8'));
  const st = rec.agentStats.blue;
  assert.equal(st.agent, 'claude-haiku-5-5');
  assert.equal(st.thinkingLevel, 'effort:medium');
  assert.equal(st.violations, 0);
  assert.ok(st.costUsd > 0 && st.costUsd < 1, `cost ${st.costUsd}`);
  const md = await fs.readFile(path.join(out, 'match-01', 'match.md'), 'utf8');
  assert.ok(md.includes('effort:medium'));
  await fs.rm(out, { recursive: true, force: true });
});
