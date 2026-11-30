# 測試組合總表（2026-11-29T17-59-14）

| 項目 | 內容 |
|---|---|
| AI | gemini:gemini-3.5-flash |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md（預設） |
| 地圖 | taiji |
| 組合 | 對手 PC1、PC2 × AI 在 藍方、紅方，每組 3 場 |
| 總計 | 12 場完成（AI 勝 5），0 場失敗 |
| tick | 50ms（正常速度） |

## 勝負與評分

| 組合 | 對手 | AI 方 | 完成/失敗 | AI 勝-負-和 | AI 勝率 | AI 平均評分 | 對手平均評分 | 紀錄 |
|---|---|---|---|---|---:|---:|---:|---|
| taiji-pc1-aiblue | PC1 | 藍 | 3/0 | 1-2-0 | 33% | 41.7 | 61.3 | [series-summary](taiji-pc1-aiblue/series-summary.md) |
| taiji-pc1-aired | PC1 | 紅 | 3/0 | 1-2-0 | 33% | 57.0 | 58.7 | [series-summary](taiji-pc1-aired/series-summary.md) |
| taiji-pc2-aiblue | PC2 | 藍 | 3/0 | 1-2-0 | 33% | 47.7 | 65.7 | [series-summary](taiji-pc2-aiblue/series-summary.md) |
| taiji-pc2-aired | PC2 | 紅 | 3/0 | 2-1-0 | 67% | 71.3 | 58.7 | [series-summary](taiji-pc2-aired/series-summary.md) |

## 中繼點與主營（場均）

| 組合 | AI 主營期末 | 對手主營期末 | AI 被中繼打擊傷害 | AI 持有中繼點 | 對手持有中繼點 | AI 機動單位陣亡 |
|---|---:|---:|---:|---:|---:|---:|
| taiji-pc1-aiblue | 460 | 1251 | 1940 | 124.5s | 188.6s | 1.0 |
| taiji-pc1-aired | 578 | 658 | 1760 | 185.9s | 174.2s | 1.0 |
| taiji-pc2-aiblue | 419 | 1120 | 1980 | 126.6s | 194.4s | 2.0 |
| taiji-pc2-aired | 600 | 460 | 1280 | 187.6s | 125.1s | 2.7 |

## AI 執行穩定度（場均／合計）

| 組合 | 場均決策次數 | 平均延遲 | 格式不合法（合計） | 錯誤（合計） | 違規收到 JSON（合計） |
|---|---:|---:|---:|---:|---:|
| taiji-pc1-aiblue | 12.7 | 9310ms | 0 | 0 | 0 |
| taiji-pc1-aired | 12.3 | 9687ms | 0 | 0 | 0 |
| taiji-pc2-aiblue | 13.3 | 9382ms | 0 | 0 | 0 |
| taiji-pc2-aired | 15.3 | 8822ms | 0 | 0 | 0 |

「AI 持有中繼點」為場均持有秒數；太極地圖有兩個中繼點，兩個都持有時秒數會重複計算。
