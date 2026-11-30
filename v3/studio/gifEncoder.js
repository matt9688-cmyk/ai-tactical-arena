/**
 * Zero-dependency pure JS GIF89a encoder with 256-color fixed palette + variable-bit LZW.
 */
function buildPalette256() {
  const pal = new Uint8Array(256 * 3);
  let p = 0;
  // 6x6x6 RGB cube (216 colors)
  for (let r = 0; r < 6; r++) {
    for (let g = 0; g < 6; g++) {
      for (let b = 0; b < 6; b++) {
        pal[p++] = Math.round((r * 255) / 5);
        pal[p++] = Math.round((g * 255) / 5);
        pal[p++] = Math.round((b * 255) / 5);
      }
    }
  }
  // 40-step grayscale ramp (216..255)
  for (let i = 0; i < 40; i++) {
    const v = Math.round((i * 255) / 39);
    pal[p++] = v;
    pal[p++] = v;
    pal[p++] = v;
  }
  return pal;
}

const FIXED_PALETTE = buildPalette256();

function quantizeRgba(rgba, width, height) {
  const n = width * height;
  const idx = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const o = i * 4;
    const r = rgba[o];
    const g = rgba[o + 1];
    const b = rgba[o + 2];
    const max = r > g ? (r > b ? r : b) : g > b ? g : b;
    const min = r < g ? (r < b ? r : b) : g < b ? g : b;
    if (max - min < 14) {
      const lum = (r * 77 + g * 150 + b * 29) >> 8;
      idx[i] = 216 + Math.round((lum * 39) / 255);
    } else {
      const ri = Math.round((r * 5) / 255);
      const gi = Math.round((g * 5) / 255);
      const bi = Math.round((b * 5) / 255);
      idx[i] = ri * 36 + gi * 6 + bi;
    }
  }
  return idx;
}

function lzwCompress(indices) {
  const CLEAR = 256;
  const EOI = 257;
  const out = [];
  let bitBuf = 0;
  let bitCnt = 0;

  const writeBits = (code, bits) => {
    bitBuf |= code << bitCnt;
    bitCnt += bits;
    while (bitCnt >= 8) {
      out.push(bitBuf & 0xff);
      bitBuf >>= 8;
      bitCnt -= 8;
    }
  };

  let codeSize = 9;
  let nextCode = 258;
  let dict = new Map();

  const resetDict = () => {
    dict = new Map();
    codeSize = 9;
    nextCode = 258;
  };

  writeBits(CLEAR, codeSize);

  let prefix = indices[0];
  for (let i = 1; i < indices.length; i++) {
    const k = indices[i];
    const key = (prefix << 8) | k;
    const hit = dict.get(key);
    if (hit !== undefined) {
      prefix = hit;
    } else {
      writeBits(prefix, codeSize);
      if (nextCode < 4096) {
        dict.set(key, nextCode);
        if (nextCode === 1 << codeSize && codeSize < 12) {
          codeSize++;
        }
        nextCode++;
      } else {
        writeBits(CLEAR, codeSize);
        resetDict();
      }
      prefix = k;
    }
  }

  writeBits(prefix, codeSize);
  writeBits(EOI, codeSize);
  if (bitCnt > 0) {
    out.push(bitBuf & 0xff);
  }
  return out;
}

export function encodeGif(rgbaFrames, width, height, delayCs = 8) {
  const bytes = [];
  const pushStr = (s) => {
    for (let i = 0; i < s.length; i++) bytes.push(s.charCodeAt(i));
  };
  const pushU16 = (v) => {
    bytes.push(v & 0xff, (v >> 8) & 0xff);
  };

  // Header & Logical Screen Descriptor (256-color Global Color Table)
  pushStr('GIF89a');
  pushU16(width);
  pushU16(height);
  bytes.push(0xf7, 0x00, 0x00); // GCT flag=1, res=7, sort=0, size=7 (256 colors)
  for (let i = 0; i < FIXED_PALETTE.length; i++) {
    bytes.push(FIXED_PALETTE[i]);
  }

  // Netscape 2.0 infinite loop extension
  bytes.push(0x21, 0xff, 0x0b);
  pushStr('NETSCAPE2.0');
  bytes.push(0x03, 0x01, 0x00, 0x00, 0x00);

  for (const rgba of rgbaFrames) {
    // Graphic Control Extension
    bytes.push(0x21, 0xf9, 0x04, 0x00);
    pushU16(delayCs);
    bytes.push(0x00, 0x00);

    // Image Descriptor
    bytes.push(0x2c);
    pushU16(0);
    pushU16(0);
    pushU16(width);
    pushU16(height);
    bytes.push(0x00);

    // LZW Image Data
    bytes.push(0x08); // minCodeSize = 8
    const indexed = quantizeRgba(rgba, width, height);
    const lzw = lzwCompress(indexed);
    for (let pos = 0; pos < lzw.length; pos += 255) {
      const chunkLen = Math.min(255, lzw.length - pos);
      bytes.push(chunkLen);
      for (let j = 0; j < chunkLen; j++) {
        bytes.push(lzw[pos + j]);
      }
    }
    bytes.push(0x00); // Block Terminator
  }

  bytes.push(0x3b); // GIF Trailer
  return new Uint8Array(bytes);
}
