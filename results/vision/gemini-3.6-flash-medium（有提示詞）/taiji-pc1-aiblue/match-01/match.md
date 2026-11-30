# 第 1 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | TVA6VC |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini:gemini-3.5-flash |
| 紅方 | PC1 |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | red（紅方摧毀藍方主營） |
| 遊戲時間 / 實際耗時 | 175.3s / 229.3s |
| 藍方評分 | 29分 [C] 營9/殲2/控9/存4/賞0/勝5 |
| 紅方評分 | 73分 [A] 營25/殲7/控12/存4/賞0/勝25 |
| 回放檔 | `replays/match-2026-11-29T18-03-03-TVA6VC-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、3505 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 87.8s | 1 |
| 紅方 | 2400 → 1500 | 900 | 15 次 / 900 | 100% | 0 | 0 | 234.2s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 14.4s | 2 | 紅方 |
| 陽眼中繼點（K7） | 紅方 @ 14.3s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 175 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1620 | 1140 | 540 | 0 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1500 | 1500 | 1500 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| blue | 11 | 11 | 11 | 0 | 0 | 0 | 0 | 否 | 9975ms | 14787ms | 80764/5282 |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 11577ms | 開局 | 1. 中繼點現狀：F4(陰眼)為藍方前線關鍵中繼點，中立狀態，需第一時間佔領防範打擊。2. 地圖情報：迷霧覆蓋多數區域，開局需靠無人機開圖。3. 主營狀態：2400/2400 滿血。4. 配兵戰術：100點預算下採用「1重裝(35) + 1機器狗(20) + 1工蜂(15) + 2無人機(30) = 100點」。機器狗突襲 P3(F4) 佔領中繼點，重裝進駐 P1(G2) 砲台掩護，工蜂隨隊維修， | heavy→P1/hold/heavy；dog→P3/advance/support；repair→P1/evade/support；drone→P4/skirmish/nearest；drone→F4/skirmish/nearest｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 9104ms | accepted | 1. F4陰眼中繼點目前中立無人佔領。2. 迷霧中尚無敵軍視野。3. 雙方主營滿血。4. 開局目標為全力速搶F4中繼點建立視野與軌道打擊優勢，同時派無人機進行南北雙向偵察。 | B1→F4/hold/heavy；B2→F4/advance/nearest；B3→E4/evade/support；B4→H4/skirmish/nearest；B5→I7/skirmish/nearest｜HQ radar_pulse@F4 |
| 15.4 | [frame-00309.jpg](frames-blue/frame-00309.jpg) | 14065ms | accepted | 1. 陰眼中繼點(F4)已由藍方佔領，B1重裝在F4固守；陽眼中繼點(K7)為紅方持有。 2. 敵軍集中在 H4-J5 橋頭，紅方工蜂正在 J6 為前線補血。 3. 己方主營 HP 2340，B2機器狗在 H4 承受傷害(349 HP)。 4. 本輪目標：指示工蜂 B3 前往 F4 為戰鬥單位補血；B2 與 B4 優先集火敵方後勤工蜂(support)；B5無人機前往 I7/K7 開啟南橋與敵方中 | B1→F4/hold/heavy；B2→H4/skirmish/support；B3→F4/evade/support；B4→H4/skirmish/support；B5→I7/skirmish/nearest｜HQ radar_pulse@K7 |
| 34.9 | [frame-00697.jpg](frames-blue/frame-00697.jpg) | 8613ms | accepted | 1. 陰眼中繼點(F4)目前由藍方持有，陽眼中繼點(K7)由紅方持有。2. 紅方R1/R2正在H5附近逼近，全圖沙塵暴中。3. 己方主營HP 2160，B2、B4、B5殘血需拉回補血。4. 本輪目標：B1重裝配合B3工蜂堅守F4中繼點，殘血B2/B4/B5後撤至己方半場與主營範圍保命。 | B1→F4/hold/nearest；B2→F4/skirmish/low_hp；B3→F4/evade/support；B4→E2/evade/support；B5→B2/evade/nearest｜HQ radar_pulse@H4 |
| 49.8 | [frame-00996.jpg](frames-blue/frame-00996.jpg) | 10978ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)為藍方持有但正處於『爭奪中』，陽眼中繼點(K7)為紅方持有。
2. 敵軍動向：紅方重裝與機動單位正在 F4 區域與我方 B1/B2 激烈交火，敵方後方有單位跨過北太極橋支援。
3. 主營血量：己方主營 2040/2400（損失360），係因先前敵方持有中繼點發動軌道打擊造成，必須即刻鞏固 F4 止血。
4. 本輪戰術目標：B1 繼續堅守 F4 並集火敵方重裝，B | B1→F4/hold/heavy；B2→F4/skirmish/low_hp；B3→F4/evade/support；B4→E2/evade/nearest｜HQ radar_pulse@F4 |
| 66.7 | [frame-01333.jpg](frames-blue/frame-01333.jpg) | 9515ms | accepted | 1. 陰眼中繼點(F4)目前藍方持有但處於『爭奪中』狀態，紅方單位正在 G4/F5 逼近。 2. 圖中紅方重裝與工蜂在 F4 東側與己方交戰。 3. 己方主營 HP 1860 (已受損 540)，必須阻絕敵方奪取中繼點。 4. 戰術目標：B3 工蜂迅速推進至 F4 為 B1/B2 補血，B1 與 B2 於 F4 固守並優先集火殘血敵軍，鞏固 F4 控權。 | B1→F4/hold/low_hp；B2→F4/advance/low_hp；B3→F4/evade/support；B4→D3/evade/nearest｜HQ focus_fire@F4 |
| 82.3 | [frame-01647.jpg](frames-blue/frame-01647.jpg) | 9288ms | accepted | 1. 中繼點狀態：F4 (陰眼) 正在被紅方強攻進入「爭奪中」，陽眼 K7 已為紅方佔領。敵方在 K7 每 6 秒對藍方主營打擊 60 傷害，藍方主營 HP 已掉至 1680。2. 敵軍動態：紅方重裝與機器狗正在 F4 爭奪圈內，且後方 H5 有紅方工蜂 R3 在補血。3. 己方狀態：B1重裝(322HP)與B2機器狗(244HP)在F4極度殘血，B3工蜂(300HP)正從E2趕往F4支援。4.  | B1→F4/hold/low_hp；B2→F4/advance/support；B3→F4/evade/support；B4→C2/evade/nearest｜HQ focus_fire@F4 |
| 97.8 | [frame-01957.jpg](frames-blue/frame-01957.jpg) | 14787ms | accepted | 1. 中繼點狀態：F4目前為藍方持有，但敵方重裝與工蜂正在強攻爭奪；K7為紅方持有。 2. 敵軍位置：F4區域有紅方重裝及工蜂聚集交戰。 3. 主營與單位狀態：藍方主營血量1560（低於70%）；B1(277HP)與B2(141HP)皆已殘血，若繼續硬推F4會被各個擊破。 4. 本輪目標：主營切換repair_aura輔助治療，B1與B2回撤至E3掩體配合B3工蜂補血並阻擊敵軍，B4提供F4視野。 | B1→E3/skirmish/heavy；B2→E3/skirmish/low_hp；B3→E3/evade/support；B4→F4/evade/nearest｜HQ repair_aura@F4 |
| 117.8 | [frame-02356.jpg](frames-blue/frame-02356.jpg) | 9685ms | accepted | 1. 中繼點狀態：紅方同時持有 F4 與 K7，軌道光束持續轟炸己方主營造成血量劣勢（1140 vs 1800）。
2. 敵軍位置：敵軍主力聚集於 F4 陰眼中繼點周邊。
3. 主營血量：主營血量降至 1140，若不阻止中繼點打擊將會在時間到前被耗盡。
4. 戰術目標：集中 B1 重裝、B2 機器狗與 B3 工蜂全面強攻 F4 中繼點，將敵軍清出圓環並重新佔領；B4 殘血無人機拉回後方避險。 | B1→F4/advance/low_hp；B2→F4/advance/low_hp；B3→F4/evade/support；B4→C3/evade/nearest｜HQ repair_aura@F4 |
| 133.6 | [frame-02672.jpg](frames-blue/frame-02672.jpg) | 7332ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)與陽眼中繼點(K7)均被紅方持有，己方主營只剩840血並遭受軌道打擊。
2. 敵軍位置：紅方主力集中在F4周圍壓迫己方。
3. 己方狀態：B1(326HP)與B2(181HP)殘血在E3，直接強攻F4會白白送命。主營正在維修模式。
4. 戰術目標：提高撤退血線至35-40%，防止殘血單位送頭。B1與B2暫時在E3/F4交界以skirmish/hold集火殘血敵軍 | B1→F4/skirmish/low_hp；B2→F4/skirmish/low_hp；B3→E3/evade/support；B4→C3/evade/nearest｜HQ repair_aura@F4 |
| 147.5 | [frame-02950.jpg](frames-blue/frame-02950.jpg) | 8994ms | accepted | 1. 中繼點狀態：F4 與 K7 均為紅方持有，己方主營只剩 600 HP，每 6 秒承受雙倍軌道打擊，隨時有覆滅危險。2. 敵軍位置：紅方單位 R1/R2/R3/R5 聚集於 F4 中繼點。3. 己方血量與位置：B1(237 HP)、B2(181 HP) 在 E3，旁邊有滿血工蜂 B3(300 HP)。若設定撤退血線 40% 會導致單位不斷後撤無法進圈。4. 戰術目標：調低撤退血線至 10-15 | B1→F4/advance/low_hp；B2→F4/advance/low_hp；B3→F4/evade/support；B4→F4/skirmish/low_hp｜HQ repair_aura@F4 |
| 162.8 | [frame-03255.jpg](frames-blue/frame-03255.jpg) | 7369ms | accepted | 1. 陰眼中繼點(F4)目前由紅方持有，導致藍方主營僅剩 300 HP 極度危險。2. F4 點有紅方 R2/R3/R5 敵軍。3. 己方主營血量驟降至 300，若不阻止中繼點打擊將立刻敗北。4. 這一輪主要目標：全軍強攻 F4 中繼點消滅殘血敵軍並奪回控制權，同時提高撤退血線防範全滅，HQ 保持 repair_aura。 | B1→F4/advance/low_hp；B2→F4/advance/low_hp；B3→F4/hold/support；B4→F4/skirmish/low_hp｜HQ repair_aura@F4 |
