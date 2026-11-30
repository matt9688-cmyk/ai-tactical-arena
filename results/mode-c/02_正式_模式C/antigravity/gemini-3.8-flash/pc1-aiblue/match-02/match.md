# 第 2 場｜V3.3.2_BOT-r1｜模式 C 同步回合（文字戰報）

| 項目 | 內容 |
|---|---|
| 地圖 / 種子 | taiji / 20261202 |
| 預算 | 藍 100 vs 紅 100 |
| 藍方 | gemini-3.8-flash-antigravity（external） |
| 紅方 | PC1（pc） |
| 規則書 | BOT_RULES.md（sha 3e72272dfb8c） |
| 戰術提示詞 | BOT_STRATEGY_PROMPT.md（sha d7cea35ba983） |
| 戰報 | 每 10 秒，共 23 回合（bot-report-1，只含迷霧內資訊） |
| 結果 | **藍方**｜時間到｜依主營剩餘血量判定 (894 vs 887) |
| 時長 | 240 秒（實際花費 404.8 秒） |
| 主營剩餘 | 藍 894 / 紅 887 |
| 回放重算一致 | 是 |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 894 | 1506 | 38 次 / 2280 | 100% | 0 | 774 | 226.3s | 0 |
| 紅方 | 2400 → 887 | 1513 | 38 次 / 2280 | 100% | 0 | 767 | 225.8s | 3 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 14.3s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1633 | 1338 | 1052 | 853 | 938 | 894 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 902 | 1047 | 887 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。


## AI 統計

| 方 | 名稱 | 思考強度 | 決策 | 有效 | 格式錯 | 呼叫錯誤 | 解鎖後才生效 | 被下一回合取代 | 截斷 | 開局用預設 | 平均延遲 | 輸入/快取/輸出/思考 tokens | 估算費用 |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|
| 藍方 | gemini-3.8-flash-antigravity | 預設 | 23 | 23 | 0 | 0 | 0 | 0 | 0 | 否 | 16856ms | 0 / 0 / 0 / 0 | - |

## 藍方：戰報 → 指令

| 秒 | 己方主營 | 中繼點 | 視野內敵軍 | 受攻擊單位 | AI 想法 | 指令 | 結果 |
|---:|---:|---|---:|---|---|---|---|
| 10 | 2400 | F4:中 K7:中 | 4 | B1←3 B4←2 B5←3 | 1. 中繼點：RL1(F4)中立，藍方佔領中 6.2/10秒；RL2(K7)在迷霧中。2. 敵軍4隻集結於 I6/J6，我方前鋒微損。3. 己方主營滿血。4.  | HQ radar_pulse；B1→F4 advance；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 20 | 2340 | F4:藍 K7:紅 | 5 | B1←3 B4←3 B5←1 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 敵軍集結於 I6/J5，R4 無人機(232HP)殘血。我方主力全速落位 F4。3. 己方主 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 30 | 2220 | F4:藍 K7:紅 | 5 | B4←3 B5←3 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 敵軍主力在 I6/J5，我方無人機後撤中。3. 己方主營 2220 (-120 軌道打擊)。 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 evade；B4→D4 evade；B5→D4 evade | accepted |
| 40 | 2100 | F4:藍 K7:紅 | 5 | B1←2 B3←3 B4←1 B5←3 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 敵軍 R2 狗突進至 G5(418HP)，我方 B3 工蜂殘血(102HP)後撤回血中。3. | HQ repair_aura；B1→F4 hold；B2→F4 hold；B3→B2 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 50 | 2040 | F4:藍 K7:紅 | 5 | B1←4 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 敵 R2 狗在 G5 殘血(351HP)，我方 B1 狗在 F4 承傷過大(165HP)需後 | HQ repair_aura；B1→B2 evade；B2→F4 hold；B3→B2 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 60 | 1920 | F4:藍⚔ K7:紅 | 5 | B1←4 B2←4 | 1. 中繼點：RL1(F4)藍方持有爭奪中，RL2(K7)紅方持有。2. 我方 B1 狗回血至 393HP，B3 工蜂 213HP。敵 R2 殘血 321HP。 | HQ radar_pulse；B1→F4 advance；B2→F4 hold；B3→E4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 70 | 1813 | F4:藍⚔ K7:紅 | 5 | B1←4 B2←4 | 1. 中繼點：RL1(F4)藍方持有爭奪中，RL2(K7)紅方持有。2. 敵 R2 狗在 G5 殘血(288HP)。我方全軍5隻血量均在70%以上。3. 己方主 | HQ radar_pulse；B1→G5 advance；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 80 | 1753 | F4:藍⚔ K7:紅 | 5 | B1←4 | 1. 中繼點：RL1(F4)藍方持有爭奪中，RL2(K7)紅方持有。2. 敵 R2 狗血量持續被壓制至 216HP。我方 B1 承傷較大(269HP)需回撤 F | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 90 | 1633 | F4:藍⚔ K7:紅 | 5 | B1←4 | 1. 中繼點：RL1(F4)藍方持有爭奪中，RL2(K7)紅方持有。2. 敵 R2 狗血量跌至 144HP 瀕臨潰散。我方 B1 承傷較高(199HP)需及時後 | HQ radar_pulse；B1→E4 evade；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 100 | 1518 | F4:藍⚔ K7:紅 | 5 | B2←4 | 1. 中繼點：RL1(F4)藍方持有爭奪中，RL2(K7)紅方持有。2. 敵 R2 狗血量 165HP。我方 B1 狗已回血至 316HP 重新具備參戰能力。3 | HQ radar_pulse；B1→G5 advance；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 110 | 1458 | F4:藍⚔ K7:紅 | 5 | B1←3 B2←3 | 1. 中繼點：RL1(F4)藍方持有爭奪中，RL2(K7)紅方持有。2. 敵 R2 狗血量跌破百點至 93HP 瀕死，敵主力仍集結於 G5。我方全軍5隻健在。3 | HQ radar_pulse；B1→G5 advance；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 120 | 1338 | F4:藍 K7:紅 | 5 | B1←4 B2←1 B4←2 B5←1 | 1. 中繼點：RL1(F4)藍方持有，爭奪已解除！RL2(K7)紅方持有。2. 敵 R2 狗僅存 26HP，一擊即倒。我方 B1 262HP、B2 565HP。 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 130 | 1218 | F4:藍 K7:紅 | 4 | B1←3 B4←4 B5←2 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 敵 R2 狗已被 B2 重裝擊殺！敵 R4 無人機僅存 31HP 瀕死。我方全軍存活。3.  | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 evade；B4→D4 evade；B5→E4 skirmish | accepted |
| 140 | 1172 | F4:藍 K7:紅 | 4 | B5←3 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 敵 R4(64HP)與 R5(98HP)雙無人機皆殘血。我方 B5(64HP)急需後撤回血。 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 evade；B4→D4 skirmish；B5→B2 evade | accepted |
| 150 | 1052 | F4:藍 K7:紅 | 4 | B1←3 B4←3 B5←3 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 敵 R5(58HP)與 R4(79HP)無人機皆極度殘血。我方雙無人機後撤中。3. 己方主營 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 evade；B4→D4 evade；B5→B2 evade | accepted |
| 160 | 932 | F4:藍 K7:紅 | 4 | B1←3 B4←3 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 敵雙無人機退至 I6(約104HP)。我方 B1 狗在 F4 承傷(197HP)需微調後撤至 | HQ repair_aura；B1→E4 evade；B2→F4 hold；B3→F4 evade；B4→D4 evade；B5→B2 evade | accepted |
| 170 | 961 | F4:藍 K7:紅 | 1 | B1←1 B2←1 | 1. 中繼點：RL1(F4)藍方持有，未受爭奪。2. 敵軍僅剩 R1 重裝(883HP)在 G5。我方 B3 工蜂回滿血 300HP 正全力維修前線。3. 己方 | HQ repair_aura；B1→E4 hold；B2→F4 hold；B3→F4 evade；B4→D4 skirmish；B5→D4 skirmish | accepted |
| 180 | 853 | F4:藍 K7:紅 | 3 | B1←3 B2←2 | 1. 中繼點：RL1(F4)藍方持有，未受爭奪。2. 敵軍集結於 G5，R4/R5 無人機約 104HP。我方 B1 狗(168HP)需退至 D4 避開集火。3 | HQ repair_aura；B1→D4 evade；B2→F4 hold；B3→F4 evade；B4→D4 skirmish；B5→D4 skirmish | accepted |
| 190 | 889 | F4:藍⚔ K7:紅 | 1 | B1←3 | 1. 中繼點：RL1(F4)藍方持有爭奪中。2. 戰報確認 B2 重裝一舉雙殺敵 R4 與 R5 無人機！敵軍僅剩孤立無援的 R1 重裝(756HP)。我方5隻 | HQ repair_aura；B1→D4 evade；B2→F4 hold；B3→F4 evade；B4→D4 skirmish；B5→D4 skirmish | accepted |
| 200 | 910 | F4:藍⚔ K7:紅 | 1 | B1←1 | 1. 中繼點：RL1(F4)藍方持有爭奪中。遊戲剩餘 40 秒。2. 敵 R1 重裝血量降至 626HP。我方全員存活，前線火力充沛。3. 己方主營 910。4 | HQ repair_aura；B1→D4 evade；B2→F4 hold；B3→F4 evade；B4→D4 skirmish；B5→D4 skirmish | accepted |
| 210 | 938 | F4:藍⚔ K7:紅 | 1 | B1←1 B2←1 B4←1 B5←1 | 1. 中繼點：RL1(F4)藍方持有爭奪中。全圖沙塵暴降臨。2. 敵 R1 重裝跌破半血至 496HP。我方全員存活，雙無人機略受擦傷需微撤保命。3. 己方主營 | HQ repair_aura；B1→D4 evade；B2→F4 hold；B3→F4 evade；B4→C4 evade；B5→C4 evade | accepted |
| 220 | 1048 | F4:藍⚔ K7:紅 | 1 | B2←1 | 1. 中繼點：RL1(F4)藍方持有爭奪中。遊戲剩餘 20 秒。2. 敵 R1 重裝 426HP。我方雙無人機已滿血(約255HP)，B3 工蜂滿血，主營高達  | HQ repair_aura；B1→D4 evade；B2→F4 hold；B3→F4 evade；B4→D4 skirmish；B5→D4 skirmish | accepted |
| 230 | 970 | F4:藍⚔ K7:紅 | 2 | B2←1 | 1. 中繼點：RL1(F4)藍方持有爭奪中。本局最後10秒。2. 敵僅存孤立殘血重裝(400HP)與工蜂。我方5隻單位全部存活(工蜂與雙無人機皆滿血)。3. 己 | HQ repair_aura；B1→D4 evade；B2→F4 hold；B3→F4 evade；B4→D4 skirmish；B5→D4 skirmish | accepted |

檔案：`replay.json`（可用 GameEngineV31 重算）、`decisions-<方>.jsonl`（每回合完整戰報、提示詞、模型原始回覆、token）。
