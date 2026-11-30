import {
  COLS,
  FOCUS_LABELS,
  FOG_H,
  FOG_SUB,
  FOG_W,
  HQ_MODE_LABELS,
  MATCH_DURATION_SEC,
  RELAY_RADIUS,
  ROWS,
  STANCE_LABELS,
  TICK_RATE,
  UNIT_SPECS,
  colRowToGrid,
  gridToColRow,
} from '/src/constants.js';

const CANVAS_W = 1088;
const CANVAS_H = 640;
const GRID_X = 24;
const GRID_Y = 84;
const TILE = 48;
const GRID_W = COLS * TILE; // 768
const GRID_H = ROWS * TILE; // 480
const HUD_X = GRID_X + GRID_W; // 792
const HUD_W = CANVAS_W - HUD_X; // 296

function hash2d(c, r, seed) {
  let h = (c * 374761393 + r * 668265263 + (seed || 1) * 1442695041) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export class TacticalRendererV2 {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.canvas.width = CANVAS_W;
    this.canvas.height = CANVAS_H;

    this.terrainCache = null;
    this.terrainCacheKey = '';

    if (typeof document !== 'undefined') {
      this.terrainCache = document.createElement('canvas');
      this.terrainCache.width = GRID_W;
      this.terrainCache.height = GRID_H;
      this.terrainCtx = this.terrainCache.getContext('2d');

      this.captureCanvas = document.createElement('canvas');
      this.captureCanvas.width = 816;
      this.captureCanvas.height = 480;
      this.captureCtx = this.captureCanvas.getContext('2d');

      this.fullOffscreen = document.createElement('canvas');
      this.fullOffscreen.width = CANVAS_W;
      this.fullOffscreen.height = CANVAS_H;
      this.fullOffscreenCtx = this.fullOffscreen.getContext('2d');
    }
  }

  render(engine, viewMode = 'god') {
    this._renderToCtx(this.ctx, engine, viewMode, false);
  }

  captureTeamFrame(engine, team) {
    if (!this.fullOffscreenCtx || !this.captureCtx) {
      return { base64: '', captureMs: 0, sizeKb: 0 };
    }
    const t0 = performance.now();
    this._renderToCtx(this.fullOffscreenCtx, engine, team, true);
    this.captureCtx.drawImage(this.fullOffscreen, 0, 0, 816, 480);
    const dataUrl = this.captureCanvas.toDataURL('image/jpeg', 0.8);
    const base64 = dataUrl.split(',')[1] || '';
    const captureMs = Number((performance.now() - t0).toFixed(1));
    const sizeKb = Number(((base64.length * 0.75) / 1024).toFixed(1));
    return { base64, captureMs, sizeKb };
  }

  _ensureTerrainBaked(engine) {
    if (!this.terrainCtx) return;
    const key = `${engine.mapId}:${engine.seed}`;
    if (this.terrainCacheKey === key) return;
    this.terrainCacheKey = key;

    const ctx = this.terrainCtx;
    const grid = engine.map.grid;
    const seed = engine.seed;

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const cell = grid[r][c];
        const px = c * TILE;
        const py = r * TILE;
        const n = hash2d(c, r, seed);

        if (cell.terrain === 'river' || cell.terrain === 'bridge') {
          // Sandy bank perimeter + deep azure river bed
          ctx.fillStyle = '#8b7e59';
          ctx.fillRect(px, py, TILE, TILE);
          const padTop = r > 0 && grid[r - 1][c].terrain !== 'river' && grid[r - 1][c].terrain !== 'bridge' ? 5 : 0;
          const padBot = r < ROWS - 1 && grid[r + 1][c].terrain !== 'river' && grid[r + 1][c].terrain !== 'bridge' ? 5 : 0;
          const padL = c > 0 && grid[r][c - 1].terrain !== 'river' && grid[r][c - 1].terrain !== 'bridge' ? 5 : 0;
          const padR = c < COLS - 1 && grid[r][c + 1].terrain !== 'river' && grid[r][c + 1].terrain !== 'bridge' ? 5 : 0;

          const grad = ctx.createLinearGradient(px, py, px + TILE, py + TILE);
          grad.addColorStop(0, '#1e6896');
          grad.addColorStop(1, '#12466a');
          ctx.fillStyle = grad;
          ctx.fillRect(px + padL, py + padTop, TILE - padL - padR, TILE - padTop - padBot);

          // Shoreline foam rim
          ctx.strokeStyle = 'rgba(186, 230, 253, 0.35)';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(px + padL + 1, py + padTop + 1, TILE - padL - padR - 2, TILE - padTop - padBot - 2);
          continue;
        }

        if (cell.terrain === 'high' || cell.terrain === 'turret') {
          const grad = ctx.createLinearGradient(px, py, px + TILE, py + TILE);
          grad.addColorStop(0, '#b5a36b');
          grad.addColorStop(1, '#948451');
          ctx.fillStyle = grad;
          ctx.fillRect(px, py, TILE, TILE);

          // 3D beveled cliff edges where adjacent tile is lower
          const isElev = (cc, rr) => {
            if (cc < 0 || cc >= COLS || rr < 0 || rr >= ROWS) return true;
            const t = grid[rr][cc].terrain;
            return t === 'high' || t === 'turret' || t === 'mountain';
          };
          if (!isElev(c, r + 1)) {
            ctx.fillStyle = '#5c4e2d';
            ctx.fillRect(px, py + TILE - 6, TILE, 6);
            ctx.fillStyle = 'rgba(0,0,0,0.28)';
            ctx.fillRect(px, py + TILE - 2, TILE, 2);
          }
          if (!isElev(c + 1, r)) {
            ctx.fillStyle = '#6b5b36';
            ctx.fillRect(px + TILE - 5, py, 5, TILE);
          }
          if (!isElev(c, r - 1)) {
            ctx.fillStyle = '#d6c68e';
            ctx.fillRect(px, py, TILE, 3);
          }
          if (!isElev(c - 1, r)) {
            ctx.fillStyle = '#cbb97e';
            ctx.fillRect(px, py, 3, TILE);
          }

          if (cell.terrain === 'high') {
            ctx.strokeStyle = 'rgba(254, 249, 195, 0.28)';
            ctx.lineWidth = 1;
            ctx.strokeRect(px + 6, py + 6, TILE - 12, TILE - 12);
            ctx.fillStyle = 'rgba(69, 58, 28, 0.85)';
            ctx.font = 'bold 10px sans-serif';
            ctx.fillText('▲高地', px + 9, py + 29);
          } else {
            // Reinforced octagonal bunker pad
            const cx = px + TILE / 2;
            const cy = py + TILE / 2;
            ctx.fillStyle = '#475569';
            ctx.beginPath();
            for (let i = 0; i < 8; i++) {
              const a = (i * Math.PI) / 4 + Math.PI / 8;
              const vx = cx + Math.cos(a) * 18;
              const vy = cy + Math.sin(a) * 18;
              if (i === 0) ctx.moveTo(vx, vy);
              else ctx.lineTo(vx, vy);
            }
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#eab308';
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.fillStyle = '#1e293b';
            ctx.beginPath();
            ctx.arc(cx, cy, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#fef08a';
            ctx.font = 'bold 9px sans-serif';
            ctx.fillText('砲台位', px + 10, py + 44);
          }
          continue;
        }

        // Plain / Cover / Mountain grass base
        const g1 = n > 0.5 ? '#5b7e43' : '#53743d';
        const g2 = n > 0.5 ? '#4f6f3a' : '#4a6836';
        const grassGrad = ctx.createLinearGradient(px, py, px + TILE, py + TILE);
        grassGrad.addColorStop(0, g1);
        grassGrad.addColorStop(1, g2);
        ctx.fillStyle = grassGrad;
        ctx.fillRect(px, py, TILE, TILE);

        // Subtle dirt/grass texture tufts (deterministic)
        ctx.fillStyle = 'rgba(139, 118, 72, 0.18)';
        ctx.beginPath();
        ctx.ellipse(px + 12 + n * 20, py + 16 + ((n * 17) % 18), 8, 5, n * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(163, 217, 119, 0.35)';
        ctx.lineWidth = 1;
        for (let k = 0; k < 3; k++) {
          const gx = px + 8 + ((hash2d(c + k, r, seed) * 30) | 0);
          const gy = py + 14 + ((hash2d(c, r + k, seed) * 24) | 0);
          ctx.beginPath();
          ctx.moveTo(gx, gy);
          ctx.lineTo(gx - 2, gy - 4);
          ctx.moveTo(gx, gy);
          ctx.lineTo(gx + 2, gy - 4);
          ctx.stroke();
        }

        if (cell.terrain === 'cover') {
          // 3D extruded concrete ruin blocks with shadows
          const drawBlock = (bx, by, bw, bh) => {
            ctx.fillStyle = 'rgba(0,0,0,0.42)';
            ctx.fillRect(bx + 3, by + 3, bw, bh);
            ctx.fillStyle = '#94a3b8';
            ctx.fillRect(bx, by, bw, bh);
            ctx.fillStyle = '#cbd5e1';
            ctx.fillRect(bx, by, bw, 3);
            ctx.fillStyle = '#475569';
            ctx.fillRect(bx, by + bh - 3, bw, 3);
          };
          drawBlock(px + 7, py + 10, 14, 11);
          drawBlock(px + 25, py + 18, 15, 12);
          drawBlock(px + 11, py + 30, 13, 10);
        } else if (cell.terrain === 'mountain') {
          // Multi-peak rocky crags with cast shadow & lit ridges
          ctx.fillStyle = 'rgba(0,0,0,0.45)';
          ctx.beginPath();
          ctx.ellipse(px + 27, py + 38, 18, 8, 0, 0, Math.PI * 2);
          ctx.fill();

          // Left sunlit face
          ctx.fillStyle = '#8c8378';
          ctx.beginPath();
          ctx.moveTo(px + 6, py + 40);
          ctx.lineTo(px + 22, py + 8);
          ctx.lineTo(px + 25, py + 40);
          ctx.closePath();
          ctx.fill();

          // Right shaded face
          ctx.fillStyle = '#44403c';
          ctx.beginPath();
          ctx.moveTo(px + 22, py + 8);
          ctx.lineTo(px + 42, py + 40);
          ctx.lineTo(px + 25, py + 40);
          ctx.closePath();
          ctx.fill();

          // Secondary peak
          ctx.fillStyle = '#78716c';
          ctx.beginPath();
          ctx.moveTo(px + 24, py + 40);
          ctx.lineTo(px + 34, py + 18);
          ctx.lineTo(px + 44, py + 40);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = '#fef3c7';
          ctx.font = 'bold 9px sans-serif';
          ctx.fillText('絕壁', px + 15, py + 45);
        }
      }
    }
  }

  _renderToCtx(ctx, engine, viewMode, forVlm) {
    this._ensureTerrainBaked(engine);
    ctx.save();
    ctx.fillStyle = '#0f1722';
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    this._drawTopBanner(ctx, engine, viewMode);
    this._drawGridAxis(ctx);

    if (this.terrainCache) {
      ctx.drawImage(this.terrainCache, GRID_X, GRID_Y);
    }

    this._drawRiverFlow(ctx, engine);
    if (!forVlm) this._drawWrecks(ctx, engine, viewMode);
    this._drawRelays(ctx, engine);
    this._drawBridges(ctx, engine);
    this._drawSlots(ctx, engine, viewMode);
    this._drawWeather(ctx, engine, forVlm);
    this._drawUnits(ctx, engine, viewMode);
    this._drawFx(ctx, engine, viewMode, forVlm);
    this._drawFog(ctx, engine, viewMode);
    this._drawGridOverlay(ctx);
    this._drawBottomLegend(ctx);
    this._drawRightHud(ctx, engine, viewMode);

    if (engine.finished) {
      this._drawVictoryOverlay(ctx, engine);
    }
    ctx.restore();
  }

  _drawTopBanner(ctx, engine, viewMode) {
    ctx.fillStyle = '#131d2c';
    ctx.fillRect(0, 0, CANVAS_W, 64);
    ctx.strokeStyle = '#2a3a52';
    ctx.lineWidth = 1;
    ctx.strokeRect(0, 0, CANVAS_W, 64);

    const blueHq = engine.units.find((u) => u.team === 'blue' && u.isHq);
    const redHq = engine.units.find((u) => u.team === 'red' && u.isHq);
    const elapsedSec = Math.floor(engine.tick / TICK_RATE);
    const remSec = Math.max(0, MATCH_DURATION_SEC - elapsedSec);
    const mm = String(Math.floor(remSec / 60)).padStart(2, '0');
    const ss = String(remSec % 60).padStart(2, '0');

    ctx.fillStyle = '#f1f5f9';
    ctx.font = 'bold 14px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(`${engine.map.nameZh} V2`, 12, 22);

    ctx.fillStyle = remSec <= 30 ? '#f87171' : '#38bdf8';
    ctx.font = 'bold 18px ui-monospace, Consolas, monospace';
    ctx.fillText(`T-${mm}:${ss}`, 12, 46);

    this._drawHqBar(ctx, 130, 12, 165, '藍方主營', blueHq?.hp ?? 0, blueHq?.maxHp ?? 2400, '#38bdf8');
    this._drawHqBar(ctx, 310, 12, 165, '紅方主營', redHq?.hp ?? 0, redHq?.maxHp ?? 2400, '#fb7185');

    const bx = 490;
    const bw = 586;
    ctx.fillStyle = engine.activeWeather.length > 0 ? '#362008' : '#162336';
    ctx.fillRect(bx, 8, bw, 48);
    ctx.strokeStyle = engine.activeWeather.length > 0 ? '#f59e0b' : '#324663';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(bx, 8, bw, 48);

    if (engine.activeWeather.length > 0) {
      const w = engine.activeWeather[0];
      const wRem = Math.max(0, Math.ceil((w.endTick - engine.tick) / TICK_RATE));
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 13px "Segoe UI", system-ui, sans-serif';
      ctx.fillText(`⚠ 天候事件：${w.nameZh} [${w.zoneLabel}] (剩 ${wRem}s)`, bx + 10, 26);
      ctx.fillStyle = '#fef3c7';
      ctx.font = '12px "Segoe UI", system-ui, sans-serif';
      ctx.fillText(w.summaryZh, bx + 10, 46);
    } else {
      const viewLabel =
        viewMode === 'blue' ? '藍方迷霧視角' : viewMode === 'red' ? '紅方迷霧視角' : '上帝全開視角';
      ctx.fillStyle = '#cbd5e1';
      ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
      ctx.fillText(`戰場天候穩定 | 視角：${viewLabel}`, bx + 10, 26);
      const latest = engine.eventLog[0]?.text || '高地減傷增程｜河川藍箭頭順流加速｜重裝拆橋、工蜂8s修橋';
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '12px "Segoe UI", system-ui, sans-serif';
      ctx.fillText(latest.slice(0, 56), bx + 10, 46);
    }
  }

  _drawHqBar(ctx, x, y, w, label, hp, maxHp, color) {
    const pct = Math.max(0, Math.min(1, hp / maxHp));
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(`${label}: ${Math.round(hp)}/${maxHp}`, x, y + 12);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x, y + 18, w, 14);
    ctx.fillStyle = color;
    ctx.fillRect(x, y + 18, w * pct, 14);
    ctx.strokeStyle = '#475569';
    ctx.strokeRect(x, y + 18, w, 14);
  }

  _drawGridAxis(ctx) {
    ctx.fillStyle = '#121b29';
    ctx.fillRect(0, 64, GRID_X + GRID_W, 20);
    ctx.fillRect(0, 64, GRID_X, GRID_H + 20);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 11px ui-monospace, Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let c = 0; c < COLS; c++) {
      ctx.fillText(String.fromCharCode(65 + c), GRID_X + c * TILE + TILE / 2, 74);
    }
    for (let r = 0; r < ROWS; r++) {
      ctx.fillText(String(r + 1), GRID_X / 2, GRID_Y + r * TILE + TILE / 2);
    }
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
  }

  _drawRiverFlow(ctx, engine) {
    const tSec = engine.tick / TICK_RATE;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const cell = engine.map.grid[r][c];
        if (cell.terrain !== 'river' && cell.terrain !== 'bridge') continue;
        const cx = GRID_X + c * TILE + TILE / 2;
        const cy = GRID_Y + r * TILE + TILE / 2;
        const ang = Math.atan2(cell.fy, cell.fx);
        const shift = ((tSec * 14) % 16) - 8;

        ctx.save();
        ctx.translate(cx + cell.fx * shift, cy + cell.fy * shift);
        ctx.rotate(ang);
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-10, 0);
        ctx.lineTo(10, 0);
        ctx.lineTo(4, -5);
        ctx.moveTo(10, 0);
        ctx.lineTo(4, 5);
        ctx.stroke();

        // Subtle secondary wave ripple
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.35)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-14, -11);
        ctx.lineTo(-4, -11);
        ctx.moveTo(-14, 11);
        ctx.lineTo(-4, 11);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  _drawWrecks(ctx, engine, viewMode) {
    if (!engine.wrecks) return;
    for (const w of engine.wrecks) {
      if (viewMode !== 'god' && !engine.isCellRevealed(viewMode, w.x, w.y)) continue;
      const cx = GRID_X + w.x * TILE;
      const cy = GRID_Y + w.y * TILE;
      ctx.save();
      ctx.globalAlpha = Math.min(0.65, w.ttl / 6);
      ctx.fillStyle = '#1c1917';
      ctx.beginPath();
      ctx.ellipse(cx, cy, 13, 9, w.heading, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#78716c';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - 7, cy - 4);
      ctx.lineTo(cx + 8, cy + 5);
      ctx.moveTo(cx - 6, cy + 5);
      ctx.lineTo(cx + 6, cy - 5);
      ctx.stroke();
      ctx.restore();
    }
  }

  _drawBridges(ctx, engine) {
    for (const br of engine.map.bridges) {
      const px = GRID_X + br.c * TILE;
      const py = GRID_Y + br.r * TILE;
      if (br.broken) {
        ctx.fillStyle = 'rgba(127, 29, 29, 0.62)';
        ctx.fillRect(px + 5, py + 5, TILE - 10, TILE - 10);
        // Jagged broken girders
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(px + 8, py + 8);
        ctx.lineTo(px + 18, py + 19);
        ctx.moveTo(px + TILE - 8, py + TILE - 8);
        ctx.lineTo(px + TILE - 18, py + TILE - 19);
        ctx.stroke();

        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(px + 11, py + 11);
        ctx.lineTo(px + TILE - 11, py + TILE - 11);
        ctx.moveTo(px + TILE - 11, py + 11);
        ctx.lineTo(px + 11, py + TILE - 11);
        ctx.stroke();

        ctx.fillStyle = '#fecaca';
        ctx.font = 'bold 9px sans-serif';
        ctx.fillText(`斷橋 ${Math.round((br.repairProgress / 8) * 100)}%`, px + 4, py + 44);
      } else {
        // Drop shadow in water
        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.fillRect(px + 8, py + 11, TILE - 12, TILE - 15);
        // Steel deck
        ctx.fillStyle = '#92400e';
        ctx.fillRect(px + 6, py + 8, TILE - 12, TILE - 16);
        // Deck planks
        ctx.strokeStyle = '#b45309';
        ctx.lineWidth = 1;
        for (let k = 12; k < TILE - 10; k += 6) {
          ctx.beginPath();
          ctx.moveTo(px + 7, py + k);
          ctx.lineTo(px + TILE - 7, py + k);
          ctx.stroke();
        }
        // Guardrails
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2;
        ctx.strokeRect(px + 6, py + 8, TILE - 12, TILE - 16);

        const pct = Math.max(0, br.hp / br.maxHp);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(px + 8, py + 35, TILE - 16, 4);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(px + 8, py + 35, (TILE - 16) * pct, 4);
        ctx.fillStyle = '#fef3c7';
        ctx.font = 'bold 9px sans-serif';
        ctx.fillText(br.nameZh, px + 14, py + 23);
      }
    }
  }

  _drawRelays(ctx, engine) {
    for (const r of engine.map.relays) {
      const cx = GRID_X + r.x * TILE;
      const cy = GRID_Y + r.y * TILE;
      const rad = RELAY_RADIUS * TILE;
      const ownerColor =
        r.owner === 'blue' ? '#38bdf8' : r.owner === 'red' ? '#fb7185' : '#facc15';

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fillStyle =
        r.owner === 'blue'
          ? 'rgba(56, 189, 248, 0.2)'
          : r.owner === 'red'
          ? 'rgba(251, 113, 133, 0.2)'
          : 'rgba(250, 204, 21, 0.16)';
      ctx.fill();
      ctx.strokeStyle = ownerColor;
      ctx.lineWidth = 2.2;
      ctx.setLineDash([6, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      if (r.progress > 0 && r.capturingTeam) {
        const pct = Math.min(1, r.progress / 10);
        ctx.beginPath();
        ctx.arc(cx, cy, rad - 5, -Math.PI / 2, -Math.PI / 2 + pct * Math.PI * 2);
        ctx.strokeStyle = r.capturingTeam === 'blue' ? '#0284c7' : '#e11d48';
        ctx.lineWidth = 5;
        ctx.stroke();
      }

      // Beacon dish base
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.beginPath();
      ctx.arc(cx + 2, cy + 2, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = ownerColor;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 12);
      ctx.lineTo(cx + 12, cy);
      ctx.lineTo(cx, cy + 12);
      ctx.lineTo(cx - 12, cy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = ownerColor;
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = 'rgba(0,0,0,0.75)';
      ctx.lineWidth = 2.5;
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      const label = r.contested ? '爭奪中' : r.owner ? (r.owner === 'blue' ? '藍方中繼' : '紅方中繼') : '中繼點';
      ctx.strokeText(label, cx, cy + 24);
      ctx.fillText(label, cx, cy + 24);
      ctx.restore();
    }
  }

  _drawSlots(ctx, engine, viewMode) {
    const teamsToShow = viewMode === 'red' ? ['red'] : viewMode === 'blue' ? ['blue'] : ['blue', 'red'];
    for (const team of teamsToShow) {
      for (const s of engine.map.slots[team]) {
        const cr = gridToColRow(s.grid);
        if (!cr) continue;
        const px = GRID_X + cr.c * TILE;
        const py = GRID_Y + cr.r * TILE;
        ctx.fillStyle = team === 'blue' ? '#e0f2fe' : '#ffe4e6';
        ctx.strokeStyle = 'rgba(0,0,0,0.65)';
        ctx.lineWidth = 2;
        ctx.font = 'bold 9px ui-monospace, monospace';
        ctx.strokeText(s.id, px + TILE - 16, py + 11);
        ctx.fillText(s.id, px + TILE - 16, py + 11);
      }
    }
  }

  _drawWeather(ctx, engine, forVlm) {
    const tSec = engine.tick / TICK_RATE;
    for (const w of engine.activeWeather) {
      const x = GRID_X + w.c0 * TILE;
      const y = GRID_Y + w.r0 * TILE;
      const ww = (w.c1 - w.c0 + 1) * TILE;
      const hh = (w.r1 - w.r0 + 1) * TILE;

      ctx.save();
      if (w.type === 'rain') {
        ctx.fillStyle = 'rgba(29, 78, 216, 0.24)';
        ctx.fillRect(x, y, ww, hh);
        ctx.strokeStyle = '#60a5fa';
        ctx.lineWidth = 2.2;
        ctx.strokeRect(x, y, ww, hh);
        if (!forVlm) {
          ctx.strokeStyle = 'rgba(191, 219, 254, 0.55)';
          ctx.lineWidth = 1.2;
          const off = (tSec * 90) % 24;
          for (let rx = x + 8; rx < x + ww - 8; rx += 22) {
            for (let ry = y + 8; ry < y + hh - 8; ry += 24) {
              ctx.beginPath();
              ctx.moveTo(rx - off * 0.3, ry + off * 0.6);
              ctx.lineTo(rx - off * 0.3 - 5, ry + off * 0.6 + 10);
              ctx.stroke();
            }
          }
        }
      } else if (w.type === 'static') {
        ctx.fillStyle = 'rgba(147, 51, 234, 0.24)';
        ctx.fillRect(x, y, ww, hh);
        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(x, y, ww, hh);
        if (!forVlm) {
          ctx.setLineDash([]);
          ctx.strokeStyle = 'rgba(233, 213, 255, 0.75)';
          ctx.lineWidth = 1.5;
          const pulse = Math.floor(tSec * 8) % 3;
          const bx = x + ((pulse + 1) * ww) / 4;
          const by = y + hh * 0.4;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + 9, by + 12);
          ctx.lineTo(bx + 2, by + 14);
          ctx.lineTo(bx + 11, by + 26);
          ctx.stroke();
        }
      } else if (w.type === 'sandstorm') {
        ctx.fillStyle = 'rgba(217, 119, 6, 0.2)';
        ctx.fillRect(x, y, ww, hh);
      } else if (w.type === 'refog') {
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(x, y, ww, hh);
      }

      ctx.setLineDash([]);
      ctx.fillStyle = '#fef08a';
      ctx.strokeStyle = 'rgba(0,0,0,0.85)';
      ctx.lineWidth = 2.5;
      ctx.font = 'bold 11px sans-serif';
      ctx.strokeText(w.nameZh, x + 6, y + 16);
      ctx.fillText(w.nameZh, x + 6, y + 16);
      ctx.restore();
    }
  }

  _drawUnits(ctx, engine, viewMode) {
    for (const u of engine.units) {
      if (!u.alive) continue;
      if (viewMode !== 'god' && u.team !== viewMode && !engine.isCellRevealed(viewMode, u.x, u.y)) {
        continue;
      }

      const cx = GRID_X + u.x * TILE;
      const cy = GRID_Y + u.y * TILE;
      const isBlue = u.team === 'blue';
      const primary = isBlue ? '#38bdf8' : '#fb7185';
      const trim = isBlue ? '#0284c7' : '#e11d48';
      const steelLight = '#cbd5e1';
      const steelDark = '#334155';
      const heading = u.heading ?? (isBlue ? -Math.PI / 2 : Math.PI / 2);
      const turret = u.turretAngle ?? heading;
      const phase = u.animPhase || 0;

      ctx.save();
      // Target waypoint line
      if (!u.isHq && (viewMode === 'god' || u.team === viewMode) && u.targetGrid) {
        const tcr = gridToColRow(u.targetGrid);
        if (tcr) {
          ctx.strokeStyle = isBlue ? 'rgba(56,189,248,0.4)' : 'rgba(251,113,133,0.4)';
          ctx.lineWidth = 1.2;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(GRID_X + (tcr.c + 0.5) * TILE, GRID_Y + (tcr.r + 0.5) * TILE);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      // Ground shadow (offset further for flying drone)
      const shadowOffset = u.type === 'drone' ? 9 : u.type === 'repair' ? 5 : 3;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
      ctx.beginPath();
      ctx.ellipse(
        cx + shadowOffset,
        cy + shadowOffset + 2,
        u.isHq ? 19 : u.type === 'heavy' ? 15 : 11,
        u.isHq ? 19 : u.type === 'heavy' ? 12 : 9,
        u.isHq ? 0 : heading,
        0,
        Math.PI * 2
      );
      ctx.fill();

      if (u.type === 'hq') {
        // Armored octagonal command fortress
        ctx.fillStyle = steelDark;
        ctx.strokeStyle = primary;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4 + Math.PI / 8;
          const vx = cx + Math.cos(a) * 19;
          const vy = cy + Math.sin(a) * 19;
          if (i === 0) ctx.moveTo(vx, vy);
          else ctx.lineTo(vx, vy);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Inner metallic roof
        ctx.fillStyle = trim;
        ctx.beginPath();
        ctx.arc(cx, cy, 11, 0, Math.PI * 2);
        ctx.fill();

        // Rotating radar dish + turret barrel
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(phase * 0.45);
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-7, 0);
        ctx.lineTo(7, 0);
        ctx.arc(7, 0, 4, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();
        ctx.restore();

        // Twin defense gun
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(turret);
        ctx.fillStyle = steelLight;
        ctx.fillRect(2, -4, 15, 2.5);
        ctx.fillRect(2, 1.5, 15, 2.5);
        ctx.restore();

        if (engine.hqState[u.team].mode === 'repair_aura') {
          ctx.strokeStyle = 'rgba(52, 211, 153, 0.55)';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(cx, cy, 24 + Math.sin(phase) * 2, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      } else if (u.type === 'heavy') {
        // Dual-tread metallic mech tank
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(heading);
        // Treads
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-13, -12, 26, 5);
        ctx.fillRect(-13, 7, 26, 5);
        // Hull
        const hullGrad = ctx.createLinearGradient(-11, -8, 11, 8);
        hullGrad.addColorStop(0, steelLight);
        hullGrad.addColorStop(1, steelDark);
        ctx.fillStyle = hullGrad;
        ctx.strokeStyle = primary;
        ctx.lineWidth = 2;
        ctx.fillRect(-11, -8, 22, 16);
        ctx.strokeRect(-11, -8, 22, 16);
        // Team stripe
        ctx.fillStyle = trim;
        ctx.fillRect(-8, -5, 6, 10);
        ctx.restore();

        // Independent rotating twin cannon turret
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(turret);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(2, -3.5, 15, 2.4);
        ctx.fillRect(2, 1.1, 15, 2.4);
        ctx.fillStyle = trim;
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Crackling purple EMP indicator when armor is zeroed in static storm
        if (u.shieldBroken) {
          ctx.strokeStyle = '#d8b4fe';
          ctx.lineWidth = 1.8;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.arc(cx, cy, 17, phase, phase + Math.PI * 1.6);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      } else if (u.type === 'dog') {
        // Quadruped sleek assault mech
        const stride = Math.sin(phase) * 3;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(heading);
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(4 + stride, -5);
        ctx.lineTo(8 + stride, -10);
        ctx.moveTo(4 - stride, 5);
        ctx.lineTo(8 - stride, 10);
        ctx.moveTo(-4 - stride, -5);
        ctx.lineTo(-8 - stride, -10);
        ctx.moveTo(-4 + stride, 5);
        ctx.lineTo(-8 + stride, 10);
        ctx.stroke();

        ctx.fillStyle = steelDark;
        ctx.strokeStyle = primary;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(12, 0);
        ctx.lineTo(2, -7);
        ctx.lineTo(-10, -5);
        ctx.lineTo(-10, 5);
        ctx.lineTo(2, 7);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Optic visor
        ctx.fillStyle = primary;
        ctx.fillRect(5, -2.5, 4, 5);
        ctx.restore();
      } else if (u.type === 'drone') {
        // Quad-rotor airborne recon craft
        const bob = Math.sin(phase * 0.35) * 1.5;
        ctx.save();
        ctx.translate(cx, cy + bob);
        ctx.rotate(heading);

        // X-frame arms
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-9, -9);
        ctx.lineTo(9, 9);
        ctx.moveTo(9, -9);
        ctx.lineTo(-9, 9);
        ctx.stroke();

        // 4 spinning rotor discs
        const rotors = [[-9, -9], [9, -9], [9, 9], [-9, 9]];
        for (const [rx, ry] of rotors) {
          ctx.fillStyle = 'rgba(226, 232, 240, 0.32)';
          ctx.strokeStyle = primary;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(rx, ry, 4.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(rx + Math.cos(phase) * 4.5, ry + Math.sin(phase) * 4.5);
          ctx.lineTo(rx - Math.cos(phase) * 4.5, ry - Math.sin(phase) * 4.5);
          ctx.stroke();
        }

        // Fuselage
        ctx.fillStyle = trim;
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(8, 0);
        ctx.lineTo(-5, -4.5);
        ctx.lineTo(-5, 4.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      } else {
        // Hovering medical/engineering Repair Bee
        const bob = Math.sin(phase) * 2;
        ctx.save();
        ctx.translate(cx, cy + bob);
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = primary;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Medical cross
        ctx.fillStyle = '#34d399';
        ctx.fillRect(-5, -1.8, 10, 3.6);
        ctx.fillRect(-1.8, -5, 3.6, 10);
        ctx.restore();
      }

      // ID label with dark halo for crisp contrast on bright grass/high ground
      ctx.font = 'bold 10px ui-monospace, Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.85)';
      ctx.lineWidth = 2.6;
      ctx.strokeText(u.id, cx, cy - 16);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(u.id, cx, cy - 16);

      // HP bar
      const bw = u.isHq ? 36 : 26;
      const pct = Math.max(0, u.hp / u.maxHp);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(cx - bw / 2, cy + 15, bw, 4.5);
      ctx.fillStyle = pct > 0.4 ? primary : '#f59e0b';
      ctx.fillRect(cx - bw / 2, cy + 15, bw * pct, 4.5);
      ctx.strokeStyle = 'rgba(0,0,0,0.6)';
      ctx.lineWidth = 0.8;
      ctx.strokeRect(cx - bw / 2, cy + 15, bw, 4.5);

      ctx.restore();
    }
  }

  _drawFx(ctx, engine, viewMode, forVlm) {
    for (const f of engine.fx) {
      if (forVlm && (f.type === 'debris' || f.type === 'spark' || f.type === 'muzzle')) {
        continue;
      }
      if (f.type === 'beam' || f.type === 'heal' || f.type === 'orbital') {
        if (
          viewMode !== 'god' &&
          !engine.isCellRevealed(viewMode, f.x1, f.y1) &&
          !engine.isCellRevealed(viewMode, f.x2, f.y2)
        ) {
          continue;
        }
        ctx.save();
        ctx.strokeStyle = f.color;
        ctx.lineWidth = f.type === 'orbital' ? 4.5 : 2.2;
        ctx.beginPath();
        ctx.moveTo(GRID_X + f.x1 * TILE, GRID_Y + f.y1 * TILE);
        ctx.lineTo(GRID_X + f.x2 * TILE, GRID_Y + f.y2 * TILE);
        ctx.stroke();
        ctx.restore();
      } else if (f.type === 'muzzle') {
        if (viewMode !== 'god' && !engine.isCellRevealed(viewMode, f.x, f.y)) continue;
        ctx.save();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(GRID_X + f.x * TILE, GRID_Y + f.y * TILE, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (f.type === 'shockwave') {
        if (viewMode !== 'god' && !engine.isCellRevealed(viewMode, f.x, f.y)) continue;
        ctx.save();
        const prog = 1 - f.ttl / 0.4;
        ctx.strokeStyle = f.color;
        ctx.globalAlpha = Math.max(0.1, f.ttl / 0.4);
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(GRID_X + f.x * TILE, GRID_Y + f.y * TILE, prog * f.maxR * TILE, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if (f.type === 'debris' || f.type === 'spark') {
        if (viewMode !== 'god' && !engine.isCellRevealed(viewMode, f.x, f.y)) continue;
        ctx.save();
        ctx.fillStyle = f.color;
        ctx.fillRect(GRID_X + f.x * TILE - 2, GRID_Y + f.y * TILE - 2, 4, 4);
        ctx.restore();
      } else if (f.type === 'explosion') {
        if (viewMode !== 'god' && !engine.isCellRevealed(viewMode, f.x, f.y)) continue;
        ctx.save();
        ctx.fillStyle = 'rgba(251, 146, 60, 0.45)';
        ctx.strokeStyle = f.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(GRID_X + f.x * TILE, GRID_Y + f.y * TILE, (0.5 - f.ttl) * 34 + 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      } else if (f.type === 'radar') {
        ctx.save();
        ctx.strokeStyle = f.color;
        ctx.lineWidth = 1.8;
        ctx.globalAlpha = Math.max(0.2, f.ttl);
        ctx.beginPath();
        ctx.arc(GRID_X + f.x * TILE, GRID_Y + f.y * TILE, f.r * TILE, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  _drawFog(ctx, engine, viewMode) {
    if (viewMode === 'god') return;
    const fogArr = engine.fog[viewMode];
    const subW = TILE / FOG_SUB;
    ctx.fillStyle = 'rgba(8, 13, 22, 0.84)';
    for (let fr = 0; fr < FOG_H; fr++) {
      for (let fc = 0; fc < FOG_W; fc++) {
        if (fogArr[fr * FOG_W + fc] === 0) {
          ctx.fillRect(GRID_X + fc * subW, GRID_Y + fr * subW, subW + 0.5, subW + 0.5);
        }
      }
    }
  }

  _drawGridOverlay(ctx) {
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.lineWidth = 1;
    for (let c = 0; c <= COLS; c++) {
      const x = GRID_X + c * TILE;
      ctx.beginPath();
      ctx.moveTo(x, GRID_Y);
      ctx.lineTo(x, GRID_Y + GRID_H);
      ctx.stroke();
    }
    for (let r = 0; r <= ROWS; r++) {
      const y = GRID_Y + r * TILE;
      ctx.beginPath();
      ctx.moveTo(GRID_X, y);
      ctx.lineTo(GRID_X + GRID_W, y);
      ctx.stroke();
    }

    ctx.font = 'bold 9px ui-monospace, Consolas, monospace';
    ctx.fillStyle = 'rgba(248, 250, 252, 0.52)';
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        ctx.fillText(colRowToGrid(c, r), GRID_X + c * TILE + 3, GRID_Y + r * TILE + 11);
      }
    }
  }

  _drawBottomLegend(ctx) {
    const y = GRID_Y + GRID_H;
    ctx.fillStyle = '#121b29';
    ctx.fillRect(0, y, HUD_X, CANVAS_H - y);
    ctx.strokeStyle = '#26354d';
    ctx.strokeRect(0, y, HUD_X, CANVAS_H - y);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 11px "Segoe UI", system-ui, sans-serif';
    ctx.fillText('單位圖例：八角要塞=主營 | 履帶雙砲=重裝(35,拆橋) | 四足=機器狗(20,突襲) | 四軸=無人機(15,開圖) | 十字=工蜂(15,修橋/補血)', 12, y + 24);
    ctx.fillText('地形規則：高地(射程+20%減傷) | 掩體(減傷30%) | 河川箭頭(順流+25% 逆流-45%) | 斷橋需工蜂修8s | 佔領中繼點10s打擊敵主營', 12, y + 48);
  }

  _drawRightHud(ctx, engine, viewMode) {
    ctx.fillStyle = '#121b29';
    ctx.fillRect(HUD_X, 64, HUD_W, CANVAS_H - 64);
    ctx.strokeStyle = '#26354d';
    ctx.strokeRect(HUD_X, 64, HUD_W, CANVAS_H - 64);

    const hudTeam = viewMode === 'red' ? 'red' : 'blue';
    const lock = engine.lockRemaining[hudTeam];
    const inCombat = engine.inCombat[hudTeam];
    const explored = Math.round(engine.getExploredRatio(hudTeam) * 100);

    let cy = 84;
    ctx.fillStyle = hudTeam === 'blue' ? '#38bdf8' : '#fb7185';
    ctx.font = 'bold 14px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(`${hudTeam === 'blue' ? '藍方' : '紅方'} 戰術 HUD（開圖 ${explored}%）`, HUD_X + 12, cy);
    cy += 20;

    const isLocked = lock > 0.01;
    ctx.fillStyle = isLocked ? '#3b1518' : '#0b2f24';
    ctx.fillRect(HUD_X + 12, cy, HUD_W - 24, 34);
    ctx.strokeStyle = isLocked ? '#f87171' : '#34d399';
    ctx.strokeRect(HUD_X + 12, cy, HUD_W - 24, 34);
    ctx.fillStyle = isLocked ? '#fca5a5' : '#6ee7b7';
    ctx.font = 'bold 12px ui-monospace, Consolas, monospace';
    ctx.fillText(
      isLocked
        ? `LOCKED ${lock.toFixed(1)}s (${inCombat ? '交戰10s' : '平時3s'})`
        : `READY 接收指令 (${inCombat ? '遭遇戰10s' : '平時3s'})`,
      HUD_X + 20,
      cy + 21
    );
    cy += 48;

    const hqState = engine.hqState[hudTeam];
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '12px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(
      `主營模式：${HQ_MODE_LABELS[hqState.mode] || hqState.mode} (${hqState.radarGrid})`,
      HUD_X + 12,
      cy
    );
    cy += 18;

    const units = engine.units.filter((u) => u.team === hudTeam && !u.isHq);
    for (const u of units) {
      const spec = UNIT_SPECS[u.type];
      const gridStr = colRowToGrid(Math.floor(u.x), Math.floor(u.y));
      ctx.fillStyle = u.alive ? '#18263b' : '#1e161d';
      ctx.fillRect(HUD_X + 12, cy, HUD_W - 24, 58);
      ctx.strokeStyle = u.alive ? '#2f4566' : '#4a222d';
      ctx.strokeRect(HUD_X + 12, cy, HUD_W - 24, 58);

      ctx.fillStyle = u.alive ? '#f8fafc' : '#64748b';
      ctx.font = 'bold 12px ui-monospace, Consolas, monospace';
      ctx.fillText(
        `${u.id} ${spec.shortZh}  [${gridStr} -> ${u.targetGrid}]`,
        HUD_X + 20,
        cy + 18
      );

      ctx.fillStyle = u.alive ? '#cbd5e1' : '#ef4444';
      ctx.font = '11px "Segoe UI", system-ui, sans-serif';
      ctx.fillText(
        u.alive
          ? `HP ${Math.round(u.hp)}/${u.maxHp} | ${STANCE_LABELS[u.stance]}/${FOCUS_LABELS[u.focus]} | 撤<${u.retreatHp}%`
          : '已陣亡',
        HUD_X + 20,
        cy + 36
      );

      if (u.alive) {
        const pct = Math.max(0, u.hp / u.maxHp);
        ctx.fillStyle = '#090e16';
        ctx.fillRect(HUD_X + 20, cy + 44, HUD_W - 40, 5);
        ctx.fillStyle = hudTeam === 'blue' ? '#38bdf8' : '#fb7185';
        ctx.fillRect(HUD_X + 20, cy + 44, (HUD_W - 40) * pct, 5);
      }
      cy += 64;
    }

    cy = Math.max(cy + 6, 560);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 11px sans-serif';
    for (const r of engine.map.relays) {
      const status = r.owner ? (r.owner === 'blue' ? '藍方持有' : '紅方持有') : '中立';
      ctx.fillText(`${r.nameZh} (${r.grid}): ${status}`, HUD_X + 12, cy);
      cy += 16;
    }
  }

  _drawVictoryOverlay(ctx, engine) {
    ctx.fillStyle = 'rgba(5, 8, 15, 0.72)';
    ctx.fillRect(GRID_X, GRID_Y, GRID_W, GRID_H);

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(GRID_X + 174, GRID_Y + 170, 420, 130);
    ctx.strokeStyle = engine.winner === 'blue' ? '#38bdf8' : engine.winner === 'red' ? '#fb7185' : '#eab308';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(GRID_X + 174, GRID_Y + 170, 420, 130);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 26px "Segoe UI", system-ui, sans-serif';
    const title =
      engine.winner === 'blue' ? '藍方勝利！' : engine.winner === 'red' ? '紅方勝利！' : '雙方平手！';
    ctx.fillText(title, GRID_X + GRID_W / 2, GRID_Y + 220);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '14px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(engine.winReason, GRID_X + GRID_W / 2, GRID_Y + 258);
    ctx.textAlign = 'left';
  }
}
