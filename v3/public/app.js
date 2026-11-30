import {
  FOCUS_LABELS,
  FOCUSES,
  MAX_MOBILE_UNITS,
  MOBILE_TYPES,
  STANCE_LABELS,
  STANCES,
  TICK_RATE,
  UNIT_SPECS,
  colRowToGrid,
} from '/src/constants.js';
import { GameEngine } from '/src/engine.js';
import { MAPS } from '/src/maps.js';
import { decidePcCommand, getDefaultPreMatch } from '/src/pcCommander.js';
import {
  computeMatchScores,
  createScoreTracker,
  snapshotForScoreTracker,
  updateScoreTracker,
} from '/src/scoring.js';
import { TacticalRendererV2 } from '/renderer-v2.js';
import {
  WsHostBridge,
  buildInMatchPrompt,
  buildPreMatchPrompt,
  callDirectVlm,
} from '/aiClient.js';

const canvas = document.getElementById('arenaCanvas');
const renderer = new TacticalRendererV2(canvas);

const mapSelect = document.getElementById('mapSelect');
const blueBudgetInput = document.getElementById('blueBudget');
const redBudgetInput = document.getElementById('redBudget');
const blueBudgetUsage = document.getElementById('blueBudgetUsage');
const blueControllerSelect = document.getElementById('blueController');
const redControllerSelect = document.getElementById('redController');

const btnStart = document.getElementById('btnStartMatch');
const btnPause = document.getElementById('btnPauseMatch');
const btnReset = document.getElementById('btnResetMatch');
const btnSendManual = document.getElementById('btnSendManualCmd');
const manualHqMode = document.getElementById('manualHqMode');
const manualRadarGrid = document.getElementById('manualRadarGrid');
const hqModeHint = document.getElementById('hqModeHint');
const manualRosterBar = document.getElementById('manualRosterBar');
const btnResetRoster = document.getElementById('btnResetRoster');
const manualUnitsList = document.getElementById('manualUnitsList');
const manualLockBadge = document.getElementById('manualLockBadge');
const thoughtFeed = document.getElementById('thoughtFeed');
const matchSummaryLabel = document.getElementById('matchSummaryLabel');
const matchScoreBar = document.getElementById('matchScoreBar');
const vlmTelemetryBar = document.getElementById('vlmTelemetryBar');

const btnReplayToggle = document.getElementById('btnReplayToggle');
const replaySpeedSelect = document.getElementById('replaySpeed');
const replaySlider = document.getElementById('replaySlider');
const replayTimeText = document.getElementById('replayTimeText');
const btnExportReplay = document.getElementById('btnExportReplay');
const inputImportReplay = document.getElementById('inputImportReplay');

const vlmProviderInput = document.getElementById('vlmProvider');
const vlmModelInput = document.getElementById('vlmModel');
const vlmEndpointInput = document.getElementById('vlmEndpoint');
const vlmApiKeyInput = document.getElementById('vlmApiKey');

const wsStatusBadge = document.getElementById('wsStatusBadge');
const agentBlueBadge = document.getElementById('agentBlueBadge');
const agentRedBadge = document.getElementById('agentRedBadge');

let engine = new GameEngine({ mapId: 'fortress', budgets: { blue: 100, red: 120 } });
let viewMode = 'god';
let running = false;
let paused = false;
let replayMode = false;
let replayData = null;
let replayPlaying = false;
let rafId = null;
let lastFrameTime = 0;
let simAccumulator = 0;

const vlmPending = { blue: false, red: false };
const vlmLastTick = { blue: -999, red: -999 };
const wsPendingPre = { blue: null, red: null };
let lastLoggedEventCount = 0;
let manualRosterCustomized = false;
let manualPreMatch = getDefaultPreMatch('fortress', 'blue', 100, 2);
let scoreTracker = createScoreTracker();
let replayCmdIdx = 0;
let lastScoreText = '';
let lastScoreTick = -999;

function updateScoreBar(force = false) {
  if (!matchScoreBar || !engine) return;
  if (!force && Math.abs(engine.tick - lastScoreTick) < 10 && !engine.finished) return;
  lastScoreTick = engine.tick;

  const sc = computeMatchScores(engine, scoreTracker);
  const bd = sc.blue.breakdown;
  const rd = sc.red.breakdown;
  const tag = sc.blue.provisional ? ' 暫定' : '';
  const asym = (engine.budgets?.blue || 100) !== (engine.budgets?.red || 100);
  const effB = asym ? ` 效${sc.blue.efficiency}` : '';
  const effR = asym ? ` 效${sc.red.efficiency}` : '';
  const txt =
    `戰局評分｜藍 ${sc.blue.total}分[${sc.blue.grade}${tag}]${effB} (營${bd.hqDamage}/殲${bd.combatElim}/控${bd.mapControl}/存${bd.survival}/賞${bd.tacticalBonus}/勝${bd.outcome}) ` +
    `vs 紅 ${sc.red.total}分[${sc.red.grade}${tag}]${effR} (營${rd.hqDamage}/殲${rd.combatElim}/控${rd.mapControl}/存${rd.survival}/賞${rd.tacticalBonus}/勝${rd.outcome})`;
  if (txt !== lastScoreText) {
    lastScoreText = txt;
    matchScoreBar.textContent = txt;
  }
}

function stepEngineWithScore() {
  const prev = snapshotForScoreTracker(engine);
  engine.step();
  updateScoreTracker(scoreTracker, engine, prev);
}

function seekArenaReplayWithScore(targetTick) {
  if (!replayData) return;
  const target = Math.max(0, Math.min(replayData.totalTicks || 0, targetTick));
  const cmds = replayData.commands || [];

  // Incremental forward seek when scrubbing ahead; clean reset only when rewinding
  if (target < engine.tick || target === 0) {
    engine = GameEngine.fromReplay(replayData);
    scoreTracker = createScoreTracker();
    replayCmdIdx = 0;
  }

  while (engine.tick < target && !engine.finished) {
    while (replayCmdIdx < cmds.length && cmds[replayCmdIdx].tick === engine.tick) {
      engine.submitCommand(cmds[replayCmdIdx].team, cmds[replayCmdIdx].payload, false);
      replayCmdIdx++;
    }
    stepEngineWithScore();
  }
}

const vlmStats = {
  images: 0,
  lastCaptureMs: 0,
  lastSizeKb: 0,
  totalApiMs: 0,
  calls: 0,
  promptTokens: 0,
  completionTokens: 0,
};

function updateVlmTelemetryBar() {
  const avgSec = vlmStats.calls > 0 ? (vlmStats.totalApiMs / vlmStats.calls / 1000).toFixed(2) : '--';
  const capMs = vlmStats.images > 0 ? vlmStats.lastCaptureMs : '--';
  const capKb = vlmStats.images > 0 ? vlmStats.lastSizeKb : '--';
  vlmTelemetryBar.textContent =
    `VLM 遙測｜讀圖: ${vlmStats.images} 張 | 截圖: ${capMs} ms (${capKb} KB) | API 平均: ${avgSec} s | Token: ${vlmStats.promptTokens} In / ${vlmStats.completionTokens} Out`;
}

function resetVlmStats() {
  vlmStats.images = 0;
  vlmStats.lastCaptureMs = 0;
  vlmStats.lastSizeKb = 0;
  vlmStats.totalApiMs = 0;
  vlmStats.calls = 0;
  vlmStats.promptTokens = 0;
  vlmStats.completionTokens = 0;
  updateVlmTelemetryBar();
}

function addFeed(kind, text) {
  const item = document.createElement('div');
  item.className = `feed-item ${kind}`;
  item.textContent = text;
  thoughtFeed.prepend(item);
  while (thoughtFeed.children.length > 40) {
    thoughtFeed.removeChild(thoughtFeed.lastChild);
  }
}

const wsBridge = new WsHostBridge(
  (msg) => {
    const team = msg.team === 'red' ? 'red' : 'blue';
    if (msg.type === 'pre_match_submit' && wsPendingPre[team]) {
      const resolve = wsPendingPre[team];
      wsPendingPre[team] = null;
      resolve(msg.payload);
    } else if (msg.type === 'command' && running && !replayMode) {
      const ctrl = team === 'blue' ? blueControllerSelect.value : redControllerSelect.value;
      if (ctrl !== 'ws') return;
      const res = engine.submitCommand(team, msg.payload);
      wsBridge.sendToAgent(team, { type: 'ack', ...res });
      if (res.accepted && msg.payload?.thought) {
        addFeed(team, `[WS ${team === 'blue' ? '藍' : '紅'}] ${msg.payload.thought}`);
      }
    }
  },
  (status) => {
    if (status.offline) {
      wsStatusBadge.textContent = '離線單檔模式';
      wsStatusBadge.className = 'pill pill-muted';
      agentBlueBadge.textContent = '離線模式不啟用 WS';
      agentBlueBadge.className = 'pill pill-muted';
      agentRedBadge.style.display = 'none';
      return;
    }
    agentRedBadge.style.display = '';
    wsStatusBadge.textContent = status.connected ? 'WS 主機: 已連線' : 'WS 主機: 離線';
    wsStatusBadge.className = `pill ${status.connected ? 'pill-ok' : 'pill-muted'}`;
    agentBlueBadge.textContent = `藍方 WS AI: ${status.agents.blue ? '在線' : '未連線'}`;
    agentBlueBadge.className = `pill ${status.agents.blue ? 'pill-ok' : 'pill-muted'}`;
    agentRedBadge.textContent = `紅方 WS AI: ${status.agents.red ? '在線' : '未連線'}`;
    agentRedBadge.className = `pill ${status.agents.red ? 'pill-ok' : 'pill-muted'}`;
  }
);
wsBridge.connect();

function getVlmConfig() {
  return {
    provider: vlmProviderInput.value,
    model: vlmModelInput.value,
    endpoint: vlmEndpointInput.value,
    apiKey: vlmApiKeyInput.value,
  };
}

const HQ_MODE_HINTS = {
  focus_fire: '主營防衛砲台傷害 +35%（雷達格僅在「雷達掃描」模式啟用）',
  radar_pulse: '持續對右側輸入的網格（如 H6）掃描半徑 2.8 格，即時揭露迷霧',
  repair_aura: '持續治療主營周圍 2.6 格內的己方受傷部隊（不需填雷達格）',
};

function syncHqRadarInputState() {
  const isRadar = manualHqMode.value === 'radar_pulse';
  manualRadarGrid.disabled = !isRadar;
  hqModeHint.textContent = HQ_MODE_HINTS[manualHqMode.value] || '';
  if (!running && !replayMode && manualPreMatch?.hq) {
    manualPreMatch.hq.mode = manualHqMode.value;
    manualPreMatch.hq.radar_grid = manualRadarGrid.value.trim().toUpperCase() || 'H6';
  }
}

function getManualSpentPoints() {
  return (manualPreMatch?.units || []).reduce((sum, u) => sum + (UNIT_SPECS[u.type]?.cost || 0), 0);
}

function updateBudgetDisplay() {
  const blueBudget = Math.max(15, Number(blueBudgetInput.value) || 100);
  const redBudget = Math.max(15, Number(redBudgetInput.value) || 100);
  const isManual = blueControllerSelect.value === 'manual';

  if (!isManual) {
    const label = blueControllerSelect.options[blueControllerSelect.selectedIndex]?.text || blueControllerSelect.value;
    blueBudgetUsage.textContent = `藍方由「${label}」自動配兵（藍 ${blueBudget} 點 vs 紅 ${redBudget} 點）`;
    blueBudgetUsage.className = 'budget-status mono';
    btnStart.disabled = false;
    return;
  }

  const units = manualPreMatch?.units || [];
  const spent = getManualSpentPoints();
  const rem = blueBudget - spent;
  const over = rem < 0;

  if (over) {
    blueBudgetUsage.textContent = `藍方已配：${spent} / ${blueBudget} 點（超出 ${-rem} 點！請移除單位或提高預算｜${units.length}/${MAX_MOBILE_UNITS} 隻）`;
    blueBudgetUsage.className = 'budget-status mono over-budget';
  } else {
    blueBudgetUsage.textContent = `藍方已配：${spent} / ${blueBudget} 點（剩餘 ${rem} 點｜${units.length}/${MAX_MOBILE_UNITS} 隻）`;
    blueBudgetUsage.className = 'budget-status mono';
  }

  const canEditRoster = !running && !replayMode && isManual;
  manualRosterBar.style.display = canEditRoster ? 'flex' : 'none';
  if (canEditRoster) {
    manualRosterBar.querySelectorAll('[data-add-unit]').forEach((btn) => {
      const cost = UNIT_SPECS[btn.dataset.addUnit]?.cost || 0;
      btn.disabled = units.length >= MAX_MOBILE_UNITS || rem < cost;
    });
    btnStart.disabled = over || units.length === 0;
  } else {
    btnStart.disabled = false;
  }
}

function buildPreviewWithCurrentPreMatch() {
  const mapId = mapSelect.value;
  const blueBudget = Math.max(15, Number(blueBudgetInput.value) || 100);
  const redBudget = Math.max(15, Number(redBudgetInput.value) || 100);
  const budgets = { blue: blueBudget, red: redBudget };
  const preBlue =
    blueControllerSelect.value === 'manual'
      ? structuredClone(manualPreMatch)
      : getDefaultPreMatch(mapId, 'blue', budgets.blue, 2);
  const preRed = getDefaultPreMatch(mapId, 'red', budgets.red, 2);

  engine = new GameEngine({
    mapId,
    seed: Date.now() & 0xfffffff,
    budgets,
    preMatch: { blue: preBlue, red: preRed },
  });
  renderer.render(engine, viewMode);
  manualUnitsList.dataset.mode = 'refresh';
  renderManualUnitControls();
  updateBudgetDisplay();
}

function renderManualUnitControls() {
  const isPreMatchEditable = !running && !replayMode && blueControllerSelect.value === 'manual';

  if (isPreMatchEditable) {
    if (manualUnitsList.dataset.mode !== 'prematch') {
      manualUnitsList.innerHTML = '';
      manualUnitsList.dataset.mode = 'prematch';
      const units = manualPreMatch.units || [];
      units.forEach((u, idx) => {
        const row = document.createElement('div');
        row.className = 'unit-row';
        row.dataset.idx = String(idx);

        const typeOpts = MOBILE_TYPES.map(
          (t) =>
            `<option value="${t}" ${u.type === t ? 'selected' : ''}>${UNIT_SPECS[t].shortZh} (${UNIT_SPECS[t].cost}點)</option>`
        ).join('');
        const stanceOpts = STANCES.map(
          (s) => `<option value="${s}" ${u.stance === s ? 'selected' : ''}>${STANCE_LABELS[s]}</option>`
        ).join('');
        const focusOpts = FOCUSES.map(
          (f) => `<option value="${f}" ${u.focus === f ? 'selected' : ''}>${FOCUS_LABELS[f]}</option>`
        ).join('');

        row.innerHTML = `
          <div class="unit-row-top">
            <div class="unit-row-title-left">
              <span class="mono">B${idx + 1}</span>
              <select class="input-sm u-type">${typeOpts}</select>
            </div>
            <button class="btn-remove-unit" type="button" title="移除此單位" ${units.length <= 1 ? 'disabled' : ''}>✕</button>
          </div>
          <div class="unit-row-controls">
            <input class="input-sm u-grid" type="text" maxlength="3" value="${u.target_grid}" title="開局目標格 A1-P10 或 P1-P6" />
            <select class="input-sm u-stance">${stanceOpts}</select>
            <select class="input-sm u-focus">${focusOpts}</select>
            <input class="input-sm u-retreat" type="number" min="0" max="70" step="5" value="${u.retreat_hp}" title="撤退血線%" />
          </div>
        `;

        row.querySelector('.u-type').addEventListener('change', (e) => {
          manualPreMatch.units[idx].type = e.target.value;
          manualRosterCustomized = true;
          buildPreviewWithCurrentPreMatch();
        });
        row.querySelector('.btn-remove-unit').addEventListener('click', () => {
          if (manualPreMatch.units.length <= 1) return;
          manualPreMatch.units.splice(idx, 1);
          manualRosterCustomized = true;
          buildPreviewWithCurrentPreMatch();
        });
        row.querySelector('.u-grid').addEventListener('input', (e) => {
          manualPreMatch.units[idx].target_grid = e.target.value.trim().toUpperCase();
        });
        row.querySelector('.u-stance').addEventListener('change', (e) => {
          manualPreMatch.units[idx].stance = e.target.value;
        });
        row.querySelector('.u-focus').addEventListener('change', (e) => {
          manualPreMatch.units[idx].focus = e.target.value;
        });
        row.querySelector('.u-retreat').addEventListener('input', (e) => {
          manualPreMatch.units[idx].retreat_hp = Number(e.target.value) || 0;
        });

        manualUnitsList.appendChild(row);
      });
    }
    syncHqRadarInputState();
    updateBudgetDisplay();
  } else {
    const units = engine.units.filter((u) => u.team === 'blue' && !u.isHq);
    const existingRows = manualUnitsList.querySelectorAll('.unit-row');

    if (
      manualUnitsList.dataset.mode !== 'live' ||
      existingRows.length !== units.length ||
      manualUnitsList.dataset.seed !== String(engine.seed)
    ) {
      manualUnitsList.innerHTML = '';
      manualUnitsList.dataset.mode = 'live';
      manualUnitsList.dataset.seed = String(engine.seed);
      for (const u of units) {
        const row = document.createElement('div');
        row.className = 'unit-row';
        row.dataset.uid = u.id;

        const stanceOpts = STANCES.map(
          (s) => `<option value="${s}" ${u.stance === s ? 'selected' : ''}>${STANCE_LABELS[s]}</option>`
        ).join('');
        const focusOpts = FOCUSES.map(
          (f) => `<option value="${f}" ${u.focus === f ? 'selected' : ''}>${FOCUS_LABELS[f]}</option>`
        ).join('');

        row.innerHTML = `
          <div class="unit-row-top">
            <span class="uid-label">${u.id} ${UNIT_SPECS[u.type].shortZh}</span>
            <span class="hp-label mono">${Math.round(u.hp)}/${u.maxHp}</span>
          </div>
          <div class="unit-row-controls">
            <input class="input-sm u-grid" type="text" maxlength="3" value="${u.targetGrid}" title="目標格 A1-P10 或 P1-P6" />
            <select class="input-sm u-stance">${stanceOpts}</select>
            <select class="input-sm u-focus">${focusOpts}</select>
            <input class="input-sm u-retreat" type="number" min="0" max="70" step="5" value="${u.retreatHp}" title="撤退血線%" />
          </div>
        `;
        manualUnitsList.appendChild(row);
      }
    } else {
      for (const u of units) {
        const row = manualUnitsList.querySelector(`[data-uid="${u.id}"]`);
        if (!row) continue;
        const hpEl = row.querySelector('.hp-label');
        const gridStr = colRowToGrid(Math.floor(u.x), Math.floor(u.y));
        hpEl.textContent = u.alive ? `@${gridStr} ${Math.round(u.hp)}/${u.maxHp}` : '已陣亡';
      }
    }
    updateBudgetDisplay();
  }

  const lock = engine.lockRemaining.blue;
  if (lock > 0.01) {
    manualLockBadge.textContent = `LOCKED ${lock.toFixed(1)}s`;
    manualLockBadge.className = 'pill pill-locked';
    btnSendManual.disabled = true;
  } else {
    manualLockBadge.textContent = engine.inCombat.blue ? 'READY (交戰10s)' : 'READY (平時3s)';
    manualLockBadge.className = 'pill pill-ok';
    btnSendManual.disabled = !running || replayMode || blueControllerSelect.value !== 'manual';
  }
}

function initPreviewArena(resetRoster = false) {
  running = false;
  paused = false;
  replayMode = false;
  const mapId = mapSelect.value;
  const blueBudget = Math.max(15, Number(blueBudgetInput.value) || 100);
  if (resetRoster || !manualRosterCustomized) {
    manualPreMatch = getDefaultPreMatch(mapId, 'blue', blueBudget, 2);
    manualHqMode.value = manualPreMatch.hq.mode;
    manualRadarGrid.value = manualPreMatch.hq.radar_grid;
  }
  buildPreviewWithCurrentPreMatch();
  scoreTracker = createScoreTracker();
  updateScoreBar();
  matchSummaryLabel.textContent = `${engine.map.nameZh}｜準備就緒`;
  btnPause.disabled = true;
  btnReplayToggle.disabled = true;
  replaySlider.disabled = true;
}

function captureAndRecordFrame(team) {
  const snap = renderer.captureTeamFrame(engine, team);
  vlmStats.images += 1;
  vlmStats.lastCaptureMs = snap.captureMs;
  vlmStats.lastSizeKb = snap.sizeKb;
  updateVlmTelemetryBar();
  return snap.base64;
}

async function resolveTeamPreMatch(team, controller, budget) {
  if (controller === 'manual') {
    if (team === 'blue') {
      manualPreMatch.hq = {
        mode: manualHqMode.value,
        radar_grid: manualRadarGrid.value.trim().toUpperCase() || 'H6',
      };
      return structuredClone(manualPreMatch);
    }
    return getDefaultPreMatch(mapSelect.value, team, budget, 2);
  }
  if (controller === 'pc1' || controller === 'pc2' || controller === 'pc3') {
    const lvl = Number(controller.slice(2));
    return getDefaultPreMatch(mapSelect.value, team, budget, lvl);
  }
  if (controller === 'vlm') {
    addFeed(team, `[${team === 'blue' ? '藍' : '紅'} VLM] 正在讀取戰前地形圖並配兵...`);
    const img = captureAndRecordFrame(team);
    const prompt = buildPreMatchPrompt(engine.map, team, budget);
    const { data, telemetry } = await callDirectVlm({ ...getVlmConfig(), prompt, imageBase64: img });
    vlmStats.calls += 1;
    vlmStats.totalApiMs += telemetry.latencyMs;
    vlmStats.promptTokens += telemetry.promptTokens;
    vlmStats.completionTokens += telemetry.completionTokens;
    updateVlmTelemetryBar();
    if (data.thought) addFeed(team, `[${team === 'blue' ? '藍' : '紅'} VLM 開局] ${data.thought}`);
    return data;
  }
  if (controller === 'ws') {
    addFeed(team, `[${team === 'blue' ? '藍' : '紅'} WS] 等待外部 Agent 提交開局配兵 (最多等 8s)...`);
    const snap = renderer.captureTeamFrame(engine, team);
    wsBridge.sendToAgent(team, {
      type: 'pre_match',
      mapId: mapSelect.value,
      budget,
      slots: engine.map.slots[team],
      image_b64: snap.base64,
    });
    return await new Promise((resolve) => {
      wsPendingPre[team] = resolve;
      setTimeout(() => {
        if (wsPendingPre[team]) {
          wsPendingPre[team] = null;
          addFeed('system', `WS ${team} 開局逾時，自動採用標準預設配兵`);
          resolve(getDefaultPreMatch(mapSelect.value, team, budget, 2));
        }
      }, 8000);
    });
  }
  return getDefaultPreMatch(mapSelect.value, team, budget, 2);
}

async function startMatch() {
  btnStart.disabled = true;
  replayMode = false;
  replayPlaying = false;
  thoughtFeed.innerHTML = '';
  lastLoggedEventCount = 0;
  resetVlmStats();

  const mapId = mapSelect.value;
  const budgets = {
    blue: Number(blueBudgetInput.value) || 100,
    red: Number(redBudgetInput.value) || 100,
  };
  const seed = Math.floor(Math.random() * 1000000) + 1;
  engine = new GameEngine({ mapId, seed, budgets });
  renderer.render(engine, viewMode);

  try {
    const [preBlue, preRed] = await Promise.all([
      resolveTeamPreMatch('blue', blueControllerSelect.value, budgets.blue),
      resolveTeamPreMatch('red', redControllerSelect.value, budgets.red),
    ]);
    engine = new GameEngine({
      mapId,
      seed,
      budgets,
      preMatch: { blue: preBlue, red: preRed },
    });
  } catch (err) {
    addFeed('system', `開局配置失敗: ${err.message}`);
    btnStart.disabled = false;
    return;
  }

  running = true;
  paused = false;
  scoreTracker = createScoreTracker();
  updateScoreBar();
  vlmPending.blue = false;
  vlmPending.red = false;
  vlmLastTick.blue = -999;
  vlmLastTick.red = -999;

  btnStart.disabled = false;
  btnPause.disabled = false;
  btnPause.textContent = '暫停';
  btnReplayToggle.disabled = true;
  replaySlider.disabled = true;
  addFeed('system', `對戰開始！地圖：${engine.map.nameZh} V2.0｜預算 ${budgets.blue} vs ${budgets.red}`);
  renderManualUnitControls();
  startLoop();
}

async function driveAiCommanders() {
  for (const team of ['blue', 'red']) {
    const ctrl = team === 'blue' ? blueControllerSelect.value : redControllerSelect.value;
    if (ctrl === 'manual') continue;

    if (ctrl.startsWith('pc')) {
      if (engine.lockRemaining[team] <= 0.01 && engine.tick % 10 === 1) {
        const lvl = Number(ctrl.slice(2));
        const cmd = decidePcCommand(engine, team, lvl);
        if (cmd) {
          const res = engine.submitCommand(team, cmd);
          if (res.accepted && engine.tick % 120 < 15) {
            addFeed(team, `[PC ${team === 'blue' ? '藍' : '紅'}] ${cmd.thought}`);
          }
        }
      }
      continue;
    }

    if (ctrl === 'ws') {
      const preTrigger = engine.consumePreCaptureFlag(team);
      const periodicReady = engine.lockRemaining[team] <= 0.01 && engine.tick % 40 === 2;
      if (preTrigger || periodicReady) {
        const snap = renderer.captureTeamFrame(engine, team);
        wsBridge.sendToAgent(team, {
          type: 'frame',
          tick: engine.tick,
          seconds: Number((engine.tick / TICK_RATE).toFixed(1)),
          lock_remaining: Number(engine.lockRemaining[team].toFixed(2)),
          in_combat: engine.inCombat[team],
          image_b64: snap.base64,
        });
      }
      continue;
    }

    if (ctrl === 'vlm') {
      const preTrigger = engine.consumePreCaptureFlag(team);
      const readyTrigger =
        engine.lockRemaining[team] <= 0.01 && engine.tick - vlmLastTick[team] >= 40;
      if ((preTrigger || readyTrigger) && !vlmPending[team]) {
        vlmPending[team] = true;
        vlmLastTick[team] = engine.tick;
        const img = captureAndRecordFrame(team);
        const prompt = buildInMatchPrompt(team, engine.getTeamSnapshot(team));
        callDirectVlm({ ...getVlmConfig(), prompt, imageBase64: img })
          .then(({ data, telemetry }) => {
            vlmStats.calls += 1;
            vlmStats.totalApiMs += telemetry.latencyMs;
            vlmStats.promptTokens += telemetry.promptTokens;
            vlmStats.completionTokens += telemetry.completionTokens;
            updateVlmTelemetryBar();
            if (!running || engine.finished) return;
            const res = engine.submitCommand(team, data);
            if (res.accepted) {
              addFeed(
                team,
                `[VLM ${team === 'blue' ? '藍' : '紅'} @${Math.round(engine.tick / TICK_RATE)}s (${telemetry.latencyMs}ms)] ${data.thought || '已調整參數'}`
              );
            }
          })
          .catch((err) => addFeed('system', `VLM 呼叫異常: ${err.message}`))
          .finally(() => {
            vlmPending[team] = false;
          });
      }
    }
  }
}

function enterReplayMode(replay) {
  replayData = replay;
  replayMode = true;
  running = false;
  replayPlaying = false;
  seekArenaReplayWithScore(0);
  replaySlider.max = String(Math.max(1, replay.totalTicks));
  replaySlider.value = '0';
  replaySlider.disabled = false;
  btnReplayToggle.disabled = false;
  btnReplayToggle.textContent = '▶ 播放回放';
  updateReplayTimeDisplay();
  updateScoreBar();
  renderer.render(engine, viewMode);
  renderManualUnitControls();
}

function updateReplayTimeDisplay() {
  const cur = Math.floor(engine.tick / TICK_RATE);
  const total = Math.floor((replayData?.totalTicks || engine.tick) / TICK_RATE);
  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  replayTimeText.textContent = `${fmt(cur)} / ${fmt(total)}`;
}

function startLoop() {
  if (rafId) cancelAnimationFrame(rafId);
  lastFrameTime = performance.now();
  simAccumulator = 0;

  const frame = (now) => {
    const dt = Math.min(0.1, (now - lastFrameTime) / 1000);
    lastFrameTime = now;

    if (running && !paused && !engine.finished) {
      simAccumulator += dt;
      while (simAccumulator >= 0.05 && !engine.finished) {
        stepEngineWithScore();
        driveAiCommanders();
        simAccumulator -= 0.05;
      }

      if (engine.eventLog.length > lastLoggedEventCount) {
        const diff = engine.eventLog.length - lastLoggedEventCount;
        for (let i = diff - 1; i >= 0; i--) {
          addFeed('system', `[戰場事件 t=${engine.eventLog[i].sec}s] ${engine.eventLog[i].text}`);
        }
        lastLoggedEventCount = engine.eventLog.length;
      }

      if (engine.finished) {
        running = false;
        btnPause.disabled = true;
        const finalSc = computeMatchScores(engine, scoreTracker);
        addFeed(
          'system',
          `對戰結束：${engine.winReason}｜評分 藍 ${finalSc.blue.total}分[${finalSc.blue.grade}] vs 紅 ${finalSc.red.total}分[${finalSc.red.grade}]`
        );
        wsBridge.sendToAgent('blue', { type: 'match_end', winner: engine.winner, winReason: engine.winReason });
        wsBridge.sendToAgent('red', { type: 'match_end', winner: engine.winner, winReason: engine.winReason });
        updateScoreBar(true);
        replayData = engine.exportReplay();
        replaySlider.max = String(Math.max(1, replayData.totalTicks));
        replaySlider.value = String(replayData.totalTicks);
        replaySlider.disabled = false;
        btnReplayToggle.disabled = false;
        replayMode = true;
        updateReplayTimeDisplay();
      }
    } else if (replayMode && replayPlaying && replayData) {
      const speed = Number(replaySpeedSelect.value) || 1;
      simAccumulator += dt * speed;
      const cmds = replayData.commands || [];
      while (simAccumulator >= 0.05 && engine.tick < replayData.totalTicks && !engine.finished) {
        while (replayCmdIdx < cmds.length && cmds[replayCmdIdx].tick === engine.tick) {
          const c = cmds[replayCmdIdx];
          engine.submitCommand(c.team, c.payload, false);
          if (c.payload?.thought) {
            addFeed(c.team, `[回放 ${Math.round(c.tick / TICK_RATE)}s] ${c.payload.thought}`);
          }
          replayCmdIdx++;
        }
        stepEngineWithScore();
        simAccumulator -= 0.05;
      }
      replaySlider.value = String(engine.tick);
      updateReplayTimeDisplay();
      if (engine.tick >= replayData.totalTicks || engine.finished) {
        replayPlaying = false;
        btnReplayToggle.textContent = '▶ 播放回放';
        updateScoreBar(true);
      }
    }

    renderer.render(engine, viewMode);
    renderManualUnitControls();
    updateScoreBar(false);
    matchSummaryLabel.textContent = `Tick ${engine.tick} | 藍開圖 ${Math.round(engine.getExploredRatio('blue') * 100)}%`;

    rafId = requestAnimationFrame(frame);
  };

  rafId = requestAnimationFrame(frame);
}

// Event bindings
document.querySelectorAll('.btn-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.btn-tab').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    viewMode = btn.dataset.view;
    renderer.render(engine, viewMode);
  });
});

document.querySelectorAll('[data-preset]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const [b, r] = btn.dataset.preset.split('-');
    blueBudgetInput.value = b;
    redBudgetInput.value = r;
    manualRosterCustomized = false;
    initPreviewArena(true);
  });
});

blueBudgetInput.addEventListener('input', () => {
  if (!running && !replayMode) initPreviewArena(false);
  else updateBudgetDisplay();
});

redBudgetInput.addEventListener('input', () => {
  if (!running && !replayMode) initPreviewArena(false);
  else updateBudgetDisplay();
});

blueControllerSelect.addEventListener('change', () => {
  if (!running && !replayMode) {
    manualUnitsList.dataset.mode = 'refresh';
    renderManualUnitControls();
  } else {
    updateBudgetDisplay();
  }
});

manualHqMode.addEventListener('change', syncHqRadarInputState);
manualRadarGrid.addEventListener('input', syncHqRadarInputState);

document.querySelectorAll('[data-add-unit]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (running || replayMode) return;
    const type = btn.dataset.addUnit;
    const slots = MAPS[mapSelect.value]?.slots?.blue || [];
    const slotGrid = slots[manualPreMatch.units.length % Math.max(1, slots.length)]?.grid || 'H6';
    manualPreMatch.units.push({
      type,
      target_grid: slotGrid,
      stance: type === 'heavy' ? 'advance' : type === 'repair' ? 'evade' : 'skirmish',
      focus: type === 'repair' ? 'heavy' : 'nearest',
      retreat_hp: 25,
    });
    manualRosterCustomized = true;
    buildPreviewWithCurrentPreMatch();
  });
});

btnResetRoster.addEventListener('click', () => {
  if (running || replayMode) return;
  manualRosterCustomized = false;
  initPreviewArena(true);
});

document.querySelectorAll('[data-weather]').forEach((btn) => {
  btn.addEventListener('click', () => {
    engine.spawnWeatherEvent(btn.dataset.weather);
    renderer.render(engine, viewMode);
  });
});

mapSelect.addEventListener('change', () => {
  const def = MAPS[mapSelect.value];
  blueBudgetInput.value = String(def.defaultBudgets.blue);
  redBudgetInput.value = String(def.defaultBudgets.red);
  manualRosterCustomized = false;
  initPreviewArena(true);
});

btnStart.addEventListener('click', startMatch);

btnPause.addEventListener('click', () => {
  paused = !paused;
  btnPause.textContent = paused ? '繼續' : '暫停';
});

btnReset.addEventListener('click', () => {
  manualRosterCustomized = false;
  initPreviewArena(true);
});

btnSendManual.addEventListener('click', () => {
  const rows = manualUnitsList.querySelectorAll('.unit-row');
  const units = [];
  rows.forEach((row) => {
    units.push({
      id: row.dataset.uid,
      target_grid: row.querySelector('.u-grid').value.trim().toUpperCase(),
      stance: row.querySelector('.u-stance').value,
      focus: row.querySelector('.u-focus').value,
      retreat_hp: Number(row.querySelector('.u-retreat').value) || 25,
    });
  });

  const res = engine.submitCommand('blue', {
    thought: '手動指揮調參',
    hq: {
      mode: manualHqMode.value,
      radar_grid: manualRadarGrid.value.trim().toUpperCase(),
    },
    units,
  });

  if (res.accepted) {
    addFeed('blue', `[手動藍方] 指令生效！頻道鎖定 ${res.lockSeconds} 秒`);
  } else {
    addFeed('system', `指令被拒：${res.status} (剩餘 ${res.lockRemaining}s)`);
  }
  renderManualUnitControls();
});

btnReplayToggle.addEventListener('click', () => {
  if (!replayData) return;
  if (engine.tick >= replayData.totalTicks) {
    seekArenaReplayWithScore(0);
    updateScoreBar(true);
  }
  replayPlaying = !replayPlaying;
  btnReplayToggle.textContent = replayPlaying ? '⏸ 暫停回放' : '▶ 播放回放';
  startLoop();
});

replaySlider.addEventListener('input', () => {
  if (!replayData) return;
  replayPlaying = false;
  btnReplayToggle.textContent = '▶ 播放回放';
  seekArenaReplayWithScore(Number(replaySlider.value));
  updateReplayTimeDisplay();
  updateScoreBar(true);
  renderer.render(engine, viewMode);
});

btnExportReplay.addEventListener('click', () => {
  const data = replayData || engine.exportReplay();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `arena-v2-${data.mapId}-${data.seed}.replay.json`;
  a.click();
});

inputImportReplay.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const txt = await file.text();
    const parsed = JSON.parse(txt);
    enterReplayMode(parsed);
    addFeed('system', `已載入回放檔 (${parsed.mapId}, ${parsed.totalTicks} ticks)`);
    startLoop();
  } catch (err) {
    addFeed('system', `匯入回放失敗: ${err.message}`);
  }
});

initPreviewArena(true);
