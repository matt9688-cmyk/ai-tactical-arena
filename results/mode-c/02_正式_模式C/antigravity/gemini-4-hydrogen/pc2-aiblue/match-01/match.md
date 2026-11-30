# 第 1 場｜V3.3.2_BOT-r1｜模式 C 同步回合（文字戰報）

| 項目 | 內容 |
|---|---|
| 地圖 / 種子 | taiji / 20261201 |
| 預算 | 藍 100 vs 紅 100 |
| 藍方 | gemini-4-hydrogen-antigravity（external） |
| 紅方 | PC2（pc） |
| 規則書 | BOT_RULES.md（sha 3e72272dfb8c） |
| 戰術提示詞 | BOT_STRATEGY_PROMPT.md（sha d7cea35ba983） |
| 戰報 | 每 10 秒，共 18 回合（bot-report-1，只含迷霧內資訊） |
| 結果 | **藍方**｜藍方摧毀紅方主營 |
| 時長 | 183.8 秒（實際花費 348.3 秒） |
| 主營剩餘 | 藍 1921 / 紅 0 |
| 回放重算一致 | 是 |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、3676 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 1921 | 479 | 14 次 / 840 | 100% | 0 | 361 | 254.9s | 1 |
| 紅方 | 2400 → 0 | 2400 | 43 次 / 2521 | 100% | 0 | 121 | 84s | 3 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.9s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 14.9s | 2 | 藍方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 184 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1761 | 1701 | 1921 | 1921 | 1921 |
| 紅方主營 | 2400 | 2220 | 2041 | 1741 | 1201 | 601 | 1 | 0 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。


## AI 統計

| 方 | 名稱 | 思考強度 | 決策 | 有效 | 格式錯 | 呼叫錯誤 | 解鎖後才生效 | 被下一回合取代 | 截斷 | 開局用預設 | 平均延遲 | 輸入/快取/輸出/思考 tokens | 估算費用 |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|
| 藍方 | gemini-4-hydrogen-antigravity | 預設 | 18 | 18 | 0 | 0 | 0 | 0 | 0 | 否 | 18171ms | 0 / 0 / 0 / 0 | - |

## 藍方：戰報 → 指令

| 秒 | 己方主營 | 中繼點 | 視野內敵軍 | 受攻擊單位 | AI 想法 | 指令 | 結果 |
|---:|---:|---|---:|---|---|---|---|
| 10 | 2400 | F4:中 K7:中 | 5 | B5←2 | 1. RL1(F4)藍方佔領6.1/10秒，RL2(K7)紅方佔領5/10秒 2. 敵方R4/R5無人機@I6圍攻B5，R2狗@J5、R3工蜂@J6、R1重裝@ | HQ radar_pulse；B1→F4 hold；B2→F4 advance；B3→F4 evade；B4→F4 evade；B5→F4 evade | accepted |
| 20 | 2340 | F4:藍 K7:紅 | 5 | B2←2 B3←2 B4←2 B5←2 | 1. RL1(F4)藍持、RL2(K7)紅持 2. 紅軍主力全數壓向F4（R4/R5無人機@H4其中R5殘血115、R2狗與R3工蜂@I5、R1重裝@J6） 3 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 evade；B4→F4 evade；B5→F4 skirmish | accepted |
| 30 | 2220 | F4:藍 K7:紅 | 5 | B2←2 B4←2 B5←4 | 1. RL1(F4)藍持、RL2(K7)紅持 2. 靜電風暴C1-I5涵蓋F4(剩19秒)，B5無人機@J3被4敵軍集火(承傷297)，敵R2狗@I4、R3工蜂 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 evade；B4→F4 evade；B5→D4 evade | accepted |
| 40 | 2100 | F4:藍 K7:紅 | 5 | B3←4 B4←2 B5←4 | 1. RL1(F4)藍持、RL2(K7)紅持 2. 靜電風暴剩9秒，B3工蜂@G6血量51%且B4@I5因evade跑偏被集火；敵R2狗@H5、R1重裝@J5、 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→D4 hold；B4→E4 hold；B5→F4 skirmish | accepted |
| 50 | 2040 | F4:藍 K7:紅 | 5 | B3←2 B4←2 | 1. RL1(F4)藍持、RL2(K7)紅持 2. 靜電風暴已結束；B3工蜂@G6殘血44%與B4@I5正遭R1(@I5)、R2(@H5)、R4/R5(@J4) | HQ radar_pulse；B1→H4 advance；B2→H5 advance；B3→B2 evade；B4→F4 hold；B5→H5 skirmish | accepted |
| 60 | 1920 | F4:藍⚔ K7:紅 | 5 | B3←2 B4←3 | 1. RL1(F4)藍持但被R3工蜂爭奪中、RL2(K7)紅持 2. R2殘血狗(214)@D3追擊B3(11%)，R3工蜂@F4，R1重裝@H5，R4/R5無 | HQ repair_aura；B1→F4 hold；B2→F4 advance；B3→B2 evade；B4→B2 evade；B5→D3 skirmish | accepted |
| 70 | 1832 | F4:藍⚔ K7:紅 | 5 | B3←1 B5←4 | 1. RL1(F4)藍持爭奪中、RL2(K7)紅持 2. B4陣亡，B3(31%)與B5(18%)在B2主營旁撤退回血，敵R2狗(290)@D3、R3工蜂(58 | HQ repair_aura；B1→F4 hold；B2→D3 advance；B3→B2 evade；B5→B2 evade | accepted |
| 80 | 1861 | F4:藍⚔ K7:紅 | 4 | B2←2 B3←3 B5←3 | 1. RL1(F4)藍持爭奪中、RL2(K7)紅持 2. R3工蜂已陣亡，R2狗殘血104@E4，R4/R5無人機@D3，R1重裝@G4；B5已滿血@B2，B3 | HQ repair_aura；B1→F4 hold；B2→E4 advance；B3→B2 evade；B5→E4 skirmish | accepted |
| 90 | 1761 | F4:藍⚔ K7:紅 | 4 | B2←2 B3←3 B5←2 | 1. RL1(F4)藍持爭奪中，RL2(K7)藍方B2正佔領中(1.1/10秒) 2. R2狗殘血13@M8撤退、R5無人機殘血51@G3、R4無人機@G2、R | HQ repair_aura；B1→F4 hold；B2→K7 hold；B3→B2 hold；B5→F4 skirmish | accepted |
| 100 | 1701 | F4:藍⚔ K7:藍⚔ | 4 | B1←1 B2←1 B3←1 B5←3 | 1. RL1(F4)與RL2(K7)皆為藍方持有！(雙中繼點) 2. R5已陣亡，R4無人機殘血90@F2、R1重裝@F4與B1單挑、R3工蜂(103)@L7與 | HQ focus_fire；B1→F4 hold；B2→K7 hold；B3→F4 hold；B5→F4 skirmish | accepted |
| 110 | 1701 | F4:藍⚔ K7:藍 | 3 | B1←1 B2←2 B5←2 | 1. 雙中繼點F4/K7皆為藍方持有 2. R4已陣亡，敵方僅剩R1重裝@G4、R2狗(218)@M7、R3工蜂(109)@N8；B5殘血15%撤往主營，B3前 | HQ repair_aura；B1→F4 hold；B2→K7 hold；B3→F4 hold；B5→B2 evade | accepted |
| 120 | 1701 | F4:藍⚔ K7:藍 | 3 | B2←2 B5←1 | 1. RL1(F4)藍持爭奪中，RL2(K7)紅方佔領中(5.2/10秒) 2. R1重裝(834)@F4與R2狗(218)@H6；B2狗28%回B2回血，B3 | HQ repair_aura；B1→F4 hold；B2→B2 evade；B3→F4 hold；B5→F4 skirmish | accepted |
| 130 | 1735 | F4:藍⚔ K7:藍 | 3 | B1←2 B2←1 B5←1 | 1. 雙中繼點F4/K7皆為藍方持有，敵方主營已降至<=1200 2. R1重裝(881)@E3深入我方半場，R2狗(105)@G5、R3工蜂(150)@G4； | HQ focus_fire；B1→F4 hold；B2→E3 advance；B3→E4 hold；B5→F4 skirmish | accepted |
| 140 | 1875 | F4:藍⚔ K7:藍 | 3 | B1←2 B2←1 | 1. 雙中繼點F4/K7皆為藍方持有，敵主營<=1200 2. R2狗殘血41@G5、R3工蜂150@G4、R1重裝960@E3；濃霧再起剩2秒 3. 主營+1 | HQ focus_fire；B1→F4 hold；B2→F4 advance；B3→D3 advance；B5→F4 skirmish | accepted |
| 150 | 1921 | F4:藍⚔ K7:藍 | 3 | B1←2 B2←1 | 1. 雙中繼點F4/K7皆為藍方持有 2. R2狗僅剩35血@G5、R3工蜂150@G4、R1重裝960@E3；我方B1 80%@F4、B2 80%@D3、B3 | HQ focus_fire；B1→F4 hold；B2→F4 advance；B3→E4 hold；B5→F4 skirmish | accepted |
| 160 | 1921 | F4:藍⚔ K7:藍 | 3 | B1←2 | 1. 雙中繼點F4/K7皆為藍方持有，敵主營已降至<=600血，再數輪軌道打擊即可獲勝 2. R1重裝@E3、R2狗28血@G5、R3工蜂150@G4；我方B1 | HQ focus_fire；B1→F4 hold；B2→F4 advance；B3→E4 hold；B5→F4 skirmish | accepted |
| 170 | 1921 | F4:藍⚔ K7:藍 | 3 | B1←2 | 1. 雙中繼點F4/K7皆為藍方持有，敵主營<=600血，1.7秒後雙打擊再臨 2. R2狗20血@G5、R3工蜂150@G4、R1重裝@E3；我方全員79%- | HQ focus_fire；B1→F4 hold；B2→F4 advance；B3→E4 hold；B5→F4 skirmish | accepted |
| 180 | 1921 | F4:藍⚔ K7:藍 | 2 | B1←2 | 1. 雙中繼點F4/K7皆為藍方持有，敵主營<=600血即將歸零 2. R2狗已陣亡，敵方僅剩R1重裝@E3與R3工蜂(143)@G4；我方4單位皆健康 3.  | HQ focus_fire；B1→F4 hold；B2→F4 advance；B3→E4 hold；B5→F4 skirmish | accepted |

檔案：`replay.json`（可用 GameEngineV31 重算）、`decisions-<方>.jsonl`（每回合完整戰報、提示詞、模型原始回覆、token）。
