# 第 3 場｜V3.3.2_BOT-r1｜模式 C 同步回合（文字戰報）

| 項目 | 內容 |
|---|---|
| 地圖 / 種子 | taiji / 20261203 |
| 預算 | 藍 100 vs 紅 100 |
| 藍方 | PC2（pc） |
| 紅方 | gemini-3.8-flash-antigravity（external） |
| 規則書 | BOT_RULES.md（sha 3e72272dfb8c） |
| 戰術提示詞 | BOT_STRATEGY_PROMPT.md（sha d7cea35ba983） |
| 戰報 | 每 10 秒，共 23 回合（bot-report-1，只含迷霧內資訊） |
| 結果 | **紅方**｜時間到｜依主營剩餘血量判定 (143 vs 2160) |
| 時長 | 240 秒（實際花費 578.9 秒） |
| 主營剩餘 | 藍 143 / 紅 2160 |
| 回放重算一致 | 是 |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 143 | 2257 | 38 次 / 2280 | 100% | 0 | 23 | 22.1s | 3 |
| 紅方 | 2400 → 2160 | 240 | 4 次 / 240 | 100% | 0 | 0 | 225.8s | 2 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 218s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 14.2s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 720 | 420 | 143 |
| 紅方主營 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2160 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。


## AI 統計

| 方 | 名稱 | 思考強度 | 決策 | 有效 | 格式錯 | 呼叫錯誤 | 解鎖後才生效 | 被下一回合取代 | 截斷 | 開局用預設 | 平均延遲 | 輸入/快取/輸出/思考 tokens | 估算費用 |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|
| 紅方 | gemini-3.8-flash-antigravity | 預設 | 23 | 23 | 0 | 0 | 0 | 0 | 0 | 否 | 23936ms | 0 / 0 / 0 / 0 | - |

## 紅方：戰報 → 指令

| 秒 | 己方主營 | 中繼點 | 視野內敵軍 | 受攻擊單位 | AI 想法 | 指令 | 結果 |
|---:|---:|---|---:|---|---|---|---|
| 10 | 2400 | F4:中 K7:中 | 5 | R3←1 R4←3 | 1.RL1藍佔6.1s，RL2紅佔5.8s。2.敵B2狗與B4/B5無人機逼近J6/J5，R4前出承傷。3.己方主營無損。4.R1重裝與R2狗以nearest在 | HQ radar_pulse；R1→K7 hold；R2→K7 advance；R3→L7 evade；R4→K7 skirmish；R5→M7 evade | accepted |
| 20 | 2400 | F4:中 K7:紅 | 5 | R2←2 R3←2 R4←2 | 1.14s紅方成功佔領K7陽眼，下次軌道打擊0.7s後；RL1藍佔8.4s。2.己方全員維持100%滿血，敵B4/B5無人機在K6突前受損。3.己方主營無損。4 | HQ radar_pulse；R1→K7 hold；R2→K6 advance；R3→L7 evade；R4→K7 skirmish；R5→M7 evade | accepted |
| 30 | 2400 | F4:中 K7:紅 | 5 | R2←2 R3←2 R4←2 | 1.RL2陽眼中繼點紅方穩固持有，2.8s後打擊；RL1停滯。2.己方全員99-100%滿血狀態，敵B4無人機在K6降至92殘血，B5在144。3.己方主營無損 | HQ radar_pulse；R1→K7 hold；R2→K6 advance；R3→L7 evade；R4→K6 skirmish；R5→M7 evade | accepted |
| 40 | 2400 | F4:中 K7:紅 | 5 | R2←2 R3←2 R4←4 R5←3 | 1.RL2陽眼紅方完全持有，下次打擊4.9s後；RL1未爭奪。2.己方全軍幾乎滿血(4隻100%，工蜂92%)，敵B2狗(345)突入K5孤軍深入。3.己方主營 | HQ radar_pulse；R1→K6 advance；R2→K5 advance；R3→L7 evade；R4→K6 skirmish；R5→M7 evade | accepted |
| 50 | 2400 | F4:中 K7:紅 | 5 | R3←2 R4←2 R5←3 | 1.RL2陽眼紅方完全持有，下次打擊1s後；RL1未爭奪。2.敵B5無人機(110)逼近K5貼臉，B2狗(212)在J6，R5工蜂承傷需後撤。3.己方主營240 | HQ repair_aura；R1→J6 advance；R2→K5 advance；R3→L7 evade；R4→K5 skirmish；R5→O9 evade | accepted |
| 60 | 2400 | F4:中 K7:紅 | 5 | R2←1 R3←3 R4←1 R5←3 | 1.RL2陽眼紅方完全持有，3.1s後打擊；RL1停滯。2.敵三隻前鋒全數大殘血：B4無人機63、B5無人機88、B2狗107！己方R1與R2主力近滿血(100 | HQ repair_aura；R1→H6 advance；R2→H6 advance；R3→L7 evade；R4→G6 skirmish；R5→O9 evade | accepted |
| 70 | 2400 | F4:中 K7:紅 | 5 | R3←2 R5←2 | 1.RL2陽眼紅方完全持有，5.1s後打擊敵營降至≤1800；己方主營2400滿血！2.敵B4無人機(63)、B5無人機(88)、B2狗(101)三殘血全在G6 | HQ repair_aura；R1→H6 advance；R2→G6 advance；R3→O9 evade；R4→G6 skirmish；R5→O9 evade | accepted |
| 80 | 2400 | F4:中 K7:紅 | 5 | R3←2 R4←2 R5←2 | 1.RL2陽眼紅方完全持有，下次打擊1.2s後；己方主營2400滿血！2.敵B4無人機(63)、B5無人機(88)、B2狗(106)持續殘血，己方R1與R2主力 | HQ repair_aura；R1→H6 advance；R2→G6 advance；R3→O9 evade；R4→G6 skirmish；R5→O9 evade | accepted |
| 90 | 2400 | F4:中 K7:紅 | 5 | R3←2 R4←2 R5←2 | 1.RL2陽眼紅方完全持有，3.3s後打擊；己方主營2400毫髮無傷！2.敵B4(63)、B5(88)、B2(112)集結G6/H6大殘血，己方四大主力全數10 | HQ repair_aura；R1→H6 advance；R2→G6 advance；R3→O9 evade；R4→G6 skirmish；R5→O9 evade | accepted |
| 100 | 2400 | F4:中 K7:紅 | 5 | R3←2 R5←3 | Enemy low-HP units clumped at G6/H6. R1, R2, R4 focus low_hp at G6 to wipe out B | HQ repair_aura；R1→G6 advance；R2→G6 advance；R3→O9 evade；R4→G6 skirmish；R5→O9 evade | accepted |
| 110 | 2400 | F4:中 K7:紅 | 5 | R3←1 R5←4 | All Red combat units are at 100% HP. R1, R2, R4 continue focusing low_hp at G6 t | HQ repair_aura；R1→G6 advance；R2→G6 advance；R3→J7 ；R4→G6 skirmish；R5→O9 evade | accepted |
| 120 | 2400 | F4:中 K7:紅 | 5 | R4←2 R5←3 | Maintain offensive on low HP enemy units (B4, B5, B2) at G6/H6. R3 supports R1/R | HQ repair_aura；R1→G6 advance；R2→G6 advance；R3→I7 ；R4→G6 skirmish；R5→O9 evade | accepted |
| 130 | 2400 | F4:中 K7:紅 | 5 | R4←2 R5←2 | RL2 orbital strikes reduced enemy HQ to <=1200. Push R1 and R2 to H6 to eliminat | HQ repair_aura；R1→H6 advance；R2→H6 advance；R3→I7 ；R4→G6 skirmish；R5→O9 evade | accepted |
| 140 | 2400 | F4:中 K7:紅 | 5 | R4←2 R5←2 | Next orbital strike ready in 1.7s. R1 and R2 push H6 to finish off low-HP B2 dog | HQ repair_aura；R1→H6 advance；R2→H6 advance；R3→I7 ；R4→G6 skirmish；R5→O9 evade | accepted |
| 150 | 2400 | F4:中 K7:紅 | 5 | R4←2 R5←2 | Clear the bridge path so R5 can retreat safely: order R3 to K7, R5 to K7. R1 and | HQ repair_aura；R1→H6 advance；R2→H6 advance；R3→K7 evade；R4→G6 skirmish；R5→K7 evade | accepted |
| 160 | 2400 | F4:中 K7:紅 | 5 | R4←2 R5←2 | HQ radar reveals F5 fog zone. R1 and R2 focus fire on H6/I5 enemies. R3 holds at | HQ repair_aura；R1→H6 advance；R2→H6 advance；R3→J7 ；R4→G6 skirmish；R5→K7 evade | accepted |
| 170 | 2400 | F4:中 K7:紅 | 5 | R4←2 R5←2 | Free congestion at J7: move R3 to K7 so R5 can retreat to J7. R1 and R2 push int | HQ repair_aura；R1→I6 advance；R2→I6 advance；R3→K7 evade；R4→G6 skirmish；R5→J7 evade | accepted |
| 180 | 2400 | F4:中 K7:紅 | 5 | R4←2 R5←2 | R5 retreating towards K7 where R3 awaits to repair it. R1 and R2 advance into I6 | HQ repair_aura；R1→I6 advance；R2→I6 advance；R3→K7 ；R4→G6 skirmish；R5→K7 evade | accepted |
| 190 | 2400 | F4:中 K7:紅 | 5 | R4←2 R5←2 | RL2 orbital strike hits now. R1 and R2 advance onto bridge I7 to choke-point ene | HQ repair_aura；R1→I7 advance；R2→I7 advance；R3→K7 ；R4→G6 skirmish；R5→J7 evade | accepted |
| 200 | 2400 | F4:中 K7:紅 | 5 | R4←2 R5←2 | Enemy HQ HP is down to <=600. Next orbital strike from RL2 will hit in 2.2s and  | HQ repair_aura；R1→I7 advance；R2→I7 advance；R3→K7 ；R4→G6 skirmish；R5→J7 evade | accepted |
| 210 | 2400 | F4:中 K7:紅 | 5 | R4←2 R5←2 | RL2 orbital strike in 4.3s will destroy enemy HQ B0. R1 and R2 attack H6 to elim | HQ repair_aura；R1→H6 advance；R2→H6 advance；R3→K7 ；R4→G6 skirmish；R5→J7 evade | accepted |
| 220 | 2340 | F4:藍 K7:紅 | 5 | R3←1 R4←4 | Enemy HQ is at 360 HP. Next orbital strike from RL2 in 0.4s will destroy enemy H | HQ repair_aura；R1→H6 advance；R2→H6 advance；R3→K7 evade；R4→K7 evade | accepted |
| 230 | 2280 | F4:藍 K7:紅 | 5 | R2←2 R3←3 | Final 10 seconds of the match. Enemy HQ is at 240 HP, our HQ is at 2280 HP. RL2  | HQ repair_aura；R1→H5 advance；R2→H4 advance；R3→O9 evade | accepted |

檔案：`replay.json`（可用 GameEngineV31 重算）、`decisions-<方>.jsonl`（每回合完整戰報、提示詞、模型原始回覆、token）。
