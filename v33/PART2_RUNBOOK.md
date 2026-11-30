# 第二部分執行手冊：Gemini 4 Hydrogen vs Gemini 4 Neon

| 項目 | 內容 |
|---|---|
| 版本 | V3.3.2（2026-11-30） |
| 執行者 | Gemini 4 Neon（Antigravity，本機） |
| 對戰模型 | `gemini-4-hydrogen`、`gemini-4-neon`（Gemini API 模型 ID） |
| 模式 | 純視覺（只看圖）＋ 戰術提示詞 `AI_STRATEGY_PROMPT.md`，地圖 `taiji`（100 對 100、對稱） |
| 場次 | ① 各模型挑戰 PC2：每個模型 6 場（藍紅各 3）② AI 對 AI：6 場（藍紅對調各 3） |
| 預估時間 | 約 1 小時 45 分鐘（依序執行，不要平行） |
| 預估費用 | US$15–45（見第 5 節），上限建議 US$50 |

---

## 0. 前置

| 步驟 | 指令 / 動作 | 通過條件 |
|---|---|---|
| 0-1 | 把 Drive `V3.3.2/` 的檔案覆蓋到 `v33/`（不需要重新 `npm install`） | — |
| 0-2 | `node --test v33/tests/v33.test.mjs` | **28/28** |
| 0-3 | 在 Google AI Studio / Cloud Billing 設定預算提醒（建議 US$50） | 已設定 |
| 0-4 | 設定環境變數（PowerShell）：<br>`$env:AI_PROVIDER="gemini"`<br>`$env:GEMINI_API_KEY="<金鑰>"`<br>`$env:AI_TIMEOUT_MS="45000"`<br>`$env:AI_THINKING_LEVEL="low"` | — |

**關於 `AI_THINKING_LEVEL`**：雙方必須用同一個設定，比較才公平。建議 `low`，原因是即時戰鬥中思考越久，指令就越晚生效，而且思考 token 按輸出計費。若 API 回 HTTP 400 不接受這個值，請改用文件上的正確值；如果模型不支援，就移除這個變數（雙方都要移除），並在報告中註明。

---

## 1. 試跑（每個模型 1 場，確認設定）

```powershell
$A = "node v33/agents/vision_agent.mjs"
node v33/tools/run_series.mjs --matches 1 --map taiji --blue $A --red pc2 `
  --blue-env "AI_MODEL=gemini-4-hydrogen,AGENT_NAME=gemini-4-hydrogen" --out v33/records/part2-smoke-hydrogen
node v33/tools/run_series.mjs --matches 1 --map taiji --blue $A --red pc2 `
  --blue-env "AI_MODEL=gemini-4-neon,AGENT_NAME=gemini-4-neon" --out v33/records/part2-smoke-neon
```

在 `match-01/match.md` 的「AI 統計」表檢查：

| 檢查項目 | 通過條件 | 不通過時 |
|---|---|---|
| 錯誤 | 0 | 看 `agent-blue.jsonl` 的 `error` 欄位（模型 ID、金鑰、思考強度的參數值） |
| 違規收到 JSON | 0 | 停止，回報 |
| 思考強度 | 顯示 `low` | 確認環境變數 |
| 思考 token | 有數字（不是 0） | 若一直是 0，可能代表模型沒回報；照常進行，報告中註明 |
| 平均延遲 | 建議 < 15 秒 | 超過就回報，先不要進行第 2 步 |
| 估算費用 | 有金額 | 若顯示 `-`，請檢查模型 ID 是否完全等於 `gemini-4-hydrogen` / `gemini-4-neon` |

---

## 2. 挑戰 PC2（每個模型 6 場）

```powershell
node v33/tools/run_matrix.mjs --map taiji --opponents pc2 --sides blue,red --matches 3 `
  --env "AI_MODEL=gemini-4-hydrogen,AGENT_NAME=gemini-4-hydrogen" --out v33/records/part2-bot-hydrogen
node v33/tools/run_matrix.mjs --map taiji --opponents pc2 --sides blue,red --matches 3 `
  --env "AI_MODEL=gemini-4-neon,AGENT_NAME=gemini-4-neon" --out v33/records/part2-bot-neon
```

選 PC2 的原因：上一輪 PC1 和 PC2 強度差不多，而且 V3.3.1 有 `gemini-3.5-flash` 對 PC2 的紀錄（有提示詞：6 場 3 勝），可以直接比較。

---

## 3. AI 對 AI（6 場，藍紅對調）

```powershell
$A = "node v33/agents/vision_agent.mjs"
# Hydrogen 藍、Neon 紅
node v33/tools/run_series.mjs --matches 3 --map taiji --blue $A --red $A `
  --blue-env "AI_MODEL=gemini-4-hydrogen,AGENT_NAME=gemini-4-hydrogen" `
  --red-env  "AI_MODEL=gemini-4-neon,AGENT_NAME=gemini-4-neon" --out v33/records/part2-aivai-hydrogen-blue
# Neon 藍、Hydrogen 紅
node v33/tools/run_series.mjs --matches 3 --map taiji --blue $A --red $A `
  --blue-env "AI_MODEL=gemini-4-neon,AGENT_NAME=gemini-4-neon" `
  --red-env  "AI_MODEL=gemini-4-hydrogen,AGENT_NAME=gemini-4-hydrogen" --out v33/records/part2-aivai-neon-blue
```

兩方共用同一把 `GEMINI_API_KEY` 即可（模型用 `--blue-env` / `--red-env` 分開指定）。

---

## 4. 回報格式

請把以下 6 份總表與這份彙整一起放到 Drive `V3.3.2/records/`：

| 來源 | 檔案 |
|---|---|
| 試跑 | `part2-smoke-*/series-summary.md` |
| 挑戰 PC2 | `part2-bot-*/matrix-summary.md` |
| AI 對 AI | `part2-aivai-*/series-summary.md` |

彙整表：

| 指標 | Hydrogen | Neon |
|---|---:|---:|
| 對 PC2：勝-負-和（6 場） | | |
| 對 PC2：平均評分 | | |
| 對 PC2：持有中繼點（場均秒數） | | |
| AI 對 AI：勝場（6 場，含藍／紅分開） | | |
| AI 對 AI：平均評分 | | |
| 平均延遲 | | |
| 場均思考 token | | |
| 估算費用合計（13 場） | | |
| Google 帳單實際費用（隔天查） | | |

---

## 5. 費用估算（依 V3.3.1 實測資料推估）

**實測基準**（`gemini-3.5-flash`，24 場）：每次呼叫約 5,760 個輸入 token（規則書＋圖片），加上戰術提示詞約 6,900；可見輸出約 400；240 秒一場約 18 次決策＋1 次開局。**這批紀錄沒有記錄思考 token**（V3.3.2 才補上），所以思考量只能用假設的範圍。

**牌價**（USD / 1M tokens，Standard，2026-11；思考 token 按輸出計費）：

| 模型 | 輸入 | 輸出（含思考） | 快取輸入 |
|---|---:|---:|---:|
| gemini-4-hydrogen | 1.50 | 7.50 | 0.075 |
| gemini-4-neon | 3.00 | 15.00 | 0.15 |

**每場（一方 AI、240 秒）估算：**

| 每次呼叫的思考 token | Hydrogen / 場 | Neon / 場 |
|---|---:|---:|
| 約 500（low） | US$0.32–0.43 | US$0.65–0.85 |
| 約 2,000（medium） | US$0.54–0.71 | US$1.08–1.42 |
| 約 6,000（high） | US$1.11–1.46 | US$2.22–2.92 |

（範圍＝每場 19–25 次呼叫；思考越少、回應越快，決策次數會越多）

**整個第二部分**（每個模型 1 場試跑＋6 場挑戰 PC2＋6 場 AI 對 AI＝13 場）：

| 情境 | Hydrogen | Neon | 合計 |
|---|---:|---:|---:|
| low 思考 | 約 US$5 | 約 US$10 | **約 US$15** |
| high 思考 | 約 US$14 | 約 US$29 | **約 US$43** |

可能更便宜的因素：規則書是每次都相同的前綴，若命中隱性快取（implicit caching），這部分輸入只收約 5%。可能更貴的因素：模型預設的思考量比假設的高、或重跑失敗的場次。**實際費用以 Google 帳單為準**；V3.3.2 起每場紀錄都有估算值，可以和帳單對照。
