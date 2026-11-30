# Claude Haiku 5.5 挑戰 Bot 執行手冊（對照 matrix-strategy）

| 項目 | 內容 |
|---|---|
| 版本 | V3.3.3（2026-11-30） |
| 執行者 | Gemini 4 Neon（Antigravity，本機）；或 GitHub Actions（見第 5 節） |
| 模型 | `claude-haiku-5-5`（Claude API 模型 ID） |
| 投入程度 | `AI_EFFORT=medium`（送出 `output_config.effort: "medium"`；Haiku 5.5 的預設值本來就是 medium，明確設定是為了留紀錄） |
| 模式 | 純視覺（只看圖）＋ 戰術提示詞 `AI_STRATEGY_PROMPT.md`（sha `112f1ebfa568`），地圖 `taiji` |
| 場次 | PC1／PC2 × 藍／紅 × 各 3 場 ＝ **12 場**（與 V3.3.1 `matrix-strategy` 同一組設定） |
| 預估時間 | 約 40–60 分鐘（依序執行） |
| 預估費用 | 約 US$0.2–0.5（見第 4 節），建議在 Console 設 US$5 上限 |

---

## 0. 前置

| 步驟 | 指令 / 動作 | 通過條件 |
|---|---|---|
| 0-1 | 把 Drive `V3.3.3/` 的檔案覆蓋到 `v33/` | — |
| 0-2 | `node --test v33/tests/v33.test.mjs` | **31/31** |
| 0-3 | 在 Claude Console（platform.claude.com）建立 API 金鑰，並在 Limits 設定月花費上限 | 已設定 |
| 0-4 | 設定環境變數（PowerShell，只放在這個視窗，不要寫進檔案）：<br>`$env:ANTHROPIC_API_KEY="<金鑰>"`<br>`$env:AI_TIMEOUT_MS="45000"` | — |

---

## 1. 試跑 1 場

```powershell
$A = "node v33/agents/vision_agent.mjs"
node v33/tools/run_series.mjs --matches 1 --map taiji --blue $A --red pc2 `
  --blue-env "AI_PROVIDER=anthropic,AI_MODEL=claude-haiku-5-5,AI_EFFORT=medium,AGENT_NAME=claude-haiku-5-5" `
  --out v33/records/haiku-smoke
```

在 `match-01/match.md` 的「AI 統計」表檢查：

| 檢查項目 | 通過條件 | 不通過時 |
|---|---|---|
| 錯誤 | 0 | 看 `agent-blue.jsonl` 的 `error` 欄位 |
| HTTP 400 | 無 | 先改 `AI_ANTHROPIC_VERSION=2023-06-01` 再試；仍失敗就回報錯誤訊息 |
| 違規收到 JSON | 0 | 停止，回報 |
| 思考強度 | 顯示 `effort:medium` | 確認 `AI_EFFORT` |
| 快取 | 第 2 次呼叫起「快取」欄有數字 | 規則書＋提示詞若少於 512 tokens 不會快取（屬正常） |
| `stopReason` | 不是 `max_tokens` | 是的話加 `AI_MAX_TOKENS=16000` |
| 平均延遲 | 建議 < 15 秒 | 超過就回報 |
| 估算費用 | 有金額 | 顯示 `-` 代表模型 ID 拼錯 |

---

## 2. 正式 12 場

```powershell
node v33/tools/run_matrix.mjs --map taiji --opponents pc1,pc2 --sides blue,red --matches 3 `
  --env "AI_PROVIDER=anthropic,AI_MODEL=claude-haiku-5-5,AI_EFFORT=medium,AGENT_NAME=claude-haiku-5-5" `
  --out v33/records/matrix-haiku55-medium
```

完成後把整個 `matrix-haiku55-medium/` 上傳到 Drive `V3.3.3/records/`。

---

## 3. 比較表（填 `matrix-summary.md` 的數字）

| 指標 | gemini-3.5-flash（V3.3.1 matrix-strategy） | claude-haiku-5-5（medium） |
|---|---:|---:|
| AI 勝場 / 12 | 5 | |
| AI 守中繼點平均秒數 | 156 | |
| 對手主營剩餘血量平均 | 872 | |
| 平均延遲（秒） | ~9.3 | |
| 每場決策次數 | ~13 | |
| 違規 | 0 | |
| 總費用 | 未記錄（V3.3.2 前未計思考 token） | |

**公平性注意**：V3.3.1 的紀錄顯示模型是 `gemini-3.5-flash`，而且那一版還沒有記錄思考強度的欄位（V3.3.2 才加），所以無法從紀錄確認是 medium。若要嚴格比較，請用 V3.3.3 以相同設定重跑 Gemini 一次：

```powershell
$env:GEMINI_API_KEY="<金鑰>"
node v33/tools/run_matrix.mjs --map taiji --opponents pc1,pc2 --sides blue,red --matches 3 `
  --env "AI_PROVIDER=gemini,AI_MODEL=<Gemini Flash 的 API 模型 ID>,AI_THINKING_LEVEL=medium,AGENT_NAME=gemini-flash-medium" `
  --out v33/records/matrix-geminiflash-medium
```

統計提醒：12 場只能看出大差距。5/12 vs 1/12 的 Fisher 檢定 p≈0.15，差距在 3 場以內不要下結論；守點秒數和對手主營血量比勝場敏感。

---

## 4. 費用估算（官方定價，2026-11-30）

| 項目 | 單價（USD / 1M tokens） |
|---|---:|
| 輸入（提示 ≤100K） | 0.10 |
| 快取寫入（5 分鐘） | 0.125 |
| 快取讀取 | 0.01 |
| 輸出（含思考） | 0.50 |

| 假設（每次決策） | 數值 |
|---|---:|
| 未快取輸入（816×480 圖 ≈ 520 + 戰況文字） | ~1,500 |
| 快取讀取（規則書＋提示詞） | ~4,000 |
| 輸出＋思考（medium） | 1,000–4,000 |
| 單次費用 | US$0.0007–0.0022 |
| 每場（~13 次） | US$0.01–0.03 |
| **12 場** | **約 US$0.1–0.35**（含試跑與重試，抓 US$0.5） |

---

## 5. 改用 GitHub Actions（選用）

| 項目 | 說明 |
|---|---|
| Secret | `AI_API_KEY` ＝ Claude API 金鑰 |
| 輸入 | provider `anthropic`、model `claude-haiku-5-5`、effort `medium`、map `taiji` |
| 限制 | 每次只能跑一個 PC 等級、AI 固定藍方、最多 5 場，**湊不出 12 場矩陣**；正式比較請用第 2 節本機指令 |
