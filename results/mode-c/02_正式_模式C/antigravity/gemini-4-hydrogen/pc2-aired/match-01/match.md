# 第 1 場｜V3.3.2_BOT-r1｜模式 C 同步回合（文字戰報）

| 項目 | 內容 |
|---|---|
| 地圖 / 種子 | taiji / 20261201 |
| 預算 | 藍 100 vs 紅 100 |
| 藍方 | PC2（pc） |
| 紅方 | gemini-4-hydrogen-antigravity（external） |
| 規則書 | BOT_RULES.md（sha 3e72272dfb8c） |
| 戰術提示詞 | BOT_STRATEGY_PROMPT.md（sha d7cea35ba983） |
| 戰報 | 每 10 秒，共 18 回合（bot-report-1，只含迷霧內資訊） |
| 結果 | **紅方**｜紅方摧毀藍方主營 |
| 時長 | 182.6 秒（實際花費 349.3 秒） |
| 主營剩餘 | 藍 0 / 紅 1406 |
| 回放重算一致 | 是 |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、3651 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 101.7s | 3 |
| 紅方 | 2400 → 1406 | 994 | 17 次 / 1020 | 100% | 0 | 26 | 235.7s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 2 | 紅方 |
| 陽眼中繼點（K7） | 紅方 @ 14s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 183 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1620 | 1260 | 660 | 60 | 0 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1406 | 1406 | 1406 | 1406 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。


## AI 統計

| 方 | 名稱 | 思考強度 | 決策 | 有效 | 格式錯 | 呼叫錯誤 | 解鎖後才生效 | 被下一回合取代 | 截斷 | 開局用預設 | 平均延遲 | 輸入/快取/輸出/思考 tokens | 估算費用 |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|
| 紅方 | gemini-4-hydrogen-antigravity | 預設 | 18 | 18 | 0 | 0 | 0 | 0 | 0 | 否 | 18386ms | 0 / 0 / 0 / 0 | - |

## 紅方：戰報 → 指令

| 秒 | 己方主營 | 中繼點 | 視野內敵軍 | 受攻擊單位 | AI 想法 | 指令 | 結果 |
|---:|---:|---|---:|---|---|---|---|
| 10 | 2400 | F4:中 K7:中 | 5 | R5←2 | 1. RL2(K7)紅佔領6/10秒、RL1(F4)藍佔領6.1/10秒 2. 敵B4/B5無人機@J9/J8圍攻R5，B2狗@G6、B3工蜂@G5、B1重裝@ | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→K7 hold；R4→K7 hold；R5→K7 evade | accepted |
| 20 | 2340 | F4:藍 K7:紅 | 5 | R2←2 R5←2 | 1. RL2(K7)紅持、RL1(F4)藍持 2. R5無人機48%@N8撤往K7中，敵B5無人機殘血66@L9、B4(185)@M10、B2狗(346)@J6 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→K7 hold；R4→K7 hold；R5→K7 evade | accepted |
| 30 | 2220 | F4:藍 K7:紅 | 5 | R2←2 R3←1 R5←2 | 1. RL2(K7)紅持、RL1(F4)藍持 2. 靜電風暴C1-I5涵蓋敵B1@I5(0護甲)；B2狗258@J6、B5(102)@L8、B4(101)@O4 | HQ repair_aura；R1→K7 hold；R2→K7 hold；R3→K7 hold；R4→K7 hold；R5→O9 evade | accepted |
| 40 | 2100 | F4:藍 K7:紅 | 5 | R2←2 R3←2 R5←1 | 1. RL2(K7)紅持、RL1(F4)藍持 2. 敵B4無人機僅剩17血@L8、B5僅剩84血@L8、B2狗214@J6；我方R5已回血至50%、R2回血至4 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 50 | 2040 | F4:藍 K7:紅⚔ | 4 | R2←2 R3←3 R5←1 | 1. RL2(K7)紅持爭奪中、RL1(F4)藍持 2. B4已陣亡！B2狗僅剩105血@K8、B5無人機僅剩89血@L8；我方全員69%-100%健康 3.  | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 60 | 1920 | F4:藍 K7:紅⚔ | 4 | R2←1 R3←2 | 1. RL2(K7)紅持爭奪中、RL1(F4)藍持無人防守 2. 我方全員80%-100%健康，敵B2狗82血@K8、B5無人機89血@L8 3. 主營1920 | HQ radar_pulse；R1→K7 hold；R2→J6 advance；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 70 | 1800 | F4:藍 K7:紅⚔ | 4 | R2←1 R3←2 | 1. RL2(K7)紅持爭奪中、RL1(F4)藍持 2. 靜電風暴B6-H10不影響K7；B2狗僅剩50血@K8、B5無人機89血@L8 3. 主營1800(- | HQ radar_pulse；R1→K7 hold；R2→J6 advance；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 80 | 1740 | F4:藍 K7:紅⚔ | 4 | R2←1 R3←2 | 1. RL2(K7)紅持爭奪中、RL1(F4)藍持無人防守 2. B2狗僅剩29血@K8即將陣亡、B5(89)@L8；我方全員71%-100%健康 3. 主營1 | HQ radar_pulse；R1→K7 hold；R2→F4 advance；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 90 | 1620 | F4:藍 K7:紅⚔ | 4 | R2←1 R3←2 | 1. RL2(K7)紅持爭奪中、RL1(F4)藍持無人防守 2. B2狗僅剩8血@K8、B5無人機89血@L8，R1/R3/R4/R5足以守住K7並收掉殘血 3 | HQ radar_pulse；R1→K7 hold；R2→L4 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 100 | 1500 | F4:藍 K7:紅⚔ | 4 | R2←1 R3←3 | 1. RL2(K7)紅持爭奪中、RL1(F4)藍持無人防守 2. R2狗已就位L4(68%)，R3工蜂(42%)被B1/B2/B5集火 3. 主營1500(-1 | HQ radar_pulse；R1→K7 hold；R2→F4 hold；R3→M7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 110 | 1466 | F4:藍 K7:紅 | 3 | R2←1 R3←3 R5←2 | 1. RL2(K7)紅持、RL1(F4)紅方R2正在佔領(4.5/10秒) 2. B2狗已陣亡！B5無人機僅剩26血@L9，B1重裝@J6、B3工蜂@K9 3. | HQ radar_pulse；R1→K7 hold；R2→F4 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 120 | 1406 | F4:紅 K7:紅 | 2 | R3←1 R5←1 | 1. 116s成功佔領F4，雙中繼點F4/K7皆為紅方持有！ 2. B5已陣亡，敵方僅見B1重裝(859)@J6與B3工蜂@K9；我方5人全活 3. 主營140 | HQ radar_pulse；R1→K7 hold；R2→F4 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 130 | 1406 | F4:紅 K7:紅 | 2 | R5←1 | 1. 雙中繼點F4/K7皆為紅方持有，敵主營已降至<=1200 2. B1重裝降至760@J6、B3工蜂@K9；我方5人全活 3. 主營1406(+0) 4.  | HQ radar_pulse；R1→K7 hold；R2→F4 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 140 | 1406 | F4:紅 K7:紅 | 2 | R5←1 | 1. 雙中繼點F4/K7皆為紅方持有，敵主營<=1200血即將承受連續雙軌道打擊 2. B1重裝降至661@J6、B3工蜂@K9；我方5人全活 3. 主營140 | HQ radar_pulse；R1→K7 hold；R2→F4 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 150 | 1406 | F4:紅 K7:紅 | 2 | R5←1 | 1. 雙中繼點F4/K7皆為紅方持有，敵主營<=1200 2. B1重裝降至562@J6、B3工蜂@K9；我方5人全活 3. 主營1406(+0) 4. 目標： | HQ radar_pulse；R1→K7 hold；R2→F4 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 160 | 1406 | F4:紅 K7:紅 | 2 | R5←1 | 1. 雙中繼點F4/K7皆為紅方持有，敵主營已降至<=600血即將歸零 2. B1重裝降至463@J6；我方5人全活 3. 主營1406(+0) 4. 目標：R | HQ radar_pulse；R1→K7 hold；R2→F4 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 170 | 1406 | F4:紅 K7:紅 | 2 | R5←1 | 1. 雙中繼點F4/K7皆為紅方持有，敵主營<=600血且0.4秒後軌道打擊再臨 2. B1重裝降至363@J6；我方5人全活 3. 主營1406(+0) 4. | HQ radar_pulse；R1→K7 hold；R2→F4 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |
| 180 | 1406 | F4:紅 K7:紅 | 2 | R5←1 | 1. 雙中繼點F4/K7皆為紅方持有，敵主營<=600血即將歸零 2. B1重裝僅剩260@J6；我方5人全活 3. 主營1406(+0) 4. 目標：維持F4 | HQ radar_pulse；R1→K7 hold；R2→F4 hold；R3→K7 hold；R4→K7 hold；R5→K7 skirmish | accepted |

檔案：`replay.json`（可用 GameEngineV31 重算）、`decisions-<方>.jsonl`（每回合完整戰報、提示詞、模型原始回覆、token）。
