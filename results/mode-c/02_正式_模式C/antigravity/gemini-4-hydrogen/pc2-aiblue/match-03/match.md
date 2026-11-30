# 第 3 場｜V3.3.2_BOT-r1｜模式 C 同步回合（文字戰報）

| 項目 | 內容 |
|---|---|
| 地圖 / 種子 | taiji / 20261203 |
| 預算 | 藍 100 vs 紅 100 |
| 藍方 | gemini-4-hydrogen-antigravity（external） |
| 紅方 | PC2（pc） |
| 規則書 | BOT_RULES.md（sha 3e72272dfb8c） |
| 戰術提示詞 | BOT_STRATEGY_PROMPT.md（sha d7cea35ba983） |
| 戰報 | 每 10 秒，共 16 回合（bot-report-1，只含迷霧內資訊） |
| 結果 | **藍方**｜藍方摧毀紅方主營 |
| 時長 | 161.7 秒（實際花費 303.3 秒） |
| 主營剩餘 | 藍 1991 / 紅 0 |
| 回放重算一致 | 是 |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、3234 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 1991 | 409 | 10 次 / 600 | 100% | 0 | 191 | 233.1s | 0 |
| 紅方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 61s | 2 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.9s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 15.5s | 2 | 藍方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 162 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1800 | 1950 | 1991 | 1991 |
| 紅方主營 | 2400 | 2220 | 1920 | 1440 | 840 | 240 | 0 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。


## AI 統計

| 方 | 名稱 | 思考強度 | 決策 | 有效 | 格式錯 | 呼叫錯誤 | 解鎖後才生效 | 被下一回合取代 | 截斷 | 開局用預設 | 平均延遲 | 輸入/快取/輸出/思考 tokens | 估算費用 |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|
| 藍方 | gemini-4-hydrogen-antigravity | 預設 | 16 | 16 | 0 | 0 | 0 | 0 | 0 | 否 | 17705ms | 0 / 0 / 0 / 0 | - |

## 藍方：戰報 → 指令

| 秒 | 己方主營 | 中繼點 | 視野內敵軍 | 受攻擊單位 | AI 想法 | 指令 | 結果 |
|---:|---:|---|---:|---|---|---|---|
| 10 | 2400 | F4:中 K7:中 | 5 | B4←1 B5←2 | 1. RL1(F4)藍佔領6.1/10秒、RL2(K7)紅佔領4.5/10秒 2. 敵R4/R5無人機@G3/F2與B5交戰，R2狗與R3工蜂@J5、R1重裝@ | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 hold；B4→F4 hold；B5→F4 skirmish | accepted |
| 20 | 2340 | F4:藍 K7:紅 | 5 | B2←1 B4←1 B5←3 | 1. RL1(F4)藍持、RL2(K7)紅持 2. B5因skirmish拉扯到E7降至50%；敵R4(147)@D8、R5(145)@F6、R2狗(441)@ | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 hold；B4→F4 hold；B5→D4 evade | accepted |
| 30 | 2220 | F4:藍 K7:紅 | 5 | B2←2 B3←1 B5←2 | 1. RL1(F4)藍持、RL2(K7)紅持 2. B5已回血至78%與主力會合，敵R4(151)@D4、R5(149)@D5、R2狗(348)@G5 3. 主 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 hold；B4→F4 hold；B5→F4 skirmish | accepted |
| 40 | 2160 | F4:藍 K7:紅 | 5 | B2←2 B5←2 | 1. RL1(F4)藍持、RL2(K7)紅持 2. 我方全員89%-100%極健康；敵R2狗降至272@G5、R4(148)與R5(163)@D5 3. 主營- | HQ radar_pulse；B1→F4 hold；B2→G5 advance；B3→F4 hold；B4→F4 hold；B5→D5 skirmish | accepted |
| 50 | 2040 | F4:藍 K7:紅 | 5 | B2←2 B5←2 | 1. RL1(F4)藍持、RL2(K7)紅持 2. 紅軍主力在D5-H6僵持且K7空虛，B2狗目前85%血量充沛 3. 主營-120(軌道打擊) 4. 目標：派 | HQ radar_pulse；B1→F4 hold；B2→D7 hold；B3→F4 hold；B4→F4 hold；B5→D5 skirmish | accepted |
| 60 | 1920 | F4:藍 K7:紅 | 5 | B2←2 B3←1 B5←2 | 1. RL1(F4)藍持、RL2(K7)紅持無人防守 2. 全圖沙塵暴視野減半且遠程射程-20%；B2狗已至D7(68%)，敵R1重裝@G5、R2狗(234)@ | HQ radar_pulse；B1→F5 advance；B2→K7 hold；B3→F4 hold；B4→F4 hold；B5→D5 skirmish | accepted |
| 70 | 1860 | F4:藍 K7:紅 | 5 | B2←2 B3←1 B5←2 | 1. RL1(F4)藍持、RL2(K7)藍方B2正佔領中(3.5/10秒) 2. B2(46%)@K7與追來的R2殘狗(201)@I7單挑，B3(47%)被R1 | HQ radar_pulse；B1→F4 hold；B2→K7 hold；B3→D4 hold；B4→F4 hold；B5→D4 evade | accepted |
| 80 | 1800 | F4:藍⚔ K7:藍 | 5 | B2←1 B3←3 B4←3 B5←3 | 1. 77s藍方成功佔領K7，目前雙中繼點F4/K7皆歸藍方！ 2. B2狗(32%)守K7、R2狗(136)在G6、R1重裝@F4、R4(70)@E5、R5( | HQ repair_aura；B1→F4 hold；B2→K7 hold；B3→F4 hold；B4→F4 hold；B5→B2 evade | accepted |
| 90 | 1800 | F4:藍⚔ K7:藍 | 5 | B1←1 B4←3 B5←1 | 1. 雙中繼點F4/K7皆為藍方持有 2. B5(97%)與B3(100%)已回滿，B4(31%)撤退回主營；B2(30%)安全守住K7 3. 主營1800(+ | HQ repair_aura；B1→F4 hold；B2→K7 hold；B3→F4 hold；B4→B2 evade；B5→F4 skirmish | accepted |
| 100 | 1800 | F4:藍⚔ K7:藍 | 5 | B1←1 B2←1 B4←2 B5←1 | 1. 雙中繼點F4/K7皆為藍方持有，敵主營<=1800 2. R5無人機98血@D4、R4(118)@E5、R1重裝@E4；B2狗(18%)撤回主營中，B3滿 | HQ repair_aura；B1→F4 hold；B2→B2 evade；B3→E4 hold；B4→B2 evade；B5→D4 skirmish | accepted |
| 110 | 1807 | F4:藍⚔ K7:藍 | 5 | B1←2 B2←2 B4←3 B5←2 | 1. 雙中繼點F4/K7皆為藍方持有，主營1807遠勝敵<=1200 2. 我方全員76%-100%健康；敵R5(72)@E5、R4(111)@E5、R2(18 | HQ focus_fire；B1→F4 hold；B2→F4 advance；B3→E4 hold；B4→F4 hold；B5→E5 skirmish | accepted |
| 120 | 1950 | F4:藍⚔ K7:藍 | 5 | B1←1 B2←3 B4←1 B5←3 | 1. 雙中繼點F4/K7皆為藍方持有，主營1950遠勝敵<=1200 2. 我方五單位皆81%-100%健康，敵R5僅剩53血@E5 3. 主營1950(+14 | HQ focus_fire；B1→F4 hold；B2→F4 advance；B3→E4 hold；B4→F4 hold；B5→E5 skirmish | accepted |
| 130 | 1991 | F4:藍⚔ K7:藍 | 4 | B1←4 B2←3 | 1. 雙中繼點F4/K7皆為藍方持有，主營1991遠勝敵<=1200 2. R5已陣亡，R4僅剩27血@E5、R2狗176@G5；我方全員72%-100%健康  | HQ focus_fire；B1→F4 hold；B2→F4 advance；B3→E4 hold；B4→F4 hold；B5→E5 skirmish | accepted |
| 140 | 1991 | F4:藍⚔ K7:藍 | 3 | B1←3 | 1. 雙中繼點F4/K7皆為藍方持有，敵主營<=600血即將歸零 2. R4已陣亡，敵方僅剩R1重裝@E4、R2狗(96)@G5、R3工蜂@G5；我方5人全活  | HQ focus_fire；B1→F4 hold；B2→F4 advance；B3→E4 hold；B4→F4 hold；B5→E5 skirmish | accepted |
| 150 | 1991 | F4:藍⚔ K7:藍 | 3 | B1←2 | 1. 雙中繼點F4/K7皆為藍方持有，敵主營<=600血即將歸零 2. R2狗僅剩54血@G5，B1(45%)固守F4 3. 主營1991(+0) 4. 目標： | HQ focus_fire；B1→F4 hold；B2→F4 advance；B3→E4 hold；B4→F4 hold；B5→E5 skirmish | accepted |
| 160 | 1991 | F4:藍⚔ K7:藍 | 3 | B1←2 | 1. 雙中繼點F4/K7皆為藍方持有，敵主營<=600血即將歸零 2. R2狗僅剩19血@G5，B1(31%)固守F4且B2/B3/B4/B5皆83%-100% | HQ focus_fire；B1→F4 hold；B2→F4 advance；B3→E4 hold；B4→F4 hold；B5→E5 skirmish | accepted |

檔案：`replay.json`（可用 GameEngineV31 重算）、`decisions-<方>.jsonl`（每回合完整戰報、提示詞、模型原始回覆、token）。
