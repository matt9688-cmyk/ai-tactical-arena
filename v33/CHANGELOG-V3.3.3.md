# CHANGELOG V3.3.3（2026-11-30）

| 項目 | 內容 |
|---|---|
| 基準版本 | V3.3.2 |
| 目的 | 讓 Claude Haiku 5.5 以「投入：中」參加與 V3.3.1 `matrix-strategy` 相同的 12 場測試，並正確記錄費用 |
| 測試 | `node --test v33/tests/v33.test.mjs` → **31/31 通過**（新增 V333×3） |
| 差異檔 | `V3.3.2-to-V3.3.3.patch` |

## 變更明細

| # | 檔案 | 變更 | 原因 |
|---|---|---|---|
| 1 | `agents/vision_agent.mjs` | 新增 `AI_EFFORT` → `output_config.effort` | Claude 的「投入程度」參數（官方文件 build-with-claude/effort） |
| 2 | 同上 | `max_tokens` 1024 → 8000（`AI_MAX_TOKENS` 可調） | Haiku 5.5 思考預設開啟，且思考算在 `max_tokens` 內；1024 容易被截斷 |
| 3 | 同上 | 系統提示改為陣列並加 `cache_control: ephemeral`（`AI_PROMPT_CACHE=off` 可關） | 每次決策只換圖，規則書＋提示詞可命中快取；Haiku 5.5 最小可快取長度 512 tokens |
| 4 | 同上 | `parseAnthropicUsage`：總輸入＝`input_tokens`＋快取讀＋快取寫；輸出已含思考 | 舊版漏算快取寫入 token |
| 5 | 同上 | `estimateCostUsd` 支援快取寫入價（`cacheWrite`，`AI_PRICE_CACHE_WRITE` 可覆寫） | Claude 快取寫入是 1.25 倍輸入價 |
| 6 | 同上 | 價格預設新增 `claude-haiku-5-5`（0.10 / 0.50 / 快取讀 0.01 / 寫 0.125）、`claude-sonnet-5-5` | 官方定價頁，2026-11-30 |
| 7 | 同上 | `anthropic-version` 預設 `2026-10-21`（`AI_ANTHROPIC_VERSION` 可改回 `2023-06-01`） | 依官方 effort 文件範例 |
| 8 | 同上 | 紀錄新增 `effort`、`promptCache`、`cacheWriteTokens`、`stopReason`；報表「思考強度」欄顯示 `effort:medium` | 可追溯、可比較 |
| 9 | `ci/ai-vs-bot.yml` | 新增 `effort` 輸入 → `AI_EFFORT` | GitHub Actions 也能指定投入程度 |
| 10 | `tests/v33.test.mjs` | V333-1 請求格式、V333-2 費用計算、V333-3 假 Claude 端點完整打一場 PC2 | 沒有真實金鑰也能驗證整條流程 |
| 11 | `HAIKU_RUNBOOK.md` | 新增 | 12 場執行步驟、比較表、費用估算 |
| 12 | `package.json` | version 3.3.3 | — |

## 不變的部分

| 項目 | 說明 |
|---|---|
| Gemini / OpenAI 用戶端 | 行為不變（V332 測試全數通過） |
| 防作弊 | 仍是純視覺，收到任何狀態 JSON 即退出（exit 3） |
| 金鑰 | 只從環境變數讀取，只放在 `x-api-key` 標頭，不進網址、不進紀錄 |

## 檔案指紋（sha256 前 12 碼）

| 檔案 | sha |
|---|---|
| agents/vision_agent.mjs | 1debbfd09073 |
| tests/v33.test.mjs | a1286976344c |
| ci/ai-vs-bot.yml | 76faf4ef8aed |
| HAIKU_RUNBOOK.md | 3612c7c7977c |
| package.json | 6482536cf2be |
| AI_STRATEGY_PROMPT.md（未改） | 112f1ebfa568 |
