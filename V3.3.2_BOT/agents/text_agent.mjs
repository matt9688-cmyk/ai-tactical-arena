/**
 * V3.3.2_BOT 文字戰報 Agent（模式 C 同步回合）：讀己方迷霧內戰報 → 輸出調參 JSON。
 *
 * 以 V3.3.2 vision_agent.mjs 為基礎改寫：
 * - 拿掉圖片，改送文字戰報（bot/report.mjs）
 * - 指令檢查（sanitizePreMatch / sanitizeCommand）、費用估算、Gemini 思考強度沿用 V3.3.2
 * - 移植 V3.3.3 的 Claude 投入程度（output_config.effort）、系統提示快取、max_tokens 8000
 *
 * 由 tools/run_bot_series.mjs 在同一個程式內呼叫（遊戲暫停等待回應），不是獨立連線程式。
 * 金鑰只從環境變數讀取（GEMINI_API_KEY / ANTHROPIC_API_KEY / OPENAI_API_KEY，最後才用 AI_API_KEY），
 * 只放在請求標頭，不進網址、不進紀錄。
 */
import crypto from 'node:crypto';
import fs from 'node:fs';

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
  return { mode: pick(hq?.mode, HQ_MODES, 'focus_fire'), radar_grid: normGrid(hq?.radar_grid, 'P3') };
}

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
  const cmd = { thought: String(raw?.thought || '').slice(0, 300), units };
  if (raw?.hq) cmd.hq = sanitizeHq(raw.hq);
  return { command: cmd, notes, valid: units.length > 0 || Boolean(cmd.hq) };
}

export function extractJson(text) {
  const s = String(text || '').replace(/```(?:json)?/gi, '');
  const start = s.indexOf('{');
  const end = s.lastIndexOf('}');
  if (start < 0 || end <= start) throw new Error('模型輸出中找不到 JSON 物件');
  return JSON.parse(s.slice(start, end + 1));
}

// ---------------------------------------------------------------------------
// 價格與費用（USD / 1M tokens）。未列出的模型請用 AI_PRICE_INPUT / AI_PRICE_OUTPUT / AI_PRICE_CACHED 覆寫。
// ---------------------------------------------------------------------------
export const PRICE_PRESETS = {
  'gemini-4-hydrogen': { input: 1.5, output: 7.5, cached: 0.075 },
  'gemini-4-neon': { input: 3.0, output: 15.0, cached: 0.15 },
  'claude-haiku-5-5': { input: 0.1, output: 0.5, cached: 0.01, cacheWrite: 0.125 },
  'claude-sonnet-5-5': { input: 2.0, output: 10.0, cached: 0.1, cacheWrite: 2.5 },
};

export function resolvePrice(model, env = {}) {
  const preset = PRICE_PRESETS[model] || null;
  const num = (v) => (v === undefined || v === '' ? null : Number(v));
  const input = num(env.AI_PRICE_INPUT) ?? preset?.input ?? null;
  const output = num(env.AI_PRICE_OUTPUT) ?? preset?.output ?? null;
  const cached = num(env.AI_PRICE_CACHED) ?? preset?.cached ?? input;
  if (input === null || output === null) return null;
  const cacheWrite = num(env.AI_PRICE_CACHE_WRITE) ?? preset?.cacheWrite ?? input;
  return { input, output, cached, cacheWrite, source: env.AI_PRICE_INPUT || env.AI_PRICE_OUTPUT ? 'env' : 'preset' };
}

export function estimateCostUsd(usage, price) {
  if (!price || !usage) return null;
  const prompt = Number(usage.promptTokens) || 0;
  const cached = Math.min(prompt, Number(usage.cachedTokens) || 0);
  const written = Math.min(prompt - cached, Number(usage.cacheWriteTokens) || 0);
  const out = (Number(usage.completionTokens) || 0) + (usage.thoughtsIncludedInCompletion ? 0 : Number(usage.thoughtTokens) || 0);
  return ((prompt - cached - written) * price.input + written * (price.cacheWrite ?? price.input) + cached * price.cached + out * price.output) / 1e6;
}

// ---------------------------------------------------------------------------
// 模型用戶端（純文字）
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

export function buildGeminiGenerationConfig(thinkingLevel) {
  const gc = { responseMimeType: 'application/json', temperature: 0.4 };
  if (thinkingLevel) gc.thinkingConfig = { thinkingLevel: String(thinkingLevel) };
  return gc;
}

export function buildAnthropicBody({ model, system, text, effort, promptCache = true, maxTokens = 8000 }) {
  const body = {
    model,
    max_tokens: maxTokens,
    system: promptCache ? [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }] : system,
    messages: [{ role: 'user', content: text }],
  };
  if (effort) body.output_config = { effort: String(effort) };
  return body;
}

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

/** 依設定建立模型呼叫函式：({system, text, kind, report, preInfo}) → {text, ...usage} */
export function createModelClient(cfg) {
  const provider = cfg.provider || 'mock';
  const model = cfg.model || '';
  const key = cfg.apiKey || '';
  const timeoutMs = cfg.timeoutMs || 60000;

  if (provider === 'gemini') {
    return async ({ system, text }) => {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
      const data = await postJson(
        url,
        { 'x-goog-api-key': key },
        {
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: 'user', parts: [{ text }] }],
          generationConfig: buildGeminiGenerationConfig(cfg.thinkingLevel),
        },
        timeoutMs
      );
      return {
        text: (data.candidates?.[0]?.content?.parts || []).filter((p) => !p.thought).map((p) => p.text || '').join(''),
        promptTokens: data.usageMetadata?.promptTokenCount ?? null,
        completionTokens: data.usageMetadata?.candidatesTokenCount ?? null,
        thoughtTokens: data.usageMetadata?.thoughtsTokenCount ?? 0,
        cachedTokens: data.usageMetadata?.cachedContentTokenCount ?? 0,
      };
    };
  }
  if (provider === 'openai') {
    const base = (cfg.baseUrl || 'https://api.openai.com').replace(/\/+$/, '');
    return async ({ system, text }) => {
      const data = await postJson(
        `${base}/v1/chat/completions`,
        key ? { Authorization: `Bearer ${key}` } : {},
        {
          model,
          temperature: 0.4,
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: text },
          ],
        },
        timeoutMs
      );
      return {
        text: data.choices?.[0]?.message?.content || '',
        promptTokens: data.usage?.prompt_tokens ?? null,
        completionTokens: data.usage?.completion_tokens ?? null,
        thoughtTokens: data.usage?.completion_tokens_details?.reasoning_tokens ?? 0,
        thoughtsIncludedInCompletion: true,
        cachedTokens: data.usage?.prompt_tokens_details?.cached_tokens ?? 0,
      };
    };
  }
  if (provider === 'anthropic') {
    const base = (cfg.baseUrl || 'https://api.anthropic.com').replace(/\/+$/, '');
    return async ({ system, text }) => {
      const data = await postJson(
        `${base}/v1/messages`,
        { 'x-api-key': key, 'anthropic-version': cfg.anthropicVersion || '2026-10-21' },
        buildAnthropicBody({ model, system, text, effort: cfg.effort, promptCache: cfg.promptCache !== false, maxTokens: cfg.maxTokens || 8000 }),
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
    return async ({ system, text }) => {
      const data = await postJson(
        `${base}/api/chat`,
        {},
        {
          model,
          stream: false,
          format: 'json',
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: text },
          ],
        },
        timeoutMs
      );
      return { text: data.message?.content || '', promptTokens: data.prompt_eval_count ?? null, completionTokens: data.eval_count ?? null };
    };
  }
  if (provider === 'mock') {
    // 不連網的測試模型：只讀戰報 JSON，固定戰術「集中搶最近的中繼點、殘血撤退」。
    return async ({ kind, report, preInfo }) => {
      await new Promise((r) => setTimeout(r, 1));
      if (kind === 'prematch') {
        const units = [
          { type: 'heavy', target_grid: 'P3', stance: 'advance', focus: 'low_hp', retreat_hp: 30 },
          { type: 'dog', target_grid: 'P3', stance: 'advance', focus: 'support', retreat_hp: 30 },
          { type: 'dog', target_grid: 'P3', stance: 'advance', focus: 'low_hp', retreat_hp: 30 },
          { type: 'repair', target_grid: 'P3', stance: 'evade', focus: 'heavy', retreat_hp: 35 },
        ].filter((_, i) => i < (preInfo?.budget >= 90 ? 4 : 1));
        return { text: JSON.stringify({ thought: 'mock 開局：集中搶中繼點', hq: { mode: 'focus_fire', radar_grid: 'P3' }, units }), promptTokens: 0, completionTokens: 0 };
      }
      const target = (report.relays.find((r) => r.owner !== report.team) || report.relays[0]).grid;
      const hqHurt = report.hq.own.hp < report.hq.own.maxHp * 0.7;
      const units = report.own
        .filter((u) => u.alive)
        .map((u) => ({ id: u.id, target_grid: target, stance: u.type === 'repair' ? 'evade' : u.attackersLast10s > 1 ? 'skirmish' : 'advance', focus: 'low_hp', retreat_hp: 30 }));
      return {
        text: JSON.stringify({ thought: `mock：目標 ${target}`, hq: { mode: hqHurt ? 'repair_aura' : 'focus_fire', radar_grid: target }, units }),
        promptTokens: 0,
        completionTokens: 0,
      };
    };
  }
  throw new Error(`不支援的 AI_PROVIDER: ${provider}`);
}

// ---------------------------------------------------------------------------
// 提示詞
// ---------------------------------------------------------------------------
export function preMatchPrompt(info) {
  const me = info.team === 'blue' ? '藍方' : '紅方';
  return [
    `你是${me}指揮官。地圖：${info.mapName}（${info.mapId}）。預算：${info.budget} 點。`,
    `己方主營 ${info.hqs.own}；敵方主營 ${info.hqs.enemy}。`,
    `己方坑位：${info.slots.map((s) => `${s.id}=${s.grid}（${s.label}）`).join('、')}。`,
    `中繼點：${info.relays.map((r) => `${r.id} ${r.name} ${r.grid}`).join('、')}。`,
    `橋樑：${info.bridges.map((b) => `${b.name} ${b.grid}`).join('、')}。`,
    '請依規則書配兵。只輸出 JSON：{"thought":"...","hq":{"mode":"...","radar_grid":"..."},"units":[{"type":"...","target_grid":"...","stance":"...","focus":"...","retreat_hp":0}]}',
    '總造價不可超過預算，最多 6 隻。',
  ].join('\n');
}

export function inMatchPrompt(reportText, report) {
  const alive = report.own.filter((u) => u.alive).map((u) => u.id);
  return [
    reportText,
    '',
    '【戰報 JSON】',
    JSON.stringify(report),
    '',
    `遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：${alive.join('、') || '（無）'}。`,
    report.lockRemaining > 0.001 ? `注意：目前鎖定剩 ${report.lockRemaining} 秒，指令會在解鎖瞬間生效。` : '',
  ]
    .filter((s) => s !== '')
    .join('\n');
}

export function buildSystemPrompt(rulesPath, strategyPath = '') {
  const sha = (txt) => crypto.createHash('sha256').update(txt).digest('hex').slice(0, 12);
  const rules = fs.readFileSync(rulesPath, 'utf8');
  if (!strategyPath) return { system: rules, rulesSha: sha(rules), strategySha: null };
  const strategy = fs.readFileSync(strategyPath, 'utf8');
  return { system: `${rules}\n\n---\n\n${strategy}`, rulesSha: sha(rules), strategySha: sha(strategy) };
}

/** 由 K=V 設定（--blue-env）＋ process.env 組出模型設定；金鑰只取環境變數。 */
export function resolveAgentConfig(sideEnv = {}, env = process.env) {
  const get = (k) => (sideEnv[k] !== undefined ? sideEnv[k] : env[k]);
  const provider = get('AI_PROVIDER') || 'mock';
  const model = get('AI_MODEL') || (provider === 'mock' ? 'mock' : '');
  const keyByProvider = { gemini: 'GEMINI_API_KEY', openai: 'OPENAI_API_KEY', anthropic: 'ANTHROPIC_API_KEY' };
  // 金鑰不接受 --blue-env 傳入（避免出現在指令列／紀錄），只讀環境變數
  const apiKey = (keyByProvider[provider] ? env[keyByProvider[provider]] : '') || env.AI_API_KEY || '';
  const thinkingLevel = get('AI_THINKING_LEVEL') || '';
  const effort = get('AI_EFFORT') || '';
  return {
    provider,
    model,
    apiKey,
    agentName: get('AGENT_NAME') || `${provider}:${model}`,
    baseUrl: get('AI_BASE_URL') || '',
    timeoutMs: Number(get('AI_TIMEOUT_MS')) || 60000,
    thinkingLevel,
    effort,
    maxTokens: Number(get('AI_MAX_TOKENS')) || 8000,
    promptCache: get('AI_PROMPT_CACHE') !== 'off',
    anthropicVersion: get('AI_ANTHROPIC_VERSION') || '',
    thinkingLabel: thinkingLevel || (provider === 'anthropic' && effort ? `effort:${effort}` : null),
    price: provider === 'mock' ? null : resolvePrice(model, { ...env, ...sideEnv }),
  };
}
