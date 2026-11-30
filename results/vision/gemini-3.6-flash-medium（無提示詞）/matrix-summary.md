# 測試組合總表（2026-11-29T18-51-54）

| 項目 | 內容 |
|---|---|
| AI | gemini:gemini-3.5-flash |
| 戰術提示詞 | 無（只有規則書） |
| 地圖 | taiji |
| 組合 | 對手 PC1、PC2 × AI 在 藍方、紅方，每組 3 場 |
| 總計 | 12 場完成（AI 勝 1），0 場失敗 |
| tick | 50ms（正常速度） |

## 勝負與評分

| 組合 | 對手 | AI 方 | 完成/失敗 | AI 勝-負-和 | AI 勝率 | AI 平均評分 | 對手平均評分 | 紀錄 |
|---|---|---|---|---|---:|---:|---:|---|
| taiji-pc1-aiblue | PC1 | 藍 | 3/0 | 0-3-0 | 0% | 24.0 | 75.0 | [series-summary](taiji-pc1-aiblue/series-summary.md) |
| taiji-pc1-aired | PC1 | 紅 | 3/0 | 0-3-0 | 0% | 25.3 | 72.7 | [series-summary](taiji-pc1-aired/series-summary.md) |
| taiji-pc2-aiblue | PC2 | 藍 | 3/0 | 1-2-0 | 33% | 50.7 | 56.7 | [series-summary](taiji-pc2-aiblue/series-summary.md) |
| taiji-pc2-aired | PC2 | 紅 | 3/0 | 0-3-0 | 0% | 18.3 | 73.7 | [series-summary](taiji-pc2-aired/series-summary.md) |

## 中繼點與主營（場均）

| 組合 | AI 主營期末 | 對手主營期末 | AI 被中繼打擊傷害 | AI 持有中繼點 | 對手持有中繼點 | AI 機動單位陣亡 |
|---|---:|---:|---:|---:|---:|---:|
| taiji-pc1-aiblue | 0 | 1944 | 2400 | 46.9s | 232.4s | 1.7 |
| taiji-pc1-aired | 0 | 1840 | 2400 | 53.8s | 232.8s | 0.3 |
| taiji-pc2-aiblue | 840 | 1540 | 1560 | 84.8s | 156.4s | 1.0 |
| taiji-pc2-aired | 0 | 2320 | 2400 | 6.5s | 232.2s | 0.7 |

## AI 執行穩定度（場均／合計）

| 組合 | 場均決策次數 | 平均延遲 | 格式不合法（合計） | 錯誤（合計） | 違規收到 JSON（合計） |
|---|---:|---:|---:|---:|---:|
| taiji-pc1-aiblue | 10.0 | 10765ms | 0 | 0 | 0 |
| taiji-pc1-aired | 11.0 | 9707ms | 0 | 0 | 0 |
| taiji-pc2-aiblue | 17.7 | 8867ms | 0 | 0 | 0 |
| taiji-pc2-aired | 10.3 | 8915ms | 0 | 0 | 0 |

「AI 持有中繼點」為場均持有秒數；太極地圖有兩個中繼點，兩個都持有時秒數會重複計算。
