# 第 2 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | VTJAVP |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | PC1 |
| 紅方 | gemini:gemini-3.5-flash |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | red（紅方摧毀藍方主營） |
| 遊戲時間 / 實際耗時 | 159.9s / 208.2s |
| 藍方評分 | 30分 [C] 營8/殲5/控9/存3/賞0/勝5 |
| 紅方評分 | 85分 [S] 營25/殲15/控14/存4/賞2/勝25 |
| 回放檔 | `replays/match-2026-11-29T18-20-38-VTJAVP-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、3198 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 60.1s | 3 |
| 紅方 | 2400 → 1611 | 789 | 10 次 / 600 | 76% | 189 | 0 | 231.7s | 1 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 2 | 紅方 |
| 陽眼中繼點（K7） | 紅方 @ 14.2s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 160 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1440 | 840 | 240 | 0 |
| 紅方主營 | 2400 | 2174 | 1731 | 1611 | 1611 | 1611 | 1611 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| red | 11 | 11 | 11 | 0 | 0 | 0 | 0 | 否 | 8774ms | 11633ms | 80943/5735 |

## 紅方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-red/prematch.jpg) | 10200ms | 開局 | 1. 目前陽眼中繼點(K7)與陰眼中繼點(F4)均為中立狀態，首要目標為搶佔己方半場的 K7 中繼點並維持持控。 2. 敵軍處於迷霧中，需要派無人機進行前線與陰眼中繼點開圖偵察。 3. 己方主營血量 2400/2400 滿血。 4. 本輪配兵：1重裝(35)+1機器狗(20)+1維修工蜂(15)+2無人機(30)=100點。重裝與機器狗配合工蜂前往 P3(K7)搶占並守護中繼點，雙無人機開圖探查  | heavy→P3/hold/heavy；dog→P3/advance/low_hp；repair→P3/evade/support；drone→F4/skirmish/support；drone→H4/evade/nearest｜HQ radar_pulse@K7 |
| 0.1 | [frame-00002.jpg](frames-red/frame-00002.jpg) | 8501ms | accepted | 1. 中繼點狀態：陽眼中繼點 K7 與陰眼中繼點 F4 目前皆為中立狀態，尚未受到敵方佔領與軌道打擊。
2. 敵軍動向：畫面顯示探索度 27%，視野內未見敵軍，需儘快透過無人機偵察敵方主力方向。
3. 主營狀態：HP 2400/2400 完全健康。
4. 本輪戰術目標：全力搶佔距離己方最近的陽眼中繼點 K7（由重裝 R1、機器狗 R2、工蜂 R3 前往站圈佔領），同時派出無人機 R4/R5 探查  | R1→K7/hold/low_hp；R2→K7/advance/support；R3→K7/evade/support；R4→F4/evade/support；R5→H4/evade/nearest｜HQ radar_pulse@K7 |
| 14.9 | [frame-00299.jpg](frames-red/frame-00299.jpg) | 8988ms | accepted | 1. 中繼點狀態：己方佔領 K7（陽眼），但藍方佔領 F4（陰眼）且軌道打擊已命中我方主營造成 60 傷害（HP 2340）。
2. 敵軍動態：藍方主力集中於 F4 與北橋 H4 區域。
3. 主營血量：2340/2400，主因是敵方持有 F4 中繼點。
4. 本輪戰術：R1 重裝與 R3 工蜂繼續固守 K7 陽眼中繼點；R2 機器狗與無人機群立即推進爭奪 F4 陰眼中繼點，中斷敵方軌道打擊。 | R1→K7/hold/heavy；R2→F4/advance/low_hp；R3→K7/evade/support；R4→F4/skirmish/support；R5→F4/evade/nearest｜HQ radar_pulse@F4 |
| 30.2 | [frame-00604.jpg](frames-red/frame-00604.jpg) | 6844ms | accepted | 1. 中繼點狀態：陰眼 F4 為藍方持有，正在持續對我方主營施加軌道打擊（HP 已降至 2169）；陽眼 K7 為我方持有。2. 敵軍：藍方 B1, B5 位於 H4/H5 附近控場 F4。3. 主營血量：2169/2400，必須盡快搶回或中立化 F4 止血。4. 戰術：利用『全圖沙塵暴』減遠程射程利於近戰特性，指令 R2 機器狗強攻 F4 爭奪中繼點；R1 重裝移動至 H7/I7 前線協防並壓制 | R1→H7/advance/low_hp；R2→F4/advance/low_hp；R3→I6/evade/support；R4→I6/skirmish/nearest；R5→I6/evade/nearest｜HQ radar_pulse@F4 |
| 43.7 | [frame-00874.jpg](frames-red/frame-00874.jpg) | 6787ms | accepted | 1. 中繼點狀態：陰眼 F4 為藍方持有，持續對我方主營造成打擊（主營已降至 1939）；陽眼 K7 為我方持有。
2. 敵軍動態：藍方主力 (B1, B5) 聚集於 H5/I5，另有敵方 B2 滲透至右下角 O8 騷擾我方主營。
3. 主營血量：降至 1939，受到 F4 軌道打擊與敵軍騷擾。
4. 主要目標：主營開啟 focus_fire 清除貼近敵軍；R1 與 R2 配合剩餘沙塵暴近戰優勢集 | R1→F4/advance/nearest；R2→F4/advance/low_hp；R3→K7/evade/support；R4→I6/skirmish/support；R5→J6/evade/support｜HQ focus_fire@F4 |
| 57.2 | [frame-01144.jpg](frames-red/frame-01144.jpg) | 7328ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前由藍方持有，且持續對己方主營發射軌道光束；陽眼中繼點(K7)由己方持有。
2. 敵情判讀：F4 中繼點周圍(E4/F4)有藍方單位駐守並維修/佔領中。
3. 主營血量：己方主營 HP 掉至 1731 (損失 669 HP)，原因全來自藍方 F4 中繼點的持續軌道打擊。
4. 本輪戰術目標：全軍突襲奪回 F4 中繼點以止血！利用沙塵暴視野減半的特性，令 R1  | R1→F4/advance/nearest；R2→F4/advance/low_hp；R3→H6/evade/support；R4→G5/skirmish/support；R5→H5/skirmish/support｜HQ focus_fire@F4 |
| 71.1 | [frame-01422.jpg](frames-red/frame-01422.jpg) | 10753ms | accepted | 1. 陰眼中繼點 (F4) 目前被藍方佔領，導致我方主營持續受到軌道打擊（HP降至 1611）。2. 藍方 B1 重裝在 H5，藍方防禦塔與無人機守衛 F4。3. 我方主營失血主因是 F4 被佔據，且 R3/R4 殘血落單在敵陣深處。4. 戰術目標：集結主力 R1 重裝攻取 F4 止血，殘血 R2/R3/R4 撤回後方（K7/J7/O9）修復與重組，R5 提供戰術視野。 | R1→F4/advance/nearest；R2→K7/hold/low_hp；R3→J7/evade/support；R4→O9/evade/support；R5→F4/skirmish/low_hp｜HQ focus_fire@F4 |
| 87.8 | [frame-01756.jpg](frames-red/frame-01756.jpg) | 9265ms | accepted | 1. 雙中繼點(F4與K7)皆由己方(紅方)持有，藍方主營1440HP低於己方1611HP。2. 敵軍主力集中於F4附近欲搶奪陰眼中繼點。3. 己方主營血量尚可，持續維持壓制。4. 本輪目標：R1重裝全力推進F4固守中繼點，R3工蜂跟隨R1維修，殘血R2機器狗與R4無人機拉回防守/回血。 | R1→F4/hold/nearest；R2→F4/skirmish/low_hp；R3→F4/evade/support；R4→O9/evade/support；R5→F4/skirmish/low_hp｜HQ focus_fire@F4 |
| 103.3 | [frame-02066.jpg](frames-red/frame-02066.jpg) | 7556ms | accepted | 1. 中繼點狀態：陰眼 (F4) 與陽眼 (K7) 目前皆為紅方持有，雙中繼點持續對藍方主營造成打擊（藍方主營殘 1200 HP）。
2. 敵軍動態：藍方 B1 重裝單位正推進至 G5/H5 河道口，試圖搶奪 F4 中繼點。
3. 主營血量：紅方主營 1611 HP，領先藍方，無需過度恐慌，但須防範 F4 失守。
4. 這一輪目標：命令 R1 重裝穩固 F4 推進並集火敵方殘血單位；R2 機器狗與 | R1→F4/advance/low_hp；R2→F4/skirmish/low_hp；R3→F4/evade/support；R4→O9/evade/support；R5→F4/skirmish/nearest｜HQ focus_fire@F4 |
| 117.4 | [frame-02348.jpg](frames-red/frame-02348.jpg) | 7261ms | accepted | 1. 陰眼(F4)與陽眼(K7)均為紅方持有，藍方主營僅剩900血並持續承受軌道打擊。2. F4中繼點有藍方單位圍攻，己方R1重裝942HP極為健康，須死守F4。3. 己方主營1611HP穩定領先。4. 主要目標：R1姿態轉為hold固守F4；殘血R2機器狗撤回主營O9補血；R3工蜂維持在F4周圍支援R1；R4殘血無人機回營；R5無人機協助游擊。 | R1→F4/hold/low_hp；R2→O9/evade/support；R3→F4/evade/support；R4→O9/evade/support；R5→F4/skirmish/low_hp｜HQ focus_fire@F4 |
| 131.3 | [frame-02625.jpg](frames-red/frame-02625.jpg) | 11633ms | accepted | 1. 中繼點狀況：陰眼中繼點 (F4) 與陽眼中繼點 (K7) 均由紅方持有，每6秒雙軌道打擊藍方主營。2. 敵軍位置：藍方主力集中於 C3-D4 嘗試進犯 F4，藍方主營 (B2) 僅剩 600 HP。3. 己方狀況：主營 HP 1611 穩定；R1 (heavy) 942 HP 在 F4 固守；R2、R3、R4、R5 均為殘血狀態。4. 本輪目標：R1 繼續 hold 固守 F4 保持軌道打擊 | R1→F4/hold/low_hp；R2→O9/evade/support；R3→O9/evade/support；R4→O9/evade/support；R5→O9/evade/support｜HQ focus_fire@F4 |
| 148.7 | [frame-02973.jpg](frames-red/frame-02973.jpg) | 11602ms | accepted | 1. 中繼點狀態：紅方持有 F4 與 K7，但藍方大部隊（B1重裝、B3/B5機器狗）正強攻 F4。2. 敵軍位置：藍方主力於 D3-E4 區域包圍 F4。3. 己方主營與單位：主營 HP 1611，R2、R3、R5 均為殘血狀態正在撤回 O9 主營；R1 於 F4 孤軍固守中且受靜電風暴影響。4. 主要目標：主營切換為 repair_aura 快速為撤回的 R2/R3/R5 補血；R1 繼續堅守 | R1→F4/hold/low_hp；R2→O9/evade/support；R3→O9/evade/support；R5→O9/evade/support｜HQ repair_aura@F4 |
