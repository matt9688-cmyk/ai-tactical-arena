import http from 'node:http';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { RoomManager } from './roomManager.js';
import {
  DEFAULT_MAX_PAYLOAD_BYTES,
  createWsConnection,
  performWsUpgrade,
} from './wsProtocol.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const V31_PUBLIC_DIR = path.join(__dirname, 'public');
const V31_STUDIO3D_DIR = path.join(__dirname, 'studio3d');
const V31_STUDIO_DIR = path.join(__dirname, 'studio');
const V3_DIR = path.join(ROOT_DIR, 'v3');
const V3_PUBLIC_DIR = path.join(V3_DIR, 'public');
const V3_SRC_DIR = path.join(V3_DIR, 'src');
const V3_STUDIO_DIR = path.join(V3_DIR, 'studio');
const V3_STUDIO3D_DIR = path.join(V3_DIR, 'studio3d');
const V2_VENDOR_DIR = path.join(ROOT_DIR, 'v2', 'vendor');

const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT) || 8787;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function safeResolve(baseDir, relPath) {
  const cleanRel = relPath.replace(/^\/+/, '');
  const resolved = path.resolve(baseDir, cleanRel);
  const baseResolved = path.resolve(baseDir);
  if (resolved !== baseResolved && !resolved.startsWith(baseResolved + path.sep)) {
    return null;
  }
  return resolved;
}

async function tryReadStatic(baseDir, relPath) {
  const fullPath = safeResolve(baseDir, relPath);
  if (!fullPath) return { forbidden: true, data: null, filePath: null };
  try {
    const stat = await fs.stat(fullPath);
    if (!stat.isFile()) return { forbidden: false, data: null, filePath: null };
    const data = await fs.readFile(fullPath);
    return { forbidden: false, data, filePath: fullPath };
  } catch {
    return { forbidden: false, data: null, filePath: null };
  }
}

async function readJsonBody(req, maxBytes = 65536) {
  const chunks = [];
  let total = 0;
  for await (const c of req) {
    total += c.length;
    if (total > maxBytes) throw new Error('BODY_TOO_LARGE');
    chunks.push(c);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? JSON.parse(raw) : {};
}

function extractHostname(hostHeader) {
  if (!hostHeader || typeof hostHeader !== 'string') return '';
  const trimmed = hostHeader.trim().toLowerCase();
  if (trimmed.startsWith('[')) {
    const end = trimmed.indexOf(']');
    return end > 1 ? trimmed.slice(1, end) : '';
  }
  const colonIdx = trimmed.indexOf(':');
  return colonIdx === -1 ? trimmed : trimmed.slice(0, colonIdx);
}

function isOriginAllowed(req, allowedOrigins = []) {
  const origin = req.headers.origin;
  if (origin === undefined) return true; // Non-browser CLI clients omit Origin header
  if (!origin || origin === 'null') return false;
  try {
    const parsed = new URL(origin);
    if (allowedOrigins.includes(origin) || allowedOrigins.includes(parsed.host)) {
      return true;
    }
    return Boolean(req.headers.host) && parsed.host === req.headers.host;
  } catch {
    return false;
  }
}

export function createOnlineServer({
  replaysDir,
  tickIntervalMs = 50,
  maxRooms = 20,
  disconnectGraceMs = 60_000,
  agentDisconnectGraceMs = 15_000,
  lobbyDisconnectGraceMs = 15_000,
  emptyRoomGraceMs = 5 * 60_000,
  maxPauseMs = 60_000,
  maxPayloadBytes = DEFAULT_MAX_PAYLOAD_BYTES,
  maxMsgsPerSec = 30,
  maxRoomCreatesPerMin = 10,
  heartbeatIntervalMs = 15_000,
  heartbeatTimeoutMs = 30_000,
  allowedOrigins = [],
  allowedHosts = [],
} = {}) {
  const envHosts = (process.env.ALLOWED_HOSTS || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  const allowedHostSet = new Set([
    'localhost',
    '127.0.0.1',
    '::1',
    ...getLanAddresses().map((ip) => ip.toLowerCase()),
    ...envHosts,
    ...allowedHosts.map((h) => String(h).trim().toLowerCase()).filter(Boolean),
  ]);
  const isHostAllowed = (req) => allowedHostSet.has(extractHostname(req.headers.host));

  const roomCreateHits = new Map();
  const roomManager = new RoomManager({
    replaysDir: replaysDir || path.join(__dirname, 'replays'),
    tickIntervalMs,
    maxRooms,
    disconnectGraceMs,
    agentDisconnectGraceMs,
    lobbyDisconnectGraceMs,
    emptyRoomGraceMs,
    maxPauseMs,
  });
  const clients = new Set();

  function handleWsMessage(conn, msg) {
    if (!msg || typeof msg !== 'object') return;

    const now = Date.now();
    if (!conn._msgTimes) conn._msgTimes = [];
    while (conn._msgTimes.length > 0 && now - conn._msgTimes[0] > 1000) {
      conn._msgTimes.shift();
    }
    conn._msgTimes.push(now);
    if (conn._msgTimes.length > maxMsgsPerSec * 3) {
      conn.close(1008, 'Rate limit exceeded');
      return;
    }
    if (conn._msgTimes.length > maxMsgsPerSec) {
      conn.sendJson({ type: 'error', error: 'RATE_LIMITED', message: '操作過於頻繁，請稍候再試' });
      return;
    }

    let res = null;
    switch (msg.type) {
      case 'ping':
        conn.sendJson({ type: 'pong', ts: msg.ts || Date.now(), serverTs: Date.now() });
        return;

      case 'list_rooms':
        conn.sendJson({ type: 'rooms_list', rooms: roomManager.listRooms() });
        return;

      case 'create_room':
        res = roomManager.createRoom(conn, msg);
        break;

      case 'join_room':
        res = roomManager.joinRoom(conn, msg);
        break;

      case 'claim_host':
        res = roomManager.claimHost(conn, msg.hostToken);
        break;

      case 'rejoin':
        res = roomManager.rejoinRoom(conn, msg);
        break;

      case 'leave_room':
        res = roomManager.leaveRoom(conn);
        if (res.ok) conn.sendJson({ type: 'left_room' });
        return;

      case 'switch_seat':
        res = roomManager.switchSeat(conn, msg.role);
        break;

      case 'update_config':
        res = roomManager.updateConfig(conn, msg.config || msg);
        break;

      case 'pre_match_submit':
        res = roomManager.submitPreMatch(conn, {
          preMatch: msg.preMatch || msg.payload,
          ready: msg.ready,
        });
        if (res.ok) conn.sendJson({ type: 'pre_match_ack', ready: res.ready });
        break;

      case 'set_ready':
        res = roomManager.setReady(conn, msg.ready);
        break;

      case 'start_match':
        res = roomManager.startMatch(conn);
        break;

      case 'command':
        res = roomManager.submitCommand(conn, msg.payload || {});
        if (res && !res.ok) {
          conn.sendJson({ type: 'error', error: res.error, message: res.message || res.error });
        }
        return;

      case 'toggle_pause':
        res = roomManager.togglePause(conn);
        break;

      case 'forfeit':
        res = roomManager.forfeit(conn);
        break;

      case 'rematch':
        res = roomManager.rematch(conn);
        break;

      case 'spawn_weather':
        res = roomManager.spawnWeather(conn, msg.weatherType);
        break;

      case 'chat':
        res = roomManager.sendChat(conn, msg.text);
        break;

      default:
        conn.sendJson({ type: 'error', error: 'UNKNOWN_MESSAGE', message: `未知指令類型: ${msg.type}` });
        return;
    }

    if (res && res.ok === false) {
      conn.sendJson({ type: 'error', error: res.error, message: res.message || res.error });
    }
  }

  const heartbeatTimer = setInterval(() => {
    const now = Date.now();
    for (const c of Array.from(clients)) {
      if (!c.isOpen()) continue;
      if (now - c.lastPong > heartbeatTimeoutMs) {
        c.terminate();
      } else {
        c.ping('hb');
      }
    }
  }, heartbeatIntervalMs);
  heartbeatTimer.unref?.();

  const server = http.createServer(async (req, res) => {
    try {
      if (!isHostAllowed(req)) {
        res.writeHead(421, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Misdirected Request: untrusted Host header');
        return;
      }

      const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
      let pathname;
      try {
        pathname = decodeURIComponent(reqUrl.pathname);
      } catch {
        res.writeHead(400);
        res.end('Bad Request');
        return;
      }

      if (pathname.includes('..') || pathname.includes('\0')) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }

      if (pathname === '/api/health' || pathname === '/health') {
        sendJson(res, 200, {
          ok: true,
          version: '3.3',
          visionRenderer: roomManager.visionRenderer ? 'ready' : roomManager.visionRendererError ? 'unavailable' : 'not_loaded',
          rooms: roomManager.rooms.size,
          clients: clients.size,
        });
        return;
      }

      if (pathname === '/api/rooms' && req.method === 'GET') {
        sendJson(res, 200, { rooms: roomManager.listRooms() });
        return;
      }

      if (pathname === '/api/rooms' && req.method === 'POST') {
        const ip = req.socket.remoteAddress || 'unknown';
        const now = Date.now();
        const hits = (roomCreateHits.get(ip) || []).filter((ts) => now - ts < 60_000);
        if (hits.length >= maxRoomCreatesPerMin) {
          roomCreateHits.set(ip, hits);
          sendJson(res, 429, {
            ok: false,
            error: 'RATE_LIMITED',
            message: '建房請求過於頻繁，請稍候再試',
          });
          return;
        }
        hits.push(now);
        roomCreateHits.set(ip, hits);

        try {
          const body = await readJsonBody(req);
          const result = roomManager.createEmptyRoom(body);
          if (!result.ok) {
            sendJson(res, result.error === 'SERVER_FULL' ? 429 : 400, result);
            return;
          }
          sendJson(res, 201, result);
        } catch (err) {
          sendJson(res, 400, { ok: false, error: err.message });
        }
        return;
      }

      if (pathname === '/api/replays' && req.method === 'GET') {
        const replays = await roomManager.listReplays();
        sendJson(res, 200, { replays });
        return;
      }

      if (pathname.startsWith('/api/replays/') && req.method === 'GET') {
        const replayId = pathname.slice('/api/replays/'.length);
        const replay = await roomManager.getReplay(replayId);
        if (!replay) {
          sendJson(res, 404, { ok: false, error: 'REPLAY_NOT_FOUND' });
          return;
        }
        sendJson(res, 200, replay);
        return;
      }

      // V3.2/V3.3: legacy /v31/* and /v32/* links (old bookmarks, shared replay URLs) permanently redirect to /v33/*
      const legacy = /^\/v3[12](?=\/|$)/.exec(pathname);
      if (legacy) {
        res.writeHead(301, { Location: `/v33${pathname.slice(legacy[0].length)}${reqUrl.search || ''}` });
        res.end();
        return;
      }

      if (pathname === '/studio3d' || pathname === '/studio3d/' || pathname === '/v33/studio3d') {
        res.writeHead(302, { Location: `/v33/studio3d/${reqUrl.search || ''}` });
        res.end();
        return;
      }

      let result = { forbidden: false, data: null, filePath: null };
      if (pathname === '/' || pathname === '/index.html') {
        result = await tryReadStatic(V31_PUBLIC_DIR, 'index.html');
      } else if (pathname === '/v33/engineV31.js') {
        result = await tryReadStatic(__dirname, 'engineV31.js');
      } else if (pathname.startsWith('/v33/studio/')) {
        result = await tryReadStatic(V31_STUDIO_DIR, pathname.slice('/v33/studio/'.length));
      } else if (pathname.startsWith('/v33/studio3d/')) {
        const rel = pathname.slice('/v33/studio3d/'.length) || 'index.html';
        result = await tryReadStatic(V31_STUDIO3D_DIR, rel);
        if (!result.data && !result.forbidden) {
          result = await tryReadStatic(V3_STUDIO3D_DIR, rel);
        }
      } else if (pathname.startsWith('/v3/src/')) {
        // Explicit static allowlist within v3
        result = await tryReadStatic(V3_SRC_DIR, pathname.slice('/v3/src/'.length));
      } else if (pathname.startsWith('/v3/studio/')) {
        result = await tryReadStatic(V3_STUDIO_DIR, pathname.slice('/v3/studio/'.length));
      } else if (pathname.startsWith('/v3/studio3d/')) {
        result = await tryReadStatic(V3_STUDIO3D_DIR, pathname.slice('/v3/studio3d/'.length));
      } else if (pathname.startsWith('/v2/vendor/')) {
        result = await tryReadStatic(V2_VENDOR_DIR, pathname.slice('/v2/vendor/'.length));
      } else if (pathname.startsWith('/vendor/')) {
        result = await tryReadStatic(V2_VENDOR_DIR, pathname.slice('/vendor/'.length));
      } else if (pathname.startsWith('/src/')) {
        result = await tryReadStatic(V3_SRC_DIR, pathname.slice('/src/'.length));
      } else if (pathname.startsWith('/studio/')) {
        result = await tryReadStatic(V3_STUDIO_DIR, pathname.slice('/studio/'.length));
      } else if (pathname === '/renderer-v2.js' || pathname === '/aiClient.js') {
        result = await tryReadStatic(V3_PUBLIC_DIR, pathname.slice(1));
      } else {
        result = await tryReadStatic(V31_PUBLIC_DIR, pathname.slice(1));
      }

      if (result.forbidden) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      if (!result.data) {
        res.writeHead(404);
        res.end('Not Found');
        return;
      }

      const ext = path.extname(result.filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      res.end(result.data);
    } catch {
      res.writeHead(500);
      res.end('Internal Server Error');
    }
  });

  server.on('upgrade', (req, socket) => {
    const reqUrl = new URL(req.url || '/ws', `http://${req.headers.host || 'localhost'}`);
    if (reqUrl.pathname !== '/ws') {
      socket.destroy();
      return;
    }

    if (!isHostAllowed(req) || !isOriginAllowed(req, allowedOrigins)) {
      socket.write('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');
      socket.destroy();
      return;
    }

    if (!performWsUpgrade(req, socket)) {
      socket.destroy();
      return;
    }

    const conn = createWsConnection(socket, {
      maxPayloadBytes,
      onMessage: (msg) => handleWsMessage(conn, msg),
      onClose: () => {
        clients.delete(conn);
        roomManager.handleDisconnect(conn);
      },
    });
    clients.add(conn);

    conn.sendJson({
      type: 'welcome',
      clientId: conn.id,
      version: '3.3',
    });

    // Optional convenience join from invite link (?room=CODE) for human/spectator;
    // secret tokens & agent_* auth MUST be sent inside post-connect WS messages.
    const qRoom = reqUrl.searchParams.get('room');
    const qRole = reqUrl.searchParams.get('role') || 'auto';
    const qName = reqUrl.searchParams.get('name') || '';

    if (qRoom) {
      if (qRole.toLowerCase().startsWith('agent_')) {
        conn.sendJson({
          type: 'error',
          error: 'USE_JOIN_MESSAGE',
          message: '外部 Agent 請於連線後傳送 join_room 訊息並附上 agentToken',
        });
      } else {
        const jr = roomManager.joinRoom(conn, { roomCode: qRoom, role: qRole, playerName: qName });
        if (!jr.ok) conn.sendJson({ type: 'error', error: jr.error, message: jr.message });
      }
    }
  });

  async function close() {
    clearInterval(heartbeatTimer);
    roomManager.destroy();
    for (const c of Array.from(clients)) {
      c.terminate();
    }
    clients.clear();
    server.closeAllConnections?.();
    await new Promise((resolve) => server.close(() => resolve()));
  }

  return { server, roomManager, close };
}

function getLanAddresses() {
  const out = [];
  const nets = os.networkInterfaces();
  for (const list of Object.values(nets)) {
    for (const iface of list || []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        out.push(iface.address);
      }
    }
  }
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { server } = createOnlineServer();
  server.listen(PORT, HOST, () => {
    const lanIps = HOST === '0.0.0.0' ? getLanAddresses() : [];
    console.log('====================================================');
    console.log(' AI Tactical Arena V3.3 連線伺服器已啟動');
    console.log('====================================================');
    console.log(` 監聽位址：${HOST}:${PORT}`);
    console.log(` 本機大廳：http://localhost:${PORT}`);
    console.log(` 3D 工作室：http://localhost:${PORT}/v33/studio3d/`);
    for (const ip of lanIps) {
      console.log(` 區網連線：http://${ip}:${PORT}`);
    }
    if (HOST === '127.0.0.1' || HOST === 'localhost') {
      console.log(' 區網對戰提示：如需開放區網連線，請設定 HOST=0.0.0.0 後啟動');
    }
    console.log('====================================================');
  });
}
