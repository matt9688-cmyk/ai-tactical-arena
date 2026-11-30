# 第 3 場｜V3.3.2_BOT-r1｜模式 C 同步回合（文字戰報）

| 項目 | 內容 |
|---|---|
| 地圖 / 種子 | taiji / 20261203 |
| 預算 | 藍 100 vs 紅 100 |
| 藍方 | PC2（pc） |
| 紅方 | gemini-4-hydrogen-antigravity（external） |
| 規則書 | BOT_RULES.md（sha 3e72272dfb8c） |
| 戰術提示詞 | BOT_STRATEGY_PROMPT.md（sha d7cea35ba983） |
| 戰報 | 每 10 秒，共 16 回合（bot-report-1，只含迷霧內資訊） |
| 結果 | **紅方**｜紅方摧毀藍方主營 |
| 時長 | 160.7 秒（實際花費 304.7 秒） |
| 主營剩餘 | 藍 0 / 紅 1752 |
| 回放重算一致 | 是 |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、3214 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 61.6s | 3 |
| 紅方 | 2400 → 1752 | 648 | 11 次 / 660 | 100% | 0 | 12 | 232s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 2 | 紅方 |
| 陽眼中繼點（K7） | 紅方 @ 14s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 161 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1440 | 840 | 240 | 0 |
| 紅方主營 | 2400 | 2220 | 1920 | 1752 | 1752 | 1752 | 1752 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。


## AI 統計

| 方 | 名稱 | 思考強度 | 決策 | 有效 | 格式錯 | 呼叫錯誤 | 解鎖後才生效 | 被下一回合取代 | 截斷 | 開局用預設 | 平均延遲 | 輸入/快取/輸出/思考 tokens | 估算費用 |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|
| 紅方 | gemini-4-hydrogen-antigravity | 預設 | 16 | 16 | 0 | 0 | 0 | 0 | 0 | 否 | 17754ms | 0 / 0 / 0 / 0 | - |

## 紅方：戰報 → 指令

| 秒 | 己方主營 | 中繼點 | 視野內敵軍 | 受攻擊單位 | AI 想法 | 指令 | 結果 |
|---:|---:|---|---:|---|---|---|---|
| 10 | 2400 | F4:中 K7:中 | 5 | R5←2 | 1. RL2(K7)紅佔領6/10秒、RL1(F4)藍佔領6.1/10秒 2. 敵B4/B5無人機@J9/J8攻擊R5 3. 主營滿血 4. 目標：R1/R2/ | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→K7 hold；R4→K7 hold；R5→K7 evade | accepted |
| 20 | 2340 | F4:藍 K7:紅 | 5 | R2←2 R5←2 | 1. RL2(K7)紅持、RL1(F4)藍持 2. R5無人機48%@N8撤往K7中，敵B5無人機殘血66@L9、B4(185)@M10、B2狗(346)@J6 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→K7 hold；R4→K7 hold；R5→K7 evade | accepted |
| 30 | 2220 | F4:藍 K7:紅 | 5 | R2←2 R3←1 R5←2 | 1. RL2(K7)紅持、RL1(F4)藍持 2. 暴雨在L3-P6不影響K7；B4(84)@O5、B5(85)@L9、B2狗258@J6；R5(30%)撤退回 | HQ repair_aura；R1→K7 hold；R2→K7 hold；R3→K7 hold；R4→K7 hold；R5→O9 evade | accepted |
| 40 | 2100 | F4:藍 K7:紅 | 4 | R2←2 R3←2 R5←1 | 1. RL2(K7)紅持、RL1(F4)藍持 2. B4已陣亡！B5僅剩75血@L9、B2狗219@J6；我方R5已回血至49%、R2至48% 3. 主營210 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 50 | 2040 | F4:藍 K7:紅⚔ | 4 | R2←2 R3←1 R5←1 | 1. RL2(K7)紅持爭奪中、RL1(F4)藍持無人防守 2. 我方全員70%-100%健康，敵B2狗110血@K8、B5無人機83血@L9 3. 主營204 | HQ radar_pulse；R1→K7 hold；R2→L4 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 60 | 1920 | F4:藍 K7:紅⚔ | 4 | R2←2 R3←2 R5←1 | 1. RL2(K7)紅持爭奪中、RL1(F4)藍持無人防守 2. 全圖沙塵暴視野減半，R2狗(73%)已就位L4；敵B5(88)@L9、B2(162)@K8 3 | HQ radar_pulse；R1→K7 hold；R2→F4 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 70 | 1800 | F4:藍 K7:紅⚔ | 4 | R3←2 R5←1 | 1. RL2(K7)紅持爭奪中、RL1(F4)紅方R2正在佔領(4.5/10秒) 2. R3工蜂(54%)在K7承傷249 3. 主營1800(-120) 4. | HQ radar_pulse；R1→K7 hold；R2→F4 hold；R3→M7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 80 | 1740 | F4:紅 K7:紅⚔ | 4 | R3←2 R5←1 | 1. 76s成功佔領F4，雙中繼點F4/K7皆為紅方持有！ 2. R3工蜂46%@K7被集火，其餘全員健康 3. 主營1740(-60，最後一次打擊) 4. 目 | HQ repair_aura；R1→K7 hold；R2→F4 hold；R3→O9 evade；R4→K7 hold；R5→K7 skirmish | accepted |
| 90 | 1752 | F4:紅 K7:紅⚔ | 4 | R3←3 R5←2 | 1. 雙中繼點F4/K7皆為紅方持有 2. 敵B5(71)@M9與B2狗(242)@M8進入我方主營射程！暴雨在K5-O8，R5(94%)@M7、R3(48%) | HQ focus_fire；R1→K7 hold；R2→F4 hold；R3→O9 evade；R4→K7 hold；R5→M8 skirmish | accepted |
| 100 | 1752 | F4:紅 K7:紅⚔ | 3 | R3←1 R4←2 R5←2 | 1. 雙中繼點F4/K7皆為紅方持有 2. B5已陣亡，敵方僅剩B2狗(91)@L8、B1重裝(908)@L6、B3工蜂@K9；我方5人全活 3. 主營1752 | HQ focus_fire；R1→K7 hold；R2→F4 hold；R3→O9 evade；R4→K7 hold；R5→K7 skirmish | accepted |
| 110 | 1752 | F4:紅 K7:紅⚔ | 2 | R3←1 R4←2 | 1. 雙中繼點F4/K7皆為紅方持有，敵主營<=1200 2. B2狗已陣亡！敵方僅剩B1重裝(846)@L7與B3工蜂@K9；我方5人全活(55%-90%)  | HQ focus_fire；R1→K7 hold；R2→F4 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 120 | 1752 | F4:紅 K7:紅⚔ | 2 | R5←1 | 1. 雙中繼點F4/K7皆為紅方持有，敵主營<=1200 2. 我方5人全活(73%-87%)，B1重裝降至761@L7 3. 主營1752(+0) 4. 目標 | HQ focus_fire；R1→K7 hold；R2→F4 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 130 | 1752 | F4:紅 K7:紅⚔ | 2 | R5←1 | 1. 雙中繼點F4/K7皆為紅方持有，敵主營<=1200 2. 我方5人全活(73%-83%)，B1重裝降至671@L7 3. 主營1752(+0) 4. 目標 | HQ focus_fire；R1→K7 hold；R2→F4 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 140 | 1752 | F4:紅 K7:紅⚔ | 2 | R5←1 | 1. 雙中繼點F4/K7皆為紅方持有，敵主營<=600血即將歸零 2. 我方5人全活(73%-79%)，B1重裝降至581@L7 3. 主營1752(+0) 4 | HQ focus_fire；R1→K7 hold；R2→F4 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 150 | 1752 | F4:紅 K7:紅⚔ | 2 | R5←1 | 1. 雙中繼點F4/K7皆為紅方持有，敵主營<=600血即將歸零 2. B1重裝降至492@L7；我方5人全活(73%-75%) 3. 主營1752(+0) 4 | HQ focus_fire；R1→K7 hold；R2→F4 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 160 | 1752 | F4:紅 K7:紅⚔ | 2 | R5←1 | 1. 雙中繼點F4/K7皆為紅方持有，敵主營<=600血即將歸零 2. B1重裝降至422@L7；我方5人全活(72%-75%) 3. 主營1752(+0) 4 | HQ focus_fire；R1→K7 hold；R2→F4 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |

檔案：`replay.json`（可用 GameEngineV31 重算）、`decisions-<方>.jsonl`（每回合完整戰報、提示詞、模型原始回覆、token）。
