# 提交測試結果

| 步驟 | 說明 |
|---|---|
| 1 | 用標準設定跑：太極地圖、PC1／PC2 × 藍／紅 × 3 場（`run_matrix` 或 `run_bot_matrix` 預設值），使用 repo 內原本的規則書與戰術提示詞（紀錄會自動記下 sha） |
| 2 | 確認每場 `match.md` 顯示「回放重算一致：是」 |
| 3 | 開 Issue（「提交測試結果」表單），或發 PR 到 `results/community/<名稱>/` |

## PR 內容

| 要放 | 不要放 |
|---|---|
| `matrix-summary.md`／`series-summary.md`、`matrix.json` | API 金鑰、`.env` |
| 每場 `match.md`、`match.json`、`replay.json` | 純視覺的 `frames-*` 截圖（太大；需要時只放 1–2 張） |
| `decisions-*.jsonl` 或 `agent-*.jsonl`（選擇性） | 含個人路徑的檔案（請先執行 `node tools/scan_release.mjs .`） |

## 說明欄位

| 欄位 | 例子 |
|---|---|
| 模型與版本 | `qwen-xx-vl`、`llama-xx`… |
| 執行方式 | API／Ollama／OpenAI 相容伺服器／AI 代理（external） |
| 思考或推理設定 | 預設／medium／high |
| 硬體（開源模型） | GPU、量化方式 |
| 模式 | 純視覺 V3.3.4／模式 C r1.1 |

## 驗證

維護者會用引擎重算每一份 `replay.json`；勝方與 tick 數不一致的結果不會收錄。
