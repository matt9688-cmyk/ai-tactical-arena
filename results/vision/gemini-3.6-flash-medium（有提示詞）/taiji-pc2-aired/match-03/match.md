# 第 3 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | SNED7U |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | PC2 |
| 紅方 | gemini:gemini-3.5-flash |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | red（紅方摧毀藍方主營） |
| 遊戲時間 / 實際耗時 | 209.1s / 270.7s |
| 藍方評分 | 41分 [C] 營15/殲4/控14/存3/賞0/勝5 |
| 紅方評分 | 91分 [S+] 營25/殲20/控13/存3/賞5/勝25 |
| 回放檔 | `replays/match-2026-11-29T18-51-42-SNED7U-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、4181 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 140.3s | 5 |
| 紅方 | 2400 → 960 | 1440 | 24 次 / 1440 | 100% | 0 | 0 | 233.4s | 1 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 2 | 紅方 |
| 陽眼中繼點（K7） | 紅方 @ 30.7s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 209 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2400 | 2100 | 1800 | 1500 | 1200 | 600 | 0 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 960 | 960 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| red | 17 | 17 | 17 | 0 | 0 | 0 | 0 | 否 | 9393ms | 13430ms | 121186/8186 |

## 紅方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-red/prematch.jpg) | 11826ms | 開局 | 1. 中繼點狀態：陽眼中繼點(K7)鄰近己方且為中立，陰眼中繼點(F4)為中立。2. 敵軍動向：戰前開局，敵方區域尚在迷霧中。3. 己方主營血量：2400/2400 滿血。4. 本輪策略：以 100 點預算配置 1 重裝 + 1 機器狗 + 1 工蜂 + 2 無人機（35+20+15+15+15=100）。機器狗與工蜂第一時間搶佔並守護 K7 陽眼中繼點，重裝駐守 J9/M7 提供火力和高地防禦， | heavy→P5/hold/heavy；dog→P3/advance/support；repair→P3/evade/support；drone→F4/skirmish/nearest；drone→H4/skirmish/nearest｜HQ radar_pulse@K7 |
| 0.1 | [frame-00002.jpg](frames-red/frame-00002.jpg) | 6154ms | accepted | 1. 中繼點狀態：陽眼中繼點(K7)與陰眼中繼點(F4)目前均為中立。2. 敵軍動向：迷霧中暫無發現敵軍蹤跡。3. 己方主營HP：2400/2400，滿血。4. 戰術目標：全力速搶己方前線陽眼中繼點(K7)，同時雙無人機(R4, R5)深入中路F4與H4偵察開圖，重裝(R1)佔據M7高地提供火力支援。 | R1→M7/hold/heavy；R2→K7/advance/support；R3→K7/evade/support；R4→F4/skirmish/support；R5→H4/skirmish/support｜HQ radar_pulse@K7 |
| 13.1 | [frame-00261.jpg](frames-red/frame-00261.jpg) | 10999ms | accepted | 1. 中繼點狀態：F4 與 K7 均為中立；敵方主力集中於 F4，己方 R2、R3 正前往 K7。2. 敵軍動態：藍方多隻單位（B1, B2, B4, B5）集結在 F4/E5 區域，並對位於 G5 的己方無人機進行集火。3. 主營狀態：雙方主營血量滿血（2400/2400）。4. 本輪戰術：全速佔領並穩固 K7 陽眼中繼點（R2+R3 踩圈，R1 前移至 K7 護航防守）；殘血無人機（R4, R | R1→K7/hold/heavy；R2→K7/hold/low_hp；R3→K7/evade/support；R4→J5/evade/nearest；R5→K6/evade/nearest｜HQ radar_pulse@F4 |
| 29.9 | [frame-00598.jpg](frames-red/frame-00598.jpg) | 8446ms | accepted | 1. 陰眼中繼點(F4)目前被藍方持有，導致己方主營每6秒扣60血(現為2220 HP)；陽眼中繼點(K7)為中立且己方R1、R2正於K7佔領中。 2. 藍方主力(B1重裝、B2狗、B3無人機)集結於F4/E4暴雨區內。 3. 主營血量下降主因係藍方持有F4發動軌道打擊，己方必須加速完成K7佔領並保護殘血工蜂R3。 4. 本輪目標：R1與R2在K7以hold姿態完成陽眼中繼點佔領；R3(殘血97) | R1→K7/hold/heavy；R2→K7/hold/low_hp；R3→K7/evade/support；R4→J7/skirmish/support；R5→K7/evade/nearest｜HQ radar_pulse@F4 |
| 44.7 | [frame-00894.jpg](frames-red/frame-00894.jpg) | 10775ms | accepted | 1. 藍方持有陰眼中繼點(F4)對己方主營(2040HP)發射軌道光束，己方持有陽眼中繼點(K7)。2. 敵方無人機出沒於K7右側，R1重裝與R2機器狗繼續固守K7確保中繼點不失。3. 殘血無人機R4拉回己方後方P8規避，R5拉至L6進行警戒。4. 主營切換至repair_aura保護後方單位。 | R1→K7/hold/nearest；R2→K7/hold/low_hp；R4→P8/evade/support；R5→L6/skirmish/nearest｜HQ repair_aura@F4 |
| 61.4 | [frame-01228.jpg](frames-red/frame-01228.jpg) | 12101ms | accepted | 1. 中繼點狀態：陰眼(F4)由藍方持有，陽眼(K7)由己方(紅方)持有。R1 重裝正守在 K7 保持軌道打擊。
2. 敵軍與天候：藍方重裝 B1 侵入 L6 區域與己方交火。靜電風暴覆蓋 F6-L10（含 K7），護甲無效。
3. 主營血量：紅方 1920/2400，R2 機器狗殘血正在主營旁接受 repair_aura 治療。
4. 本輪策略：R1 保持 hold 守住 K7 優先打擊藍方重裝 | R1→K7/hold/heavy；R2→K7/advance/heavy；R4→L7/skirmish/heavy；R5→O9/evade/support｜HQ repair_aura@K7 |
| 79.2 | [frame-01583.jpg](frames-red/frame-01583.jpg) | 10783ms | accepted | 1. 陰眼中繼點 (F4) 為藍方持有，陽眼中繼點 (K7) 為紅方持有；藍方持有 F4 導致我方主營持續失血降至 1740。2. 敵方重裝 B1 已壓至 L6/K7 區域，威脅我方 K7 陣地。3. 我方主營血量 1740/2400，R2 機器狗殘血 (123 HP) 需拉回主營 repair_aura 區域快速復原。4. 主要目標：R1 堅守 K7 中繼點擊退 B1，R2 撤回修補，R4 無人 | R1→K7/hold/heavy；R2→O9/evade/low_hp；R4→K7/skirmish/heavy；R5→F4/skirmish/support｜HQ repair_aura@K7 |
| 95.8 | [frame-01917.jpg](frames-red/frame-01917.jpg) | 9599ms | accepted | 1. 中繼點狀況：陰眼中繼點(F4)由藍方持有，持續扣減我方主營血量；陽眼中繼點(K7)由我方持有，但敵方重裝B1正侵入L7/K7爭奪。
2. 敵軍動態：藍方重裝B1侵入K7右側(L7)，且該區處於靜電風暴(F6-L10)，護甲歸零極易被快速擊殺。
3. 主營狀況：主營HP 1560，仍需修復且因敵持F4每6秒失血60。
4. 本輪戰術：全軍集中火力和兵力於K7，趁靜電風暴護甲歸零優先殲滅藍方B1 | R1→K7/hold/heavy；R2→K7/advance/heavy；R4→K7/skirmish/heavy；R5→K7/skirmish/heavy｜HQ repair_aura@K7 |
| 111.6 | [frame-02232.jpg](frames-red/frame-02232.jpg) | 13430ms | accepted | 1. 中繼點狀態：陰眼中繼點 (F4) 藍方持有中，正持續對己方主營發射軌道光束打擊；陽眼中繼點 (K7) 己方穩定持有。
2. 敵軍動態：藍方主要兵力（重裝等）集中在 F4/F3 陰眼周邊與藍方主營 (B2) 前線。
3. 主營血量：己方主營 HP 剩餘 1380，持續被 F4 軌道打擊扣血中，必須立即止血。
4. 本輪目標：派遣滿血 R2 機器狗全速突襲 F4 中繼點破壞敵方佔領，無人機開視野 | R1→K7/hold/heavy；R2→F4/advance/low_hp；R4→F4/skirmish/support；R5→F4/skirmish/low_hp｜HQ radar_pulse@F4 |
| 130.4 | [frame-02609.jpg](frames-red/frame-02609.jpg) | 8414ms | accepted | 1. 中繼點狀況：藍方持有陰眼中繼點 (F4) 並持續進行軌道打擊，紅方血量降至 1200 (落後 600)；陽眼中繼點 (K7) 由己方 R1 駐守。 2. 敵軍與天候：靜電風暴涵蓋 D3-J7，藍方 B1 在 H5 阻擊。 3. 主營血量：1200/2400，必須盡快搶下或爭奪 F4 止血。 4. 本輪目標：R2 機器狗全力突入 F4 中繼點爭奪並消除敵軍單位；R4、R5 無人機游擊支援 F4 | R1→K7/hold/nearest；R2→F4/advance/low_hp；R4→F4/skirmish/low_hp；R5→F4/skirmish/low_hp｜HQ radar_pulse@F4 |
| 145.3 | [frame-02905.jpg](frames-red/frame-02905.jpg) | 7629ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前由藍方持有，導致我方主營血量持續下降至1080(45%)；陽眼中繼點(K7)由我方R1穩固持有。
2. 敵軍狀況：藍方在F4周圍設防，我方R2、R4、R5正集結於G4/F4爭奪中。
3. 主營狀況：主營HP僅1080，必須儘快奪回F4止血。
4. 核心目標：命令R2(dog)繼續強攻F4清除敵軍單位以搶回中繼點；R4、R5無人機游擊集火殘血敵軍；R1繼續固守 | R1→K7/hold/nearest；R2→F4/advance/low_hp；R4→F4/skirmish/low_hp；R5→F4/skirmish/low_hp｜HQ focus_fire@F4 |
| 152.4 | [frame-03049.jpg](frames-red/frame-03049.jpg) | 9844ms | accepted | 1. 中繼點狀態：陰眼中繼點 (F4) 目前由藍方持有，且正在發射軌道光束打擊己方主營；陽眼中繼點 (K7) 由己方 R1 重裝固守持有。
2. 敵情與主營狀況：藍方持有 F4 導致己方主營血量已被打擊至 1020 HP（低於藍方 1200 HP）。圖中顯示軌道打擊光束自 F4 直擊紅方主營。戰局僅剩 87.6 秒，必須盡快清空 F4 敵軍並搶回 F4 中繼點止血。
3. 己方佈署：R2 機器狗與 | R1→K7/hold/nearest；R2→F4/advance/low_hp；R4→F4/skirmish/low_hp；R5→F4/skirmish/low_hp｜HQ focus_fire@F4 |
| 161.4 | [frame-03229.jpg](frames-red/frame-03229.jpg) | 9701ms | accepted | 1. 中繼點狀態：紅方已同時成功佔領陰眼 (F4) 與陽眼 (K7) 兩個中繼點，持續對藍方主營施加軌道打擊，藍主營剩 1200，紅主營 960。
2. 敵軍動態：畫面上未見藍方主力大規模衝擊中繼點，雙中繼點掌控良好。
3. 己方血量與任務：R1 重裝在 K7 固守、R2 機器狗與雙無人機在 F4 駐守。R2 血量偏低（283），但須確保 F4 不丟失。
4. 本輪戰術：全軍繼續堅守 F4 與 K | R1→K7/hold/nearest；R2→F4/hold/low_hp；R4→F4/skirmish/low_hp；R5→F4/skirmish/low_hp｜HQ focus_fire@F4 |
| 170.3 | [frame-03406.jpg](frames-red/frame-03406.jpg) | 11008ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)與陽眼中繼點(K7)均由紅方持有，每6秒雙軌道打擊持續削減藍方主營。 2. 敵軍情報：敵軍殘部隱蔽於藍方主營(O9)周邊，尚未對中繼點發起有效反攻。 3. 主營血量：藍方1200 vs 紅方960，雙控中繼點可在剩餘70秒內直接逆轉或摧毀藍方主營。 4. 主要目標：R1與R2分別死守K7與F4中繼點，R5無人機向藍方主營O9前推偵察敵情，主營開啟雷達掃描敵陣。 | R1→K7/hold/nearest；R2→F4/hold/low_hp；R4→F4/skirmish/low_hp；R5→N8/evade/nearest｜HQ radar_pulse@O9 |
| 180.3 | [frame-03605.jpg](frames-red/frame-03605.jpg) | 7640ms | accepted | 1. 中繼點狀態：紅方同時持有陰眼中繼點(F4)與陽眼中繼點(K7)。雙中繼點打擊每6秒對敵主營造成120傷害。
2. 敵軍與主營血量：紅方主營960 HP，藍方主營600 HP。戰鬥僅剩60秒，藍方主營殘血。
3. 主營血量狀況：己方血量領先，且雙中繼點持續對藍方主營輸出，30秒內可直接擊毀敵營。
4. 本輪戰術目標：嚴密固守 F4 與 K7 中繼點，絕不給敵軍奪回機會，穩拿勝局。 | R1→K7/hold/heavy；R2→F4/hold/low_hp；R4→F4/skirmish/low_hp；R5→G4/skirmish/nearest｜HQ focus_fire@F4 |
| 187.4 | [frame-03749.jpg](frames-red/frame-03749.jpg) | 7521ms | accepted | 1. 中繼點狀態：陰眼 (F4) 與陽眼 (K7) 均由紅方持有中，正持續對藍方主營造成打擊。
2. 敵軍與血量：藍方主營剩 600 HP，紅方主營 960 HP，時間僅剩約 52 秒，勝勢極大。
3. 主營血量比：紅方 960 > 藍方 600，且掌握雙中繼點。
4. 本輪目標：堅守 F4 與 K7 兩處中繼點，鞏固勝果，R5 無人機前往前線補足視野。 | R1→K7/hold/heavy；R2→F4/hold/low_hp；R4→F4/skirmish/low_hp；R5→G4/skirmish/nearest｜HQ focus_fire@F4 |
| 194.6 | [frame-03891.jpg](frames-red/frame-03891.jpg) | 7175ms | accepted | 1. 中繼點狀態：紅方同時持有 F4（陰眼）與 K7（陽眼），軌道光束持續打擊藍方主營（已降至 600 HP，我方 960 HP）。2. 敵軍位置：F4 附近無大規模敵軍干擾，K7 亦無威脅。3. 主營血量：紅方領先 360 HP，雙中繼點優勢明確。4. 戰術目標：離結束剩 45 秒，全軍固守中繼點 F4 與 K7 確保軌道光束持續發射直到敵主營摧毀或時間結束獲勝。 | R1→K7/hold/heavy；R2→F4/hold/low_hp；R4→F4/evade/nearest；R5→G4/skirmish/low_hp｜HQ focus_fire@F4 |
| 201.3 | [frame-04027.jpg](frames-red/frame-04027.jpg) | 8459ms | accepted | 1. 中繼點狀態：陰眼(F4)與陽眼(K7)均由紅方穩定持有中，每6秒持續對藍方主營進行雙重軌道打擊。
2. 敵軍狀況：藍方主營僅剩600血，紅方主營960血。目前未見敵軍大舉反撲。
3. 主營血量：紅方960 vs 藍方600，剩餘39秒，雙中繼點打擊將確保勝利。
4. 主要目標：R1與R2各自堅守K7與F4中繼點，無人機於周邊警戒，維持現狀鎖定勝局。 | R1→K7/hold/heavy；R2→F4/hold/low_hp；R4→F4/evade/nearest；R5→G4/skirmish/low_hp｜HQ focus_fire@F4 |
