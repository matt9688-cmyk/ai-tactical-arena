# AI 視覺戰術沙盤競技場（AI Tactical Arena）

> 封鎖遊戲內部數據，讓 AI **只能看截圖**（或只能讀迷霧內的文字戰報）來指揮部隊，比較不同模型的戰術判斷。
> 影片：〔上架後填入連結〕

| 項目 | 內容 |
|---|---|
| 純視覺模式 | `v33/`（V3.3.4）：伺服器把迷霧視角畫成 816×480 JPEG，AI 只看圖、只能調參數；收到任何狀態 JSON 即判違規 |
| 模式 C | `V3.3.2_BOT/`（r1.1）：每 10 秒暫停，提供迷霧內文字戰報，雙方同時下令；種子固定、可重現；零依賴 |
| 3D 復盤工作室 | `v33/studio3d/`：播放任何一場的回放（兩種模式都可以） |
| 引擎 | `v3/src/`：確定性模擬，所有回放都能重算驗證 |
| 結果 | [`docs/RESULTS.md`](docs/RESULTS.md)、`results/` |

---

## 快速開始

需要 [Node.js](https://nodejs.org) 22 以上。

```bash
git clone https://github.com/matt9688-cmyk/ai-tactical-arena.git
cd ai-tactical-arena
```

| 想做的事 | 指令 | 需要 |
|---|---|---|
| 不花錢試跑模式 C | `node V3.3.2_BOT/tools/run_bot_series.mjs --matches 1 --blue ai --red pc2 --blue-env "AI_PROVIDER=mock"` | 只要 Node.js |
| Windows 一鍵選單 | 雙擊 `V3.3.2_BOT/啟動BOT對戰.bat` | 同上 |
| 自我測試 | `node --test V3.3.2_BOT/tests/bot.test.mjs`、`node --test v33/tests/v33.test.mjs` | 純視覺需先 `cd v33 && npm install` |
| 看回放（3D） | `cd v33 && npm install && cd .. && node v33/server.mjs`，瀏覽器開 `http://localhost:8787/v33/studio3d/` | Node.js |
| 把模式 C 回放加進 3D 工作室 | `node V3.3.2_BOT/tools/import_to_studio.mjs --from V3.3.2_BOT/records --to v33/replays` | 同上 |

---

## 用你的模型測試

金鑰**只放在環境變數**，不要寫在指令列或檔案裡。

| 來源 | 設定 | 純視覺 | 模式 C |
|---|---|:-:|:-:|
| Gemini | `GEMINI_API_KEY`，`AI_PROVIDER=gemini`，可加 `AI_THINKING_LEVEL=medium` | ✅ | ✅ |
| Claude | `ANTHROPIC_API_KEY`，`AI_PROVIDER=anthropic`，可加 `AI_EFFORT=medium` | ✅ | ✅ |
| OpenAI | `OPENAI_API_KEY`，`AI_PROVIDER=openai` | ✅ | ✅ |
| **開源模型（Ollama）** | `AI_PROVIDER=ollama`，`AI_MODEL=<模型名>`（預設連 `http://localhost:11434`） | 需支援圖片的模型 | 任何文字模型 |
| **開源模型（OpenAI 相容：LM Studio、vLLM…）** | `AI_PROVIDER=openai`，`AI_BASE_URL=http://localhost:<port>`，`AI_MODEL=<模型名>` | 需支援圖片的模型 | 任何文字模型 |
| AI 代理（Claude 桌面、Antigravity…） | 模式 C 用 `--blue external`：程式寫出戰報檔，代理寫回指令檔 | — | ✅ |

**標準測試（12 場：PC1／PC2 × 藍／紅 × 3）**

```bash
# 純視覺
node v33/tools/run_matrix.mjs --env "AI_PROVIDER=ollama,AI_MODEL=<模型>,AGENT_NAME=<名稱>"
# 模式 C
node V3.3.2_BOT/tools/run_bot_matrix.mjs --env "AI_PROVIDER=ollama,AI_MODEL=<模型>,AGENT_NAME=<名稱>"
```

詳細說明：`v33/README.md`、`V3.3.2_BOT/README_BOT.md`。

---

## 目前結果（摘要）

純視覺（太極地圖，各 12 場，有戰術提示詞，API）：

| 模型 | 思考 | 勝場 | AI 主營剩餘 | 12 場費用 |
|---|---|---:|---:|---:|
| Gemini 3.6 Flash | 中 | 5 | 514 | 約 US$1.8 |
| Gemini 3.8 Flash | 中 | 6 | 375 | US$1.50 |
| Gemini 4 Hydrogen | 高 | 11 | 1,826 | US$4.74 |
| Gemini 4 Hydrogen | 中 | 11 | 1,619 | US$4.28 |

模式 C（對 PC2，6 場，同種子）：

| 模型 | 平台 | 勝場 | AI 主營 | 對手主營 |
|---|---|---:|---:|---:|
| Gemini 4 Hydrogen | Antigravity | 6 | 1,522 | 20 |
| Gemini 3.8 Flash | Antigravity | 5 | 1,142 | 144 |
| Claude Sonnet 5.5 | Claude 桌面 | 5 | 1,250 | 371 |
| mock（固定戰術基準） | — | 5 | 970 | 480 |

限制：每個模型 6–12 場，樣本小；跨平台只能參考。完整表格與注意事項見 [`docs/RESULTS.md`](docs/RESULTS.md)。

---

## 提交你的結果

歡迎提交任何模型（尤其開源模型）的測試結果：開 Issue 選「提交測試結果」，或發 PR 到 `results/community/<你的名稱>/`。請附上：

| 檔案 | 用途 |
|---|---|
| `series-summary.md` 或 `matrix-summary.md` | 摘要 |
| 每場的 `match.json`、`replay.json` | **任何人都能用引擎重算回放**，確認結果一致 |
| 模型、版本、思考設定、平台 | 寫在 Issue 或 PR 說明 |

詳見 [`CONTRIBUTING.md`](CONTRIBUTING.md)。

---

## 目錄

```
v2/vendor/       3D 工作室使用的 three.js
v3/              遊戲引擎、地圖、PC Bot、評分、V3 前端與 3D 元件
v33/             純視覺伺服器、vision_agent、測試、3D 工作室、回放（v33/replays）
V3.3.2_BOT/      模式 C：文字戰報、同步回合、text_agent、external 參賽者
docs/            結果分析、影片數據圖
results/         各模型的比賽摘要與紀錄
tools/           發布前檢查工具
```

## 授權

程式碼：MIT（`LICENSE`）。規則書、戰術提示詞、文件與圖表：CC BY 4.0（`LICENSE-docs.md`）。`v2/vendor/three.min.js` 依其原授權（MIT）。

---

### English summary

AI Tactical Arena tests how well AI models command units when they can **only see fog-of-war screenshots** (vision mode, `v33/`) or **only read a fog-filtered text report every 10 seconds** with the game paused (mode C, `V3.3.2_BOT/`). Every match is deterministic and ships a replay that anyone can re-simulate. Supports Gemini, Claude, OpenAI, **Ollama / any OpenAI-compatible local server**, and file-based external agents. Contributions of results for other models — especially open-source ones — are welcome.
