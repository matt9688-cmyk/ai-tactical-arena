/**
 * V3.3.2_BOT 參賽者：
 * - pc1 / pc2 / pc3：與線上伺服器完全相同的 PC Bot（每 tick 檢查，解鎖且間隔到才下指令）
 * - ai：文字戰報模型（text_agent），每個回合遊戲暫停等它回答
 * - external：外部 AI（例如桌面版對話中的 AI）——寫出戰報檔，等待指令檔
 */
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { TICK_RATE } from '../engine/constants.js';
import { decidePcCommand, getDefaultPreMatch } from '../engine/pcCommander.js';
import { reportToText } from './report.mjs';
import {
  createModelClient,
  estimateCostUsd,
  extractJson,
  inMatchPrompt,
  preMatchPrompt,
  sanitizeCommand,
  sanitizePreMatch,
} from '../agents/text_agent.mjs';

export function isPcSpec(spec) {
  return /^pc[123]$/.test(String(spec || ''));
}

export class PcPlayer {
  constructor(level) {
    this.kind = 'pc';
    this.level = level;
    this.name = `PC${level}`;
    this.lastDecisionTick = -999;
  }
  async preMatch(info) {
    return { preMatch: getDefaultPreMatch(info.mapId, info.team, info.budget, this.level), entry: null };
  }
  /** 與 roomManager._stepRoom 相同的節奏（Lv1 每 12 秒、Lv2 每 8 秒、Lv3 每 5 秒） */
  tick(engine, team) {
    const intervalTicks = (this.level === 1 ? 12 : this.level === 2 ? 8 : 5) * TICK_RATE;
    if (engine.lockRemaining[team] <= 0.01 && engine.tick >= 20 && engine.tick - this.lastDecisionTick >= intervalTicks) {
      this.lastDecisionTick = engine.tick;
      const cmd = decidePcCommand(engine, team, this.level);
      if (cmd) engine.submitCommand(team, cmd);
    }
  }
}

/** 共用：把模型（或外部 AI）的文字回覆轉成指令並記錄 */
function parseDecision(kind, rawText, { budget, ownIds }) {
  const entry = { rawText: String(rawText || '').slice(0, 3000) };
  try {
    const parsed = extractJson(rawText);
    if (kind === 'prematch') {
      const s = sanitizePreMatch(parsed, budget);
      Object.assign(entry, { valid: s.valid, notes: s.notes, command: s.preMatch });
    } else {
      const s = sanitizeCommand(parsed, ownIds);
      Object.assign(entry, { valid: s.valid, notes: s.notes, command: s.command });
    }
  } catch (e) {
    Object.assign(entry, { valid: false, error: `解析失敗：${e.message}` });
  }
  return entry;
}

export class ModelPlayer {
  constructor(cfg, systemPrompt) {
    this.kind = 'ai';
    this.cfg = cfg;
    this.name = cfg.agentName;
    this.system = systemPrompt;
    this.call = createModelClient(cfg);
  }
  async _ask(kind, text, extra) {
    const t0 = Date.now();
    const entry = { kind, promptText: text };
    try {
      const res = await this.call({ system: this.system, text, kind, ...extra });
      Object.assign(entry, {
        latencyMs: Date.now() - t0,
        promptTokens: res.promptTokens ?? null,
        completionTokens: res.completionTokens ?? null,
        thoughtTokens: res.thoughtTokens ?? 0,
        cachedTokens: res.cachedTokens ?? 0,
        cacheWriteTokens: res.cacheWriteTokens ?? 0,
        stopReason: res.stopReason ?? null,
        costUsd: estimateCostUsd(res, this.cfg.price),
      });
      return { res, entry };
    } catch (e) {
      Object.assign(entry, { latencyMs: Date.now() - t0, error: String(e.message || e).slice(0, 400) });
      return { res: null, entry };
    }
  }
  async preMatch(info) {
    const { res, entry } = await this._ask('prematch', preMatchPrompt(info), { preInfo: info });
    if (res) Object.assign(entry, parseDecision('prematch', res.text, { budget: info.budget }));
    return { preMatch: entry.valid ? entry.command : null, entry };
  }
  async decide(report) {
    const text = inMatchPrompt(reportToText(report), report);
    const { res, entry } = await this._ask('decision', text, { report });
    const ownIds = report.own.filter((u) => u.alive).map((u) => u.id);
    if (res) Object.assign(entry, parseDecision('decision', res.text, { ownIds }));
    return { command: entry.valid ? entry.command : null, entry };
  }
}

/**
 * 外部 AI：每回合寫出 <dir>/<team>-NNN.report.md（含戰報文字＋JSON），
 * 等待 <dir>/<team>-NNN.cmd.json 出現（遊戲暫停中），逾時則沿用原指令。
 */
export class ExternalPlayer {
  constructor(dir, { timeoutSec = 600, name = 'external', pollMs = 500, systemPrompt = '' } = {}) {
    this.kind = 'external';
    this.dir = dir;
    this.timeoutMs = timeoutSec * 1000;
    this.pollMs = pollMs;
    this.name = name;
    this.system = systemPrompt;
    this.turn = 0;
  }
  async _exchange(team, tag, text, parseCtx, kind) {
    await fs.mkdir(this.dir, { recursive: true });
    const base = path.join(this.dir, `${team}-${tag}`);
    const cmdFile = `${base}.cmd.json`;
    await fs.writeFile(`${base}.report.md`, `${text}\n\n請把指令 JSON 存成：${path.basename(cmdFile)}\n`, 'utf8');
    const t0 = Date.now();
    while (Date.now() - t0 < this.timeoutMs) {
      if (existsSync(cmdFile)) {
        await new Promise((r) => setTimeout(r, 100)); // 等寫入完成
        const raw = await fs.readFile(cmdFile, 'utf8');
        return { latencyMs: Date.now() - t0, kind, promptText: text, ...parseDecision(kind, raw, parseCtx) };
      }
      await new Promise((r) => setTimeout(r, this.pollMs));
    }
    return { latencyMs: Date.now() - t0, kind, promptText: text, valid: false, error: `等待 ${path.basename(cmdFile)} 逾時` };
  }
  async preMatch(info) {
    if (this.system && !existsSync(path.join(this.dir, 'RULES.md'))) {
      await fs.mkdir(this.dir, { recursive: true });
      await fs.writeFile(path.join(this.dir, 'RULES.md'), this.system, 'utf8');
    }
    const entry = await this._exchange(info.team, 'prematch', preMatchPrompt(info), { budget: info.budget }, 'prematch');
    return { preMatch: entry.valid ? entry.command : null, entry };
  }
  async decide(report) {
    this.turn += 1;
    const ownIds = report.own.filter((u) => u.alive).map((u) => u.id);
    const text = inMatchPrompt(reportToText(report), report);
    const entry = await this._exchange(report.team, String(this.turn).padStart(3, '0'), text, { ownIds }, 'decision');
    return { command: entry.valid ? entry.command : null, entry };
  }
}
