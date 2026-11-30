# 第 1 場｜V3.3.2_BOT-r1｜模式 C 同步回合（文字戰報）

| 項目 | 內容 |
|---|---|
| 地圖 / 種子 | taiji / 20261201 |
| 預算 | 藍 100 vs 紅 100 |
| 藍方 | gemini-3.8-flash-antigravity（external） |
| 紅方 | PC2（pc） |
| 規則書 | BOT_RULES.md（sha 3e72272dfb8c） |
| 戰術提示詞 | BOT_STRATEGY_PROMPT.md（sha d7cea35ba983） |
| 戰報 | 每 10 秒，共 23 回合（bot-report-1，只含迷霧內資訊） |
| 結果 | **紅方**｜時間到｜依地圖探索率判定 (66% vs 81%) |
| 時長 | 240 秒（實際花費 618 秒） |
| 主營剩餘 | 藍 120 / 紅 120 |
| 回放重算一致 | 是 |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 120 | 2280 | 38 次 / 2280 | 100% | 0 | 0 | 226.2s | 1 |
| 紅方 | 2400 → 120 | 2280 | 38 次 / 2280 | 100% | 0 | 0 | 224.6s | 1 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 15.5s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 720 | 420 | 120 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 720 | 420 | 120 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。


## AI 統計

| 方 | 名稱 | 思考強度 | 決策 | 有效 | 格式錯 | 呼叫錯誤 | 解鎖後才生效 | 被下一回合取代 | 截斷 | 開局用預設 | 平均延遲 | 輸入/快取/輸出/思考 tokens | 估算費用 |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|
| 藍方 | gemini-3.8-flash-antigravity | 預設 | 23 | 23 | 0 | 0 | 0 | 0 | 0 | 否 | 24217ms | 0 / 0 / 0 / 0 | - |

## 藍方：戰報 → 指令

| 秒 | 己方主營 | 中繼點 | 視野內敵軍 | 受攻擊單位 | AI 想法 | 指令 | 結果 |
|---:|---:|---|---:|---|---|---|---|
| 10 | 2400 | F4:中 K7:中 | 4 | B4←1 B5←2 | 1.RL1藍方佔領中6.1/10秒無爭奪，RL2迷霧中；2.敵R4、R5無人機在G3、F2騷擾，敵R2狗與R3工蜂在J5；3.主營滿血；4.目標：確保拿下RL1 | HQ radar_pulse；B1→F4 hold；B2→F4 advance；B3→F4 hold；B4→F4 hold；B5→F4 skirmish | accepted |
| 20 | 2340 | F4:藍 K7:紅 | 5 | B2←1 B4←1 B5←4 | 1.RL1藍方持有、RL2紅方持有各受打擊；2.敵全軍在H5/I4/J5，B5殘血後撤，B2在H4接戰；3.主營-60來自RL2打擊；4.目標：B1重裝前推H4 | HQ radar_pulse；B1→H4 advance；B2→H4 skirmish；B3→G4 hold；B4→F4 hold；B5→F4 evade | accepted |
| 30 | 2220 | F4:藍 K7:紅 | 5 | B2←4 | 1.RL1藍方持有、RL2紅方持有；2.C1-I5靜電風暴破甲，B2在I6遭4圍攻殘血，敵R5無人機逼近H5；3.主營-120受打擊；4.目標：B2改evade | HQ radar_pulse；B1→G5 hold；B2→F4 evade；B3→G4 hold；B4→F4 hold | accepted |
| 40 | 2160 | F4:藍 K7:紅 | 5 | B1←4 B2←4 | 1.RL1藍方持有、RL2紅方持有；2.敵軍集結H5/H6，敵R4、R5無人機殘血(130/128)，B2已回血至396重返戰線，靜電風暴剩9秒；3.主營-60 | HQ radar_pulse；B1→G5 hold；B2→G5 advance；B3→F4 hold；B4→F4 hold | accepted |
| 50 | 2040 | F4:藍 K7:紅 | 5 | B1←4 B2←4 | 1.RL1藍方持有、RL2紅方持有；2.敵軍退守I5/J4，敵R5殘血89，B2突進後殘血145返航，B1重裝在G5堅守；3.主營-120受打擊；4.目標：B2 | HQ radar_pulse；B1→G5 hold；B2→F4 evade；B3→F4 hold；B4→F4 hold | accepted |
| 60 | 1920 | F4:藍 K7:紅 | 5 | B2←4 | 1.RL1藍方持有、RL2紅方持有；2.敵全軍推至H4/I4，敵雙無人機殘血(91/87)，B2需拉開至E3脫離火網，B1鎮守F4；3.主營-120受打擊；4. | HQ radar_pulse；B1→F4 hold；B2→E3 evade；B3→F4 hold；B4→F4 hold | accepted |
| 70 | 1860 | F4:藍 K7:紅 | 5 | B1←3 B2←2 | 1.RL1藍方持有、RL2紅方持有；2.敵R2狗孤軍深入D4殘血273，敵無人機在G4/H4，B2在C3回血至322具備戰力，形成夾擊D4之勢；3.主營-60受 | HQ focus_fire；B1→F4 hold；B2→D4 advance；B3→F4 hold；B4→F4 hold | accepted |
| 80 | 1740 | F4:藍⚔ K7:紅 | 5 | B1←3 B2←1 | 1.RL1藍方持有但遭敵R3工蜂進圈爭奪，RL2紅方持有；2.敵R3在F4、敵R2在D4與B2纏鬥、敵無人機在G4/H4；3.主營-120受打擊；4.目標：B1 | HQ focus_fire；B1→F4 hold；B2→D4 advance；B3→F4 hold；B4→F4 hold | accepted |
| 90 | 1620 | F4:藍⚔ K7:紅 | 5 | B1←3 B2←1 | 1.RL1藍方持有但敵R3工蜂(殘血180)爭奪中，RL2紅方持有；2.敵R3在F4即將被擊破，敵R2在D4，B2在C3(219血)；3.主營-120受打擊；4 | HQ focus_fire；B1→F4 hold；B2→F4 advance；B3→F4 hold；B4→F4 hold | accepted |
| 100 | 1560 | F4:藍 K7:紅 | 5 | B1←3 B2←1 | 1.RL1藍方持有且解除爭奪，RL2紅方持有；2.敵R3工蜂殘血61逃至G5瀕死，敵R2在D4，B1在F4堅守(402血)，B2退入F4會師；3.主營-60受打 | HQ focus_fire；B1→F4 hold；B2→F4 skirmish；B3→F4 hold；B4→F4 hold | accepted |
| 110 | 1440 | F4:藍 K7:紅 | 4 | B1←3 B2←1 | 1.RL1藍方持有未受爭奪，RL2紅方持有；2.敵R3工蜂已遭擊殺陣亡！敵R2狗殘血182、雙無人機176血，B1與B2獲雙工蜂有效治癒穩住血線；3.主營-12 | HQ focus_fire；B1→F4 hold；B2→F4 skirmish；B3→F4 hold；B4→F4 hold | accepted |
| 120 | 1320 | F4:藍 K7:紅 | 4 | B1←4 B2←4 | 1.RL1藍方持有、RL2紅方持有；2.敵R2狗敗退至J6僅剩66血瀕死，敵雙無人機J4/J5殘血，B1與B2獲雙工蜂強效續航血量回升(476與195)；3.主 | HQ focus_fire；B1→F4 hold；B2→F4 skirmish；B3→F4 hold；B4→F4 hold | accepted |
| 130 | 1260 | F4:藍 K7:紅 | 5 | B1←1 B2←4 | 1.RL1藍方持有、RL2紅方持有，敵主營降至<=1200落後於我方1260；2.B2狗僅剩31血瀕死撤退中，敵軍圍聚H5/J5；3.主營-60受打擊；4.目標 | HQ focus_fire；B1→F4 hold；B2→E3 evade；B3→F4 hold；B4→F4 hold | accepted |
| 140 | 1140 | F4:藍 K7:紅 | 1 | B2←3 | 1.RL1藍方持有、RL2紅方持有；2.F4-K8濃霧再起，僅見敵R1在H5，B2成功逃脫並回血至229，藍方4機全聚F4中繼點；3.主營-120受打擊；4.目 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 hold；B4→F4 hold | accepted |
| 150 | 1020 | F4:藍 K7:紅 | 5 | B1←1 B2←1 | 1.RL1藍方持有、RL2紅方持有；2.敵雙無人機殘血(108/109)集結於I5，敵R1重裝在H5，敵R3工蜂殘血97在J6；3.主營-120受打擊；4.目標 | HQ radar_pulse；B1→G5 hold；B2→F4 skirmish；B3→F4 hold；B4→F4 hold | accepted |
| 160 | 960 | F4:藍 K7:紅 | 5 | B1←1 | 1.RL1藍方持有、RL2紅方持有；2.敵R2/R3/R4/R5四機全退守J6，僅敵R1重裝在H5；B1在G5(383血)單挑，B2與雙工蜂在F4；3.主營-6 | HQ radar_pulse；B1→F4 hold；B2→F4 hold；B3→F4 hold；B4→F4 hold | accepted |
| 170 | 840 | F4:藍 K7:紅 | 5 | B1←1 | 1.RL1藍方持有、RL2紅方持有；2.敵雙無人機殘血(111/112)前移至H5，暴露在射程內；藍方B1(341血)、B2(229血)狀態良好；3.主營-12 | HQ radar_pulse；B1→F4 hold；B2→G5 skirmish；B3→F4 hold；B4→F4 hold | accepted |
| 180 | 720 | F4:藍 K7:紅 | 5 | B1←3 B2←3 | 1.RL1藍方持有、RL2紅方持有；2.敵R5無人機僅剩14血瀕死，敵R3工蜂97血，敵軍全壓H5受我猛烈砲火；B1在F4(306血)、B2在G4(170血)； | HQ radar_pulse；B1→F4 hold；B2→G4 skirmish；B3→F4 hold；B4→F4 hold | accepted |
| 190 | 660 | F4:藍 K7:紅 | 4 | B1←3 B2←3 | 1.RL1藍方持有、RL2紅方持有，敵主營降至<=600落後於我方660；2.B1成功擊殺敵R5無人機！敵R2狗僅剩53血瀕死，敵全軍受制於H5；3.主營-60 | HQ radar_pulse；B1→F4 hold；B2→F4 skirmish；B3→F4 hold；B4→F4 hold | accepted |
| 200 | 540 | F4:藍 K7:紅 | 4 | B2←3 | 1.RL1藍方持有、RL2紅方持有；2.敵R2狗僅剩30血瀕死突入G5送頭，敵軍殘存H5；B1在F4(288血)火力充沛，B2在F4(103血)；3.主營-12 | HQ radar_pulse；B1→F4 hold；B2→E3 evade；B3→F4 hold；B4→F4 hold | accepted |
| 210 | 420 | F4:藍 K7:紅 | 4 | B2←3 | 1.RL1藍方持有、RL2紅方持有；2.全圖沙塵暴降視野，敵R2狗(54血)與R4無人機在G5，B1在F4(288血)，B2在F4後撤E3(83血)；3.主營- | HQ radar_pulse；B1→F4 hold；B2→E3 evade；B3→F4 hold；B4→F4 hold | accepted |
| 220 | 360 | F4:藍 K7:紅 | 4 | B2←3 | 1.RL1藍方持有正降下軌道打擊、RL2紅方持有；2.決勝剩20秒，敵R2狗(68血)逼近G5，B1重裝在F4火力強勁，B2(70血)後撤保命；3.主營-60剩 | HQ radar_pulse；B1→F4 hold；B2→E3 evade；B3→F4 hold；B4→F4 hold | accepted |
| 230 | 240 | F4:藍 K7:紅 | 4 | B2←3 | 1.RL1藍方持有、RL2紅方持有；2.最後10秒終局衝刺，敵R2狗僅存45血於G5，B1重裝在F4穩如泰山(288血)，B2狗(48血)；3.主營剩240血； | HQ focus_fire；B1→F4 hold；B2→B2 evade；B3→F4 hold；B4→F4 hold | accepted |

檔案：`replay.json`（可用 GameEngineV31 重算）、`decisions-<方>.jsonl`（每回合完整戰報、提示詞、模型原始回覆、token）。
