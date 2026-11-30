import {
  BRIDGE_MAX_HP,
  COLS,
  ROWS,
  colRowToGrid,
  gridToCenter,
  gridToColRow,
} from './constants.js';

function emptyGrid() {
  const grid = [];
  for (let r = 0; r < ROWS; r++) {
    const row = [];
    for (let c = 0; c < COLS; c++) {
      row.push({ c, r, grid: colRowToGrid(c, r), terrain: 'plain', fx: 0, fy: 0 });
    }
    grid.push(row);
  }
  return grid;
}

function setTile(grid, gridStr, terrain, fx = 0, fy = 0) {
  const cr = gridToColRow(gridStr);
  if (!cr) throw new Error(`Invalid grid coordinate: ${gridStr}`);
  const cell = grid[cr.r][cr.c];
  cell.terrain = terrain;
  cell.fx = fx;
  cell.fy = fy;
}

function buildFortressLayout() {
  const grid = emptyGrid();

  // Upper fortress high ground (D1..M2)
  for (const row of [1, 2]) {
    for (const colChar of ['D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M']) {
      setTile(grid, `${colChar}${row}`, 'high');
    }
  }
  // Fortress turret pads on high ground
  setTile(grid, 'E2', 'turret');
  setTile(grid, 'L2', 'turret');

  // Flanking mountains
  for (const g of ['A3', 'B3', 'A4', 'O3', 'P3', 'P4']) {
    setTile(grid, g, 'mountain');
  }

  // Left-to-right river across row 5
  for (const colChar of ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P']) {
    setTile(grid, `${colChar}5`, 'river', 1, 0);
  }
  // Destructible bridges across the river
  setTile(grid, 'D5', 'bridge', 1, 0);
  setTile(grid, 'M5', 'bridge', 1, 0);

  // Ruins cover blocks
  for (const g of ['F4', 'K4', 'E7', 'L7', 'C8', 'N8']) {
    setTile(grid, g, 'cover');
  }
  // Southern turret pads for Blue
  setTile(grid, 'D9', 'turret');
  setTile(grid, 'M9', 'turret');

  return grid;
}

function buildTaijiLayout() {
  const grid = emptyGrid();

  const applySymmetric = (gridStr, terrain, fx = 0, fy = 0) => {
    const cr = gridToColRow(gridStr);
    const mc = COLS - 1 - cr.c;
    const mr = ROWS - 1 - cr.r;
    setTile(grid, gridStr, terrain, fx, fy);
    setTile(grid, colRowToGrid(mc, mr), terrain, -fx, -fy);
  };

  // S-curve twin river with exact 180-deg point-symmetric flow vectors (16x10)
  applySymmetric('H1', 'river', 0, 1);
  applySymmetric('H2', 'river', 0, 1);
  applySymmetric('H3', 'river', 0, 1);
  applySymmetric('H4', 'bridge', 0, 1);
  applySymmetric('H5', 'river', -0.707, 0.707);
  applySymmetric('G5', 'river', -1, 0);
  applySymmetric('F5', 'river', -1, 0);
  applySymmetric('E5', 'river', -1, 0);
  applySymmetric('D6', 'river', -0.707, 0.707);

  // Symmetric mountains
  applySymmetric('A6', 'mountain');
  applySymmetric('B6', 'mountain');
  applySymmetric('E2', 'mountain');
  applySymmetric('F1', 'mountain');
  applySymmetric('F2', 'mountain');

  // Symmetric high grounds
  applySymmetric('D3', 'high');
  applySymmetric('D4', 'high');
  applySymmetric('J3', 'high');
  applySymmetric('J4', 'high');

  // Symmetric cover ruins
  applySymmetric('E4', 'cover');
  applySymmetric('F6', 'cover');
  applySymmetric('E8', 'cover');
  applySymmetric('G3', 'cover');

  // Symmetric turret pads
  applySymmetric('G2', 'turret');
  applySymmetric('E7', 'turret');

  return grid;
}

export const MAPS = {
  fortress: {
    id: 'fortress',
    nameZh: '要塞破襲',
    subtitleZh: 'PVE 陪練圖｜16×10 紅方高地兵力優勢 vs 藍方平地突襲',
    defaultBudgets: { blue: 100, red: 120 },
    hqs: {
      blue: 'H10',
      red: 'H1',
    },
    bridges: [
      { id: 'BR1', nameZh: '西橋', grid: 'D5' },
      { id: 'BR2', nameZh: '東橋', grid: 'M5' },
    ],
    relays: [
      { id: 'RL1', nameZh: '中央戰略中繼點', grid: 'H6' },
    ],
    slots: {
      blue: [
        { id: 'P1', grid: 'D9', label: 'P1 西砲台坑位' },
        { id: 'P2', grid: 'M9', label: 'P2 東砲台坑位' },
        { id: 'P3', grid: 'H6', label: 'P3 中繼點前線' },
        { id: 'P4', grid: 'D5', label: 'P4 西橋橋頭' },
        { id: 'P5', grid: 'M5', label: 'P5 東橋橋頭' },
        { id: 'P6', grid: 'E7', label: 'P6 西側掩體群' },
      ],
      red: [
        { id: 'P1', grid: 'E2', label: 'P1 西高地砲台' },
        { id: 'P2', grid: 'L2', label: 'P2 東高地砲台' },
        { id: 'P3', grid: 'F4', label: 'P3 西掩體哨站' },
        { id: 'P4', grid: 'K4', label: 'P4 東掩體哨站' },
        { id: 'P5', grid: 'D5', label: 'P5 西橋守點' },
        { id: 'P6', grid: 'M5', label: 'P6 東橋守點' },
      ],
    },
    buildGrid: buildFortressLayout,
  },
  taiji: {
    id: 'taiji',
    nameZh: '太極雙環',
    subtitleZh: 'AI 單挑標準圖｜16×10 中心點對稱雙中繼點',
    defaultBudgets: { blue: 100, red: 100 },
    hqs: {
      blue: 'B2',
      red: 'O9',
    },
    bridges: [
      { id: 'BR1', nameZh: '北太極橋', grid: 'H4' },
      { id: 'BR2', nameZh: '南太極橋', grid: 'I7' },
    ],
    relays: [
      { id: 'RL1', nameZh: '陰眼中繼點', grid: 'F4' },
      { id: 'RL2', nameZh: '陽眼中繼點', grid: 'K7' },
    ],
    slots: {
      blue: [
        { id: 'P1', grid: 'G2', label: 'P1 北砲台坑位' },
        { id: 'P2', grid: 'E7', label: 'P2 南砲台坑位' },
        { id: 'P3', grid: 'F4', label: 'P3 陰眼中繼點' },
        { id: 'P4', grid: 'H4', label: 'P4 北橋要衝' },
        { id: 'P5', grid: 'D4', label: 'P5 內環高地' },
        { id: 'P6', grid: 'E4', label: 'P6 前線掩體' },
      ],
      red: [
        { id: 'P1', grid: 'J9', label: 'P1 南砲台坑位' },
        { id: 'P2', grid: 'L4', label: 'P2 北砲台坑位' },
        { id: 'P3', grid: 'K7', label: 'P3 陽眼中繼點' },
        { id: 'P4', grid: 'I7', label: 'P4 南橋要衝' },
        { id: 'P5', grid: 'M7', label: 'P5 內環高地' },
        { id: 'P6', grid: 'L7', label: 'P6 前線掩體' },
      ],
    },
    buildGrid: buildTaijiLayout,
  },
};

export function createMapInstance(mapId) {
  const def = MAPS[mapId];
  if (!def) throw new Error(`Unknown mapId: ${mapId}`);

  const grid = def.buildGrid();
  const bridges = def.bridges.map((b) => {
    const pos = gridToCenter(b.grid);
    const cr = gridToColRow(b.grid);
    return {
      id: b.id,
      nameZh: b.nameZh,
      grid: b.grid,
      c: cr.c,
      r: cr.r,
      x: pos.x,
      y: pos.y,
      hp: BRIDGE_MAX_HP,
      maxHp: BRIDGE_MAX_HP,
      broken: false,
      repairProgress: 0,
    };
  });

  const relays = def.relays.map((r) => {
    const pos = gridToCenter(r.grid);
    const cr = gridToColRow(r.grid);
    return {
      id: r.id,
      nameZh: r.nameZh,
      grid: r.grid,
      c: cr.c,
      r: cr.r,
      x: pos.x,
      y: pos.y,
      owner: null,
      capturingTeam: null,
      progress: 0,
      contested: false,
      strikeTimer: 0,
    };
  });

  return {
    id: def.id,
    nameZh: def.nameZh,
    subtitleZh: def.subtitleZh,
    defaultBudgets: { ...def.defaultBudgets },
    hqs: { ...def.hqs },
    slots: {
      blue: def.slots.blue.map((s) => ({ ...s })),
      red: def.slots.red.map((s) => ({ ...s })),
    },
    grid,
    bridges,
    relays,
  };
}
