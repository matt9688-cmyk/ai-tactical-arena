# 第 3 場｜V3.3.2_BOT-r1｜模式 C 同步回合（文字戰報）

| 項目 | 內容 |
|---|---|
| 地圖 / 種子 | taiji / 20261203 |
| 預算 | 藍 100 vs 紅 100 |
| 藍方 | PC1（pc） |
| 紅方 | gemini-3.8-flash-antigravity（external） |
| 規則書 | BOT_RULES.md（sha 3e72272dfb8c） |
| 戰術提示詞 | BOT_STRATEGY_PROMPT.md（sha d7cea35ba983） |
| 戰報 | 每 10 秒，共 23 回合（bot-report-1，只含迷霧內資訊） |
| 結果 | **紅方**｜時間到｜依主營剩餘血量判定 (120 vs 2400) |
| 時長 | 240 秒（實際花費 409.2 秒） |
| 主營剩餘 | 藍 120 / 紅 2400 |
| 回放重算一致 | 是 |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 120 | 2280 | 38 次 / 2280 | 100% | 0 | 0 | 0s | 4 |
| 紅方 | 2400 → 2400 | 0 | 0 次 / 0 | 0% | 0 | 0 | 226.1s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 無 | 0 | 中立 |
| 陽眼中繼點（K7） | 紅方 @ 14s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 720 | 420 | 120 |
| 紅方主營 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。


## AI 統計

| 方 | 名稱 | 思考強度 | 決策 | 有效 | 格式錯 | 呼叫錯誤 | 解鎖後才生效 | 被下一回合取代 | 截斷 | 開局用預設 | 平均延遲 | 輸入/快取/輸出/思考 tokens | 估算費用 |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|
| 紅方 | gemini-3.8-flash-antigravity | 預設 | 23 | 23 | 0 | 0 | 0 | 0 | 0 | 否 | 16713ms | 0 / 0 / 0 / 0 | - |

## 紅方：戰報 → 指令

| 秒 | 己方主營 | 中繼點 | 視野內敵軍 | 受攻擊單位 | AI 想法 | 指令 | 結果 |
|---:|---:|---|---:|---|---|---|---|
| 10 | 2400 | F4:中 K7:中 | 5 | R2←3 R5←3 | 1. RL1藍方佔領6.1s，RL2紅方佔領6.0s，雙方即將各自佔領。2. 敵軍5單位現蹤，B2狗@I5與B4/B5無人機@H5攻擊我方R2與R5。3. 己方 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→K7 evade；R4→K7 evade；R5→K7 skirmish | accepted |
| 20 | 2400 | F4:中 K7:紅 | 5 | R2←4 R3←3 R4←3 R5←3 | 1. RL1藍方佔領停在8.6s；RL2我方已於14s成功佔領，即將實施軌道打擊。2. 敵軍壓至I5-K5，我方K7全員滿血無損。3. 己方主營滿血無損。4.  | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 30 | 2400 | F4:中 K7:紅 | 5 | R2←3 R3←3 R4←3 | 1. RL1藍軍已撤走無人佔領(停在8.6s)；RL2我方牢固持有，2.6s後發動軌道打擊。2. 敵軍衝擊K7，B2狗HP降至439；暴雨在L3-P6不影響K7 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 40 | 2400 | F4:中 K7:紅 | 5 | R2←1 R4←3 | 1. RL1仍停在8.6s中立；RL2我方持續持有，軌道打擊穩定輸出。2. 敵軍聚集I5-K6無法突破我方陣地，B2狗血量降至412；我方雙工蜂互保並治療前線。 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 50 | 2400 | F4:中 K7:紅 | 5 | R2←1 R4←3 | 1. RL1維持中立停頓；RL2我方持續佔有，0.8s後再次進行軌道打擊。2. 敵軍僵持於I5-K6無法推進，B2機器狗血量降至395；R4稍退至L8避開集火， | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L8 evade；R5→L6 skirmish | accepted |
| 60 | 2400 | F4:中 K7:紅 | 5 | R2←1 R4←3 R5←3 | RL2 held steadily. R1 and R2 hold K7 with low_hp focus. B2 dog is already down t | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L8 evade；R5→L6 skirmish | accepted |
| 70 | 2400 | F4:中 K7:紅 | 5 | R2←1 R5←3 | Keep holding K7. Orbital strike in 4.9s will damage enemy HQ further. R1 and R2  | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L8 evade；R5→L6 skirmish | accepted |
| 80 | 2400 | F4:中 K7:紅 | 5 | R2←4 R5←3 | All units healthy at 100% HP. R1 and R2 maintain hold at K7 with low_hp focus. R | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L8 evade；R5→L6 skirmish | accepted |
| 90 | 2400 | F4:中 K7:紅 | 5 | R2←4 | Corrosion from rain is easily covered by R3 and R4 repair bees. R1 and R2 contin | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L8 evade；R5→L6 skirmish | accepted |
| 100 | 2400 | F4:中 K7:紅 | 5 | R2←4 | Keep current formation. R1 and R2 hold K7 with low_hp focus. Enemy drones and do | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L8 evade；R5→L6 skirmish | accepted |
| 110 | 2400 | F4:中 K7:紅 | 5 | R2←4 | Enemy drones down to 168 HP. Rain clearing soon. R1 and R2 maintain hold on K7 f | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L8 evade；R5→L6 skirmish | accepted |
| 120 | 2400 | F4:中 K7:紅 | 5 | R2←4 R5←2 | Repair bees keeping all units above 96% HP while enemy units take continuous dam | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L8 evade；R5→L6 skirmish | accepted |
| 130 | 2400 | F4:中 K7:紅 | 5 | R2←4 R4←3 R5←3 | Enemy HQ down to <=1200. B4 and B5 drones are nearly dead (~112 HP). R1 and R2 c | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L8 evade；R5→L6 skirmish | accepted |
| 140 | 2400 | F4:中 K7:紅 | 5 | R2←1 R4←3 R5←2 | Enemy drones under 100 HP, B2 dog down to 170. Red squad remains tightly knit an | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L8 evade；R5→L6 skirmish | accepted |
| 150 | 2400 | F4:中 K7:紅 | 5 | R2←1 R4←3 | B4 and B5 drones at critical HP (70 HP). Continue holding K7 with low_hp focus t | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L8 evade；R5→L6 skirmish | accepted |
| 160 | 2400 | F4:中 K7:紅 | 5 | R2←1 R4←3 | Continuous healing has brought R1, R2, R3, R5 back up to 94%. Enemy B2, B4, B5 a | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L8 evade；R5→L6 skirmish | accepted |
| 170 | 2400 | F4:中 K7:紅 | 5 | R2←1 R4←4 | R1, R2, R3, R5 are all at 100% HP. R4 evades towards L8 while R3 provides suppor | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L8 evade；R5→L6 skirmish | accepted |
| 180 | 2400 | F4:中 K7:紅⚔ | 5 | R4←4 | B2 dog is at 35 HP and about to die. R4 pulls back slightly to M8 to avoid fire  | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→M8 evade；R5→L6 skirmish | accepted |
| 190 | 2400 | F4:中 K7:紅⚔ | 5 | R1←1 R4←4 | Enemy HQ is down to <=600. Enemy light units are deep in our territory at M8 wit | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→N8 evade；R4→O9 evade；R5→L6 skirmish | accepted |
| 200 | 2400 | F4:中 K7:紅⚔ | 5 | R1←1 R4←4 | R4 HP recovered to 144. B3 enemy repair bee is at 82 HP at K7, B4/B5 drones are  | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→N8 evade；R4→O9 evade；R5→L6 skirmish | accepted |
| 210 | 2400 | F4:中 K7:紅⚔ | 3 | R1←1 R4←4 | R2 secured a kill! Enemy forces decimated: only B1, B4 (35 HP), and B5 (70 HP) r | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→N8 evade；R4→O9 evade；R5→L6 skirmish | accepted |
| 220 | 2400 | F4:中 K7:紅 | 1 | R4←3 R5←1 | Another enemy unit destroyed by R5! Only B1 remains visible. Red squad is nearly | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→N8 evade；R4→O9 evade；R5→L6 skirmish | accepted |
| 230 | 2400 | F4:中 K7:紅 | 1 | R3←1 R4←1 | Final turn: All 5 Red units and Red HQ are at 100% full health! Hold positions a | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→N8 evade；R4→O9 evade；R5→L6 skirmish | accepted |

檔案：`replay.json`（可用 GameEngineV31 重算）、`decisions-<方>.jsonl`（每回合完整戰報、提示詞、模型原始回覆、token）。
