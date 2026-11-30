# 第 3 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | AE38CN |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | PC1 |
| 紅方 | gemini:gemini-3.5-flash |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | blue（藍方摧毀紅方主營） |
| 遊戲時間 / 實際耗時 | 188.9s / 249.9s |
| 藍方評分 | 76分 [S] 營25/殲10/控12/存4/賞0/勝25 |
| 紅方評分 | 34分 [C] 營12/殲2/控11/存4/賞0/勝5 |
| 回放檔 | `replays/match-2026-11-29T18-24-49-AE38CN-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、3778 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 1260 | 1140 | 19 次 / 1140 | 100% | 0 | 0 | 236.2s | 0 |
| 紅方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 113.7s | 2 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 14.2s | 2 | 藍方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 189 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1260 | 1260 | 1260 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 780 | 180 | 0 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| red | 11 | 11 | 11 | 0 | 0 | 0 | 0 | 否 | 10230ms | 11990ms | 80607/5118 |

## 紅方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-red/prematch.jpg) | 16298ms | 開局 | 1. 戰前階段，陰眼中繼點(F4)與陽眼中繼點(K7)均為中立狀態，無人佔領。 2. 敵軍位於迷霧中，尚未探知敵軍位置與兵種。 3. 己方主營血量 2400/2400 滿血。 4. 本輪開局目標：使用 100 點預算配置 1 重裝兵(35)、1 機器狗(20)、1 維修工蜂(15)與 2 無人機(30)共 100 點。機器狗快速搶佔陽眼中繼點(P3=K7)，重裝進駐砲台(P1=J9)提供強大火力屏 | heavy→P1/hold/heavy；dog→P3/advance/low_hp；repair→P3/evade/support；drone→F4/skirmish/support；drone→P3/skirmish/nearest｜HQ radar_pulse@K7 |
| 0.1 | [frame-00002.jpg](frames-red/frame-00002.jpg) | 7615ms | accepted | 1. 雙方中繼點（F4、K7）均為中立狀態。2. 迷霧區未見敵軍。3. 己方主營血量 2400 完整。4. 本輪開局目標：快速佔領陽眼中繼點 (K7)，同時利用無人機前往陰眼中繼點 (F4) 與橋頭開圖預警。讓 R2 機器狗與 R3 工蜂在 K7 採取固守姿態進行佔領。 | R1→J9/hold/heavy；R2→K7/hold/nearest；R3→K7/evade/support；R4→F4/skirmish/support；R5→I7/skirmish/nearest｜HQ radar_pulse@K7 |
| 14.3 | [frame-00285.jpg](frames-red/frame-00285.jpg) | 11990ms | accepted | 1. 中繼點狀態：陽眼中繼點(K7)已由己方(紅方)佔領並發光；陰眼中繼點(F4)為藍方持有。對局處於打擊平衡，首要任務是穩固 K7。2. 敵軍動態：藍方主力於 F4 及 B2 主營周邊，對過深的 R4 無人機造成傷害。3. 己方狀態與戰術：R4 無人機血量剩 72/260 極危險，需拉回主營(O9)回血；R1 重裝前移至 K7 強化防線；R2 機器狗續守 K7；R3 工蜂前往 K7 支援血量。4 | R1→K7/hold/heavy；R2→K7/hold/nearest；R3→K7/evade/support；R4→O9/evade/nearest；R5→I7/skirmish/support｜HQ radar_pulse@F4 |
| 31.9 | [frame-00639.jpg](frames-red/frame-00639.jpg) | 9989ms | accepted | 1. 中繼點狀態：陰眼(F4)為藍方持有，陽眼(K7)為我方持有。2. 敵軍情況：藍方主力(B1, B2, B3, B5)正由 H5/I6 朝我方陽眼中繼點(K7)發起進攻。3. 我方主營血量 2220/2400，因敵方持有 F4 中繼點受軌道打擊損血 180。4. 主要目標：R1 與 R2 必須穩守 K7 陽眼點防止藍方佔領，R1 轉火攻擊殘血進犯敵軍(low_hp)；R3 在後方持續為主力治療 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→K7/evade/support；R5→I7/skirmish/support｜HQ radar_pulse@F4 |
| 48 | [frame-00960.jpg](frames-red/frame-00960.jpg) | 10599ms | accepted | 1. 中繼點：藍方持有陰眼(F4)，紅方持有陽眼(K7)。藍方持有中繼點導致我方主營血量掉至 2040。
2. 敵軍動向：藍方主力 (B1, B2 等) 已壓至 H5/I5 橋頭，企圖搶奪我方 K7 中繼點。
3. 我方狀態：主營受中繼點軌道打擊扣血 360；R5 無人機殘血 (89 HP) 需後拉規避；R1、R2、R3 在 K7/K8 迎擊敵軍。
4. 戰術目標：嚴守 K7 中繼點，利用重裝與機 | R1→K7/hold/heavy；R2→K7/advance/low_hp；R3→K7/evade/support；R5→K8/evade/support｜HQ focus_fire@F4 |
| 64.5 | [frame-01291.jpg](frames-red/frame-01291.jpg) | 9604ms | accepted | 1. 藍方持有 F4 中繼點持續對我方主營打擊 (已損 540 HP)，紅方持有 K7；藍方主力 B2/B3/B5 正從 J6 逼近 K7。
2. 藍方目前處於靜電風暴區 [I1-O5] 內，護甲歸零變極脆，是我方反擊最佳時機。
3. 我方主營 HP 1860，需守住 K7 並準備隨後反攻 F4。
4. 戰術：R1 重裝兵堅守 K7 並集火殘血敵軍，R2 機器狗提高撤退血線回後方讓 R3 補血，R | R1→K7/hold/low_hp；R2→K7/skirmish/low_hp；R3→K7/evade/support；R5→L8/evade/support｜HQ focus_fire@J6 |
| 80.3 | [frame-01607.jpg](frames-red/frame-01607.jpg) | 9550ms | accepted | 1. 陽眼中繼點(K7)為紅方持有，陰眼中繼點(F4)藍方持有正打擊我方主營。2. 敵方主力(B1/B2/B3)正從J6/J7進攻K7。3. 主營HP降至1740。4. 讓R1重裝守住K7並集火殘血敵軍；R2機器狗殘血撤退；R3工蜂持續治療R1；主營切換為repair_aura修復主營血量。 | R1→K7/hold/low_hp；R2→O9/evade/low_hp；R3→K7/evade/support；R5→M8/evade/support｜HQ repair_aura@F4 |
| 96 | [frame-01921.jpg](frames-red/frame-01921.jpg) | 10329ms | accepted | 1.中繼點狀況：陽眼(K7)由紅方持有，陰眼(F4)由藍方持有。2.敵軍動向：藍方主力(重裝、機器狗、工蜂)正跨越南太極橋(I7)進逼K7，且全數處於靜電風暴(護甲歸零)區域內。3.己方主營HP 1560，受到F4打擊。4.戰術目標：R1重裝必須堅守K7中繼點，利用靜電風暴轉火敵方殘血單位；R3工蜂進駐K7持續為R1補血以防中繼點易手；R5無人機拉開距離維持視野與游擊。 | R1→K7/hold/low_hp；R3→K7/evade/support；R5→M8/skirmish/nearest｜HQ focus_fire@I7 |
| 112.4 | [frame-02248.jpg](frames-red/frame-02248.jpg) | 11482ms | accepted | 1. 中繼點狀態：陰眼(F4)藍方持有，陽眼(K7)紅方持有但正遭藍方主力強攻。2. 敵軍敵情：藍方重裝B1與工蜂B5等主力推進至I6-J7，且靜電風暴(剩4s)覆蓋K7致使護甲歸零。3. 主營血量：紅方主營1380 HP，受藍方F4軌道打擊持續扣血。4. 本輪目標：全力保住陽眼K7！R1(HP304)繼續固守K7，R3工蜂急行至K7為R1持續補血，HQ維持focus_fire壓制敵軍。 | R1→K7/hold/low_hp；R3→K7/evade/support；R5→L7/skirmish/nearest｜HQ focus_fire@K7 |
| 129.7 | [frame-02593.jpg](frames-red/frame-02593.jpg) | 8470ms | accepted | 1. 中繼點現況：陰眼(F4)與陽眼(K7)皆被藍方佔領，F4正對紅方主營發射軌道打擊，致使主營血量掉至1140。
2. 敵軍動態：藍方主力(B1/B2等)集結於K7/L7周邊圍攻我方R1重裝。
3. 主營狀態：HP 1140持續受創，需優先打擊K7敵軍並保護殘血單位。
4. 主要目標：R1殘血(318HP)提高撤退血線至35%改游擊拉扯；R3工蜂專職治療R1；R5殘血無人機拉回後方規避；主營保持 | R1→K7/skirmish/low_hp；R3→L8/evade/support；R5→M8/evade/support｜HQ focus_fire@K7 |
| 144.5 | [frame-02890.jpg](frames-red/frame-02890.jpg) | 11460ms | accepted | 1. 陽眼(K7)與陰眼(F4)皆被藍方持有，我方每6秒受到雙倍軌道打擊，主營剩900HP急需止血。2. 敵軍B1重裝與B5集結於K7/L7圍攻我方R1。3. 己方R1重裝殘血328HP在L8奮戰，R3工蜂滿血在L9，R5無人機殘血90HP。4. 本輪主要目標：R3工蜂緊貼R1進行極限治療，R1降低撤退血線至20%於K7周邊游擊牽制敵軍，主營開啟repair_aura準備接應撤退單位。 | R1→K7/skirmish/low_hp；R3→L8/evade/support；R5→M8/evade/support｜HQ repair_aura@K7 |
| 161.8 | [frame-03236.jpg](frames-red/frame-03236.jpg) | 11440ms | accepted | 1. 中繼點狀態：藍方同時持有 F4 與 K7 雙中繼點，造成紅方主營持續承受軌道打擊。 2. 敵軍情報：藍方主力單位集結於 K7/L7 附近。 3. 主營血量：紅方主營僅剩 540 HP，極度危急，源於中繼點打擊。 4. 本輪目標：R1 重裝僅剩 212 HP，需由 R3 工蜂（300 HP）前往 L8/K7 緊跟補血；R1 姿態轉為 hold 配合防守與清掉殘血敵軍，嘗試阻斷 K7 的佔領打擊 | R1→K7/hold/low_hp；R3→L8/evade/support；R5→L8/evade/support｜HQ repair_aura@K7 |
