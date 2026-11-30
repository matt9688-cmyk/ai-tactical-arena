import { FOCUSES, HQ_MODES, STANCES } from '/src/constants.js';

export function extractJsonFromText(text) {
  if (!text || typeof text !== 'string') return null;
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : text.trim();
  const firstBrace = candidate.indexOf('{');
  const lastBrace = candidate.lastIndexOf('}');
  if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) return null;
  try {
    return JSON.parse(candidate.slice(firstBrace, lastBrace + 1));
  } catch {
    return null;
  }
}

export function buildPreMatchPrompt(mapDef, team, budget) {
  const slots = mapDef.slots[team].map((s) => `${s.id}(${s.label}:${s.grid})`).join(', ');
  return `你是戰術沙盤指揮官（操縱 ${team === 'blue' ? '藍方' : '紅方'}）。
請觀察這張開局戰場圖（含 A1-P10 網格、寫實地形圖示、坑位 P1-P6），並在預算 ${budget} 點內完成配兵（最多 6 隻機動單位）與開局第一道指令。

【單位價格與定位】
- heavy (35點): 重裝兵｜履帶雙砲重甲遠程、唯一能拆橋、怕暴雨減速與靜電風暴破甲(破甲時外框發紫光)
- dog (20點): 機器狗｜四足高機動近戰突襲、擅長抓工蜂與搶中繼點、對輕甲傷害+25%
- repair (15點): 維修工蜂｜懸浮醫療、可治療友軍/主營、且唯一能花8秒修復斷橋
- drone (15點): 無人機｜四軸高空偵察、可飛越山脈河川、視野最大(3.6格)開圖主力、無法單獨佔領中繼點

【己方預設戰術點位】${slots}
【可用 stance】${STANCES.join(', ')}
【可用 focus】${FOCUSES.join(', ')}
【可用 hq.mode】${HQ_MODES.join(', ')}

請只輸出純 JSON，格式如下：
{
  "thought": "簡短戰術思路(50字內)",
  "hq": { "mode": "focus_fire", "radar_grid": "H6" },
  "units": [
    { "type": "heavy", "target_grid": "P1", "stance": "hold", "focus": "heavy", "retreat_hp": 25 }
  ]
}`;
}

export function buildInMatchPrompt(team, snapshot) {
  const unitLines = snapshot.units
    .filter((u) => u.type !== 'hq')
    .map((u) => `${u.id}(${u.type})@${u.grid} HP:${u.hp}/${u.maxHp} ->${u.targetGrid} [${u.stance}/${u.focus}]`)
    .join('\n');

  return `你是戰術沙盤指揮官（${team === 'blue' ? '藍方' : '紅方'}），目前 t=${snapshot.seconds}s。
請「仔細閱讀戰場截圖」：
1. 查看頂部天候文字公告（若有暴雨/靜電風暴/沙塵暴/濃霧）與地圖色塊範圍。
2. 觀察敵軍動向、迷霧邊界、斷橋狀態與中繼點佔領進度條。
3. 回傳需要調整參數的己方單位（送出後平時鎖定 3 秒、遭遇戰鎖定 10 秒）。

【己方單位現況】
${unitLines}

請只輸出純 JSON：
{
  "thought": "看圖判斷與調整原因(60字內)",
  "hq": { "mode": "focus_fire|radar_pulse|repair_aura", "radar_grid": "A1..P10" },
  "units": [
    { "id": "B1", "target_grid": "A1..P10或P1..P6", "stance": "advance|skirmish|hold|evade", "focus": "nearest|low_hp|heavy|support|bridge|hq", "retreat_hp": 25 }
  ]
}`;
}

export async function callDirectVlm({ provider, endpoint, apiKey, model, prompt, imageBase64 }) {
  if (!apiKey && provider !== 'ollama') {
    throw new Error('請先填入 VLM API Key');
  }

  const t0 = performance.now();

  if (provider === 'gemini') {
    const cleanModel = (model || 'gemini-2.5-flash').trim();
    const url =
      endpoint?.trim() ||
      `https://generativelanguage.googleapis.com/v1beta/models/${cleanModel}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;

    const parts = [{ text: prompt }];
    if (imageBase64) {
      parts.push({ inline_data: { mime_type: 'image/jpeg', data: imageBase64 } });
    }

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts }],
        generationConfig: {
          temperature: 0.25,
          responseMimeType: 'application/json',
        },
      }),
    });
    if (!res.ok) {
      const errTxt = await res.text();
      throw new Error(`Gemini API 錯誤 (${res.status}): ${errTxt.slice(0, 180)}`);
    }
    const data = await res.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = extractJsonFromText(text);
    if (!parsed) throw new Error(`無法解析 Gemini JSON 回應: ${text.slice(0, 120)}`);

    const um = data.usageMetadata || {};
    return {
      data: parsed,
      telemetry: {
        latencyMs: Math.round(performance.now() - t0),
        promptTokens: um.promptTokenCount || 0,
        completionTokens: um.candidatesTokenCount || 0,
        totalTokens: um.totalTokenCount || (um.promptTokenCount || 0) + (um.candidatesTokenCount || 0),
      },
    };
  }

  const url =
    endpoint?.trim() ||
    (provider === 'ollama'
      ? 'http://localhost:11434/v1/chat/completions'
      : 'https://api.openai.com/v1/chat/completions');

  const content = [{ type: 'text', text: prompt }];
  if (imageBase64) {
    content.push({
      type: 'image_url',
      image_url: { url: `data:image/jpeg;base64,${imageBase64}` },
    });
  }

  const headers = { 'Content-Type': 'application/json' };
  if (apiKey?.trim()) headers.Authorization = `Bearer ${apiKey.trim()}`;

  const res = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model: model || 'gpt-4o-mini',
      temperature: 0.25,
      messages: [{ role: 'user', content }],
    }),
  });
  if (!res.ok) {
    const errTxt = await res.text();
    throw new Error(`OpenAI API 錯誤 (${res.status}): ${errTxt.slice(0, 180)}`);
  }
  const data = await res.json();
  const text = data.choices?.[0]?.message?.content || '';
  const parsed = extractJsonFromText(text);
  if (!parsed) throw new Error(`無法解析 VLM JSON 回應: ${text.slice(0, 120)}`);

  const u = data.usage || {};
  return {
    data: parsed,
    telemetry: {
      latencyMs: Math.round(performance.now() - t0),
      promptTokens: u.prompt_tokens || 0,
      completionTokens: u.completion_tokens || 0,
      totalTokens: u.total_tokens || (u.prompt_tokens || 0) + (u.completion_tokens || 0),
    },
  };
}

export class WsHostBridge {
  constructor(onAgentMessage, onStatusChange) {
    this.onAgentMessage = onAgentMessage;
    this.onStatusChange = onStatusChange;
    this.ws = null;
    this.agents = { blue: false, red: false };
    this.connected = false;
  }

  connect() {
    if (typeof window === 'undefined' || this.ws) return;
    if (window.location.protocol === 'file:') {
      this.connected = false;
      this.onStatusChange?.({ connected: false, offline: true, agents: { blue: false, red: false } });
      return;
    }
    const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const url = `${proto}//${window.location.host}/ws?role=host`;
    const ws = new WebSocket(url);
    this.ws = ws;

    ws.onopen = () => {
      this.connected = true;
      this.onStatusChange?.({ connected: true, agents: { ...this.agents } });
    };

    ws.onclose = () => {
      this.connected = false;
      this.ws = null;
      this.agents = { blue: false, red: false };
      this.onStatusChange?.({ connected: false, agents: { ...this.agents } });
      setTimeout(() => this.connect(), 2500);
    };

    ws.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        if (msg.type === 'agent_status') {
          this.agents = { blue: Boolean(msg.blue), red: Boolean(msg.red) };
          this.onStatusChange?.({ connected: this.connected, agents: { ...this.agents } });
        } else {
          this.onAgentMessage?.(msg);
        }
      } catch {
        // ignore malformed packets
      }
    };
  }

  sendToAgent(team, payload) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return false;
    this.ws.send(JSON.stringify({ targetTeam: team, ...payload }));
    return true;
  }
}
