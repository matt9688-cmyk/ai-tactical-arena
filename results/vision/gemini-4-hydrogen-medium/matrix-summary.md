# 測試組合總表（2026-11-30T03-55-31）

| 項目 | 內容 |
|---|---|
| AI | gemini-4-hydrogen-medium |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md（預設） |
| 地圖 | taiji |
| 組合 | 對手 PC1、PC2 × AI 在 藍方、紅方，每組 3 場 |
| 總計 | 12 場完成（AI 勝 11），0 場失敗 |
| tick | 50ms（正常速度） |
| 估算費用合計 | US$4.276（依 token 與牌價估算，實際以 Google 帳單為準） |

## 勝負與評分

| 組合 | 對手 | AI 方 | 完成/失敗 | AI 勝-負-和 | AI 勝率 | AI 平均評分 | 對手平均評分 | 紀錄 |
|---|---|---|---|---|---:|---:|---:|---|
| taiji-pc1-aiblue | PC1 | 藍 | 3/0 | 3-0-0 | 100% | 62.3 | 23.3 | [series-summary](taiji-pc1-aiblue/series-summary.md) |
| taiji-pc1-aired | PC1 | 紅 | 3/0 | 2-1-0 | 67% | 67.7 | 41.3 | [series-summary](taiji-pc1-aired/series-summary.md) |
| taiji-pc2-aiblue | PC2 | 藍 | 3/0 | 3-0-0 | 100% | 72.0 | 21.7 | [series-summary](taiji-pc2-aiblue/series-summary.md) |
| taiji-pc2-aired | PC2 | 紅 | 3/0 | 3-0-0 | 100% | 84.0 | 29.7 | [series-summary](taiji-pc2-aired/series-summary.md) |

## 中繼點與主營（場均）

| 組合 | AI 主營期末 | 對手主營期末 | AI 被中繼打擊傷害 | AI 持有中繼點 | 對手持有中繼點 | AI 機動單位陣亡 |
|---|---:|---:|---:|---:|---:|---:|
| taiji-pc1-aiblue | 1893 | 880 | 760 | 150.8s | 75.3s | 0.0 |
| taiji-pc1-aired | 1069 | 374 | 1720 | 206.4s | 170.6s | 0.0 |
| taiji-pc2-aiblue | 1974 | 560 | 420 | 180.2s | 39.5s | 0.3 |
| taiji-pc2-aired | 1540 | 320 | 980 | 204.3s | 97.6s | 1.0 |

## AI 執行穩定度（場均／合計）

| 組合 | 場均決策次數 | 平均延遲 | 場均思考 token | 格式不合法（合計） | 錯誤（合計） | 違規收到 JSON（合計） | 估算費用（合計） |
|---|---:|---:|---:|---:|---:|---:|---:|
| taiji-pc1-aiblue | 13.7 | 12294ms | 20762 | 1 | 1 | 0 | US$1.073 |
| taiji-pc1-aired | 13.3 | 12779ms | 21717 | 0 | 0 | 0 | US$1.100 |
| taiji-pc2-aiblue | 13.3 | 12918ms | 20627 | 0 | 0 | 0 | US$1.068 |
| taiji-pc2-aired | 13.3 | 13087ms | 19876 | 0 | 0 | 0 | US$1.035 |

「AI 持有中繼點」為場均持有秒數；太極地圖有兩個中繼點，兩個都持有時秒數會重複計算。
