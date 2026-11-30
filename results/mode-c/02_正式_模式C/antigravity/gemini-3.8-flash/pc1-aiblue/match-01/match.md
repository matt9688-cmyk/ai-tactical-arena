# 第 1 場｜V3.3.2_BOT-r1｜模式 C 同步回合（文字戰報）

| 項目 | 內容 |
|---|---|
| 地圖 / 種子 | taiji / 20261201 |
| 預算 | 藍 100 vs 紅 100 |
| 藍方 | gemini-3.8-flash-antigravity（external） |
| 紅方 | PC1（pc） |
| 規則書 | BOT_RULES.md（sha 3e72272dfb8c） |
| 戰術提示詞 | BOT_STRATEGY_PROMPT.md（sha d7cea35ba983） |
| 戰報 | 每 10 秒，共 23 回合（bot-report-1，只含迷霧內資訊） |
| 結果 | **藍方**｜時間到｜依主營剩餘血量判定 (737 vs 676) |
| 時長 | 240 秒（實際花費 468.2 秒） |
| 主營剩餘 | 藍 737 / 紅 676 |
| 回放重算一致 | 是 |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 737 | 1663 | 38 次 / 2280 | 100% | 0 | 617 | 226.3s | 0 |
| 紅方 | 2400 → 676 | 1724 | 38 次 / 2280 | 100% | 0 | 556 | 225.8s | 3 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 14.3s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1625 | 1344 | 1044 | 838 | 886 | 737 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 720 | 976 | 676 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。


## AI 統計

| 方 | 名稱 | 思考強度 | 決策 | 有效 | 格式錯 | 呼叫錯誤 | 解鎖後才生效 | 被下一回合取代 | 截斷 | 開局用預設 | 平均延遲 | 輸入/快取/輸出/思考 tokens | 估算費用 |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|
| 藍方 | gemini-3.8-flash-antigravity | 預設 | 23 | 23 | 0 | 0 | 0 | 0 | 0 | 否 | 18740ms | 0 / 0 / 0 / 0 | - |

## 藍方：戰報 → 指令

| 秒 | 己方主營 | 中繼點 | 視野內敵軍 | 受攻擊單位 | AI 想法 | 指令 | 結果 |
|---:|---:|---|---:|---|---|---|---|
| 10 | 2400 | F4:中 K7:中 | 4 | B1←3 B4←2 B5←3 | 1. 中繼點：RL1(F4)中立，藍方佔領進度 6.2/10 秒，未受爭奪；RL2(K7)中立迷霧中。2. 視野內敵軍4隻(R2狗、R3工蜂、R4無人機、R5無 | HQ radar_pulse；B1→F4 advance；B2→F4 hold；B3→F4 evade；B4→F4 skirmish；B5→F4 skirmish | accepted |
| 20 | 2340 | F4:藍 K7:紅 | 5 | B1←3 B4←3 B5←1 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有，雙方皆有軌道打擊。2. 敵軍全軍5隻集結在 I6/J5/J6，R4無人機(232HP)殘血。我方  | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 30 | 2220 | F4:藍 K7:紅 | 5 | B4←3 B5←3 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 敵軍主力在 J5/I6，我方 B4(158HP)與 B5(169HP)後撤時受傷。靜電風暴涵 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 evade；B4→D4 evade；B5→D4 evade | accepted |
| 40 | 2100 | F4:藍 K7:紅 | 5 | B1←3 B3←4 B4←3 B5←1 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 敵軍 R2 狗突進至 G5(397HP)，R4/R5在 H5，R1在 I5。我方 B3 工蜂 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→E4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 50 | 2040 | F4:藍 K7:紅 | 5 | B1←4 B3←1 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 敵軍 R2 狗在 G5 殘血(336HP)，我方 B1 狗在 F4 殘血(173HP)，B3 | HQ repair_aura；B1→B2 evade；B2→F4 hold；B3→B2 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 60 | 1920 | F4:藍⚔ K7:紅 | 5 | B1←4 B2←4 | 1. 中繼點：RL1(F4)藍方持有但爭奪中(contested: true)，因敵 R2 狗在 G5 圈內干擾。RL2(K7)紅方持有。2. 我方 B1 狗已 | HQ radar_pulse；B1→F4 advance；B2→F4 hold；B3→E4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 70 | 1800 | F4:藍⚔ K7:紅 | 5 | B2←4 | 1. 中繼點：RL1(F4)藍方持有但爭奪中，RL2(K7)紅方持有。敵方主營已降至 ≤1800。2. 敵軍 R2 狗殘血 305HP 位於 G5，R4/R5在 | HQ radar_pulse；B1→G5 advance；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 80 | 1742 | F4:藍⚔ K7:紅 | 5 | B2←4 | 1. 中繼點：RL1(F4)藍方持有爭奪中，RL2(K7)紅方持有。2. 敵 R2 狗血量持續被壓制至 238HP，我方 B1 滿血 407HP 正全力輸出，B | HQ radar_pulse；B1→G5 advance；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 90 | 1625 | F4:藍⚔ K7:紅 | 5 | B2←4 | 1. 中繼點：RL1(F4)藍方持有爭奪中，RL2(K7)紅方持有。2. 敵 R2 狗血量跌至 164HP 瀕臨陣亡，其餘敵軍被牽制。我方 B1 407HP 輸 | HQ radar_pulse；B1→G5 advance；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 100 | 1507 | F4:藍⚔ K7:紅 | 5 | B2←4 | 1. 中繼點：RL1(F4)藍方持有爭奪中，RL2(K7)紅方持有。2. 敵 R2 狗血量僅剩 88HP，即將倒下！後續低血量目標為 R4/R5 無人機。我方全 | HQ radar_pulse；B1→G5 advance；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 110 | 1464 | F4:藍 K7:紅 | 5 | B1←4 B2←4 | 1. 中繼點：RL1(F4)藍方持有，爭奪已解除！RL2(K7)紅方持有。2. 敵 R2 狗僅存 21HP 瀕死，R4/R5在 G4。我方 B1 狗承傷至 21 | HQ radar_pulse；B1→F4 skirmish；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 120 | 1344 | F4:藍 K7:紅 | 4 | B1←4 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 戰報確認我方 B4 無人機成功擊殺敵 R2 狗！敵 R4 無人機亦僅剩 16HP 瀕死。我方 | HQ radar_pulse；B1→F4 evade；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 130 | 1224 | F4:藍 K7:紅 | 3 | B1←3 B4←3 B5←2 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。敵方主營已降至 ≤1200。2. 敵 R4 無人機已被擊殺，R5 亦僅剩 44HP 瀕死，敵方僅存 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 evade；B4→D4 evade；B5→D4 evade | accepted |
| 140 | 1164 | F4:藍 K7:紅 | 3 | B1←2 B4←2 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。因濃霧再起重蓋迷霧。2. 敵軍 R5 無人機(123HP)突前至 G5，R3 工蜂在 I5。敵方已 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 150 | 1044 | F4:藍 K7:紅 | 3 | B1←2 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 敵 R5 無人機(104HP)在 G5，我方 B1 狗(196HP)在 F4 受遠程風箏承傷 | HQ radar_pulse；B1→E4 evade；B2→F4 hold；B3→F4 evade；B4→F4 skirmish；B5→F4 skirmish | accepted |
| 160 | 926 | F4:藍 K7:紅 | 3 | B2←2 B4←2 B5←2 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 敵 R5 無人機血量壓制至 81HP。我方雙無人機略受波及(約105HP)，B2 重裝 59 | HQ radar_pulse；B1→E4 hold；B2→F4 hold；B3→F4 evade；B4→E4 skirmish；B5→E4 skirmish | accepted |
| 170 | 866 | F4:藍 K7:紅 | 3 | B4←2 B5←2 | 1. 中繼點：RL1(F4)藍方持有，RL2(K7)紅方持有。2. 敵 R5 無人機殘血至 67HP，敵工蜂在 I6。我方雙無人機血量降至約93HP需退回 D4 | HQ radar_pulse；B1→G5 advance；B2→F4 hold；B3→F4 evade；B4→D4 evade；B5→D4 evade | accepted |
| 180 | 838 | F4:藍⚔ K7:紅 | 1 | B4←2 B5←2 | 1. 中繼點：RL1(F4)藍方持有但因敵 R1 重裝在 F5 而爭奪中。2. 戰報確認我方 B5 無人機擊殺敵 R5！敵軍僅剩 R1 重裝(820HP)孤軍突 | HQ radar_pulse；B1→F5 advance；B2→F4 hold；B3→F4 evade；B4→B2 evade；B5→D4 skirmish | accepted |
| 190 | 904 | F4:藍⚔ K7:紅 | 1 | B4←1 | 1. 中繼點：RL1(F4)藍方持有爭奪中。2. 敵軍僅剩孤立無援的 R1 重裝(血量降至 662HP)。我方全員存活，前線 B1、B2、B5 持續強勢集火。3 | HQ radar_pulse；B1→F5 advance；B2→F4 hold；B3→F4 evade；B4→B2 evade；B5→D4 skirmish | accepted |
| 200 | 915 | F4:藍⚔ K7:紅 | 1 | B4←1 | 1. 中繼點：RL1(F4)藍方持有爭奪中。2. 敵 R1 重裝血量已跌破半血至 506HP，敵方毫無增援。我方持續集火中。3. 己方主營 915。4. 本回合 | HQ radar_pulse；B1→F5 advance；B2→F4 hold；B3→F4 evade；B4→B2 evade；B5→D4 skirmish | accepted |
| 210 | 886 | F4:藍⚔ K7:紅 | 1 | B1←1 B4←1 | 1. 中繼點：RL1(F4)藍方持有爭奪中。全圖沙塵暴降臨(利好機器狗近戰)。2. 敵 R1 重裝血量崩跌至 343HP。我方 B1 171HP、B2 599H | HQ radar_pulse；B1→F5 advance；B2→F4 hold；B3→F4 evade；B4→B2 evade；B5→D4 skirmish | accepted |
| 220 | 826 | F4:藍⚔ K7:紅 | 2 | B1←1 | 1. 中繼點：RL1(F4)藍方持有爭奪中。遊戲剩餘最後 20 秒。2. 敵 R1 重裝 308HP，我方5隻單位全部存活。3. 己方主營 826。4. 本回合 | HQ radar_pulse；B1→E4 evade；B2→F4 hold；B3→F4 evade；B4→B2 evade；B5→D4 skirmish | accepted |
| 230 | 720 | F4:藍⚔ K7:紅 | 2 | B1←1 | 1. 中繼點：RL1(F4)藍方持有爭奪中。本局最後10秒。2. 敵軍僅剩殘血重裝(291HP)與工蜂。我方5隻單位全部存活無損員。3. 己方主營 720。4. | HQ radar_pulse；B1→D4 evade；B2→F4 hold；B3→F4 evade；B4→B2 evade；B5→D4 skirmish | accepted |

檔案：`replay.json`（可用 GameEngineV31 重算）、`decisions-<方>.jsonl`（每回合完整戰報、提示詞、模型原始回覆、token）。
