# 第 2 場｜V3.3.2_BOT-r1｜模式 C 同步回合（文字戰報）

| 項目 | 內容 |
|---|---|
| 地圖 / 種子 | taiji / 20261202 |
| 預算 | 藍 100 vs 紅 100 |
| 藍方 | gemini-4-hydrogen-antigravity（external） |
| 紅方 | PC2（pc） |
| 規則書 | BOT_RULES.md（sha 3e72272dfb8c） |
| 戰術提示詞 | BOT_STRATEGY_PROMPT.md（sha d7cea35ba983） |
| 戰報 | 每 10 秒，共 23 回合（bot-report-1，只含迷霧內資訊） |
| 結果 | **藍方**｜時間到｜依主營剩餘血量判定 (139 vs 120) |
| 時長 | 240 秒（實際花費 432.7 秒） |
| 主營剩餘 | 藍 139 / 紅 120 |
| 回放重算一致 | 是 |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 139 | 2261 | 38 次 / 2280 | 100% | 0 | 19 | 226.2s | 0 |
| 紅方 | 2400 → 120 | 2280 | 38 次 / 2280 | 100% | 0 | 0 | 224.6s | 3 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.9s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 15.5s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 739 | 439 | 139 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 720 | 420 | 120 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。


## AI 統計

| 方 | 名稱 | 思考強度 | 決策 | 有效 | 格式錯 | 呼叫錯誤 | 解鎖後才生效 | 被下一回合取代 | 截斷 | 開局用預設 | 平均延遲 | 輸入/快取/輸出/思考 tokens | 估算費用 |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|
| 藍方 | gemini-4-hydrogen-antigravity | 預設 | 23 | 23 | 0 | 0 | 0 | 0 | 0 | 否 | 17780ms | 0 / 0 / 0 / 0 | - |

## 藍方：戰報 → 指令

| 秒 | 己方主營 | 中繼點 | 視野內敵軍 | 受攻擊單位 | AI 想法 | 指令 | 結果 |
|---:|---:|---|---:|---|---|---|---|
| 10 | 2400 | F4:中 K7:中 | 5 | B4←1 B5←2 | 1. RL1(F4)藍佔領6.1/10秒、RL2(K7)紅佔領4.5/10秒 2. 敵R4/R5無人機@G3/F2與B5交戰，R2狗與R3工蜂@J5、R1重裝@ | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 hold；B4→F4 hold；B5→F4 skirmish | accepted |
| 20 | 2340 | F4:藍 K7:紅 | 5 | B2←1 B4←1 B5←3 | 1. RL1(F4)藍持、RL2(K7)紅持 2. B5因skirmish拉扯到E7被R4/R5/R2集火降至50%；敵R4(147)@D8、R5(145)@F | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 hold；B4→F4 hold；B5→D4 evade | accepted |
| 30 | 2220 | F4:藍 K7:紅 | 5 | B2←2 B3←1 B5←2 | 1. RL1(F4)藍持、RL2(K7)紅持 2. 我方五單位全員在F4/E3集結且血量健康(78%-100%)；敵R4(151)@D4、R5(149)@D5、 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 hold；B4→F4 hold；B5→F4 skirmish | accepted |
| 40 | 2160 | F4:藍 K7:紅 | 5 | B2←2 B5←2 | 1. RL1(F4)藍持、RL2(K7)紅持 2. 我方雙工蜂續航極佳全員89%-100%；敵R2狗降至272@G5、R4(148)與R5(163)@D5、R3 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 hold；B4→F4 hold；B5→F4 skirmish | accepted |
| 50 | 2040 | F4:藍 K7:紅 | 5 | B2←2 B5←2 | 1. RL1(F4)藍持、RL2(K7)紅持 2. 雙方在F4僵持，紅軍主力全在D5-H6且K7無人防守 3. 主營-120(軌道打擊) 4. 目標：B1/B3 | HQ radar_pulse；B1→F4 hold；B2→E7 advance；B3→F4 hold；B4→F4 hold；B5→F4 skirmish | accepted |
| 60 | 1920 | F4:藍 K7:紅 | 5 | B2←2 B5←2 | 1. RL1(F4)藍持、RL2(K7)紅持 2. R2狗降至230@G5、R4無人機126@D5、R5無人機163@D5；我方雙工蜂滿血續航 3. 主營-12 | HQ radar_pulse；B1→F4 hold；B2→G5 advance；B3→F4 hold；B4→F4 hold；B5→F4 skirmish | accepted |
| 70 | 1860 | F4:藍 K7:紅 | 5 | B2←2 B5←2 | 1. RL1(F4)藍持、RL2(K7)紅持，敵主營<=1800 2. 暴雨在B7-F10不影響F4；敵R4(114)@D5與R2狗(204)@G5血量持續下降 | HQ radar_pulse；B1→F4 hold；B2→G5 advance；B3→F4 hold；B4→F4 hold；B5→D5 skirmish | accepted |
| 80 | 1740 | F4:藍 K7:紅 | 5 | B2←2 B5←2 | 1. RL1(F4)藍持、RL2(K7)紅持 2. R3工蜂@E6持續治療R2狗(180)@G5與R4(101)@D5導致僵持 3. 主營-120(軌道打擊)  | HQ radar_pulse；B1→G5 advance；B2→E6 advance；B3→G5 hold；B4→G5 hold；B5→D5 skirmish | accepted |
| 90 | 1620 | F4:藍 K7:紅 | 5 | B2←2 B5←2 | 1. RL1(F4)藍持、RL2(K7)紅持 2. R4無人機降至87@D5、R2狗降至160@G5；B2此前改support分散了集火 3. 主營-120(軌 | HQ radar_pulse；B1→F4 hold；B2→G5 advance；B3→F4 hold；B4→F4 hold；B5→D5 skirmish | accepted |
| 100 | 1560 | F4:藍 K7:紅 | 5 | B2←2 B5←2 | 1. RL1(F4)藍持、RL2(K7)紅持 2. R4無人機僅剩76血@D5、R2狗僅剩139血@G5，即將雙雙倒下 3. 主營-60(軌道打擊) 4. 目標 | HQ radar_pulse；B1→F4 hold；B2→G5 advance；B3→F4 hold；B4→F4 hold；B5→D5 skirmish | accepted |
| 110 | 1440 | F4:藍 K7:紅 | 5 | B2←2 B3←1 B5←2 | 1. RL1(F4)藍持、RL2(K7)紅持 2. R4無人機僅剩64血@D5、R2狗僅剩118血@F5；我方全員60%-100%健康 3. 主營-120(軌道 | HQ radar_pulse；B1→F4 hold；B2→G5 advance；B3→F4 hold；B4→F4 hold；B5→D5 skirmish | accepted |
| 120 | 1320 | F4:藍 K7:紅 | 5 | B2←2 B3←1 B5←1 | 1. RL1(F4)藍持、RL2(K7)紅持 2. R4僅剩52血@D5、R2狗僅剩95血@F5，B2血量54% 3. 主營1320(-120) 4. 目標：B | HQ radar_pulse；B1→F5 advance；B2→F5 advance；B3→F4 hold；B4→F4 hold；B5→D5 skirmish | accepted |
| 130 | 1260 | F4:藍 K7:紅 | 5 | B2←2 B3←1 B5←1 | 1. RL1(F4)藍持、RL2(K7)紅持 2. R4僅剩39血@D5、R2狗僅剩68血@F5，即將擊殺或逼退 3. 主營1260(-60) 4. 目標：維持 | HQ radar_pulse；B1→F5 advance；B2→F5 advance；B3→F4 hold；B4→F4 hold；B5→D5 skirmish | accepted |
| 140 | 1140 | F4:藍 K7:紅 | 5 | B2←2 B3←1 B5←2 | 1. RL1(F4)藍持、RL2(K7)紅持 2. 靜電風暴B5-H9涵蓋F5-H6但未涵蓋F4！R2狗剩19血@F5、R4無人機剩15血@D5 3. 主營11 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 hold；B4→F4 hold；B5→D4 skirmish | accepted |
| 150 | 1020 | F4:藍 K7:紅 | 4 | B2←2 B3←1 B5←2 | 1. RL1(F4)藍持、RL2(K7)紅持，雙方主營血量接近(藍1020 vs 紅<=1200) 2. R2狗已陣亡！R4無人機僅剩26血@D5；靜電風暴剩6 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 hold；B4→F4 hold；B5→D4 skirmish | accepted |
| 160 | 960 | F4:藍 K7:紅 | 4 | B2←1 B3←1 B5←2 | 1. RL1(F4)藍持、RL2(K7)紅持，剩80秒 2. R2狗已亡我方5打4；B2狗40%血被R1重裝@H6壓制，B1重裝滿血未承傷 3. 主營960(- | HQ radar_pulse；B1→F5 advance；B2→D7 hold；B3→F4 hold；B4→F4 hold；B5→D4 skirmish | accepted |
| 170 | 859 | F4:藍⚔ K7:紅 | 4 | B2←3 B3←2 B4←2 B5←3 | 1. RL1(F4)藍持爭奪中、RL2(K7)紅持無人防守 2. B2狗已繞至D7(30%)且打傷R3(215)，B3(49%)與B5(42%)撤退回B2主營  | HQ repair_aura；B1→F4 hold；B2→K7 hold；B3→B2 evade；B4→F4 hold；B5→B2 evade | accepted |
| 180 | 739 | F4:藍⚔ K7:紅 | 4 | B2←3 | 1. RL1(F4)藍持爭奪中、RL2(K7)紅持，剩60秒(主營739 vs 紅<=1200) 2. B5滿血、B3已63%@E4、B2(30%)撤回中；敵R | HQ repair_aura；B1→F5 advance；B2→B2 evade；B3→F4 hold；B4→F4 hold；B5→F4 skirmish | accepted |
| 190 | 679 | F4:藍⚔ K7:紅 | 4 | B2←3 | 1. 雙方各持1中繼點，藍主營679 vs 紅<=600，剩50秒極接近 2. R4殘血61@E6、R3工蜂130@F6、R5(142)@E6、R1重裝@F5； | HQ repair_aura；B1→F5 advance；B2→B2 evade；B3→F4 hold；B4→F4 hold；B5→E6 skirmish | accepted |
| 200 | 559 | F4:藍⚔ K7:紅 | 4 | B2←3 | 1. 雙方各持1中繼點，藍主營559 vs 紅<=600，剩40秒 2. R4僅剩42血@E6，B5滿血@E5輸出中，B1滿血@F4，B2(23%)在E5吸收大 | HQ repair_aura；B1→F5 advance；B2→B2 evade；B3→F4 hold；B4→F4 hold；B5→E6 skirmish | accepted |
| 210 | 439 | F4:藍⚔ K7:紅 | 4 | B2←3 B5←1 | 1. 雙方各持1中繼點，藍主營439 vs 紅<=600，剩30秒 2. 全圖沙塵暴射程-20%，R4僅剩26血@E6、R5(134)@E6、R3(130)@F | HQ repair_aura；B1→F5 advance；B2→B2 evade；B3→F4 hold；B4→F4 hold；B5→E6 skirmish | accepted |
| 220 | 379 | F4:藍⚔ K7:紅 | 4 | B2←3 B5←1 | 1. 雙方各持1中繼點，藍主營379 vs 紅<=600，剩20秒 2. R5僅剩9血、R4僅剩38血@E6 3. 主營379(-60) 4. 目標：B5/B1 | HQ repair_aura；B1→F5 advance；B2→B2 evade；B3→F4 hold；B4→F4 hold；B5→E6 skirmish | accepted |
| 230 | 259 | F4:藍⚔ K7:紅 | 2 | B2←3 | 1. 最後10秒，雙方各持1中繼點 2. B1雙殺R4/R5，我方5人全活對敵2人(R1重裝@F5、R3工蜂123@G6) 3. 主營259(-120) 4.  | HQ repair_aura；B1→F5 advance；B2→B2 evade；B3→F4 hold；B4→F4 hold；B5→G6 skirmish | accepted |

檔案：`replay.json`（可用 GameEngineV31 重算）、`decisions-<方>.jsonl`（每回合完整戰報、提示詞、模型原始回覆、token）。
