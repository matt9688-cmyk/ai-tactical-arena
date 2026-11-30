# 第 1 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | AXMHLJ |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | PC2 |
| 紅方 | gemini:gemini-3.5-flash |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | red（紅方摧毀藍方主營） |
| 遊戲時間 / 實際耗時 | 233.3s / 302.8s |
| 藍方評分 | 46分 [B] 營16/殲9/控13/存3/賞0/勝5 |
| 紅方評分 | 91分 [S+] 營25/殲20/控14/存2/賞5/勝25 |
| 回放檔 | `replays/match-2026-11-29T18-43-00-AXMHLJ-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、4666 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 0 | 2400 | 40 次 / 2377 | 99% | 23 | 0 | 155.2s | 5 |
| 紅方 | 2400 → 840 | 1560 | 26 次 / 1560 | 100% | 0 | 0 | 231.8s | 2 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 65.5s | 2 | 紅方 |
| 陽眼中繼點（K7） | 紅方 @ 14.2s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 233 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 720 | 420 | 0 |
| 紅方主營 | 2400 | 2400 | 2400 | 2160 | 1860 | 1560 | 1260 | 960 | 840 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| red | 16 | 16 | 16 | 0 | 0 | 0 | 0 | 否 | 8691ms | 10010ms | 114089/6658 |

## 紅方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-red/prematch.jpg) | 13537ms | 開局 | 1. 中繼點分析：地圖太極雙環中，陽眼中繼點 K7 距離己方主營 O9 極近（坑位 P3），開局必須立即佔領並穩固持有；陰眼中繼點 F4 中立需探查。2. 敵軍與視野：敵軍位於北方半場，雙無人機將前往探查中場及 F4。3. 己方主營血量 2400/2400 完好。4. 戰術目標：機器狗速搶 P3 (K7)，重裝兵進駐 P1 (J9) 砲台提供火力支援，工蜂隨隊維修，雙無人機開圖偵察 F4。總造價  | heavy→P1/hold/heavy；dog→P3/advance/support；repair→P3/evade/support；drone→F4/skirmish/nearest；drone→I7/skirmish/support｜HQ radar_pulse@K7 |
| 0.1 | [frame-00002.jpg](frames-red/frame-00002.jpg) | 7402ms | accepted | 1. 中繼點狀態：陽眼中繼點(K7)與陰眼中繼點(F4)皆為中立，目前無人佔領。2. 敵軍動態：藍方全域處於迷霧中，尚未探知敵人位置。3. 己方主營 HP 2400 完好。4. 戰術目標：全力搶佔己方側中繼點 K7，並以無人機探索中路及敵方前線區域。 | R1→J9/hold/heavy；R2→K7/advance/support；R3→K7/evade/support；R4→F4/skirmish/nearest；R5→I7/skirmish/support｜HQ radar_pulse@K7 |
| 14.1 | [frame-00281.jpg](frames-red/frame-00281.jpg) | 9370ms | accepted | 1. 陽眼中繼點(K7)目前中立且己方有多個單位在場，敵軍B2/B5在I6/J6試圖干擾；陰眼中繼點(F4)暫無敵軍完成佔領。2. 敵軍B1重裝與B3工蜂在H4/H5一帶，B2/B5侵入I6/J6交戰區。3. 己方主營滿血(2400/2400)，尚未受到軌道打擊。4. 本輪目標：主力集中守住陽眼中繼點(K7)完成10秒佔領，重裝R1前移支援，機器狗R2切換為hold堅守點位清敵，無人機開視野。 | R1→K7/advance/nearest；R2→K7/hold/low_hp；R3→K7/evade/support；R4→I5/skirmish/support；R5→H6/skirmish/nearest｜HQ radar_pulse@F4 |
| 29.6 | [frame-00592.jpg](frames-red/frame-00592.jpg) | 10010ms | accepted | 1. 陽眼中繼點(K7)已由紅方持有，敵軍在右下區塊(L8/M8)與我方接觸。 2. 敵軍藍方B1重裝在I5、B2等單位逼近中繼點與右翼。 3. R3工蜂僅殘血38/300，必須立即調回主營O9進行急救回血。 4. 本輪核心目標：利用沙塵暴視野縮減時機，讓R1與R2在K7強行固守中繼點，R4/R5無人機在後方游擊支援並保護K7。 | R1→K7/hold/heavy；R2→K7/hold/low_hp；R3→O9/evade/support；R4→K7/skirmish/low_hp；R5→K7/skirmish/nearest｜HQ radar_pulse@F4 |
| 45.7 | [frame-00914.jpg](frames-red/frame-00914.jpg) | 7533ms | accepted | 1. 中繼點狀態：陽眼中繼點(K7)由紅方持有中，陰眼中繼點(F4)中立。敵方B1重裝與後排正向K7壓迫。
2. 敵軍動向：藍方B1(heavy)位於J6，B3/B4/B5後排群位於L8/L9一帶襲擊我方。
3. 主營血量：雙方均為2400全滿，我方持續獲得軌道打擊優勢。
4. 戰術目標：堅守K7陽眼中繼點。R1重裝留在K7扛住攻勢並集火敵方威脅；R2機器狗轉火敵方後排/殘血；R4殘血無人機拉回後 | R1→K7/hold/heavy；R2→K7/advance/support；R4→O9/evade/support；R5→L8/skirmish/low_hp｜HQ focus_fire@F4 |
| 59.8 | [frame-01196.jpg](frames-red/frame-01196.jpg) | 7497ms | accepted | 1. 陽眼中繼點(K7)目前為紅方持有，但藍方重裝(B1)與機器狗(B2)正逼近爭奪。2. 敵軍B1, B2位於J6/K6交戰區。3. 己方主營HP 2400未受損。4. 本輪目標：R1(heavy)繼續固守K7反擊敵軍；殘血的R2(dog)與R5(drone)緊急撤回主營O9保命防守。 | R1→K7/hold/low_hp；R2→O9/evade/nearest；R5→O9/evade/support｜HQ focus_fire@K7 |
| 73.8 | [frame-01477.jpg](frames-red/frame-01477.jpg) | 7852ms | accepted | 1. 中繼點狀態：紅方持有陽眼中繼點(K7)，藍方重裝正在 K6 附近試圖進攻 K7；陰眼中繼點(F4)由藍方持有。2. 敵軍位置：藍方一隻重裝兵在 K6 與我方 R1 交戰。3. 主營與血量：紅方主營 2280 HP，藍方 1800 HP。4. 主要目標：R1 繼續固守 K7 陽眼中繼點並優先消滅藍方重裝兵；R2 機器狗回血後迅速前往 K7 協防支援；R5 留在主營附近安全區回血並提供後方視野。 | R1→K7/hold/heavy；R2→K7/advance/low_hp；R5→O9/evade/support｜HQ focus_fire@K7 |
| 88.2 | [frame-01764.jpg](frames-red/frame-01764.jpg) | 7620ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)藍方持有，每6秒打擊己方主營；陽眼中繼點(K7)己方持有，但敵方重裝正於K7與我軍交戰。2. 敵軍位置：藍方重裝於K7爭奪中繼點，藍方機器狗於H5。3. 己方主營HP 2160（被軌道打擊4次），需盡快消滅K7敵重裝並確保佔領。4. 戰術目標：R1重裝在K7固守並集火敵重裝；R2機器狗提高撤退血線至40%改游擊姿態協助輸出；R5無人機前移至L7提供前線視野。 | R1→K7/hold/heavy；R2→K7/skirmish/heavy；R5→L7/skirmish/nearest｜HQ focus_fire@K7 |
| 102.3 | [frame-02047.jpg](frames-red/frame-02047.jpg) | 9939ms | accepted | 1. 中繼點狀態：藍方持有 F4 中繼點並對我方主營發射軌道光束，我方持有 K7 陽眼中繼點。雙方主營血量藍方 1800 vs 紅方 1980。2. 敵情與交戰狀況：敵方 B1/B2 正在 K7 攻擊我方 R1 重裝；全圖沙塵暴剩 13 秒。3. 己方狀態：R1 於 K7 堅守，R2 與 R5 均殘血（152 與 76 HP），正在主營附近（N9/M8）。4. 本輪目標：R1 繼續 hold 固守 | R1→K7/hold/low_hp；R2→O9/evade/nearest；R5→P9/evade/nearest｜HQ repair_aura@K7 |
| 118.3 | [frame-02367.jpg](frames-red/frame-02367.jpg) | 9569ms | accepted | 1. 陽眼中繼點(K7)紅方持有，但藍方B1重裝與B2機器狗正在K7圍攻我方R1重裝，爭奪極度激烈；陰眼中繼點(F4)為藍方持有。2. K7處我方R1獨自抗敵；O9主營處R2機器狗處於閒置狀態。3. 主營血量1860對1800小幅領先，但若失去K7中繼點將被藍方扭轉局勢。4. 本輪核心目標：利用全圖沙塵暴利於近戰的特性，調動R2機器狗強襲支援K7，配合R1擊退K7敵軍以穩固中繼點控制權。 | R1→K7/hold/low_hp；R2→K7/advance/low_hp；R5→M7/evade/nearest｜HQ focus_fire@K7 |
| 134.1 | [frame-02681.jpg](frames-red/frame-02681.jpg) | 9128ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)藍方持有，陽眼中繼點(K7)紅方持有但正遭藍方B1重裝與B2機器狗強攻。2. 敵軍位置：藍方B1與B2逼近K7。3. 主營血量：紅方1680領先藍方1200，但須防止K7失守導致雙中繼點劣勢。4. 戰術目標：主營持續對K7實施雷達/防禦集火，R1與R2全力集火藍方殘血進攻單位(low_hp)堅守K7，R5無人機於周邊游擊提供視野。 | R1→K7/hold/low_hp；R2→K7/advance/low_hp；R5→L7/skirmish/nearest｜HQ focus_fire@K7 |
| 149.4 | [frame-02988.jpg](frames-red/frame-02988.jpg) | 7805ms | accepted | 1. 中繼點狀態：陽眼中繼點(K7)由紅方持有，陰眼中繼點(F4)由藍方持有。紅方主營(1560)領先藍方(1200)。
2. 敵軍位置：藍方 B1 守在 F4 陰眼中繼點，B2 在 H5 河道附近。
3. 己方血量與主營：血量領先 360 HP，時間剩餘 90 秒。只需穩固 K7 陽眼中繼點即可維持勝勢。
4. 戰術目標：R1 重裝在 K7 固守，R2 機器狗快速進駐 K7 接應鞏固防線，R5  | R1→K7/hold/low_hp；R2→K7/advance/nearest；R5→J6/skirmish/nearest｜HQ focus_fire@K7 |
| 163.7 | [frame-03274.jpg](frames-red/frame-03274.jpg) | 9778ms | accepted | 1. 陽眼中繼點(K7)由紅方持有，陰眼(F4)由藍方持有；藍方主營900HP低於我方1380HP。2. 敵主力遠在西北B2/C3。3. 靜電風暴涵蓋K7(剩16s)，R1重裝在K7護甲歸零且殘血(252HP)，但必須死守K7以保持軌道打擊壓制藍方主營。4. 主要目標：R1降撤退線固守K7，R2(dog)速奔K7補位防守，R5(drone)於周邊游擊掩護。 | R1→K7/hold/nearest；R2→K7/advance/nearest；R5→K7/skirmish/support｜HQ focus_fire@K7 |
| 179.6 | [frame-03592.jpg](frames-red/frame-03592.jpg) | 9747ms | accepted | 1. 中繼點狀況：陰眼(F4)為藍方持有，陽眼(K7)為紅方持有。2. 敵軍位置：B1在D4高地/掩體，B2在H4北太極橋頭。3. 主營血量：紅方1260比藍方720，領先540 HP。4. 主要目標：戰鬥僅剩60秒，陽眼K7每6秒對藍方主營造成60傷害。己方R1與R2雖殘血但必須死守K7，防止藍方奪取中繼點。撤退血線調至0%固守，確保鎖定勝局。 | R1→K7/hold/nearest；R2→K7/advance/nearest；R5→K7/evade/nearest｜HQ focus_fire@K7 |
| 195.4 | [frame-03909.jpg](frames-red/frame-03909.jpg) | 7524ms | accepted | 1. 中繼點狀態：陰眼(F4)藍方持有，陽眼(K7)紅方持有。目前藍方B1重裝正逼近K7試圖爭奪。
2. 敵軍位置：藍方B1(heavy)位於K6/J6，正對我方K7守軍進行輸出。
3. 主營血量：紅方1080 HP vs 藍方600 HP，紅方領先480血。比賽僅剩44.6秒。
4. 主要目標：堅守陽眼中繼點(K7)，集中全隊殘餘火力擊殺入侵的藍方B1重裝，絕不撤退，鎖定勝局。 | R1→K7/hold/heavy；R2→K7/advance/heavy；R5→K7/skirmish/heavy｜HQ focus_fire@K7 |
| 209.5 | [frame-04190.jpg](frames-red/frame-04190.jpg) | 9139ms | accepted | 1. 中繼點狀態：陰眼 F4 為藍方持有，陽眼 K7 為紅方持有。2. 敵情與主營：藍方主營 B2 僅剩 420 HP，紅方主營 O9 為 960 HP。3. 血量比對：遊戲剩 30 秒，即便藍方 F4 軌道打擊扣除約 300 HP，紅方仍以 660 HP 勝出。4. 本輪目標：HQ 切換 repair_aura 減緩主營失血，存活單位全力固守 K7 陽眼中繼點，確保勝果。 | R1→K7/hold/nearest；R2→K7/hold/nearest；R5→K7/skirmish/nearest｜HQ repair_aura@K7 |
| 224.8 | [frame-04497.jpg](frames-red/frame-04497.jpg) | 9143ms | accepted | 1. 中繼點：紅方同時持有 F4 (陰眼) 與 K7 (陽眼)，且周圍無敵軍單位干擾。 2. 敵軍：藍方主營僅剩 217 HP，敵軍無力進行大反攻。 3. 主營血量：紅方 840 HP 遠高於藍方 217 HP，判定與軌道打擊皆佔據絕對優勢。 4. 目標：戰鬥剩餘 15 秒，所有存活單位 (R1, R2, R5) 固守 K7 陽眼中繼點，保持 hold 姿態與 0% 撤退，穩定鎖定勝局。 | R1→K7/hold/nearest；R2→K7/hold/nearest；R5→K7/hold/nearest｜HQ repair_aura@K7 |
