/**
 * V3.3 無頭（Node.js）戰場畫面渲染器
 *
 * 目的：讓伺服器在「純視覺房間」為外部 AI 畫出己方迷霧視角的 816×480 JPEG，
 * 與瀏覽器版 V3 `TacticalRendererV2.captureTeamFrame()` 完全相同的畫面。
 *
 * 作法：直接載入 v3/public/renderer-v2.js 原始碼（不複製、不修改），
 * 只在記憶體中把瀏覽器絕對路徑 `/src/constants.js` 改指向 v3/src/constants.js，
 * 並以 @napi-rs/canvas 提供 `document.createElement('canvas')`。
 *
 * 依賴：@napi-rs/canvas（只在純視覺模式需要；一般房間不載入此模組）。
 * 中文字型：Windows 內建；Linux / GitHub Actions 需安裝 fonts-noto-cjk。
 */
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..', '..');
const RENDERER_SRC = path.join(ROOT_DIR, 'v3', 'public', 'renderer-v2.js');
const CONSTANTS_URL = pathToFileURL(path.join(ROOT_DIR, 'v3', 'src', 'constants.js')).href;

let modulePromise = null;

async function loadCanvasLib() {
  try {
    return await import('@napi-rs/canvas');
  } catch (err) {
    const e = new Error(
      '純視覺模式需要 @napi-rs/canvas：請在 v33/ 目錄執行 `npm install`（' + err.message + '）'
    );
    e.code = 'VISION_RENDERER_UNAVAILABLE';
    throw e;
  }
}

async function loadRendererModule() {
  const canvasLib = await loadCanvasLib();
  // Minimal DOM shim: renderer-v2 only calls document.createElement('canvas')
  if (typeof globalThis.document === 'undefined') {
    globalThis.document = {
      createElement(tag) {
        if (tag !== 'canvas') throw new Error(`headless shim only supports <canvas>, got <${tag}>`);
        return canvasLib.createCanvas(1, 1);
      },
    };
  }

  const src = await fs.readFile(RENDERER_SRC, 'utf8');
  const patched = src.replace(/from\s+['"]\/src\/constants\.js['"]/g, `from '${CONSTANTS_URL}'`);
  if (patched === src) throw new Error('renderer-v2.js import of /src/constants.js not found');
  const hash = crypto.createHash('sha256').update(patched).digest('hex').slice(0, 12);
  const cacheDir = path.join(os.tmpdir(), 'arena-v33-renderer');
  await fs.mkdir(cacheDir, { recursive: true });
  const cachedFile = path.join(cacheDir, `renderer-v2.${hash}.mjs`);
  await fs.writeFile(cachedFile, patched, 'utf8');
  const mod = await import(pathToFileURL(cachedFile).href);
  return { mod, canvasLib, sourceSha256: hash };
}

/**
 * 建立一個無頭渲染器。回傳物件提供：
 * - captureTeamFrame(engine, team) → { base64, captureMs, sizeKb }（與瀏覽器版相同格式）
 */
export async function createHeadlessRenderer() {
  if (!modulePromise) modulePromise = loadRendererModule();
  const { mod, canvasLib, sourceSha256 } = await modulePromise;
  const main = canvasLib.createCanvas(1088, 640);
  const renderer = new mod.TacticalRendererV2(main);
  return {
    sourceSha256,
    captureTeamFrame(engine, team) {
      const t = team === 'red' ? 'red' : 'blue';
      return renderer.captureTeamFrame(buildTeamViewEngine(engine, t), t);
    },
  };
}

/**
 * V3.3 反作弊：renderer-v2 的頂部血條永遠畫出雙方主營的精確血量。
 * 為了與 V3.1 #5（迷霧中的敵方主營只給 25% 區間）一致，在不修改 V3.0 繪圖檔的前提下，
 * 以「視角代理物件」把敵方主營（未揭露時）的 hp 量化後再交給繪圖程式。
 * 代理物件以 Object.create(engine) 建立：引擎方法與迷霧資料照常沿用，只覆寫 units。
 */
export function buildTeamViewEngine(engine, team) {
  const enemyHq = engine.units.find((u) => u.isHq && u.team !== team);
  if (!enemyHq || !enemyHq.alive || engine.isCellRevealed(team, enemyHq.x, enemyHq.y)) return engine;
  const step = Math.max(1, enemyHq.maxHp / 4);
  const quantHp = Math.min(enemyHq.maxHp, Math.ceil(enemyHq.hp / step) * step);
  const view = Object.create(engine);
  view.units = engine.units.map((u) => (u === enemyHq ? Object.assign(Object.create(u), { hp: quantHp }) : u));
  return view;
}

/** 檢查目前環境能否使用純視覺模式（不丟例外）。 */
export async function isVisionRendererAvailable() {
  try {
    await createHeadlessRenderer();
    return true;
  } catch {
    return false;
  }
}
