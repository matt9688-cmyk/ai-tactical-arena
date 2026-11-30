/**
 * V3.3 純視覺 AI 指揮官（外部 WS Agent）
 *
 * 規則：只能看「伺服器渲染的己方迷霧視角 JPEG」與「己方單位回執」，只能輸出參數指令 JSON。
 * 伺服器端已在純視覺房間擋掉所有 state JSON；本程式另外自我檢查，
 * 一旦收到任何含敵情 JSON 的訊息，立即記錄違規並退出（避免在錯誤房間設定下「偷看」）。
 *
 * 用法：node v33/agents/vision_agent.mjs <ROOM_CODE> <AGENT_TOKEN> [blue|red] [ws://localhost:8787]
 *
 * 環境變數：
 *   AI_PROVIDER   gemini | openai | anthropic | ollama | mock（預設 mock）
 *   AI_MODEL      模型名稱（例：gemini-4-neon、gpt-4o、claude-sonnet-5-5、llava）
 *   GEMINI_API_KEY / OPENAI_API_KEY / ANTHROPIC_API_KEY  供應商專屬金鑰（優先）
 *   AI_API_KEY    通用金鑰（沒有專屬金鑰時使用）
 *   AI_BASE_URL   OpenAI 相容端點或 Ollama 位址（選填）
 *   AI_TIMEOUT_MS 單次呼叫逾時（預設 25000）
 *   AGENT_NAME    顯示名稱（預設 <provider>:<model>）
 *   AGENT_LOG     決策紀錄 JSONL 路徑（選填；run_series 會自動設定）
 *   AGENT_FRAMES_DIR  每次決策當下看到的圖片存放資料夾（選填）
 *   RULES_PATH    規則書路徑（預設 v33/AI_COMMANDER_RULES.md）
 *   STRATEGY_PATH 戰術提示詞路徑，接在規則書之後（選填；設為 none 表示不用）
 *   AI_THINKING_LEVEL  Gemini 思考強度（選填，例 low / medium / high；不設則用模型預設）
 *   AI_EFFORT          Claude 投入程度 output_config.effort（選填：low / medium / high / xhigh / max；
 *                      不設則用模型預設，Claude Haiku 5.5 預設 medium）
 *   AI_MAX_TOKENS      Claude max_tokens（預設 8000；思考 token 也算在內，太小會被截斷）
 *   AI_PROMPT_CACHE    Claude 系統提示快取（預設 on；設 off 關閉）
 *   AI_ANTHROPIC_VERSION  anthropic-version 標頭（預設 2026-10-21；遇到 400 可改 2023-06-01）
 *   AI_PRICE_INPUT / AI_PRICE_OUTPUT / AI_PRICE_CACHED  USD / 1M tokens，覆寫內建牌價（用於紀錄中的費用估算）
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ---------------------------------------------------------------------------
// 指令驗證（只允許合法參數；任何多餘欄位一律丟棄）
// ---------------------------------------------------------------------------
export const UNIT_COST = { heavy: 35, dog: 20, repair: 15, drone: 15 };
export const STANCES = ['advance', 'skirmish', 'hold', 'evade'];
export const FOCUSES = ['nearest', 'low_hp', 'heavy', 'support', 'bridge', 'hq'];
export const HQ_MODES = ['focus_fire', 'radar_pulse', 'repair_aura'];
const GRID_RE = /^(?:[A-P](?:10|[1-9])|P[1-6])$/;

const normGrid = (g, fallback) => {
  const s = String(g || '').trim().toUpperCase();
  return GRID_RE.test(s) ? s : fallback;
};
const pick = (v, allowed, fallback) => (allowed.includes(v) ? v : fallback);
const clampRetreat = (v, fb = 25) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.max(0, Math.min(70, n)) : fb;
};

function sanitizeHq(hq) {
  return {
    mode: pick(hq?.mode, HQ_MODES, 'focus_fire'),
    radar_grid: normGrid(hq?.radar_grid, 'H6'),
  };
}

/** 開局配兵：最多 6 隻、總造價不超過預算（超出的從尾端裁掉）。 */
export function sanitizePreMatch(raw, budget) {
  const notes = [];
  const out = { thought: String(raw?.thought || '').slice(0, 200), hq: sanitizeHq(raw?.hq), units: [] };
  let spent = 0;
  for (const u of Array.isArray(raw?.units) ? raw.units : []) {
    if (out.units.length >= 6) {
      notes.push('超過 6 隻，已裁掉');
      break;
    }
    const type = pick(u?.type, Object.keys(UNIT_COST), null);
    if (!type) {
      notes.push(`未知兵種 ${u?.type}`);
      continue;
    }
    if (spent + UNIT_COST[type] > budget) {
      notes.push(`${type} 超出預算，已略過`);
      continue;
    }
    spent += UNIT_COST[type];
    out.units.push({
      type,
      target_grid: normGrid(u?.target_grid, 'P1'),
      stance: pick(u?.stance, STANCES, 'skirmish'),
      focus: pick(u?.focus, FOCUSES, 'nearest'),
      retreat_hp: clampRetreat(u?.retreat_hp),
    });
  }
  return { preMatch: out, spent, notes, valid: out.units.length > 0 };
}

/** 局中調參：只接受己方存活機動單位編號。 */
export function sanitizeCommand(raw, ownUnitIds) {
  const allowed = new Set(ownUnitIds);
  const notes = [];
  const units = [];
  for (const u of Array.isArray(raw?.units) ? raw.units : []) {
    const id = String(u?.id || '').toUpperCase();
    if (!allowed.has(id)) {
      notes.push(`忽略非己方或已陣亡單位 ${u?.id}`);
      continue;
    }
    units.push({
      id,
      target_grid: normGrid(u?.target_grid, undefined),
      stance: pick(u?.stance, STANCES, undefined),
      focus: pick(u?.focus, FOCUSES, undefined),
      retreat_hp: u?.retreat_hp === undefined ? undefined : clampRetreat(u.retreat_hp),
    });
  }
  const cmd = { thought: String(raw?.thought || '').slice(0, 200), units };
  if (raw?.hq) cmd.hq = sanitizeHq(raw.hq);
  return { command: cmd, notes, valid: units.length > 0 || Boolean(cmd.hq) };
}

/** 從模型輸出擷取第一個 JSON 物件（容忍 ```json 圍欄與前後文字）。 */
export function extractJson(text) {
  const s = String(text || '').replace(/```(?:json)?/gi, '');
  const start = s.indexOf('{');
  const end = s.lastIndexOf('}');
  if (start < 0 || end <= start) throw new Error('模型輸出中找不到 JSON 物件');
  return JSON.parse(s.slice(start, end + 1));
}

/** 自我檢查：純視覺 Agent 不得收到任何含敵情或地圖狀態的 JSON。 */
export function findVisionViolation(msg) {
  if (!msg || typeof msg !== 'object') return null;
  if (msg.type === 'state') return '收到 state 訊息（房間不是純視覺模式）';
  if (msg.type === 'frame' && (msg.state || !msg.vision)) return 'frame 含 state JSON 或非純視覺 frame';
  if (msg.type === 'pre_match_request' && !msg.vision) return 'pre_match_request 不是純視覺格式';
  if (msg.type === 'frame' && Array.isArray(msg.own?.units) && msg.own.units.some((u) => u.team && u.team !== msg.team)) {
    return 'own 回執中出現非己方單位';
  }
  return null;
}

// ---------------------------------------------------------------------------
// 模型呼叫（圖片 + 文字 → JSON 文字）
// ---------------------------------------------------------------------------
async function postJson(url, headers, body, timeoutMs) {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(body),
      signal: ac.signal,
    });
    const txt = await res.text();
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${txt.slice(0, 300)}`);
    return JSON.parse(txt);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * V3.3.2: Gemini generationConfig。AI_THINKING_LEVEL 有設定時才送 thinkingConfig.thinkingLevel
 * （例：low / medium / high；可用值以 Google 該模型的 API 文件為準，不接受時伺服器會回錯誤並記錄在 JSONL）。
 */
export function buildGeminiGenerationConfig(thinkingLevel) {
  const gc = { responseMimeType: 'application/json', temperature: 0.4 };
  if (thinkingLevel) gc.thinkingConfig = { thinkingLevel: String(thinkingLevel) };
  return gc;
}

/**
 * V3.3.2: 公開牌價預設值（USD / 1M tokens，2026-11 查詢；價格可能變動，請以 AI_PRICE_* 環境變數覆寫）。
 * 來源：Google Gemini API 定價頁（第三方整理：apidog、layer3labs 等）。
 */
export const PRICE_PRESETS = {
  'gemini-4-hydrogen': { input: 1.5, output: 7.5, cached: 0.075 },
  'gemini-4-neon': { input: 3.0, output: 15.0, cached: 0.15 },
  // V3.3.3: Claude 官方定價頁（platform.claude.com/docs/en/about-claude/pricing，2026-11-30 查詢）
  // Haiku 5.5 為「提示 ≤100K tokens」級距；本遊戲每次呼叫遠低於 100K。cacheWrite＝5 分鐘快取寫入價。
  'claude-haiku-5-5': { input: 0.1, output: 0.5, cached: 0.01, cacheWrite: 0.125 },
  'claude-sonnet-5-5': { input: 2.0, output: 10.0, cached: 0.1, cacheWrite: 2.5 },
};

export function resolvePrice(model, env = process.env) {
  const preset = PRICE_PRESETS[model] || null;
  const num = (v) => (v === undefined || v === '' ? null : Number(v));
  const input = num(env.AI_PRICE_INPUT) ?? preset?.input ?? null;
  const output = num(env.AI_PRICE_OUTPUT) ?? preset?.output ?? null;
  const cached = num(env.AI_PRICE_CACHED) ?? preset?.cached ?? input;
  if (input === null || output === null) return null;
  const cacheWrite = num(env.AI_PRICE_CACHE_WRITE) ?? preset?.cacheWrite ?? input;
  return { input, output, cached, cacheWrite, source: env.AI_PRICE_INPUT || env.AI_PRICE_OUTPUT ? 'env' : 'preset' };
}

/** 單次呼叫估算費用（USD）。思考 token 按輸出計費；已含在 completion 內的供應商不重複計算。 */
export function estimateCostUsd(usage, price) {
  if (!price || !usage) return null;
  const prompt = Number(usage.promptTokens) || 0;
  const cached = Math.min(prompt, Number(usage.cachedTokens) || 0);
  const out = (Number(usage.completionTokens) || 0) + (usage.thoughtsIncludedInCompletion ? 0 : Number(usage.thoughtTokens) || 0);
  // V3.3.3: 快取寫入 token（Claude cache_creation_input_tokens）包含在 prompt 內，按寫入價計
  const written = Math.min(prompt - cached, Number(usage.cacheWriteTokens) || 0);
  const writePrice = price.cacheWrite ?? price.input;
  return ((prompt - cached - written) * price.input + written * writePrice + cached * price.cached + out * price.output) / 1e6;
}

/**
 * V3.3.3: Claude Messages API 請求內容。
 * - effort 有設定才送 output_config.effort（文件：platform.claude.com/docs/en/build-with-claude/effort）
 * - promptCache 開啟時 system 改為陣列並在規則書區塊加 cache_control（每次只換圖，系統提示可命中快取）
 * - max_tokens 預設 8000：Haiku 5.5 思考預設開啟且算在 max_tokens 內
 */
export function buildAnthropicBody({ model, system, text, imageB64, effort, promptCache = true, maxTokens = 8000 }) {
  const body = {
    model,
    max_tokens: maxTokens,
    system: promptCache ? [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }] : system,
    messages: [
      {
        role: 'user',
        content: [
          { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: imageB64 } },
          { type: 'text', text },
        ],
      },
    ],
  };
  if (effort) body.output_config = { effort: String(effort) };
  return body;
}

/** V3.3.3: Claude usage → 統一欄位。input_tokens 不含快取讀/寫，三者相加才是總輸入；output_tokens 已含思考。 */
export function parseAnthropicUsage(u = {}) {
  const read = u.cache_read_input_tokens ?? 0;
  const write = u.cache_creation_input_tokens ?? 0;
  return {
    promptTokens: (u.input_tokens ?? 0) + read + write,
    completionTokens: u.output_tokens ?? null,
    cachedTokens: read,
    cacheWriteTokens: write,
    thoughtTokens: 0,
    thoughtsIncludedInCompletion: true,
  };
}

export function createModelClient(cfg) {
  const provider = cfg.provider || 'mock';
  const model = cfg.model || '';
  const key = cfg.apiKey || '';
  const timeoutMs = cfg.timeoutMs || 25000;

  if (provider === 'gemini') {
    return async ({ system, text, imageB64 }) => {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
      const data = await postJson(
        url,
        { 'x-goog-api-key': key },
        {
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: 'user', parts: [{ text }, { inlineData: { mimeType: 'image/jpeg', data: imageB64 } }] }],
          generationConfig: buildGeminiGenerationConfig(cfg.thinkingLevel),
        },
        timeoutMs
      );
      return {
        text: (data.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join(''),
        promptTokens: data.usageMetadata?.promptTokenCount ?? null,
        completionTokens: data.usageMetadata?.candidatesTokenCount ?? null,
        // V3.3.2: Gemini 的思考 token 另外回報（thoughtsTokenCount），按輸出計費
        thoughtTokens: data.usageMetadata?.thoughtsTokenCount ?? 0,
        cachedTokens: data.usageMetadata?.cachedContentTokenCount ?? 0,
      };
    };
  }
  if (provider === 'openai') {
    const base = (cfg.baseUrl || 'https://api.openai.com').replace(/\/+$/, '');
    return async ({ system, text, imageB64 }) => {
      const data = await postJson(
        `${base}/v1/chat/completions`,
        key ? { Authorization: `Bearer ${key}` } : {},
        {
          model,
          temperature: 0.4,
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: system },
            {
              role: 'user',
              content: [
                { type: 'text', text },
                { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${imageB64}` } },
              ],
            },
          ],
        },
        timeoutMs
      );
      return {
        text: data.choices?.[0]?.message?.content || '',
        promptTokens: data.usage?.prompt_tokens ?? null,
        // OpenAI 的 completion_tokens 已包含推理 token，這裡另外記錄只供參考、不重複計費
        completionTokens: data.usage?.completion_tokens ?? null,
        thoughtTokens: data.usage?.completion_tokens_details?.reasoning_tokens ?? 0,
        thoughtsIncludedInCompletion: true,
        cachedTokens: data.usage?.prompt_tokens_details?.cached_tokens ?? 0,
      };
    };
  }
  if (provider === 'anthropic') {
    const base = (cfg.baseUrl || 'https://api.anthropic.com').replace(/\/+$/, '');
    return async ({ system, text, imageB64 }) => {
      const data = await postJson(
        `${base}/v1/messages`,
        { 'x-api-key': key, 'anthropic-version': cfg.anthropicVersion || '2026-10-21' },
        buildAnthropicBody({
          model,
          system,
          text,
          imageB64,
          effort: cfg.effort,
          promptCache: cfg.promptCache !== false,
          maxTokens: cfg.maxTokens || 8000,
        }),
        timeoutMs
      );
      return {
        text: (data.content || []).filter((c) => c.type === 'text').map((c) => c.text).join(''),
        stopReason: data.stop_reason || null,
        ...parseAnthropicUsage(data.usage),
      };
    };
  }
  if (provider === 'ollama') {
    const base = (cfg.baseUrl || 'http://localhost:11434').replace(/\/+$/, '');
    return async ({ system, text, imageB64 }) => {
      const data = await postJson(
        `${base}/api/chat`,
        {},
        {
          model,
          stream: false,
          format: 'json',
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: text, images: [imageB64] },
          ],
        },
        timeoutMs
      );
      return {
        text: data.message?.content || '',
        promptTokens: data.prompt_eval_count ?? null,
        completionTokens: data.eval_count ?? null,
      };
    };
  }
  if (provider === 'mock') {
    // 不連網的測試用模型：不讀圖片內容，只用己方回執做固定戰術，用來驗證流程與紀錄。
    let n = 0;
    return async ({ kind, ownIds, budget }) => {
      n += 1;
      await new Promise((r) => setTimeout(r, 5));
      if (kind === 'prematch') {
        const units =
          budget >= 100
            ? [
                { type: 'heavy', target_grid: 'P1', stance: 'hold', focus: 'heavy', retreat_hp: 25 },
                { type: 'dog', target_grid: 'P3', stance: 'advance', focus: 'support', retreat_hp: 25 },
                { type: 'dog', target_grid: 'P3', stance: 'advance', focus: 'low_hp', retreat_hp: 25 },
                { type: 'repair', target_grid: 'P1', stance: 'evade', focus: 'heavy', retreat_hp: 35 },
              ]
            : [{ type: 'dog', target_grid: 'P3', stance: 'advance', focus: 'nearest', retreat_hp: 25 }];
        return { text: JSON.stringify({ thought: 'mock 開局', hq: { mode: 'focus_fire', radar_grid: 'P3' }, units }), promptTokens: 0, completionTokens: 0 };
      }
      const units = ownIds.map((id, i) => ({ id, target_grid: i % 2 ? 'P1' : 'P3', stance: n % 3 ? 'skirmish' : 'hold', focus: 'low_hp', retreat_hp: 30 }));
      return { text: JSON.stringify({ thought: `mock 第 ${n} 次決策`, hq: { mode: 'focus_fire', radar_grid: 'P3' }, units }), promptTokens: 0, completionTokens: 0 };
    };
  }
  throw new Error(`不支援的 AI_PROVIDER: ${provider}`);
}

// ---------------------------------------------------------------------------
// 提示詞
// ---------------------------------------------------------------------------
function preMatchPrompt(msg, team) {
  const slots = (msg.slot_ids || []).map((s) => `${s.id}=${s.grid}`).join('、');
  const myTeam = (msg.team || team) === 'blue' ? '藍方' : '紅方';
  return [
    `你是${myTeam}指揮官。地圖：${msg.mapId}。預算：${msg.budget} 點。`,
    `己方坑位代號：${slots || '（見規則書第六節）'}。`,
    '請看附圖（己方迷霧視角戰前地形圖），依規則書配兵。',
    '只輸出 JSON：{"thought":"...","hq":{"mode":"...","radar_grid":"..."},"units":[{"type":"...","target_grid":"...","stance":"...","focus":"...","retreat_hp":0}]}',
    '總造價不可超過預算，最多 6 隻。',
  ].join('\n');
}

function inMatchPrompt(msg, team) {
  const own = msg.own || {};
  const myTeam = (msg.team || team) === 'blue' ? '藍方' : '紅方';
  const lines = (own.units || [])
    .filter((u) => u.type !== 'hq')
    .map(
      (u) =>
        `${u.id} ${u.type} ${u.alive ? `HP ${Math.round(u.hp)}/${u.maxHp} 位於 ${u.grid} → 目標 ${u.targetGrid}｜${u.stance}/${u.focus}/撤${u.retreatHp}%` : '已陣亡'}`
    );
  const hq = (own.units || []).find((u) => u.type === 'hq');
  return [
    `戰鬥第 ${msg.seconds} 秒（上限 240 秒）。你是${myTeam}。`,
    `指令鎖定剩餘 ${msg.lock_remaining} 秒；${msg.in_combat ? '交戰中（送出後鎖 10 秒）' : '未交戰（送出後鎖 3 秒）'}。`,
    `己方主營 HP ${hq ? Math.round(hq.hp) : '?'}；主營模式 ${own.hq?.mode || '?'}；開圖 ${own.exploredPct ?? '?'}%。`,
    '己方單位回執：',
    ...lines,
    '請看附圖判讀敵情，只輸出局中調參 JSON（units 只能使用上列存活單位的 id）。',
  ].join('\n');
}

// ---------------------------------------------------------------------------
// 系統提示詞 = 規則書 +（選用）戰術提示詞；回傳兩者的 sha256 前 12 碼供紀錄追溯
// ---------------------------------------------------------------------------
export function buildSystemPrompt(rulesPath, strategyPath = '') {
  const sha = (txt) => crypto.createHash('sha256').update(txt).digest('hex').slice(0, 12);
  const rules = fs.readFileSync(rulesPath, 'utf8');
  if (!strategyPath) return { system: rules, rulesSha: sha(rules), strategySha: null };
  const strategy = fs.readFileSync(strategyPath, 'utf8');
  return {
    system: `${rules}\n\n---\n\n${strategy}`,
    rulesSha: sha(rules),
    strategySha: sha(strategy),
  };
}

// ---------------------------------------------------------------------------
// 主程式
// ---------------------------------------------------------------------------
async function main() {
  const [roomCodeArg, agentToken, teamArg, wsArg] = process.argv.slice(2);
  const roomCode = String(roomCodeArg || '').toUpperCase();
  const team = teamArg === 'red' ? 'red' : 'blue';
  const baseWs = String(wsArg || 'ws://localhost:8787').replace(/\/+$/, '');
  if (!roomCode || !agentToken) {
    console.error('用法: node v33/agents/vision_agent.mjs <ROOM_CODE> <AGENT_TOKEN> [blue|red] [ws://localhost:8787]');
    process.exit(2);
  }

  const provider = process.env.AI_PROVIDER || 'mock';
  const model = process.env.AI_MODEL || (provider === 'mock' ? 'mock' : '');
  // 供應商專屬金鑰優先（AI 對 AI 時兩方可各用各的），沒有才用通用的 AI_API_KEY
  const apiKey =
    (provider === 'gemini' ? process.env.GEMINI_API_KEY : provider === 'openai' ? process.env.OPENAI_API_KEY : provider === 'anthropic' ? process.env.ANTHROPIC_API_KEY : '') ||
    process.env.AI_API_KEY ||
    '';
  if (provider !== 'mock' && provider !== 'ollama' && !apiKey) {
    console.error(`[vision-agent] 缺少 API 金鑰（AI_API_KEY）provider=${provider}`);
    process.exit(2);
  }
  const callModel = createModelClient({
    provider,
    model,
    apiKey,
    baseUrl: process.env.AI_BASE_URL,
    timeoutMs: Number(process.env.AI_TIMEOUT_MS) || 25000,
    thinkingLevel: process.env.AI_THINKING_LEVEL || '',
    effort: process.env.AI_EFFORT || '',
    maxTokens: Number(process.env.AI_MAX_TOKENS) || 8000,
    promptCache: process.env.AI_PROMPT_CACHE !== 'off',
    anthropicVersion: process.env.AI_ANTHROPIC_VERSION || '',
  });
  const price = provider === 'mock' ? null : resolvePrice(model);
  const agentName = process.env.AGENT_NAME || `${provider}:${model}`;
  const rulesPath = process.env.RULES_PATH || path.join(__dirname, '..', 'AI_COMMANDER_RULES.md');
  // V3.3.1: 規則書之後可接一份戰術提示詞（STRATEGY_PATH；設為 none 則不使用）
  const strategyPath = process.env.STRATEGY_PATH && process.env.STRATEGY_PATH !== 'none' ? process.env.STRATEGY_PATH : '';
  const { system, rulesSha, strategySha } = buildSystemPrompt(rulesPath, strategyPath);
  const logPath = process.env.AGENT_LOG || '';
  const framesDir = process.env.AGENT_FRAMES_DIR || '';
  if (framesDir) fs.mkdirSync(framesDir, { recursive: true });

  const log = (entry) => {
    const line = JSON.stringify({ ts: new Date().toISOString(), team, agent: agentName, ...entry });
    if (logPath) fs.appendFileSync(logPath, line + '\n');
    console.log(`[vision-agent] ${entry.kind}${entry.seconds != null ? ` t=${entry.seconds}s` : ''}${entry.error ? ` ERROR ${entry.error}` : ''}`);
  };
  const saveFrame = (name, b64) => {
    if (!framesDir || !b64) return null;
    const file = path.join(framesDir, name);
    fs.writeFileSync(file, Buffer.from(b64, 'base64'));
    return path.basename(file);
  };

  log({
    kind: 'start',
    provider,
    model,
    roomCode,
    rulesFile: path.basename(rulesPath),
    rulesSha,
    strategyFile: strategyPath ? path.basename(strategyPath) : null,
    strategySha,
    // V3.3.3: Claude 用 AI_EFFORT，紀錄欄位統一為 thinkingLevel（報表「思考強度」欄）
    thinkingLevel: process.env.AI_THINKING_LEVEL || (provider === 'anthropic' && process.env.AI_EFFORT ? `effort:${process.env.AI_EFFORT}` : null),
    effort: provider === 'anthropic' ? process.env.AI_EFFORT || null : null,
    promptCache: provider === 'anthropic' ? process.env.AI_PROMPT_CACHE !== 'off' : null,
    price, // USD / 1M tokens（null＝未知，紀錄中不計費用）
  });

  const ws = new WebSocket(`${baseWs}/ws`);
  let busy = false;
  let lastDecisionTick = -999;
  let pendingAck = null;
  let pending = null; // 已完成、等待解鎖才送出的決策
  let latestFrame = null;
  let ended = false;

  const sendPending = (frame) => {
    if (!pending || ended) return;
    const { entry, payload } = pending;
    pending = null;
    entry.sent = true;
    entry.sentAtSeconds = frame?.seconds ?? null;
    // 從看圖到送出經過的遊戲秒數（決策用的畫面有多舊）
    entry.imageAgeSec = frame ? Number((frame.seconds - entry.seconds).toFixed(1)) : null;
    pendingAck = entry;
    ws.send(JSON.stringify({ type: 'command', payload }));
  };

  const finish = (code) => {
    if (ended) return;
    ended = true;
    try {
      ws.close();
    } catch {
      // ignore
    }
    setTimeout(() => process.exit(code), 50);
  };

  async function decide(kind, msg) {
    const t0 = Date.now();
    const ownIds = (msg.own?.units || []).filter((u) => u.type !== 'hq' && u.alive).map((u) => u.id);
    const frameFile = saveFrame(kind === 'prematch' ? 'prematch.jpg' : `frame-${String(msg.tick).padStart(5, '0')}.jpg`, msg.image_b64);
    const text = kind === 'prematch' ? preMatchPrompt(msg, team) : inMatchPrompt(msg, team);
    const entry = { kind, tick: msg.tick ?? 0, seconds: msg.seconds ?? 0, lockAtFrame: msg.lock_remaining ?? 0, frameFile, promptText: text };
    try {
      const res = await callModel({ system, text, imageB64: msg.image_b64, kind, ownIds, budget: msg.budget });
      entry.latencyMs = Date.now() - t0;
      entry.promptTokens = res.promptTokens;
      entry.completionTokens = res.completionTokens;
      entry.thoughtTokens = res.thoughtTokens ?? 0;
      entry.cachedTokens = res.cachedTokens ?? 0;
      if (res.cacheWriteTokens) entry.cacheWriteTokens = res.cacheWriteTokens;
      if (res.stopReason) entry.stopReason = res.stopReason; // max_tokens＝被截斷，需調高 AI_MAX_TOKENS
      entry.costUsd = estimateCostUsd(res, price);
      entry.rawText = String(res.text || '').slice(0, 2000);
      const parsed = extractJson(res.text);
      if (kind === 'prematch') {
        const s = sanitizePreMatch(parsed, msg.budget);
        entry.valid = s.valid;
        entry.notes = s.notes;
        entry.command = s.preMatch;
        return { entry, payload: s.valid ? s.preMatch : null };
      }
      const s = sanitizeCommand(parsed, ownIds);
      entry.valid = s.valid;
      entry.notes = s.notes;
      entry.command = s.command;
      return { entry, payload: s.valid ? s.command : null };
    } catch (err) {
      entry.latencyMs = Date.now() - t0;
      entry.valid = false;
      entry.error = err.message;
      return { entry, payload: null };
    }
  }

  ws.addEventListener('open', () => {
    ws.send(JSON.stringify({ type: 'join_room', roomCode, role: `agent_${team}`, agentToken, playerName: agentName }));
  });

  ws.addEventListener('message', async (ev) => {
    let msg;
    try {
      msg = JSON.parse(ev.data);
    } catch {
      return;
    }
    const violation = findVisionViolation(msg.type === 'frame' ? { ...msg, team } : msg);
    if (violation) {
      log({ kind: 'violation', error: violation, msgType: msg.type });
      finish(3);
      return;
    }

    if (msg.type === 'error') {
      log({ kind: 'server_error', error: `${msg.error}: ${msg.message || ''}` });
      if (['INVALID_AGENT_TOKEN', 'SEAT_NOT_AGENT', 'SEAT_TAKEN', 'ROOM_NOT_FOUND'].includes(msg.error)) finish(4);
    } else if (msg.type === 'pre_match_request') {
      const { entry, payload } = await decide('prematch', msg);
      const fallback = !payload;
      const preMatch = payload || {
        thought: '模型開局失敗，採用保守預設',
        hq: { mode: 'focus_fire', radar_grid: 'P3' },
        units: [{ type: 'dog', target_grid: 'P1', stance: 'hold', focus: 'nearest', retreat_hp: 30 }],
      };
      ws.send(JSON.stringify({ type: 'pre_match_submit', preMatch, ready: true }));
      log({ ...entry, fallback });
    } else if (msg.type === 'frame') {
      latestFrame = msg;
      // 已有決策在等解鎖：以伺服器回報的遊戲時間為準，解鎖後才送出（不靠本機時鐘，避免被鎖定拒收）
      if (pending && msg.lock_remaining <= 0.05) {
        sendPending(msg);
        return;
      }
      // 鎖定解除前 2 秒的預截圖或已解鎖的週期圖都可決策；同一時間只跑一個請求
      if (busy || pending || msg.lock_remaining > 2.1 || msg.tick - lastDecisionTick < 20) return;
      busy = true;
      lastDecisionTick = msg.tick;
      const { entry, payload } = await decide('decision', msg);
      busy = false;
      if (!payload || ended) {
        log(entry);
        return;
      }
      pending = { entry, payload, decidedAtTick: latestFrame?.tick ?? msg.tick };
      if ((latestFrame?.lock_remaining ?? msg.lock_remaining) <= 0.05) sendPending(latestFrame || msg);
    } else if (msg.type === 'ack') {
      if (pendingAck) {
        log({ ...pendingAck, ack: msg.status, ackLockSeconds: msg.lockSeconds ?? msg.lockRemaining ?? null });
        pendingAck = null;
      }
    } else if (msg.type === 'match_end') {
      log({ kind: 'match_end', winner: msg.winner, winReason: msg.winReason, replayId: msg.replayId });
      finish(0);
    }
  });

  ws.addEventListener('close', () => finish(0));
  ws.addEventListener('error', (e) => {
    log({ kind: 'ws_error', error: String(e?.message || e) });
    finish(1);
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
