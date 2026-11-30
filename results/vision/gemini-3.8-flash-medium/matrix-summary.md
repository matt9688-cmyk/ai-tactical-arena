# 測試組合總表（2026-11-30T00-29-12）

| 項目 | 內容 |
|---|---|
| AI | gemini-3.8-flash |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md（預設） |
| 地圖 | taiji |
| 組合 | 對手 PC1、PC2 × AI 在 藍方、紅方，每組 3 場 |
| 總計 | 12 場完成（AI 勝 6），0 場失敗 |
| tick | 50ms（正常速度） |
| 估算費用合計 | - |

## 勝負與評分

| 組合 | 對手 | AI 方 | 完成/失敗 | AI 勝-負-和 | AI 勝率 | AI 平均評分 | 對手平均評分 | 紀錄 |
|---|---|---|---|---|---:|---:|---:|---|
| taiji-pc1-aiblue | PC1 | 藍 | 3/0 | 1-2-0 | 33% | 55.0 | 60.3 | [series-summary](taiji-pc1-aiblue/series-summary.md) |
| taiji-pc1-aired | PC1 | 紅 | 3/0 | 3-0-0 | 100% | 72.0 | 52.3 | [series-summary](taiji-pc1-aired/series-summary.md) |
| taiji-pc2-aiblue | PC2 | 藍 | 3/0 | 1-2-0 | 33% | 43.3 | 76.7 | [series-summary](taiji-pc2-aiblue/series-summary.md) |
| taiji-pc2-aired | PC2 | 紅 | 3/0 | 1-2-0 | 33% | 66.3 | 66.3 | [series-summary](taiji-pc2-aired/series-summary.md) |

## 中繼點與主營（場均）

| 組合 | AI 主營期末 | 對手主營期末 | AI 被中繼打擊傷害 | AI 持有中繼點 | 對手持有中繼點 | AI 機動單位陣亡 |
|---|---:|---:|---:|---:|---:|---:|
| taiji-pc1-aiblue | 373 | 457 | 2420 | 208.0s | 240.3s | 0.3 |
| taiji-pc1-aired | 497 | 151 | 2280 | 225.8s | 226.2s | 2.7 |
| taiji-pc2-aiblue | 445 | 1020 | 1760 | 136.3s | 171.8s | 4.0 |
| taiji-pc2-aired | 185 | 400 | 2160 | 195.6s | 211.4s | 2.0 |

## AI 執行穩定度（場均／合計）

| 組合 | 場均決策次數 | 平均延遲 | 場均思考 token | 格式不合法（合計） | 錯誤（合計） | 違規收到 JSON（合計） | 估算費用（合計） |
|---|---:|---:|---:|---:|---:|---:|---:|
| taiji-pc1-aiblue | 11.7 | 15526ms | 13521 | 0 | 0 | 0 | - |
| taiji-pc1-aired | 12.3 | 15926ms | 12453 | 1 | 1 | 0 | - |
| taiji-pc2-aiblue | 10.0 | 15736ms | 10269 | 0 | 0 | 0 | - |
| taiji-pc2-aired | 10.7 | 16266ms | 12288 | 0 | 0 | 0 | - |

「AI 持有中繼點」為場均持有秒數；太極地圖有兩個中繼點，兩個都持有時秒數會重複計算。
