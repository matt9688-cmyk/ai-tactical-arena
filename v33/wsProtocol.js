import crypto from 'node:crypto';

const WS_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
export const DEFAULT_MAX_PAYLOAD_BYTES = 128 * 1024; // 128 KB max incoming WS packet
export const DEFAULT_MAX_BACKLOG_BYTES = 1024 * 1024; // 1 MB slow-client backpressure cap

export function encodeWsFrame(data, opcode = 0x1) {
  const payload = Buffer.isBuffer(data) ? data : Buffer.from(String(data ?? ''), 'utf8');
  const len = payload.length;
  let header;
  if (len < 126) {
    header = Buffer.alloc(2);
    header[0] = 0x80 | (opcode & 0x0f);
    header[1] = len;
  } else if (len < 65536) {
    header = Buffer.alloc(4);
    header[0] = 0x80 | (opcode & 0x0f);
    header[1] = 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.alloc(10);
    header[0] = 0x80 | (opcode & 0x0f);
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(len), 2);
  }
  return Buffer.concat([header, payload]);
}

export function decodeWsFrames(buffer, maxPayloadBytes = DEFAULT_MAX_PAYLOAD_BYTES) {
  const messages = [];
  let offset = 0;

  while (offset + 2 <= buffer.length) {
    const firstByte = buffer[offset];
    const secondByte = buffer[offset + 1];
    const fin = (firstByte & 0x80) !== 0;
    const opcode = firstByte & 0x0f;
    const masked = (secondByte & 0x80) !== 0;
    let payloadLen = secondByte & 0x7f;
    let pos = offset + 2;

    if (payloadLen === 126) {
      if (pos + 2 > buffer.length) break;
      payloadLen = buffer.readUInt16BE(pos);
      pos += 2;
    } else if (payloadLen === 127) {
      if (pos + 8 > buffer.length) break;
      const bigLen = buffer.readBigUInt64BE(pos);
      if (bigLen > BigInt(maxPayloadBytes)) {
        return { messages, remaining: Buffer.alloc(0), error: 'FRAME_TOO_LARGE' };
      }
      payloadLen = Number(bigLen);
      pos += 8;
    }

    if (payloadLen > maxPayloadBytes) {
      return { messages, remaining: Buffer.alloc(0), error: 'FRAME_TOO_LARGE' };
    }

    const maskLen = masked ? 4 : 0;
    if (pos + maskLen + payloadLen > buffer.length) break;

    let maskKey = null;
    if (masked) {
      maskKey = buffer.subarray(pos, pos + 4);
      pos += 4;
    }

    const payload = Buffer.from(buffer.subarray(pos, pos + payloadLen));
    if (masked && maskKey) {
      for (let i = 0; i < payload.length; i++) {
        payload[i] ^= maskKey[i % 4];
      }
    }

    messages.push({ fin, opcode, payload });
    offset = pos + payloadLen;
  }

  return { messages, remaining: buffer.subarray(offset), error: null };
}

export function performWsUpgrade(req, socket) {
  const key = req.headers['sec-websocket-key'];
  if (!key || typeof key !== 'string') {
    return false;
  }

  const accept = crypto
    .createHash('sha1')
    .update(`${key.trim()}${WS_GUID}`)
    .digest('base64');

  socket.setNoDelay(true);
  socket.write(
    [
      'HTTP/1.1 101 Switching Protocols',
      'Upgrade: websocket',
      'Connection: Upgrade',
      `Sec-WebSocket-Accept: ${accept}`,
      '',
      '',
    ].join('\r\n')
  );
  return true;
}

export function createWsConnection(
  socket,
  { id = crypto.randomUUID(), onMessage, onClose, maxPayloadBytes = DEFAULT_MAX_PAYLOAD_BYTES } = {}
) {
  let recvBuf = Buffer.alloc(0);
  let fragChunks = [];
  let fragBytes = 0;
  let fragOpcode = null;
  let closed = false;

  const finish = () => {
    if (closed) return;
    closed = true;
    recvBuf = Buffer.alloc(0);
    fragChunks = [];
    fragBytes = 0;
    fragOpcode = null;
    onClose?.();
  };

  const conn = {
    id,
    socket,
    lastPong: Date.now(),
    isOpen() {
      return !closed && !socket.destroyed && socket.writable;
    },
    writableLength() {
      return socket.writableLength || 0;
    },
    sendRaw(raw) {
      if (!conn.isOpen()) return false;
      try {
        socket.write(encodeWsFrame(raw, 0x1));
        return true;
      } catch {
        return false;
      }
    },
    sendJson(obj) {
      return conn.sendRaw(JSON.stringify(obj));
    },
    sendJsonIfReady(obj, maxBacklogBytes = DEFAULT_MAX_BACKLOG_BYTES) {
      if (!conn.isOpen()) return false;
      if ((socket.writableLength || 0) > maxBacklogBytes) {
        return false;
      }
      return conn.sendRaw(JSON.stringify(obj));
    },
    ping(data = '') {
      if (!conn.isOpen()) return false;
      try {
        socket.write(encodeWsFrame(data, 0x9));
        return true;
      } catch {
        return false;
      }
    },
    close(code = 1000, reason = '') {
      if (closed) return;
      if (!socket.destroyed && socket.writable) {
        try {
          const reasonBuf = Buffer.from(reason, 'utf8');
          const closeBuf = Buffer.alloc(2 + reasonBuf.length);
          closeBuf.writeUInt16BE(code, 0);
          reasonBuf.copy(closeBuf, 2);
          socket.end(encodeWsFrame(closeBuf, 0x8));
        } catch {
          socket.destroy();
        }
      }
      setTimeout(() => {
        if (!socket.destroyed) socket.destroy();
      }, 100).unref?.();
      finish();
    },
    terminate() {
      if (!socket.destroyed) socket.destroy();
      finish();
    },
  };

  socket.on('data', (chunk) => {
    if (closed) return;
    if (recvBuf.length + chunk.length > maxPayloadBytes * 2) {
      conn.close(1009, 'Buffer limit exceeded');
      return;
    }
    recvBuf = Buffer.concat([recvBuf, chunk]);
    const { messages, remaining, error } = decodeWsFrames(recvBuf, maxPayloadBytes);
    recvBuf = remaining;

    if (error) {
      conn.close(1009, 'Message too big');
      return;
    }

    for (const { fin, opcode, payload } of messages) {
      conn.lastPong = Date.now();

      if (opcode === 0x8) {
        if (!socket.destroyed && socket.writable) {
          try {
            socket.end(encodeWsFrame(payload.subarray(0, 2), 0x8));
          } catch {
            // ignore
          }
        }
        finish();
        return;
      }
      if (opcode === 0x9) {
        if (conn.isOpen()) {
          socket.write(encodeWsFrame(payload, 0xA));
        }
        continue;
      }
      if (opcode === 0xA) {
        continue;
      }

      if (opcode === 0x1 || opcode === 0x2) {
        if (fin) {
          fragChunks = [];
          fragBytes = 0;
          fragOpcode = null;
          if (opcode === 0x1) {
            try {
              const parsed = JSON.parse(payload.toString('utf8'));
              onMessage?.(parsed, conn);
            } catch {
              // ignore malformed JSON safely
            }
          }
        } else {
          fragOpcode = opcode;
          fragChunks = [payload];
          fragBytes = payload.length;
        }
      } else if (opcode === 0x0 && fragOpcode !== null) {
        fragBytes += payload.length;
        if (fragBytes > maxPayloadBytes) {
          conn.close(1009, 'Fragmented message too big');
          return;
        }
        fragChunks.push(payload);
        if (fin) {
          const full = Buffer.concat(fragChunks);
          const completedOpcode = fragOpcode;
          fragChunks = [];
          fragBytes = 0;
          fragOpcode = null;
          if (completedOpcode === 0x1) {
            try {
              const parsed = JSON.parse(full.toString('utf8'));
              onMessage?.(parsed, conn);
            } catch {
              // ignore malformed JSON safely
            }
          }
        }
      }
    }
  });

  socket.on('close', finish);
  socket.on('error', finish);

  return conn;
}
