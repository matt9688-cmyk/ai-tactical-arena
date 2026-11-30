# 比賽紀錄索引（V3.3.2_BOT，模式 C）

產生時間：2026-11-30 17:50

## 正式

| 平台 | 模型 | 組 | AI 方 | 場數 | 勝 | 和 | 敗 | 備註 |
|---|---|---|---|---:|---:|---:|---:|---|
| Antigravity | gemini-3.8-flash | pc1-aiblue | 藍方 | 3 | 3 | 0 | 0 | 比賽中可看到終端機血量 |
| Antigravity | gemini-3.8-flash | pc1-aired | 紅方 | 3 | 3 | 0 | 0 | 比賽中可看到終端機血量 |
| Antigravity | gemini-3.8-flash | pc2-aiblue | 藍方 | 3 | 2 | 0 | 1 | 比賽中可看到終端機血量 |
| Antigravity | gemini-3.8-flash | pc2-aired | 紅方 | 3 | 3 | 0 | 0 |  |
| Antigravity | gemini-4-hydrogen | pc2-aiblue | 藍方 | 3 | 3 | 0 | 0 |  |
| Antigravity | gemini-4-hydrogen | pc2-aired | 紅方 | 3 | 3 | 0 | 0 |  |
| Claude 桌面 | claude-sonnet-5.5 | pc2-aiblue | 藍方 | 3 | 2 | 0 | 1 | 第 2 場開局沿用第 1 場配兵 |
| Claude 桌面 | claude-sonnet-5.5 | pc2-aired | 紅方 | 3 | 3 | 0 | 0 |  |

## 基準與試跑

| 分類 | 資料夾 | 平台 | 模型 | 說明 |
|---|---|---|---|---|
| 基準 | 00_基準\mock-matrix | - | mock | 固定戰術「全隊衝向非己方中繼點」，同種子基準線 |
| 試跑 | 01_試跑\mock-smoke | - | mock | 流程測試 1 場 |
| 試跑 | 01_試跑\claude-haiku-5.5-desktop-smoke | Claude 桌面 | claude-haiku-5.5 | PC2、AI 藍方、種子 20261201，1 場 |
| 試跑 | 01_試跑\gemini-3.8-flash-antigravity-smoke | Antigravity | gemini-3.8-flash | PC2、AI 藍方、種子 20261201，1 場（比賽中可看到終端機血量） |

## 各模型備註

- **gemini-3.8-flash**（Antigravity）：pc1-aiblue / pc1-aired / pc2-aiblue：比賽中可看到終端機顯示的敵方主營精確血量（r1 程式問題，影響小）；pc2-aired 已加 --quiet
- **gemini-4-hydrogen**（Antigravity）：--quiet
- **claude-sonnet-5.5**（Claude 桌面）：pc2-aiblue 第 2 場開局沿用第 1 場配兵（暫存檔問題；開局資訊每場相同，判定有效）

## 99_待確認

- ext-sonnet55

跨平台（Antigravity vs Claude 桌面）的結果只能當參考；同平台、同種子才可直接比較。
