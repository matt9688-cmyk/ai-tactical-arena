# 第 3 場｜V3.3.2_BOT-r1｜模式 C 同步回合（文字戰報）

| 項目 | 內容 |
|---|---|
| 地圖 / 種子 | taiji / 20261203 |
| 預算 | 藍 100 vs 紅 100 |
| 藍方 | gemini-3.8-flash-antigravity（external） |
| 紅方 | PC1（pc） |
| 規則書 | BOT_RULES.md（sha 3e72272dfb8c） |
| 戰術提示詞 | BOT_STRATEGY_PROMPT.md（sha d7cea35ba983） |
| 戰報 | 每 10 秒，共 23 回合（bot-report-1，只含迷霧內資訊） |
| 結果 | **藍方**｜時間到｜依主營剩餘血量判定 (751 vs 575) |
| 時長 | 240 秒（實際花費 403.8 秒） |
| 主營剩餘 | 藍 751 / 紅 575 |
| 回放重算一致 | 是 |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 751 | 1649 | 39 次 / 2340 | 100% | 0 | 691 | 221.1s | 0 |
| 紅方 | 2400 → 575 | 1825 | 37 次 / 2220 | 100% | 0 | 395 | 230.9s | 3 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 2 | 紅方 |
| 陽眼中繼點（K7） | 紅方 @ 14.3s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1625 | 1376 | 1088 | 788 | 692 | 751 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 1115 | 815 | 575 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。


## AI 統計

| 方 | 名稱 | 思考強度 | 決策 | 有效 | 格式錯 | 呼叫錯誤 | 解鎖後才生效 | 被下一回合取代 | 截斷 | 開局用預設 | 平均延遲 | 輸入/快取/輸出/思考 tokens | 估算費用 |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|
| 藍方 | gemini-3.8-flash-antigravity | 預設 | 23 | 23 | 0 | 0 | 0 | 0 | 0 | 否 | 16655ms | 0 / 0 / 0 / 0 | - |

## 藍方：戰報 → 指令

| 秒 | 己方主營 | 中繼點 | 視野內敵軍 | 受攻擊單位 | AI 想法 | 指令 | 結果 |
|---:|---:|---|---:|---|---|---|---|
| 10 | 2400 | F4:中 K7:中 | 4 | B1←3 B4←2 B5←3 | 1. 中繼點：RL1(F4)中立，藍方佔領中 6.2/10秒；RL2(K7)在迷霧中。2. 敵軍4隻集結於 I6/J6，我方前鋒微損。3. 己方主營滿血。4.  | HQ radar_pulse；B1→F4 advance；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 20 | 2340 | F4:藍 K7:紅 | 5 | B1←3 B4←3 B5←1 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 敵軍集結於 I6/J5，R4 無人機(232HP)殘血。我方主力落位 F4 防線。3. 己方 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 30 | 2220 | F4:藍 K7:紅 | 5 | B4←3 B5←3 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 敵軍主力在 J5/I6，我方無人機後撤中。暴雨在敵方半場 L3-P6。3. 己方主營 222 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 evade；B4→D4 evade；B5→D4 evade | accepted |
| 40 | 2100 | F4:藍 K7:紅 | 5 | B1←3 B3←3 B4←3 B5←1 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 敵軍 R2 狗突進至 G5(409HP)，我方 B3 工蜂在 F5 遭攻擊(174HP)。3 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→E4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 50 | 2040 | F4:藍 K7:紅 | 5 | B1←4 B3←1 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 敵軍 R2 狗在 G5(385HP)，我方 B1 狗在 F4 承傷(278HP)，B3 工蜂 | HQ repair_aura；B1→B2 evade；B2→F4 hold；B3→B2 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 60 | 1920 | F4:藍⚔ K7:紅 | 5 | B1←3 B2←4 B4←2 B5←1 | 1. 中繼點：RL1(F4)藍方持有爭奪中，RL2(K7)紅方持有。全圖沙塵暴利於狗近戰。2. 我方 B1 狗已回滿血至 447HP，B3 工蜂 290HP，B | HQ radar_pulse；B1→F4 advance；B2→F4 hold；B3→E4 evade；B4→D4 evade；B5→E4 skirmish | accepted |
| 70 | 1800 | F4:藍⚔ K7:紅 | 5 | B2←3 B5←2 | 1. 中繼點：RL1(F4)藍方持有爭奪中，RL2(K7)紅方持有。2. 敵 R2 狗在 G5 殘血(353HP)。我方 B1 滿血 447HP，B2 768H | HQ radar_pulse；B1→G5 advance；B2→F4 hold；B3→F4 evade；B4→D4 skirmish；B5→D4 skirmish | accepted |
| 80 | 1740 | F4:藍⚔ K7:紅 | 5 | B2←4 B5←2 | 1. 中繼點：RL1(F4)藍方持有爭奪中，RL2(K7)紅方持有。2. 敵 R2 狗血量跌至 324HP。我方 B1 滿血 447HP 輸出強勁，B2 684 | HQ radar_pulse；B1→G5 advance；B2→F4 hold；B3→F4 evade；B4→D4 skirmish；B5→D4 skirmish | accepted |
| 90 | 1625 | F4:藍⚔ K7:紅 | 5 | B2←4 | B1與B2在F4死守爭奪點，集火殘血R2機器狗；B3前進至F4支援B2維修；無人機B4、B5在E4協同集火R2。 | HQ radar_pulse；B1→= advance；B2→= hold；B3→= evade；B4→= skirmish；B5→= skirmish | accepted |
| 100 | 1507 | F4:藍⚔ K7:紅 | 5 | B2←4 | 持續集火殘血R2機器狗（HP 177），B2在F4維持hold陣線，B3進駐F4進行維修，無人機遠程補刀。 | HQ radar_pulse；B1→= advance；B2→= hold；B3→= evade；B4→= skirmish；B5→= skirmish | accepted |
| 110 | 1452 | F4:藍⚔ K7:紅 | 5 | B2←4 | R2機器狗僅剩110血，全員持續聚焦low_hp將其擊殺；B2繼續固守F4中繼點。 | HQ radar_pulse；B1→= advance；B2→= hold；B3→= evade；B4→= skirmish；B5→= skirmish | accepted |
| 120 | 1376 | F4:藍 K7:紅 | 5 | B1←4 B2←4 | RL1已解除爭奪；R2僅剩44血，B1拉回F4避免冒進，與無人機及B2一同擊沉R2；B3至F4修復友軍。 | HQ radar_pulse；B1→= skirmish；B2→= hold；B3→= evade；B4→= skirmish；B5→= skirmish | accepted |
| 130 | 1268 | F4:藍 K7:紅 | 4 | B1←4 | R2已被消滅，R4無人機殘血65；B1血量降至205，後撤至D3脫離火網；B2堅守F4，無人機與B2集火消滅R4。 | HQ radar_pulse；B1→= evade；B2→= hold；B3→= evade；B4→= skirmish；B5→= skirmish | accepted |
| 140 | 1208 | F4:藍 K7:紅 | 3 | B1←3 B2←2 B4←3 B5←3 | R4已被擊殺，R5僅剩76血；B1與無人機後撤至E4/D4拉開距離，集火消滅R5；B2在F4維持hold抗線，B3維修。 | HQ radar_pulse；B1→= evade；B2→= hold；B3→= evade；B4→= skirmish；B5→= skirmish | accepted |
| 150 | 1088 | F4:藍 K7:紅 | 1 | B1←2 B2←1 B4←2 | 敵方無人機全滅，僅剩R1重裝兵；B1撤退至D4休整，避免與重裝硬碰；B2在F4 hold防線，B3就近維修B2，雙無人機在D4風箏輸出。 | HQ radar_pulse；B1→= evade；B2→= hold；B3→= evade；B4→= skirmish；B5→= skirmish | accepted |
| 160 | 968 | F4:藍 K7:紅 | 1 | B1←1 B4←1 | 敵方僅剩R1重裝兵（HP 640）；B1後撤至D4拉開距離，B2在F4維持hold正面接戰並由B3維修，無人機在D4集火R1。 | HQ radar_pulse；B1→= evade；B2→= hold；B3→= evade；B4→= skirmish；B5→= skirmish | accepted |
| 170 | 908 | F4:藍 K7:紅 | 1 | B1←1 B4←1 B5←1 | R1重裝兵剩餘455血；B1與B4血量偏低，強制evade撤退至B2主營方向避戰；B2在F4維持hold正面抗衡，B5遠程輸出。 | HQ radar_pulse；B1→= evade；B2→= hold；B3→= evade；B4→= evade；B5→= skirmish | accepted |
| 180 | 788 | F4:藍 K7:紅 | 2 | B1←1 | B2重裝兵向前推進接管戰鬥吸引R1仇恨，掩護殘血B1（HP 146）撤回B2方向；B4在D4休整，B5遠程輸出。 | HQ radar_pulse；B1→= evade；B2→= advance；B3→= evade；B4→= evade；B5→= skirmish | accepted |
| 190 | 728 | F4:藍 K7:紅 | 2 | B1←1 B5←1 | B2推進至G5正面重創R1重裝兵，無人機與後方單位掩護輸出；B1持續向B2方向後撤脫離危險。 | HQ radar_pulse；B1→= evade；B2→= advance；B3→= evade；B4→= evade；B5→= skirmish | accepted |
| 200 | 652 | F4:藍 K7:紅 | 1 | B1←1 B5←1 | 切換主營為repair_aura光環快速治療後撤的B1、B4、B5；B2在F4維持hold死守RL1中繼點，B3維修B2。 | HQ repair_aura；B1→= evade；B2→= hold；B3→= evade；B4→= evade；B5→= evade | accepted |
| 210 | 692 | F4:藍 K7:紅 | 1 | B2←1 | 持續repair_aura光環治療殘血單位；B2在F4維持hold死守RL1中繼點，B3前往F4支援維修B2；B1、B4、B5在D3/D4持續回血。 | HQ repair_aura；B1→= evade；B2→= hold；B3→= evade；B4→= evade；B5→= evade | accepted |
| 220 | 792 | F4:藍 K7:紅 | 2 | B2←1 | 倒數20秒；主營持續repair_aura回血；B2堅守F4確保RL1持有權；B3前往維修B2；其餘單位安全待命。 | HQ repair_aura；B1→= evade；B2→= hold；B3→= evade；B4→= evade；B5→= evade | accepted |
| 230 | 759 | F4:藍 K7:紅 | 2 | B2←1 | 最後10秒；RL1紅方無法在時間結束前完成佔領，仍為藍方持有；全員後撤至主營B2/D3安全區，主營維持repair_aura光環確保全員生存。 | HQ repair_aura；B1→= evade；B2→= evade；B3→= evade；B4→= evade；B5→= evade | accepted |

檔案：`replay.json`（可用 GameEngineV31 重算）、`decisions-<方>.jsonl`（每回合完整戰報、提示詞、模型原始回覆、token）。
