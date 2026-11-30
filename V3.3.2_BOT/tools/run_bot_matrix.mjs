/**
 * V3.3.2_BOT 測試矩陣：對手等級 × AI 所在方，每組 N 場（預設 PC1/PC2 × 藍/紅 × 3 = 12 場）。
 *
 * 用法（在 V3.3.2_BOT 資料夾）：
 *   node tools/run_bot_matrix.mjs --env "AI_PROVIDER=anthropic,AI_MODEL=claude-haiku-5-5,AI_EFFORT=medium,AGENT_NAME=claude-haiku-5-5"
 *
 * 選項：
 *   --map ID           預設 taiji
 *   --opponents LIST   預設 pc1,pc2
 *   --sides LIST       預設 blue,red
 *   --matches N        每組場數（預設 3）
 *   --player SPEC      ai | external（預設 ai）
 *   --env K=V,...      AI 設定（金鑰只讀環境變數）
 *   --seed N           每組第 1 場的種子（預設 20261201；各組用同一組種子，對照才公平）
 *   --interval SEC     戰報間隔（預設 10）
 *   --strategy PATH / --no-strategy / --rules PATH
 *   --out DIR          預設 records/matrix-<時間>
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BOT_VERSION, defaultOptions, parseKv, runSeries } from './run_bot_series.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ZH = { blue: '藍方', red: '紅方' };

export function parseMatrixArgs(argv) {
  const base = defaultOptions();
  const o = { ...base, opponents: ['pc1', 'pc2'], sides: ['blue', 'red'], player: 'ai', env: {} };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const v = () => argv[++i];
    if (a === '--map') o.map = v();
    else if (a === '--opponents') o.opponents = v().split(',').filter(Boolean);
    else if (a === '--sides') o.sides = v().split(',').filter(Boolean);
    else if (a === '--matches') o.matches = Math.max(1, Math.min(20, Number(v()) || 3));
    else if (a === '--player') o.player = v();
    else if (a === '--env') o.env = parseKv(v());
    else if (a === '--seed') o.seed = Math.floor(Number(v()) || 20261201);
    else if (a === '--interval') o.interval = Math.max(2, Math.min(60, Number(v()) || 10));
    else if (a === '--strategy') o.strategy = path.resolve(v());
    else if (a === '--no-strategy') o.strategy = '';
    else if (a === '--rules') o.rules = path.resolve(v());
    else if (a === '--out') o.out = v();
    else if (a === '--quiet') o.quiet = true;
    else throw new Error(`未知參數 ${a}`);
  }
  return o;
}

export async function runMatrix(o) {
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const outDir = path.resolve(o.out || path.join(__dirname, '..', 'records', `matrix-${stamp}`));
  await fs.mkdir(outDir, { recursive: true });
  const combos = [];
  for (const opp of o.opponents) {
    for (const side of o.sides) {
      const name = `${opp}-ai${side}`;
      const opt = {
        ...o,
        blue: side === 'blue' ? o.player : opp,
        red: side === 'red' ? o.player : opp,
        blueEnv: side === 'blue' ? o.env : {},
        redEnv: side === 'red' ? o.env : {},
        out: path.join(outDir, name),
      };
      if (!o.quiet) console.log(`[matrix] ${name}：${o.matches} 場`);
      const { recs } = await runSeries(opt);
      const aiWins = recs.filter((r) => r.winner === side).length;
      const draws = recs.filter((r) => r.winner === 'draw').length;
      const opSide = side === 'blue' ? 'red' : 'blue';
      const avg = (f) => recs.reduce((s, r) => s + f(r), 0) / recs.length;
      const st = (r) => r.agentStats[side];
      combos.push({
        name,
        opponent: opp,
        aiSide: side,
        matches: recs.length,
        aiWins,
        draws,
        losses: recs.length - aiWins - draws,
        aiHqEndAvg: Math.round(avg((r) => r.hqEnd[side])),
        oppHqEndAvg: Math.round(avg((r) => r.hqEnd[opSide])),
        aiRelayHoldAvg: Number(avg((r) => r.damage.teams[side].relayHoldSec).toFixed(1)),
        oppRelayHoldAvg: Number(avg((r) => r.damage.teams[opSide].relayHoldSec).toFixed(1)),
        aiUnitsLostAvg: Number(avg((r) => r.damage.teams[side].unitsLost).toFixed(1)),
        decisions: recs.reduce((s, r) => s + st(r).decisions, 0),
        invalid: recs.reduce((s, r) => s + st(r).invalid, 0),
        errors: recs.reduce((s, r) => s + st(r).errors, 0),
        avgLatencyMs: Math.round(avg((r) => st(r).avgLatencyMs || 0)),
        thoughtTokens: recs.reduce((s, r) => s + (st(r).thoughtTokens || 0), 0),
        cost: recs.some((r) => Number.isFinite(st(r).costUsd)) ? recs.reduce((s, r) => s + (Number(st(r).costUsd) || 0), 0) : null,
        reproducedAll: recs.every((r) => r.damage.reproduced),
        seeds: recs.map((r) => r.seed),
        agent: st(recs[0]).agent,
        thinkingLevel: st(recs[0]).thinkingLevel,
      });
    }
  }
  const total = combos.reduce(
    (a, c) => ({ m: a.m + c.matches, w: a.w + c.aiWins, d: a.d + c.draws, cost: a.cost + (c.cost || 0), hold: a.hold + c.aiRelayHoldAvg * c.matches, opp: a.opp + c.oppHqEndAvg * c.matches }),
    { m: 0, w: 0, d: 0, cost: 0, hold: 0, opp: 0 }
  );
  const agent = combos[0]?.agent || '';
  const md = [
    `# 測試矩陣摘要（${BOT_VERSION}，模式 C 同步回合，文字戰報）`,
    '',
    '| 項目 | 內容 |',
    '|---|---|',
    `| AI | ${agent}（${combos[0]?.thinkingLevel || '預設'}） |`,
    `| 地圖 | ${o.map} |`,
    `| 戰報間隔 | ${o.interval} 秒 |`,
    `| 戰術提示詞 | ${o.strategy ? path.basename(o.strategy) : '無'} |`,
    `| 種子 | 每組相同：${combos[0]?.seeds.join(', ')} |`,
    `| 總計 | AI ${total.w} 勝 ${total.d} 和 ${total.m - total.w - total.d} 敗 / ${total.m} 場 |`,
    `| AI 守中繼點平均 | ${(total.hold / Math.max(1, total.m)).toFixed(1)} 秒 |`,
    `| 對手主營剩餘平均 | ${Math.round(total.opp / Math.max(1, total.m))} |`,
    `| 估算總費用 | US$${total.cost.toFixed(4)} |`,
    '',
    '| 組合 | 對手 | AI 方 | 勝/和/敗 | AI 主營剩 | 對手主營剩 | AI 守點秒 | 對手守點秒 | AI 陣亡/場 | 決策 | 格式錯 | 錯誤 | 平均延遲 | 思考 tokens | 費用 | 重算一致 |',
    '|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|',
    ...combos.map(
      (c) =>
        `| ${c.name} | ${c.opponent.toUpperCase()} | ${ZH[c.aiSide]} | ${c.aiWins}/${c.draws}/${c.losses} | ${c.aiHqEndAvg} | ${c.oppHqEndAvg} | ${c.aiRelayHoldAvg} | ${c.oppRelayHoldAvg} | ${c.aiUnitsLostAvg} | ${c.decisions} | ${c.invalid} | ${c.errors} | ${(c.avgLatencyMs / 1000).toFixed(1)}s | ${c.thoughtTokens} | ${c.cost == null ? '-' : `US$${c.cost.toFixed(4)}`} | ${c.reproducedAll ? '是' : '否'} |`
    ),
    '',
    '注意：文字戰報模式的資訊比純視覺清楚，成績不可直接與 V3.3.x 純視覺版比較。',
    '',
  ].join('\n');
  await fs.writeFile(path.join(outDir, 'matrix-summary.md'), md);
  await fs.writeFile(path.join(outDir, 'matrix.json'), JSON.stringify({ version: BOT_VERSION, options: { ...o }, combos }, null, 2));
  return { outDir, combos, total };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const o = parseMatrixArgs(process.argv.slice(2));
  const { outDir } = await runMatrix(o);
  console.log(`[matrix] 完成：${path.join(outDir, 'matrix-summary.md')}`);
}
