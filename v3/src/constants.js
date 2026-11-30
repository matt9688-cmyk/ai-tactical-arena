export const COLS = 16;
export const ROWS = 10;
export const TICK_RATE = 20;
export const DT = 1 / TICK_RATE;
export const MATCH_DURATION_SEC = 240;
export const MAX_TICKS = MATCH_DURATION_SEC * TICK_RATE;
export const FOG_SUB = 4;
export const FOG_W = COLS * FOG_SUB;
export const FOG_H = ROWS * FOG_SUB;
export const MAX_MOBILE_UNITS = 6;
export const PEACE_LOCK_SEC = 3;
export const COMBAT_LOCK_SEC = 10;
export const PRE_CAPTURE_LEAD_SEC = 2;
export const BRIDGE_MAX_HP = 240;
export const BRIDGE_REPAIR_SEC = 8;
export const RELAY_CAPTURE_SEC = 10;
export const RELAY_STRIKE_INTERVAL_SEC = 6;
export const RELAY_STRIKE_DAMAGE = 60;
export const RELAY_RADIUS = 1.25;

export const UNIT_SPECS = {
  hq: {
    type: 'hq',
    nameZh: '主營指揮所',
    shortZh: '主營',
    cost: 0,
    maxHp: 2400,
    armor: 0.2,
    speed: 0,
    vision: 3.2,
    range: 2.6,
    dps: 14,
    domain: 'building',
    canCapture: false,
  },
  drone: {
    type: 'drone',
    nameZh: '無人機',
    shortZh: '無人機',
    cost: 15,
    maxHp: 260,
    armor: 0,
    speed: 1.25,
    vision: 3.6,
    range: 1.9,
    dps: 6,
    domain: 'air',
    canCapture: false,
  },
  repair: {
    type: 'repair',
    nameZh: '維修工蜂',
    shortZh: '工蜂',
    cost: 15,
    maxHp: 300,
    armor: 0.05,
    speed: 0.85,
    vision: 2.5,
    range: 1.8,
    dps: 0,
    healPerSec: 22,
    domain: 'hover',
    canCapture: true,
  },
  dog: {
    type: 'dog',
    nameZh: '機器狗',
    shortZh: '機器狗',
    cost: 20,
    maxHp: 480,
    armor: 0.15,
    speed: 0.9,
    vision: 2.6,
    range: 1.5,
    dps: 11.5,
    domain: 'ground',
    canCapture: true,
  },
  heavy: {
    type: 'heavy',
    nameZh: '重裝兵',
    shortZh: '重裝',
    cost: 35,
    maxHp: 960,
    armor: 0.45,
    speed: 0.48,
    vision: 2.7,
    range: 2.8,
    dps: 14,
    bridgeDps: 24,
    domain: 'ground',
    canCapture: true,
  },
};

export const MOBILE_TYPES = ['drone', 'repair', 'dog', 'heavy'];

export const TERRAIN_TYPES = {
  plain: { id: 'plain', nameZh: '平地', damageTakenMult: 1, rangeMult: 1, visionMult: 1, speedMult: 1 },
  high: { id: 'high', nameZh: '高地', damageTakenMult: 0.85, rangeMult: 1.2, visionMult: 1.25, speedMult: 0.8 },
  turret: { id: 'turret', nameZh: '砲台坑位', damageTakenMult: 0.75, rangeMult: 1.15, visionMult: 1.1, speedMult: 1 },
  cover: { id: 'cover', nameZh: '廢墟掩體', damageTakenMult: 0.7, rangeMult: 1, visionMult: 1, speedMult: 0.85 },
  river: { id: 'river', nameZh: '河川', damageTakenMult: 1, rangeMult: 1, visionMult: 1, speedMult: 1 },
  bridge: { id: 'bridge', nameZh: '橋樑', damageTakenMult: 1, rangeMult: 1, visionMult: 1, speedMult: 1 },
  mountain: { id: 'mountain', nameZh: '山脈絕壁', damageTakenMult: 1, rangeMult: 1, visionMult: 1, speedMult: 0 },
};

export const WEATHER_META = {
  rain: {
    type: 'rain',
    nameZh: '區域性暴雨',
    duration: 30,
    summaryZh: '重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%',
  },
  static: {
    type: 'static',
    nameZh: '靜電風暴',
    duration: 25,
    summaryZh: '區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%',
  },
  sandstorm: {
    type: 'sandstorm',
    nameZh: '全圖沙塵暴',
    duration: 25,
    summaryZh: '全圖視野-50% / 遠程射程-20%',
  },
  refog: {
    type: 'refog',
    nameZh: '濃霧再起',
    duration: 6,
    summaryZh: '目標區域重新覆蓋迷霧，須重新偵察開圖',
  },
};

export const STANCES = ['advance', 'skirmish', 'hold', 'evade'];
export const FOCUSES = ['nearest', 'low_hp', 'heavy', 'support', 'bridge', 'hq'];
export const HQ_MODES = ['focus_fire', 'radar_pulse', 'repair_aura'];

export const STANCE_LABELS = {
  advance: '強攻',
  skirmish: '游擊',
  hold: '固守',
  evade: '規避',
};

export const FOCUS_LABELS = {
  nearest: '最近',
  low_hp: '殘血',
  heavy: '重裝',
  support: '輔助',
  bridge: '橋樑',
  hq: '主營',
};

export const HQ_MODE_LABELS = {
  focus_fire: '防禦集火',
  radar_pulse: '雷達掃描',
  repair_aura: '緊急維修',
};

export function colRowToGrid(c, r) {
  const col = Math.max(0, Math.min(COLS - 1, Math.floor(c)));
  const row = Math.max(0, Math.min(ROWS - 1, Math.floor(r)));
  return String.fromCharCode(65 + col) + String(row + 1);
}

export function gridToColRow(grid) {
  if (typeof grid !== 'string') return null;
  const m = grid.trim().toUpperCase().match(/^([A-P])(10|[1-9])$/);
  if (!m) return null;
  return {
    c: m[1].charCodeAt(0) - 65,
    r: Number(m[2]) - 1,
  };
}

export function gridToCenter(grid) {
  const cr = gridToColRow(grid);
  if (!cr) return null;
  return { x: cr.c + 0.5, y: cr.r + 0.5 };
}

export function worldToColRow(x, y) {
  return {
    c: Math.max(0, Math.min(COLS - 1, Math.floor(x))),
    r: Math.max(0, Math.min(ROWS - 1, Math.floor(y))),
  };
}

export function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

export function dist(ax, ay, bx, by) {
  return Math.hypot(bx - ax, by - ay);
}
