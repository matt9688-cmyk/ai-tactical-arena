# V3.3.2_BOT — 文字戰報＋同步回合（模式 C）使用說明

| 項目 | 內容 |
|---|---|
| 版本 | V3.3.2_BOT-r1（2026-11-30） |
| 來源 | V3.3.2（引擎來自 V3.0 `v3/src`，與 V3.3.2 實際使用的引擎逐位元相同） |
| 依賴 | 只需 Node.js 22 以上，**不需要 `npm install`**（不畫圖，零依賴，可以直接放在雲端硬碟執行） |
| 與純視覺版的關係 | 獨立資料夾、獨立引擎副本，不會影響 V3.3.x |

## 一鍵執行（Windows）

| 步驟 | 動作 |
|---|---|
| 1 | 只要設定一次金鑰（PowerShell）：`setx ANTHROPIC_API_KEY "<金鑰>"`、`setx GEMINI_API_KEY "<金鑰>"`，設完**重開**視窗 |
| 2 | 雙擊 `啟動BOT對戰.bat`（可以在桌面建立捷徑） |
| 3 | 依選單操作：1 自我測試｜2 mock 試跑｜3 Haiku 12 場｜4 Gemini 12 場｜5 AI 對 AI（藍紅對調各 3 場）｜6 桌面 AI 親自下場 |
| 4 | 紀錄寫在 `records\`，雲端硬碟會自動同步 |

建議把雲端硬碟上的這個資料夾設為「可離線使用」，避免寫紀錄時才下載檔案。

## 指令列

```powershell
# 自我測試（10 項）
node --test tests/bot.test.mjs

# 12 場矩陣（PC1/PC2 × 藍/紅 × 3）
node tools/run_bot_matrix.mjs --env "AI_PROVIDER=anthropic,AI_MODEL=claude-haiku-5-5,AI_EFFORT=medium,AGENT_NAME=claude-haiku-5-5"
node tools/run_bot_matrix.mjs --env "AI_PROVIDER=gemini,AI_MODEL=<Gemini 模型 ID>,AI_THINKING_LEVEL=medium,AGENT_NAME=<名稱>"

# AI 對 AI
node tools/run_bot_series.mjs --matches 3 --blue ai --red ai --blue-env "..." --red-env "..."
```

## 運作方式

| 項目 | 說明 |
|---|---|
| 回合 | 每 10 秒（遊戲時間）暫停，雙方同時收到戰報、同時回答；雙方都回答（或逾時）後才繼續 |
| 戰報內容 | 己方每個單位的血量、位置、目標、狀態（移動／交戰／佔領中／撤退／待命／陣亡）、近 10 秒受幾個單位攻擊、承傷、輸出、擊殺；視野內敵軍；中繼點；橋樑；天候；事件 |
| 迷霧 | 與 PC Bot 相同：只列出已探開格子內的敵軍；迷霧中的攻擊者只給數量；敵方主營在迷霧中只給 25% 區間 |
| PC Bot | 行為與線上伺服器完全相同（Lv1 每 12 秒、Lv2 每 8 秒決策），不受暫停影響 |
| 鎖定 | 引擎規則不變（交戰 10 秒、平時 3 秒）。鎖定中送出的指令會在解鎖瞬間生效 |
| 種子 | 第 i 場 = `--seed` + i − 1（預設 20261201）；矩陣各組用同一組種子，同設定可完全重現 |
| 回放 | 每場的 `replay.json` 可以用原本的 `GameEngineV31` 重算，每場都會自動檢查「重算一致」 |
| 費用 | 依 token 用量估算；不在預設價格表中的模型（例如 Gemini Flash）請用 `AI_PRICE_INPUT`／`AI_PRICE_OUTPUT`／`AI_PRICE_CACHED` 填入 |

## 每場紀錄

| 檔案 | 內容 |
|---|---|
| `match.md` | 對戰設定、結果、主營傷害來源（回放重算）、AI 統計、每回合「戰報 → 指令」對照表 |
| `match.json` | 上述內容的機器可讀版 |
| `replay.json` | 回放 |
| `decisions-<方>.jsonl` | 每回合完整戰報、送給模型的提示詞、模型原始回覆、token、費用 |
| `external\` | 只在 external 模式：每回合的 `.report.md` 與 `.cmd.json` |

## 桌面 AI 親自下場（external）

| 步驟 | 說明 |
|---|---|
| 1 | 執行選項 6，或 `--blue external` |
| 2 | 程式寫出 `records\...\match-01\external\RULES.md` 與 `blue-prematch.report.md`，然後暫停等待 |
| 3 | 桌面 AI 讀 `.report.md`，把 JSON 指令存成同名的 `.cmd.json`（例如 `blue-001.cmd.json`） |
| 4 | 程式讀到指令後繼續，10 秒後寫出下一份戰報；每回合最多等 `--external-timeout` 秒（預設 600） |

一場約 24 回合；在對話裡操作會很慢，適合先試 1 場。
