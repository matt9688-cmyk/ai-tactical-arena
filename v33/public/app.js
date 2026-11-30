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
import { GameEngineV31 as GameEngine } from '/v33/engineV31.js';
import { MAPS } from '/src/maps.js';
import { decidePcCommand, getDefaultPreMatch } from '/src/pcCommander.js';
import {
  computeMatchScores,
  createScoreTracker,
  snapshotForScoreTracker,
  updateScoreTracker,
} from '/src/scoring.js';
import { TacticalRendererV2 } from '/renderer-v2.js';
import { buildInMatchPrompt, buildPreMatchPrompt, callDirectVlm } from '/aiClient.js';
import { RemoteEngineAdapter } from '/remoteAdapter.js';

const canvas = document.getElementById('arenaCanvas');
const renderer = new TacticalRendererV2(canvas);

// Topbar & Lobby DOM
const serverConnBadge = document.getElementById('serverConnBadge');
const myRoleBadge = document.getElementById('myRoleBadge');
const roomCodeTopBadge = document.getElementById('roomCodeTopBadge');
const btnCopyInviteTop = document.getElementById('btnCopyInviteTop');
const rttLabel = document.getElementById('rttLabel');

const btnModeOnline = document.getElementById('btnModeOnline');
const btnModeSolo = document.getElementById('btnModeSolo');
const onlineLobbySection = document.getElementById('onlineLobbySection');
const playerNameInput = document.getElementById('playerNameInput');
const chkPrivateRoom = document.getElementById('chkPrivateRoom');
const chkAllowSpectators = document.getElementById('chkAllowSpectators');
const spectatorDelaySelect = document.getElementById('spectatorDelaySelect');
const lobbyOutsideView = document.getElementById('lobbyOutsideView');
const lobbyInsideView = document.getElementById('lobbyInsideView');
const joinRoomCodeInput = document.getElementById('joinRoomCodeInput');
const joinRoleSelect = document.getElementById('joinRoleSelect');
const btnJoinRoom = document.getElementById('btnJoinRoom');
const btnRefreshRooms = document.getElementById('btnRefreshRooms');
const activeRoomsList = document.getElementById('activeRoomsList');
const btnRefreshServerReplays = document.getElementById('btnRefreshServerReplays');
const serverReplaysList = document.getElementById('serverReplaysList');

const insideRoomCode = document.getElementById('insideRoomCode');
const btnCopyInvite = document.getElementById('btnCopyInvite');
const btnLeaveRoom = document.getElementById('btnLeaveRoom');
const seatBlueStatus = document.getElementById('seatBlueStatus');
const seatBluePlayer = document.getElementById('seatBluePlayer');
const seatBlueCtrl = document.getElementById('seatBlueCtrl');
const btnTakeBlue = document.getElementById('btnTakeBlue');
const seatRedStatus = document.getElementById('seatRedStatus');
const seatRedPlayer = document.getElementById('seatRedPlayer');
const seatRedCtrl = document.getElementById('seatRedCtrl');
const btnTakeRed = document.getElementById('btnTakeRed');
const spectatorCountLabel = document.getElementById('spectatorCountLabel');
const roomPrivacyBadge = document.getElementById('roomPrivacyBadge');
const btnTakeSpectator = document.getElementById('btnTakeSpectator');
const agentTokenBox = document.getElementById('agentTokenBox');
const agentTokenLines = document.getElementById('agentTokenLines');

// Stage & Controls DOM
const mapSelect = document.getElementById('mapSelect');
const blueBudgetInput = document.getElementById('blueBudget');
const redBudgetInput = document.getElementById('redBudget');
const blueBudgetUsage = document.getElementById('blueBudgetUsage');
const soloControllersRow = document.getElementById('soloControllersRow');
const blueControllerSelect = document.getElementById('blueController');
const redControllerSelect = document.getElementById('redController');
const vlmDrawer = document.getElementById('vlmDrawer');

const btnReadyToggle = document.getElementById('btnReadyToggle');
const btnStart = document.getElementById('btnStartMatch');
const btnPause = document.getElementById('btnPauseMatch');
const btnForfeit = document.getElementById('btnForfeitMatch');
const btnRematch = document.getElementById('btnRematch');
const btnReset = document.getElementById('btnResetMatch');
const btnOpenLastReplay3d = document.getElementById('btnOpenLastReplay3d');

const manualPanelTitle = document.getElementById('manualPanelTitle');
const btnSendManual = document.getElementById('btnSendManualCmd');
const manualHqMode = document.getElementById('manualHqMode');
const manualRadarGrid = document.getElementById('manualRadarGrid');
const hqModeHint = document.getElementById('hqModeHint');
const manualRosterBar = document.getElementById('manualRosterBar');
const btnResetRoster = document.getElementById('btnResetRoster');
const manualUnitsList = document.getElementById('manualUnitsList');
const manualLockBadge = document.getElementById('manualLockBadge');
const thoughtFeed = document.getElementById('thoughtFeed');
const chatInput = document.getElementById('chatInput');
const btnSendChat = document.getElementById('btnSendChat');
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

const HQ_MODE_HINTS = {
  focus_fire: '主營防衛砲台傷害 +35%（雷達格僅在「雷達掃描」模式啟用）',
  radar_pulse: '持續對右側輸入的網格（如 H6）掃描半徑 2.8 格，即時揭露迷霧',
  repair_aura: '持續治療主營周圍 2.6 格內的己方受傷部隊（不需填雷達格）',
};

const savedName = localStorage.getItem('v31_player_name');
if (savedName) playerNameInput.value = savedName;
playerNameInput.addEventListener('change', () => {
  localStorage.setItem('v31_player_name', playerNameInput.value.trim() || '指揮官');
});

// App State
let appMode = window.location.protocol === 'file:' ? 'solo' : 'online';
let ws = null;
let wsConnected = false;
let myClientId = null;
let myRole = 'spectator';
let currentRoom = null;
let myAgentTokens = null;
let reconnectToken = null;
let pingTimer = null;
let lastPingAt = 0;

let soloEngine = new GameEngine({ mapId: 'fortress', seed: 20261125, budgets: { blue: 100, red: 120 } });
const remoteAdapter = new RemoteEngineAdapter('fortress');
let viewMode = 'god';
let running = false;
let paused = false;
let replayMode = false;
let replayData = null;
let replayPlaying = false;
let rafId = null;
let lastFrameTime = 0;
let simAccumulator = 0;
let replayCmdIdx = 0;
let lastLoggedEventCount = 0;
let lastRemoteEventKey = '';
let manualRosterCustomized = false;
let myPreMatch = getDefaultPreMatch('fortress', 'blue', 100, 2);
let scoreTracker = createScoreTracker();
let lastScoreText = '';
let lastScoreTick = -999;

const vlmPending = { blue: false, red: false };
const vlmLastTick = { blue: -999, red: -999 };
const vlmStats = {
  images: 0,
  lastCaptureMs: 0,
  lastSizeKb: 0,
  totalApiMs: 0,
  calls: 0,
  promptTokens: 0,
  completionTokens: 0,
};

function clearChildren(el) {
  while (el.firstChild) el.removeChild(el.firstChild);
}

function makeSelectWithOptions(className, optionsList, selectedValue) {
  const sel = document.createElement('select');
  sel.className = className;
  for (const item of optionsList) {
    const opt = document.createElement('option');
    opt.value = item.value;
    opt.textContent = item.label;
    if (item.value === selectedValue) opt.selected = true;
    sel.appendChild(opt);
  }
  return sel;
}

function activeEngine() {
  return appMode === 'online' && !replayMode ? remoteAdapter : soloEngine;
}

function getManagedTeam() {
  if (appMode === 'online' && !replayMode) {
    return myRole === 'red' ? 'red' : 'blue';
  }
  return 'blue';
}

function addFeed(kind, text) {
  const item = document.createElement('div');
  item.className = `feed-item ${kind}`;
  item.textContent = text;
  thoughtFeed.prepend(item);
  while (thoughtFeed.children.length > 50) {
    thoughtFeed.removeChild(thoughtFeed.lastChild);
  }
}

function formatScoresText(sc, budgets) {
  if (!sc) return '';
  const bd = sc.blue.breakdown;
  const rd = sc.red.breakdown;
  const tag = sc.blue.provisional ? ' 暫定' : '';
  const asym = (budgets?.blue || 100) !== (budgets?.red || 100);
  const effB = asym ? ` 效${sc.blue.efficiency}` : '';
  const effR = asym ? ` 效${sc.red.efficiency}` : '';
  return (
    `戰局評分｜藍 ${sc.blue.total}分[${sc.blue.grade}${tag}]${effB} (營${bd.hqDamage}/殲${bd.combatElim}/控${bd.mapControl}/存${bd.survival}/賞${bd.tacticalBonus}/勝${bd.outcome}) ` +
    `vs 紅 ${sc.red.total}分[${sc.red.grade}${tag}]${effR} (營${rd.hqDamage}/殲${rd.combatElim}/控${rd.mapControl}/存${rd.survival}/賞${rd.tacticalBonus}/勝${rd.outcome})`
  );
}

function updateScoreBar(force = false) {
  const eng = activeEngine();
  if (!matchScoreBar || !eng) return;
  if (!force && Math.abs(eng.tick - lastScoreTick) < 10 && !eng.finished) return;
  lastScoreTick = eng.tick;

  const sc = appMode === 'online' && !replayMode ? eng.scores : computeMatchScores(eng, scoreTracker);
  if (!sc) {
    const txt = '戰局評分｜對戰進行中（防情報外洩，完賽後揭曉雙方 V3.0 評分）';
    if (txt !== lastScoreText) {
      lastScoreText = txt;
      matchScoreBar.textContent = txt;
    }
    return;
  }
  const txt = formatScoresText(sc, eng.budgets);
  if (txt && txt !== lastScoreText) {
    lastScoreText = txt;
    matchScoreBar.textContent = txt;
  }
}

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

function sendWs(msg) {
  if (!ws || ws.readyState !== WebSocket.OPEN) return false;
  ws.send(JSON.stringify(msg));
  return true;
}

function getInviteUrl(code) {
  return `${window.location.origin}/?room=${encodeURIComponent(code)}`;
}

async function copyInviteLink() {
  if (!currentRoom) return;
  const url = getInviteUrl(currentRoom.code);
  try {
    await navigator.clipboard.writeText(url);
    addFeed('system', `已複製房間邀請連結：${url}`);
  } catch {
    addFeed('system', `邀請連結：${url}`);
  }
}

function syncViewTabsForRole() {
  const inLiveOnlineMatch =
    appMode === 'online' && !replayMode && currentRoom && (currentRoom.status === 'running' || currentRoom.status === 'paused');

  if (inLiveOnlineMatch && (myRole === 'blue' || myRole === 'red')) {
    viewMode = myRole;
  } else if (appMode === 'online' && !replayMode && currentRoom && currentRoom.status === 'lobby' && (myRole === 'blue' || myRole === 'red')) {
    if (viewMode !== 'blue' && viewMode !== 'red') {
      viewMode = myRole;
    }
  }

  document.querySelectorAll('.btn-tab[data-view]').forEach((btn) => {
    const v = btn.dataset.view;
    let disabled = false;
    if (inLiveOnlineMatch && (myRole === 'blue' || myRole === 'red')) {
      disabled = v !== myRole;
    }
    btn.disabled = disabled;
    btn.classList.toggle('active', v === viewMode);
  });
}

function renderAgentTokensBox() {
  if (!currentRoom || currentRoom.hostClientId !== myClientId || !myAgentTokens) {
    agentTokenBox.style.display = 'none';
    return;
  }
  const needBlue = currentRoom.seats.blue.controller === 'ws_agent';
  const needRed = currentRoom.seats.red.controller === 'ws_agent';
  if (!needBlue && !needRed) {
    agentTokenBox.style.display = 'none';
    return;
  }
  agentTokenBox.style.display = '';
  clearChildren(agentTokenLines);
  if (needBlue) {
    const div = document.createElement('div');
    div.textContent = `藍方 Token: ${myAgentTokens.blue}`;
    agentTokenLines.appendChild(div);
  }
  if (needRed) {
    const div = document.createElement('div');
    div.textContent = `紅方 Token: ${myAgentTokens.red}`;
    agentTokenLines.appendChild(div);
  }
}

function updateOnlineUi() {
  const isOnline = appMode === 'online';
  btnModeOnline.classList.toggle('active', isOnline);
  btnModeSolo.classList.toggle('active', !isOnline);
  onlineLobbySection.style.display = isOnline ? '' : 'none';
  soloControllersRow.style.display = isOnline ? 'none' : 'grid';
  vlmDrawer.style.display = isOnline ? 'none' : '';
  vlmTelemetryBar.style.display = isOnline ? 'none' : '';
  btnReset.style.display = isOnline ? 'none' : '';

  if (!isOnline) {
    myRoleBadge.textContent = '單機沙盤模式';
    myRoleBadge.className = 'pill pill-amber';
    roomCodeTopBadge.style.display = 'none';
    btnCopyInviteTop.style.display = 'none';
    btnReadyToggle.style.display = 'none';
    btnForfeit.style.display = 'none';
    btnRematch.style.display = 'none';
    btnStart.style.display = '';
    btnPause.style.display = '';
    chatInput.disabled = true;
    btnSendChat.disabled = true;
    mapSelect.disabled = running;
    blueBudgetInput.disabled = running;
    redBudgetInput.disabled = running;
    document.querySelectorAll('[data-weather]').forEach((b) => (b.disabled = false));
    syncViewTabsForRole();
    return;
  }

  const inRoom = Boolean(currentRoom);
  lobbyOutsideView.style.display = inRoom ? 'none' : '';
  lobbyInsideView.style.display = inRoom ? '' : 'none';
  roomCodeTopBadge.style.display = inRoom ? '' : 'none';
  btnCopyInviteTop.style.display = inRoom ? '' : 'none';
  chatInput.disabled = !inRoom || !wsConnected;
  btnSendChat.disabled = !inRoom || !wsConnected;

  if (!inRoom) {
    myRoleBadge.textContent = wsConnected ? '大廳待機' : '未連線';
    myRoleBadge.className = 'pill pill-muted';
    btnReadyToggle.style.display = 'none';
    btnForfeit.style.display = 'none';
    btnRematch.style.display = 'none';
    btnStart.style.display = 'none';
    btnPause.style.display = 'none';
    mapSelect.disabled = true;
    blueBudgetInput.disabled = true;
    redBudgetInput.disabled = true;
    document.querySelectorAll('[data-weather]').forEach((b) => (b.disabled = true));
    syncViewTabsForRole();
    return;
  }

  const isHost = currentRoom.hostClientId === myClientId;
  const st = currentRoom.status;
  const isPvp = Boolean(currentRoom.isCompetitive ?? currentRoom.isPvp);
  roomCodeTopBadge.textContent = `房號: ${currentRoom.code}`;
  insideRoomCode.textContent = currentRoom.code;

  if (myRole === 'blue') {
    myRoleBadge.textContent = `藍方指揮官${isHost ? ' (房主)' : ''}`;
    myRoleBadge.className = 'pill pill-blue';
  } else if (myRole === 'red') {
    myRoleBadge.textContent = `紅方指揮官${isHost ? ' (房主)' : ''}`;
    myRoleBadge.className = 'pill pill-red';
  } else {
    const delayTxt = currentRoom.spectatorDelaySec > 0 ? ` 延遲${currentRoom.spectatorDelaySec}s` : '';
    myRoleBadge.textContent = `觀戰席${delayTxt}${isHost ? ' (房主)' : ''}`;
    myRoleBadge.className = 'pill pill-amber';
  }

  const sb = currentRoom.seats.blue;
  const sr = currentRoom.seats.red;
  seatBluePlayer.textContent = sb.playerName || (sb.controller === 'human' ? '等待玩家加入...' : sb.controller.toUpperCase());
  seatRedPlayer.textContent = sr.playerName || (sr.controller === 'human' ? '等待玩家加入...' : sr.controller.toUpperCase());

  seatBlueStatus.textContent = sb.ready ? '✓ 已就緒' : sb.occupied ? (sb.connected ? '備戰中' : '斷線保留') : '空席';
  seatRedStatus.textContent = sr.ready ? '✓ 已就緒' : sr.occupied ? (sr.connected ? '備戰中' : '斷線保留') : '空席';

  seatBlueCtrl.value = sb.controller;
  seatRedCtrl.value = sr.controller;
  seatBlueCtrl.disabled = !isHost || st !== 'lobby';
  seatRedCtrl.disabled = !isHost || st !== 'lobby';

  btnTakeBlue.disabled = st !== 'lobby' || sb.controller !== 'human' || sb.occupied || myRole === 'blue';
  btnTakeRed.disabled = st !== 'lobby' || sr.controller !== 'human' || sr.occupied || myRole === 'red';
  btnTakeSpectator.disabled = st !== 'lobby' || !currentRoom.allowSpectators || myRole === 'spectator';
  spectatorCountLabel.textContent = currentRoom.allowSpectators
    ? `觀戰席：${currentRoom.spectatorCount || 0} 人`
    : '觀戰功能已關閉';
  roomPrivacyBadge.textContent = `${currentRoom.isPrivate ? '私人房' : '公開房'}｜延遲${currentRoom.spectatorDelaySec}s`;

  renderAgentTokensBox();

  if (MAPS[currentRoom.mapId]) mapSelect.value = currentRoom.mapId;
  blueBudgetInput.value = String(currentRoom.budgets.blue);
  redBudgetInput.value = String(currentRoom.budgets.red);
  const canEditRoomCfg = isHost && st === 'lobby';
  mapSelect.disabled = !canEditRoomCfg;
  blueBudgetInput.disabled = !canEditRoomCfg;
  redBudgetInput.disabled = !canEditRoomCfg;
  document.querySelectorAll('[data-preset]').forEach((b) => (b.disabled = !canEditRoomCfg));

  const amCommander = myRole === 'blue' || myRole === 'red';
  if (st === 'lobby' && amCommander) {
    const mySeat = currentRoom.seats[myRole];
    btnReadyToggle.style.display = '';
    btnReadyToggle.textContent = mySeat.ready ? '✗ 取消準備' : '✓ 準備就緒';
    btnReadyToggle.className = mySeat.ready ? 'btn btn-small' : 'btn btn-accent';
  } else {
    btnReadyToggle.style.display = 'none';
  }

  const allReady =
    (sb.controller !== 'human' || (sb.connected && sb.ready)) &&
    (sr.controller !== 'human' || (sr.connected && sr.ready)) &&
    (sb.controller !== 'ws_agent' || sb.connected) &&
    (sr.controller !== 'ws_agent' || sr.connected);

  btnStart.style.display = isHost && st === 'lobby' ? '' : 'none';
  btnStart.disabled = !isHost || st !== 'lobby' || !allReady;

  const canTogglePause =
    (st === 'running' || st === 'paused') &&
    (isPvp ? amCommander : isHost);
  btnPause.style.display = canTogglePause ? '' : 'none';
  if (canTogglePause) {
    const remPause = amCommander ? (currentRoom.pauseQuota?.[myRole] ?? 0) : 99;
    btnPause.disabled = st === 'running' && isPvp && remPause <= 0;
    btnPause.textContent = st === 'paused' ? '繼續' : isPvp ? `暫停 (剩${remPause}次)` : '暫停';
  }

  btnForfeit.style.display = amCommander && (st === 'running' || st === 'paused') ? '' : 'none';
  btnRematch.style.display = isHost && st === 'finished' ? '' : 'none';

  document.querySelectorAll('[data-weather]').forEach((b) => {
    b.disabled = isPvp || !isHost || st !== 'running';
  });

  if (currentRoom.lastReplayId) {
    btnOpenLastReplay3d.style.display = '';
    btnOpenLastReplay3d.href = `/v33/studio3d/?replay=${encodeURIComponent(currentRoom.lastReplayId)}`;
  }

  syncViewTabsForRole();
}

function syncHqRadarInputState() {
  const isRadar = manualHqMode.value === 'radar_pulse';
  manualRadarGrid.disabled = !isRadar;
  hqModeHint.textContent = HQ_MODE_HINTS[manualHqMode.value] || '';
  if (myPreMatch?.hq) {
    myPreMatch.hq.mode = manualHqMode.value;
    myPreMatch.hq.radar_grid = manualRadarGrid.value.trim().toUpperCase() || 'H6';
  }
}

function getManualSpentPoints() {
  return (myPreMatch?.units || []).reduce((sum, u) => sum + (UNIT_SPECS[u.type]?.cost || 0), 0);
}

function pushPreMatchIfOnlineLobby(readyFlag = false) {
  if (appMode !== 'online' || !currentRoom || currentRoom.status !== 'lobby') return;
  if (myRole !== 'blue' && myRole !== 'red') return;
  sendWs({ type: 'pre_match_submit', preMatch: myPreMatch, ready: readyFlag });
}

function updateBudgetDisplay() {
  const team = getManagedTeam();
  const teamZh = team === 'red' ? '紅方' : '藍方';
  const myBudget = Math.max(15, Number(team === 'red' ? redBudgetInput.value : blueBudgetInput.value) || 100);
  const blueB = Math.max(15, Number(blueBudgetInput.value) || 100);
  const redB = Math.max(15, Number(redBudgetInput.value) || 100);

  if (appMode === 'online' && !replayMode && currentRoom && myRole === 'spectator') {
    blueBudgetUsage.textContent = `觀戰中｜藍方預算 ${blueB} 點 vs 紅方預算 ${redB} 點`;
    blueBudgetUsage.className = 'budget-status mono';
    manualRosterBar.style.display = 'none';
    return;
  }

  if (appMode === 'solo' && blueControllerSelect.value !== 'manual') {
    const label = blueControllerSelect.options[blueControllerSelect.selectedIndex]?.text || blueControllerSelect.value;
    blueBudgetUsage.textContent = `藍方由「${label}」自動配兵（藍 ${blueB} vs 紅 ${redB}）`;
    blueBudgetUsage.className = 'budget-status mono';
    manualRosterBar.style.display = 'none';
    btnStart.disabled = false;
    return;
  }

  const units = myPreMatch?.units || [];
  const spent = getManualSpentPoints();
  const rem = myBudget - spent;
  const over = rem < 0;

  if (over) {
    blueBudgetUsage.textContent = `${teamZh}已配：${spent} / ${myBudget} 點（超出 ${-rem} 點！${units.length}/${MAX_MOBILE_UNITS} 隻）`;
    blueBudgetUsage.className = 'budget-status mono over-budget';
  } else {
    blueBudgetUsage.textContent = `${teamZh}已配：${spent} / ${myBudget} 點（剩餘 ${rem} 點｜${units.length}/${MAX_MOBILE_UNITS} 隻）`;
    blueBudgetUsage.className = 'budget-status mono';
  }

  const inLobby =
    appMode === 'online'
      ? currentRoom?.status === 'lobby' && (myRole === 'blue' || myRole === 'red')
      : !running && !replayMode && blueControllerSelect.value === 'manual';

  manualRosterBar.style.display = inLobby ? 'flex' : 'none';
  if (inLobby) {
    manualRosterBar.querySelectorAll('[data-add-unit]').forEach((btn) => {
      const cost = UNIT_SPECS[btn.dataset.addUnit]?.cost || 0;
      btn.disabled = units.length >= MAX_MOBILE_UNITS || rem < cost;
    });
    if (appMode === 'solo') btnStart.disabled = over || units.length === 0;
  }
}

function buildPreMatchUnitRow(u, idx, prefix, totalUnits) {
  const row = document.createElement('div');
  row.className = 'unit-row';
  row.dataset.idx = String(idx);

  const top = document.createElement('div');
  top.className = 'unit-row-top';

  const left = document.createElement('div');
  left.className = 'unit-row-title-left';
  const idSpan = document.createElement('span');
  idSpan.className = 'mono';
  idSpan.textContent = `${prefix}${idx + 1}`;
  const typeSel = makeSelectWithOptions(
    'input-sm u-type',
    MOBILE_TYPES.map((t) => ({ value: t, label: `${UNIT_SPECS[t].shortZh} (${UNIT_SPECS[t].cost}點)` })),
    u.type
  );
  left.append(idSpan, typeSel);

  const removeBtn = document.createElement('button');
  removeBtn.className = 'btn-remove-unit';
  removeBtn.type = 'button';
  removeBtn.title = '移除此單位';
  removeBtn.disabled = totalUnits <= 1;
  removeBtn.textContent = '✕';

  top.append(left, removeBtn);

  const controls = document.createElement('div');
  controls.className = 'unit-row-controls';

  const gridInp = document.createElement('input');
  gridInp.className = 'input-sm u-grid';
  gridInp.type = 'text';
  gridInp.maxLength = 3;
  gridInp.value = String(u.target_grid || '');

  const stanceSel = makeSelectWithOptions(
    'input-sm u-stance',
    STANCES.map((s) => ({ value: s, label: STANCE_LABELS[s] })),
    u.stance
  );
  const focusSel = makeSelectWithOptions(
    'input-sm u-focus',
    FOCUSES.map((f) => ({ value: f, label: FOCUS_LABELS[f] })),
    u.focus
  );

  const retInp = document.createElement('input');
  retInp.className = 'input-sm u-retreat';
  retInp.type = 'number';
  retInp.min = '0';
  retInp.max = '70';
  retInp.step = '5';
  retInp.value = String(u.retreat_hp ?? 25);

  controls.append(gridInp, stanceSel, focusSel, retInp);
  row.append(top, controls);

  typeSel.addEventListener('change', (e) => {
    myPreMatch.units[idx].type = e.target.value;
    manualRosterCustomized = true;
    renderManualUnitControls(true);
    if (appMode === 'solo') buildSoloPreview();
    else pushPreMatchIfOnlineLobby(false);
  });
  removeBtn.addEventListener('click', () => {
    if (myPreMatch.units.length <= 1) return;
    myPreMatch.units.splice(idx, 1);
    manualRosterCustomized = true;
    renderManualUnitControls(true);
    if (appMode === 'solo') buildSoloPreview();
    else pushPreMatchIfOnlineLobby(false);
  });
  gridInp.addEventListener('change', (e) => {
    myPreMatch.units[idx].target_grid = e.target.value.trim().toUpperCase();
    pushPreMatchIfOnlineLobby(false);
  });
  stanceSel.addEventListener('change', (e) => {
    myPreMatch.units[idx].stance = e.target.value;
    pushPreMatchIfOnlineLobby(false);
  });
  focusSel.addEventListener('change', (e) => {
    myPreMatch.units[idx].focus = e.target.value;
    pushPreMatchIfOnlineLobby(false);
  });
  retInp.addEventListener('change', (e) => {
    myPreMatch.units[idx].retreat_hp = Number(e.target.value) || 0;
    pushPreMatchIfOnlineLobby(false);
  });

  return row;
}

function buildLiveUnitRow(u) {
  const row = document.createElement('div');
  row.className = 'unit-row';
  row.dataset.uid = u.id;

  const top = document.createElement('div');
  top.className = 'unit-row-top';
  const uidLabel = document.createElement('span');
  uidLabel.className = 'uid-label';
  uidLabel.textContent = `${u.id} ${UNIT_SPECS[u.type]?.shortZh || u.type}`;
  const hpLabel = document.createElement('span');
  hpLabel.className = 'hp-label mono';
  hpLabel.textContent = `${Math.round(u.hp)}/${u.maxHp}`;
  top.append(uidLabel, hpLabel);

  const controls = document.createElement('div');
  controls.className = 'unit-row-controls';

  const gridInp = document.createElement('input');
  gridInp.className = 'input-sm u-grid';
  gridInp.type = 'text';
  gridInp.maxLength = 3;
  gridInp.value = String(u.targetGrid || '');

  const stanceSel = makeSelectWithOptions(
    'input-sm u-stance',
    STANCES.map((s) => ({ value: s, label: STANCE_LABELS[s] })),
    u.stance
  );
  const focusSel = makeSelectWithOptions(
    'input-sm u-focus',
    FOCUSES.map((f) => ({ value: f, label: FOCUS_LABELS[f] })),
    u.focus
  );

  const retInp = document.createElement('input');
  retInp.className = 'input-sm u-retreat';
  retInp.type = 'number';
  retInp.min = '0';
  retInp.max = '70';
  retInp.step = '5';
  retInp.value = String(u.retreatHp ?? 25);

  controls.append(gridInp, stanceSel, focusSel, retInp);
  row.append(top, controls);
  return row;
}

function renderManualUnitControls(forceRebuild = false) {
  const eng = activeEngine();
  const team = getManagedTeam();
  const prefix = team === 'red' ? 'R' : 'B';

  if (appMode === 'online' && !replayMode && myRole === 'spectator') {
    manualPanelTitle.textContent = '2. 觀戰模式（無操控權限）';
    manualLockBadge.textContent = 'SPECTATE';
    manualLockBadge.className = 'pill pill-amber';
    btnSendManual.disabled = true;
    manualRosterBar.style.display = 'none';
    if (manualUnitsList.dataset.mode !== 'spectate') {
      manualUnitsList.dataset.mode = 'spectate';
      clearChildren(manualUnitsList);
      const msgDiv = document.createElement('div');
      msgDiv.className = 'muted';
      msgDiv.style.fontSize = '12px';
      msgDiv.textContent = '你目前在觀戰席，可在戰場上方切換上帝／藍方／紅方視角。';
      manualUnitsList.appendChild(msgDiv);
    }
    updateBudgetDisplay();
    return;
  }

  manualPanelTitle.textContent = `2. 配兵與即時調參（${team === 'red' ? '紅方' : '藍方'}）`;

  const isPreMatchEditable =
    appMode === 'online'
      ? !replayMode && currentRoom?.status === 'lobby' && (myRole === 'blue' || myRole === 'red')
      : !running && !replayMode && blueControllerSelect.value === 'manual';

  if (isPreMatchEditable) {
    if (forceRebuild || manualUnitsList.dataset.mode !== `prematch:${team}`) {
      clearChildren(manualUnitsList);
      manualUnitsList.dataset.mode = `prematch:${team}`;
      const units = myPreMatch.units || [];
      units.forEach((u, idx) => {
        manualUnitsList.appendChild(buildPreMatchUnitRow(u, idx, prefix, units.length));
      });
    }
    syncHqRadarInputState();
    updateBudgetDisplay();
  } else {
    const units = (eng.units || []).filter((u) => u.team === team && !u.isHq);
    const existingRows = manualUnitsList.querySelectorAll('.unit-row');

    if (
      forceRebuild ||
      manualUnitsList.dataset.mode !== `live:${team}` ||
      existingRows.length !== units.length ||
      manualUnitsList.dataset.seed !== String(eng.seed)
    ) {
      clearChildren(manualUnitsList);
      manualUnitsList.dataset.mode = `live:${team}`;
      manualUnitsList.dataset.seed = String(eng.seed);
      for (const u of units) {
        manualUnitsList.appendChild(buildLiveUnitRow(u));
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

  const lock = eng.lockRemaining?.[team] ?? 0;
  const inCombat = eng.inCombat?.[team] ?? false;
  const canSendLive =
    appMode === 'online'
      ? !replayMode && currentRoom?.status === 'running' && (myRole === 'blue' || myRole === 'red')
      : running && !replayMode && blueControllerSelect.value === 'manual';

  if (lock > 0.01) {
    manualLockBadge.textContent = `LOCKED ${lock.toFixed(1)}s`;
    manualLockBadge.className = 'pill pill-locked';
    btnSendManual.disabled = true;
  } else {
    manualLockBadge.textContent = inCombat ? 'READY (交戰10s)' : 'READY (平時3s)';
    manualLockBadge.className = 'pill pill-ok';
    btnSendManual.disabled = !canSendLive;
  }
}

// ---------- Lobby HTTP API (XSS-safe DOM creation via textContent) ----------
async function refreshActiveRooms() {
  if (appMode !== 'online') return;
  try {
    const res = await fetch('/api/rooms');
    const data = await res.json();
    const rooms = data.rooms || [];
    clearChildren(activeRoomsList);
    if (rooms.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'muted';
      empty.style.fontSize = '12px';
      empty.textContent = '目前尚無公開房間，請建立一個新房間！';
      activeRoomsList.appendChild(empty);
      return;
    }
    for (const r of rooms) {
      const item = document.createElement('div');
      item.className = 'room-item';

      const meta = document.createElement('div');
      meta.className = 'room-item-meta';
      const title = document.createElement('div');
      title.className = 'room-item-title';
      const stLabel = r.status === 'lobby' ? '備戰中' : r.status === 'running' ? '對戰中' : '已結束';
      title.textContent = `[${r.code}] ${r.mapNameZh} (${stLabel})`;

      const sub = document.createElement('div');
      sub.className = 'muted';
      sub.textContent = `${r.seats.blue.playerName || '藍空'} vs ${r.seats.red.playerName || '紅空'}｜觀戰${r.spectatorCount}`;
      meta.append(title, sub);

      const joinBtn = document.createElement('button');
      joinBtn.className = 'btn btn-primary btn-chip';
      joinBtn.textContent = '加入';
      joinBtn.addEventListener('click', () => {
        sendWs({
          type: 'join_room',
          roomCode: r.code,
          role: joinRoleSelect.value || 'auto',
          playerName: playerNameInput.value.trim() || '玩家',
        });
      });

      item.append(meta, joinBtn);
      activeRoomsList.appendChild(item);
    }
  } catch {
    // ignore offline errors
  }
}

async function refreshServerReplays() {
  if (appMode !== 'online') return;
  try {
    const res = await fetch('/api/replays');
    const data = await res.json();
    const replays = data.replays || [];
    clearChildren(serverReplaysList);
    if (replays.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'muted';
      empty.style.fontSize = '12px';
      empty.textContent = '尚無完賽戰報';
      serverReplaysList.appendChild(empty);
      return;
    }
    for (const rep of replays.slice(0, 8)) {
      const item = document.createElement('div');
      item.className = 'room-item';

      const meta = document.createElement('div');
      meta.className = 'room-item-meta';
      const winText = rep.winner === 'blue' ? '藍勝' : rep.winner === 'red' ? '紅勝' : '平手';
      const scTxt = rep.scores ? ` (${rep.scores.blue.total} vs ${rep.scores.red.total})` : '';

      const title = document.createElement('div');
      title.className = 'room-item-title';
      title.textContent = `${rep.mapNameZh}｜${winText}${scTxt}`;

      const sub = document.createElement('div');
      sub.className = 'muted';
      sub.textContent = `${rep.bluePlayer} vs ${rep.redPlayer}`;
      meta.append(title, sub);

      const link = document.createElement('a');
      link.className = 'btn btn-accent btn-chip';
      link.href = `/v33/studio3d/?replay=${encodeURIComponent(rep.id)}`;
      link.target = '_blank';
      link.textContent = '3D復盤';

      item.append(meta, link);
      serverReplaysList.appendChild(item);
    }
  } catch {
    // ignore
  }
}

// ---------- WebSocket Client ----------
function connectWebSocket() {
  if (window.location.protocol === 'file:') {
    serverConnBadge.textContent = '離線單機檔案模式';
    serverConnBadge.className = 'pill pill-muted';
    return;
  }
  if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) return;

  const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  ws = new WebSocket(`${proto}//${window.location.host}/ws`);

  ws.onopen = () => {
    wsConnected = true;
    serverConnBadge.textContent = '伺服器: 已連線';
    serverConnBadge.className = 'pill pill-ok';
    refreshActiveRooms();
    refreshServerReplays();

    if (pingTimer) clearInterval(pingTimer);
    pingTimer = setInterval(() => {
      if (wsConnected) {
        lastPingAt = performance.now();
        sendWs({ type: 'ping', ts: Date.now() });
      }
    }, 5000);
    lastPingAt = performance.now();
    sendWs({ type: 'ping', ts: Date.now() });

    // Reconnect token stays strictly in WebSocket body (never in URL)
    const urlParams = new URLSearchParams(window.location.search);
    const urlRoom = urlParams.get('room');
    const urlRole = urlParams.get('role') || 'auto';
    const savedRaw = sessionStorage.getItem('v31_rejoin');
    if (savedRaw) {
      try {
        const saved = JSON.parse(savedRaw);
        if (saved.roomCode && saved.reconnectToken && (!urlRoom || urlRoom.toUpperCase() === saved.roomCode)) {
          sendWs({ type: 'rejoin', roomCode: saved.roomCode, reconnectToken: saved.reconnectToken });
          return;
        }
      } catch {
        // ignore
      }
    }
    if (urlRoom) {
      sendWs({
        type: 'join_room',
        roomCode: urlRoom,
        role: urlRole,
        playerName: playerNameInput.value.trim() || '玩家',
      });
    }
  };

  ws.onclose = () => {
    wsConnected = false;
    ws = null;
    if (pingTimer) {
      clearInterval(pingTimer);
      pingTimer = null;
    }
    serverConnBadge.textContent = '伺服器: 重新連線中...';
    serverConnBadge.className = 'pill pill-locked';
    setTimeout(connectWebSocket, 2000);
  };

  ws.onmessage = (ev) => {
    let msg;
    try {
      msg = JSON.parse(ev.data);
    } catch {
      return;
    }

    switch (msg.type) {
      case 'welcome':
        myClientId = msg.clientId;
        break;

      case 'pong':
        if (lastPingAt > 0) {
          rttLabel.textContent = `${Math.max(1, Math.round(performance.now() - lastPingAt))} ms`;
        }
        break;

      case 'joined':
        replayMode = false;
        currentRoom = msg.room;
        myRole = msg.role;
        if (msg.agentTokens) myAgentTokens = msg.agentTokens;
        reconnectToken = msg.reconnectToken || null;
        if (reconnectToken) {
          sessionStorage.setItem('v31_rejoin', JSON.stringify({ roomCode: currentRoom.code, reconnectToken }));
        } else {
          sessionStorage.removeItem('v31_rejoin');
        }
        if (msg.preMatch) {
          myPreMatch = structuredClone(msg.preMatch);
          manualHqMode.value = myPreMatch.hq?.mode || 'focus_fire';
          manualRadarGrid.value = myPreMatch.hq?.radar_grid || 'H6';
        } else if (myRole === 'blue' || myRole === 'red') {
          myPreMatch = getDefaultPreMatch(currentRoom.mapId, myRole, currentRoom.budgets[myRole], 2);
        }
        if (Array.isArray(msg.chat)) {
          clearChildren(thoughtFeed);
          for (const c of msg.chat) {
            addFeed(c.role === 'system' ? 'system' : c.role, `[${c.sender}] ${c.text}`);
          }
        }
        if (msg.rejoined) {
          addFeed('system', `已成功重連至房間 ${currentRoom.code}（${myRole}）`);
        } else {
          addFeed('system', `已加入房間 ${currentRoom.code}｜身份：${myRole}`);
        }
        updateOnlineUi();
        renderManualUnitControls(true);
        break;

      case 'left_room':
        currentRoom = null;
        myRole = 'spectator';
        myAgentTokens = null;
        reconnectToken = null;
        sessionStorage.removeItem('v31_rejoin');
        updateOnlineUi();
        refreshActiveRooms();
        break;

      case 'room_update':
        currentRoom = msg.room;
        if (msg.agentTokens) myAgentTokens = msg.agentTokens;
        updateOnlineUi();
        renderManualUnitControls(false);
        break;

      case 'state':
        if (appMode !== 'online' || replayMode) return;
        remoteAdapter.updateFromServerState(msg);
        if (msg.eventLog?.length) {
          const top = msg.eventLog[0];
          const key = `${top.sec}:${top.text}`;
          if (key !== lastRemoteEventKey) {
            lastRemoteEventKey = key;
            addFeed('system', `[戰場事件 t=${top.sec}s] ${top.text}`);
          }
        }
        renderer.render(remoteAdapter, viewMode);
        updateScoreBar(false);
        renderManualUnitControls(false);
        matchSummaryLabel.textContent = `Room ${currentRoom?.code || ''} | Tick ${remoteAdapter.tick} | 藍 ${Math.round(remoteAdapter.getExploredRatio('blue') * 100)}% 紅 ${Math.round(remoteAdapter.getExploredRatio('red') * 100)}%`;
        break;

      case 'match_start':
        replayMode = false;
        clearChildren(thoughtFeed);
        lastRemoteEventKey = '';
        lastScoreText = '';
        btnOpenLastReplay3d.style.display = 'none';
        addFeed('system', `連線對戰開始！地圖：${MAPS[msg.mapId]?.nameZh || msg.mapId}｜預算 ${msg.budgets.blue} vs ${msg.budgets.red}`);
        break;

      case 'ack':
        if (msg.accepted) {
          addFeed(myRole, `[指令已套用] 頻道鎖定 ${msg.lockSeconds}s`);
        } else {
          addFeed('system', `[指令被拒] ${msg.status} (剩餘 ${msg.lockRemaining}s)`);
        }
        break;

      case 'thought':
        addFeed(msg.team, msg.text);
        break;

      case 'chat':
        addFeed(msg.role === 'system' ? 'system' : msg.role, `[${msg.sender}] ${msg.text}`);
        break;

      case 'match_end':
        addFeed(
          'system',
          `對戰結束：${msg.winReason}｜藍 ${msg.scores?.blue?.total ?? '--'}分 vs 紅 ${msg.scores?.red?.total ?? '--'}分`
        );
        if (msg.studioUrl) {
          btnOpenLastReplay3d.href = msg.studioUrl;
          btnOpenLastReplay3d.style.display = '';
        }
        updateScoreBar(true);
        refreshServerReplays();
        break;

      case 'error':
        addFeed('system', `⚠ 伺服器提示：${msg.message || msg.error}`);
        break;
    }
  };
}

// ---------- Local Solo Fallback Mode ----------
function stepSoloWithScore() {
  const prev = snapshotForScoreTracker(soloEngine);
  soloEngine.step();
  updateScoreTracker(scoreTracker, soloEngine, prev);
}

function buildSoloPreview() {
  const mapId = mapSelect.value;
  const budgets = {
    blue: Math.max(15, Number(blueBudgetInput.value) || 100),
    red: Math.max(15, Number(redBudgetInput.value) || 100),
  };
  const preBlue =
    blueControllerSelect.value === 'manual'
      ? structuredClone(myPreMatch)
      : getDefaultPreMatch(mapId, 'blue', budgets.blue, 2);
  const preRed = getDefaultPreMatch(mapId, 'red', budgets.red, 2);
  soloEngine = new GameEngine({ mapId, seed: Date.now() & 0xfffffff, budgets, preMatch: { blue: preBlue, red: preRed } });
  renderer.render(soloEngine, viewMode);
  renderManualUnitControls(true);
  updateBudgetDisplay();
}

function initSoloPreview(resetRoster = false) {
  running = false;
  paused = false;
  replayMode = false;
  const mapId = mapSelect.value;
  const blueBudget = Math.max(15, Number(blueBudgetInput.value) || 100);
  if (resetRoster || !manualRosterCustomized) {
    myPreMatch = getDefaultPreMatch(mapId, 'blue', blueBudget, 2);
    manualHqMode.value = myPreMatch.hq.mode;
    manualRadarGrid.value = myPreMatch.hq.radar_grid;
  }
  buildSoloPreview();
  scoreTracker = createScoreTracker();
  updateScoreBar(true);
  matchSummaryLabel.textContent = `${soloEngine.map.nameZh}｜本機待機`;
  btnPause.disabled = true;
  btnReplayToggle.disabled = true;
  replaySlider.disabled = true;
}

function seekSoloReplay(targetTick) {
  if (!replayData) return;
  const target = Math.max(0, Math.min(replayData.totalTicks || 0, targetTick));
  const cmds = replayData.commands || [];
  if (target < soloEngine.tick || target === 0) {
    soloEngine = GameEngine.fromReplay(replayData);
    scoreTracker = createScoreTracker();
    replayCmdIdx = 0;
  }
  while (soloEngine.tick < target && !soloEngine.finished) {
    while (replayCmdIdx < cmds.length && cmds[replayCmdIdx].tick === soloEngine.tick) {
      soloEngine.submitCommand(cmds[replayCmdIdx].team, cmds[replayCmdIdx].payload, false);
      replayCmdIdx++;
    }
    if (soloEngine.finished) break;
    stepSoloWithScore();
  }
  while (replayCmdIdx < cmds.length && cmds[replayCmdIdx].tick === soloEngine.tick && !soloEngine.finished) {
    soloEngine.submitCommand(cmds[replayCmdIdx].team, cmds[replayCmdIdx].payload, false);
    replayCmdIdx++;
  }
}

function updateReplayTimeDisplay() {
  const cur = Math.floor(soloEngine.tick / TICK_RATE);
  const total = Math.floor((replayData?.totalTicks || soloEngine.tick) / TICK_RATE);
  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  replayTimeText.textContent = `${fmt(cur)} / ${fmt(total)}`;
}

async function resolveSoloPreMatch(team, controller, budget) {
  if (controller === 'manual' && team === 'blue') {
    myPreMatch.hq = { mode: manualHqMode.value, radar_grid: manualRadarGrid.value.trim().toUpperCase() || 'H6' };
    return structuredClone(myPreMatch);
  }
  if (controller.startsWith('pc')) {
    return getDefaultPreMatch(mapSelect.value, team, budget, Number(controller.slice(2)) || 2);
  }
  if (controller === 'vlm') {
    const snap = renderer.captureTeamFrame(soloEngine, team);
    vlmStats.images += 1;
    vlmStats.lastCaptureMs = snap.captureMs;
    vlmStats.lastSizeKb = snap.sizeKb;
    updateVlmTelemetryBar();
    const { data, telemetry } = await callDirectVlm({
      provider: vlmProviderInput.value,
      model: vlmModelInput.value,
      endpoint: vlmEndpointInput.value,
      apiKey: vlmApiKeyInput.value,
      prompt: buildPreMatchPrompt(soloEngine.map, team, budget),
      imageBase64: snap.base64,
    });
    vlmStats.calls += 1;
    vlmStats.totalApiMs += telemetry.latencyMs;
    vlmStats.promptTokens += telemetry.promptTokens;
    vlmStats.completionTokens += telemetry.completionTokens;
    updateVlmTelemetryBar();
    return data;
  }
  return getDefaultPreMatch(mapSelect.value, team, budget, 2);
}

async function startSoloMatch() {
  btnStart.disabled = true;
  replayMode = false;
  replayPlaying = false;
  clearChildren(thoughtFeed);
  lastLoggedEventCount = 0;
  resetVlmStats();
  const mapId = mapSelect.value;
  const budgets = { blue: Number(blueBudgetInput.value) || 100, red: Number(redBudgetInput.value) || 100 };
  const seed = Math.floor(Math.random() * 1000000) + 1;
  soloEngine = new GameEngine({ mapId, seed, budgets });
  try {
    const [preBlue, preRed] = await Promise.all([
      resolveSoloPreMatch('blue', blueControllerSelect.value, budgets.blue),
      resolveSoloPreMatch('red', redControllerSelect.value, budgets.red),
    ]);
    soloEngine = new GameEngine({ mapId, seed, budgets, preMatch: { blue: preBlue, red: preRed } });
  } catch (err) {
    addFeed('system', `開局失敗: ${err.message}`);
    btnStart.disabled = false;
    return;
  }
  running = true;
  paused = false;
  scoreTracker = createScoreTracker();
  vlmPending.blue = false;
  vlmPending.red = false;
  vlmLastTick.blue = -999;
  vlmLastTick.red = -999;
  btnStart.disabled = false;
  btnPause.disabled = false;
  addFeed('system', `單機對戰開始：${soloEngine.map.nameZh} (${budgets.blue} vs ${budgets.red})`);
  renderManualUnitControls(true);
  startSoloLoop();
}

function driveSoloAi() {
  for (const team of ['blue', 'red']) {
    const ctrl = team === 'blue' ? blueControllerSelect.value : redControllerSelect.value;
    if (ctrl.startsWith('pc')) {
      if (soloEngine.lockRemaining[team] <= 0.01 && soloEngine.tick % 10 === 1) {
        const cmd = decidePcCommand(soloEngine, team, Number(ctrl.slice(2)) || 2);
        if (cmd) soloEngine.submitCommand(team, cmd);
      }
    } else if (ctrl === 'vlm') {
      const preTrigger = soloEngine.consumePreCaptureFlag(team);
      const readyTrigger = soloEngine.lockRemaining[team] <= 0.01 && soloEngine.tick - vlmLastTick[team] >= 40;
      if ((preTrigger || readyTrigger) && !vlmPending[team]) {
        vlmPending[team] = true;
        vlmLastTick[team] = soloEngine.tick;
        const snap = renderer.captureTeamFrame(soloEngine, team);
        callDirectVlm({
          provider: vlmProviderInput.value,
          model: vlmModelInput.value,
          endpoint: vlmEndpointInput.value,
          apiKey: vlmApiKeyInput.value,
          prompt: buildInMatchPrompt(team, soloEngine.getTeamSnapshot(team)),
          imageBase64: snap.base64,
        })
          .then(({ data }) => {
            if (running && !soloEngine.finished) soloEngine.submitCommand(team, data);
          })
          .catch((err) => addFeed('system', `VLM 異常: ${err.message}`))
          .finally(() => {
            vlmPending[team] = false;
          });
      }
    }
  }
}

function startSoloLoop() {
  if (rafId) cancelAnimationFrame(rafId);
  lastFrameTime = performance.now();
  simAccumulator = 0;

  const frame = (now) => {
    if (appMode === 'online' && !replayMode) {
      rafId = null;
      return;
    }
    const dt = Math.min(0.1, (now - lastFrameTime) / 1000);
    lastFrameTime = now;

    if (running && !paused && !soloEngine.finished) {
      simAccumulator += dt;
      while (simAccumulator >= 0.05 && !soloEngine.finished) {
        stepSoloWithScore();
        driveSoloAi();
        simAccumulator -= 0.05;
      }
      if (soloEngine.eventLog.length > lastLoggedEventCount) {
        for (let i = soloEngine.eventLog.length - lastLoggedEventCount - 1; i >= 0; i--) {
          addFeed('system', `[戰場事件 t=${soloEngine.eventLog[i].sec}s] ${soloEngine.eventLog[i].text}`);
        }
        lastLoggedEventCount = soloEngine.eventLog.length;
      }
      if (soloEngine.finished) {
        running = false;
        btnPause.disabled = true;
        replayData = soloEngine.exportReplay();
        replaySlider.max = String(Math.max(1, replayData.totalTicks));
        replaySlider.value = String(replayData.totalTicks);
        replaySlider.disabled = false;
        btnReplayToggle.disabled = false;
        replayMode = true;
        updateReplayTimeDisplay();
        updateScoreBar(true);
      }
    } else if (replayMode && replayPlaying && replayData) {
      const speed = Number(replaySpeedSelect.value) || 1;
      simAccumulator += dt * speed;
      const cmds = replayData.commands || [];
      while (simAccumulator >= 0.05 && soloEngine.tick < replayData.totalTicks && !soloEngine.finished) {
        while (replayCmdIdx < cmds.length && cmds[replayCmdIdx].tick === soloEngine.tick) {
          soloEngine.submitCommand(cmds[replayCmdIdx].team, cmds[replayCmdIdx].payload, false);
          replayCmdIdx++;
        }
        if (soloEngine.finished) break;
        stepSoloWithScore();
        simAccumulator -= 0.05;
      }
      while (replayCmdIdx < cmds.length && cmds[replayCmdIdx].tick === soloEngine.tick && !soloEngine.finished) {
        soloEngine.submitCommand(cmds[replayCmdIdx].team, cmds[replayCmdIdx].payload, false);
        replayCmdIdx++;
      }
      replaySlider.value = String(soloEngine.tick);
      updateReplayTimeDisplay();
      if (soloEngine.tick >= replayData.totalTicks || soloEngine.finished) {
        replayPlaying = false;
        btnReplayToggle.textContent = '▶ 播放回放';
        updateScoreBar(true);
      }
    }

    renderer.render(soloEngine, viewMode);
    renderManualUnitControls(false);
    updateScoreBar(false);
    matchSummaryLabel.textContent = `Tick ${soloEngine.tick} | 藍開圖 ${Math.round(soloEngine.getExploredRatio('blue') * 100)}%`;
    rafId = requestAnimationFrame(frame);
  };
  rafId = requestAnimationFrame(frame);
}

// ---------- DOM Event Bindings ----------
btnModeOnline.addEventListener('click', () => {
  if (window.location.protocol === 'file:') {
    addFeed('system', '提示：請透過 node v33/server.mjs 開啟 http://localhost:8787 使用連線大廳！');
    return;
  }
  appMode = 'online';
  replayMode = false;
  running = false;
  updateOnlineUi();
  renderer.render(remoteAdapter, viewMode);
  renderManualUnitControls(true);
  refreshActiveRooms();
});

btnModeSolo.addEventListener('click', () => {
  appMode = 'solo';
  updateOnlineUi();
  initSoloPreview(true);
});

document.querySelectorAll('[data-create-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.createMode;
    let blueController = 'human';
    let redController = 'human';
    let mapId = 'taiji';
    let budgets = { blue: 100, red: 100 };
    if (mode === 'pve') {
      mapId = 'fortress';
      budgets = { blue: 100, red: 120 };
      redController = 'pc2';
    } else if (mode === 'ws_vs_pc') {
      mapId = 'fortress';
      budgets = { blue: 100, red: 120 };
      blueController = 'ws_agent';
      redController = 'pc2';
    } else if (mode === 'aivsai') {
      mapId = 'taiji';
      blueController = 'pc3';
      redController = 'pc2';
    }
    sendWs({
      type: 'create_room',
      mapId,
      budgets,
      blueController,
      redController,
      isPrivate: Boolean(chkPrivateRoom.checked),
      allowSpectators: Boolean(chkAllowSpectators.checked),
      spectatorDelaySec: Number(spectatorDelaySelect.value) || 0,
      playerName: playerNameInput.value.trim() || '指揮官',
    });
  });
});

btnJoinRoom.addEventListener('click', () => {
  const code = joinRoomCodeInput.value.trim().toUpperCase();
  if (!code) return;
  sendWs({
    type: 'join_room',
    roomCode: code,
    role: joinRoleSelect.value,
    playerName: playerNameInput.value.trim() || '玩家',
  });
});

btnRefreshRooms.addEventListener('click', refreshActiveRooms);
btnRefreshServerReplays.addEventListener('click', refreshServerReplays);
btnCopyInvite.addEventListener('click', copyInviteLink);
btnCopyInviteTop.addEventListener('click', copyInviteLink);
btnLeaveRoom.addEventListener('click', () => sendWs({ type: 'leave_room' }));
btnTakeBlue.addEventListener('click', () => sendWs({ type: 'switch_seat', role: 'blue' }));
btnTakeRed.addEventListener('click', () => sendWs({ type: 'switch_seat', role: 'red' }));
btnTakeSpectator.addEventListener('click', () => sendWs({ type: 'switch_seat', role: 'spectator' }));

seatBlueCtrl.addEventListener('change', () => {
  sendWs({ type: 'update_config', config: { controllers: { blue: seatBlueCtrl.value } } });
});
seatRedCtrl.addEventListener('change', () => {
  sendWs({ type: 'update_config', config: { controllers: { red: seatRedCtrl.value } } });
});

btnReadyToggle.addEventListener('click', () => {
  if (!currentRoom || (myRole !== 'blue' && myRole !== 'red')) return;
  const nextReady = !currentRoom.seats[myRole].ready;
  syncHqRadarInputState();
  sendWs({ type: 'pre_match_submit', preMatch: myPreMatch, ready: nextReady });
});

btnStart.addEventListener('click', () => {
  if (appMode === 'online') sendWs({ type: 'start_match' });
  else startSoloMatch();
});

btnPause.addEventListener('click', () => {
  if (appMode === 'online') {
    sendWs({ type: 'toggle_pause' });
  } else {
    paused = !paused;
    btnPause.textContent = paused ? '繼續' : '暫停';
  }
});

btnForfeit.addEventListener('click', () => {
  if (appMode === 'online') sendWs({ type: 'forfeit' });
});

btnRematch.addEventListener('click', () => {
  if (appMode === 'online') sendWs({ type: 'rematch' });
});

btnReset.addEventListener('click', () => {
  if (appMode === 'solo') {
    manualRosterCustomized = false;
    initSoloPreview(true);
  }
});

document.querySelectorAll('.btn-tab[data-view]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.disabled) return;
    viewMode = btn.dataset.view;
    syncViewTabsForRole();
    renderer.render(activeEngine(), viewMode);
  });
});

document.querySelectorAll('[data-preset]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const [b, r] = btn.dataset.preset.split('-');
    if (appMode === 'online') {
      sendWs({ type: 'update_config', config: { budgets: { blue: Number(b), red: Number(r) } } });
    } else {
      blueBudgetInput.value = b;
      redBudgetInput.value = r;
      manualRosterCustomized = false;
      initSoloPreview(true);
    }
  });
});

mapSelect.addEventListener('change', () => {
  if (appMode === 'online') {
    sendWs({ type: 'update_config', config: { mapId: mapSelect.value } });
  } else {
    const def = MAPS[mapSelect.value];
    blueBudgetInput.value = String(def.defaultBudgets.blue);
    redBudgetInput.value = String(def.defaultBudgets.red);
    manualRosterCustomized = false;
    initSoloPreview(true);
  }
});

blueBudgetInput.addEventListener('change', () => {
  if (appMode === 'online') {
    sendWs({ type: 'update_config', config: { budgets: { blue: Number(blueBudgetInput.value) || 100 } } });
  } else if (!running && !replayMode) {
    initSoloPreview(false);
  }
});

redBudgetInput.addEventListener('change', () => {
  if (appMode === 'online') {
    sendWs({ type: 'update_config', config: { budgets: { red: Number(redBudgetInput.value) || 100 } } });
  } else if (!running && !replayMode) {
    initSoloPreview(false);
  }
});

blueControllerSelect.addEventListener('change', () => {
  if (appMode === 'solo' && !running && !replayMode) renderManualUnitControls(true);
});

manualHqMode.addEventListener('change', () => {
  syncHqRadarInputState();
  pushPreMatchIfOnlineLobby(false);
});
manualRadarGrid.addEventListener('change', () => {
  syncHqRadarInputState();
  pushPreMatchIfOnlineLobby(false);
});

document.querySelectorAll('[data-add-unit]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const type = btn.dataset.addUnit;
    const team = getManagedTeam();
    const slots = MAPS[mapSelect.value]?.slots?.[team] || [];
    const slotGrid = slots[myPreMatch.units.length % Math.max(1, slots.length)]?.grid || 'H6';
    myPreMatch.units.push({
      type,
      target_grid: slotGrid,
      stance: type === 'heavy' ? 'advance' : type === 'repair' ? 'evade' : 'skirmish',
      focus: type === 'repair' ? 'heavy' : 'nearest',
      retreat_hp: 25,
    });
    manualRosterCustomized = true;
    renderManualUnitControls(true);
    if (appMode === 'solo') buildSoloPreview();
    else pushPreMatchIfOnlineLobby(false);
  });
});

btnResetRoster.addEventListener('click', () => {
  const team = getManagedTeam();
  const b = Math.max(15, Number(team === 'red' ? redBudgetInput.value : blueBudgetInput.value) || 100);
  myPreMatch = getDefaultPreMatch(mapSelect.value, team, b, 2);
  manualHqMode.value = myPreMatch.hq.mode;
  manualRadarGrid.value = myPreMatch.hq.radar_grid;
  renderManualUnitControls(true);
  if (appMode === 'solo') buildSoloPreview();
  else pushPreMatchIfOnlineLobby(false);
});

document.querySelectorAll('[data-weather]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.disabled) return;
    if (appMode === 'online') {
      sendWs({ type: 'spawn_weather', weatherType: btn.dataset.weather });
    } else {
      soloEngine.spawnWeatherEvent(btn.dataset.weather);
      renderer.render(soloEngine, viewMode);
    }
  });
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

  const payload = {
    thought: '手動戰術調參',
    hq: { mode: manualHqMode.value, radar_grid: manualRadarGrid.value.trim().toUpperCase() },
    units,
  };

  if (appMode === 'online') {
    sendWs({ type: 'command', payload });
  } else {
    const res = soloEngine.submitCommand('blue', payload);
    if (res.accepted) addFeed('blue', `[手動藍方] 指令生效！鎖定 ${res.lockSeconds}s`);
    else addFeed('system', `指令被拒：${res.status} (${res.lockRemaining}s)`);
    renderManualUnitControls(false);
  }
});

function sendChatMsg() {
  const txt = chatInput.value.trim();
  if (!txt) return;
  chatInput.value = '';
  sendWs({ type: 'chat', text: txt });
}
btnSendChat.addEventListener('click', sendChatMsg);
chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') sendChatMsg();
});

btnReplayToggle.addEventListener('click', () => {
  if (!replayData) return;
  if (soloEngine.tick >= replayData.totalTicks) {
    seekSoloReplay(0);
    updateScoreBar(true);
  }
  replayPlaying = !replayPlaying;
  btnReplayToggle.textContent = replayPlaying ? '⏸ 暫停回放' : '▶ 播放回放';
  startSoloLoop();
});

replaySlider.addEventListener('input', () => {
  if (!replayData) return;
  replayPlaying = false;
  btnReplayToggle.textContent = '▶ 播放回放';
  seekSoloReplay(Number(replaySlider.value));
  updateReplayTimeDisplay();
  updateScoreBar(true);
  renderer.render(soloEngine, viewMode);
});

btnExportReplay.addEventListener('click', () => {
  const data = replayData || soloEngine.exportReplay();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `arena-v33-${data.mapId}-${data.seed}.replay.json`;
  a.click();
});

inputImportReplay.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    replayData = parsed;
    replayMode = true;
    running = false;
    replayPlaying = false;
    seekSoloReplay(0);
    replaySlider.max = String(Math.max(1, parsed.totalTicks));
    replaySlider.value = '0';
    replaySlider.disabled = false;
    btnReplayToggle.disabled = false;
    updateReplayTimeDisplay();
    updateScoreBar(true);
    renderer.render(soloEngine, viewMode);
    addFeed('system', `已載入本機回放 (${parsed.mapId}, ${parsed.totalTicks} ticks)`);
    startSoloLoop();
  } catch (err) {
    addFeed('system', `匯入回放失敗: ${err.message}`);
  }
});

// Boot
updateOnlineUi();
renderer.render(activeEngine(), viewMode);
renderManualUnitControls(true);
if (appMode === 'online') {
  connectWebSocket();
} else {
  initSoloPreview(true);
}
