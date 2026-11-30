# 測試組合總表（2026-11-30T01-29-43）

| 項目 | 內容 |
|---|---|
| AI | gemini-4-hydrogen |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md（預設） |
| 地圖 | taiji |
| 組合 | 對手 PC1、PC2 × AI 在 藍方、紅方，每組 3 場 |
| 總計 | 12 場完成（AI 勝 11），0 場失敗 |
| tick | 50ms（正常速度） |
| 估算費用合計 | US$4.737（依 token 與牌價估算，實際以 Google 帳單為準） |

## 勝負與評分

| 組合 | 對手 | AI 方 | 完成/失敗 | AI 勝-負-和 | AI 勝率 | AI 平均評分 | 對手平均評分 | 紀錄 |
|---|---|---|---|---|---:|---:|---:|---|
| taiji-pc1-aiblue | PC1 | 藍 | 3/0 | 3-0-0 | 100% | 63.7 | 17.7 | [series-summary](taiji-pc1-aiblue/series-summary.md) |
| taiji-pc1-aired | PC1 | 紅 | 3/0 | 3-0-0 | 100% | 68.0 | 29.7 | [series-summary](taiji-pc1-aired/series-summary.md) |
| taiji-pc2-aiblue | PC2 | 藍 | 3/0 | 2-1-0 | 67% | 54.0 | 43.0 | [series-summary](taiji-pc2-aiblue/series-summary.md) |
| taiji-pc2-aired | PC2 | 紅 | 3/0 | 3-0-0 | 100% | 60.0 | 13.7 | [series-summary](taiji-pc2-aired/series-summary.md) |

## 中繼點與主營（場均）

| 組合 | AI 主營期末 | 對手主營期末 | AI 被中繼打擊傷害 | AI 持有中繼點 | 對手持有中繼點 | AI 機動單位陣亡 |
|---|---:|---:|---:|---:|---:|---:|
| taiji-pc1-aiblue | 2200 | 660 | 200 | 171.3s | 19.8s | 0.0 |
| taiji-pc1-aired | 1488 | 240 | 1520 | 225.7s | 150.8s | 0.0 |
| taiji-pc2-aiblue | 1217 | 980 | 1300 | 141.8s | 127.8s | 1.0 |
| taiji-pc2-aired | 2400 | 1160 | 0 | 123.4s | 0.0s | 0.0 |

## AI 執行穩定度（場均／合計）

| 組合 | 場均決策次數 | 平均延遲 | 場均思考 token | 格式不合法（合計） | 錯誤（合計） | 違規收到 JSON（合計） | 估算費用（合計） |
|---|---:|---:|---:|---:|---:|---:|---:|
| taiji-pc1-aiblue | 10.3 | 18698ms | 30140 | 0 | 0 | 0 | US$1.167 |
| taiji-pc1-aired | 10.3 | 19555ms | 32523 | 0 | 0 | 0 | US$1.217 |
| taiji-pc2-aiblue | 9.7 | 20099ms | 31301 | 0 | 0 | 0 | US$1.156 |
| taiji-pc2-aired | 10.7 | 18790ms | 30731 | 0 | 0 | 0 | US$1.197 |

「AI 持有中繼點」為場均持有秒數；太極地圖有兩個中繼點，兩個都持有時秒數會重複計算。
