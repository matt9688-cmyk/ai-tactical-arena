# 第 2 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | 5RRN2B |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini:gemini-3.5-flash |
| 紅方 | PC1 |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | red（紅方摧毀藍方主營） |
| 遊戲時間 / 實際耗時 | 172.1s / 227.8s |
| 藍方評分 | 24分 [D] 營6/殲1/控8/存4/賞0/勝5 |
| 紅方評分 | 78分 [S] 營25/殲10/控12/存6/賞0/勝25 |
| 回放檔 | `replays/match-2026-11-29T18-06-51-5RRN2B-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、3442 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 59.6s | 2 |
| 紅方 | 2400 → 1800 | 600 | 10 次 / 600 | 100% | 0 | 0 | 232.3s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 38s | 2 | 紅方 |
| 陽眼中繼點（K7） | 紅方 @ 14.3s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 172 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1620 | 1080 | 480 | 0 |
| 紅方主營 | 2400 | 2400 | 2160 | 1860 | 1800 | 1800 | 1800 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| blue | 11 | 11 | 11 | 0 | 0 | 0 | 0 | 否 | 9137ms | 13655ms | 80674/5353 |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 14970ms | 開局 | 1. 中繼點分析：太極雙環開局 F4 陰眼中繼點為關鍵爭奪點，佔領後每 6 秒能對敵主營造成 60 軌道傷害。 2. 敵軍情報：開局迷霧尚未解開，無敵軍座標。 3. 主營狀態：血量 2400/2400 完好。 4. 本輪戰術目標：分配 100 點預算（1重裝35 + 1機器狗20 + 1工蜂15 + 2無人機30 = 100點），機器狗直衝 P3(F4) 搶佔中繼點，重裝進駐 P1(G2) 砲台據 | heavy→P1/hold/heavy；dog→P3/advance/low_hp；repair→P1/evade/support；drone→H4/skirmish/support；drone→P2/skirmish/nearest｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 7572ms | accepted | 1. 中繼點 F4 (陰眼中繼點) 與 K7 目前皆為中立，尚未有人佔領。 2. 戰場圖上目前尚未看到敵軍，迷霧涵蓋大半戰場。 3. 己方主營 HP 2400/2400 完好無損。 4. 本輪目標：速搶 F4 中繼點，並利用雙無人機往前探查橋樑 (H4) 與南側區域 (E7)，重裝推進至 G2 砲台保持火力威脅。 | B1→G2/hold/heavy；B2→F4/advance/low_hp；B3→G2/evade/support；B4→H4/skirmish/support；B5→E7/skirmish/nearest｜HQ radar_pulse@F4 |
| 14.2 | [frame-00284.jpg](frames-blue/frame-00284.jpg) | 10358ms | accepted | 1. 陰眼中繼點 F4 目前由 B2 佔領中，進度過半且無敵軍直接干擾。2. 敵軍主力 (R1, R2, R3, R5) 聚集於 J5-L6 右側河道區。3. 己方主營滿血。4. 本輪目標：B2 固守 F4 完成佔領，B3 工蜂前往 F4 幫 B2 補血，B1 重裝壓至 H4 守住北太極橋頭防止敵軍突襲中繼點，B5 前往 K7 偵察陽眼中繼點。 | B1→H4/advance/nearest；B2→F4/hold/low_hp；B3→F4/evade/support；B4→F3/evade/support；B5→I6/skirmish/nearest｜HQ radar_pulse@K7 |
| 30.6 | [frame-00611.jpg](frames-blue/frame-00611.jpg) | 10651ms | accepted | 1. 中繼點狀態：陽眼中繼點(K7)已被紅方持有，持續打擊我方主營(已扣180血)；陰眼中繼點(F4)目前中立。2. 敵軍動態：紅方主將群(R1, R3, R5)集中於 I4/I5/H4 橋頭。3. 己方現狀：B2機器狗殘血(206)、B5無人機殘血(120)在G6暴露於敵火。4. 戰術決定：重裝 B1 與工蜂 B3 全速進駐 F4 佔領陰眼中繼點止血，殘血 B2 與 B5 後撤維修避彈。 | B1→F4/advance/nearest；B2→E2/evade/support；B3→F4/evade/support；B4→F4/skirmish/support；B5→E5/evade/support｜HQ radar_pulse@K7 |
| 47.1 | [frame-00943.jpg](frames-blue/frame-00943.jpg) | 10641ms | accepted | 1. 陰眼中繼點(F4)目前由藍方持有，陽眼中繼點(K7)由紅方持有；敵軍R1/R2正在H4北橋附近逼近F4。2. 敵軍R2位於G3打擊我方B4無人機(HP 140)；R1重裝在H4推進。3. 己方主營HP 2040，前陣子受過軌道打擊，目前持點止血中。4. 本輪目標：全軍集結F4防線，B1重裝與B2機器狗固守中繼點F4，B3工蜂跟進補血，B4無人機後拉避險。 | B1→F4/hold/low_hp；B2→F4/advance/nearest；B3→F4/evade/support；B4→E2/evade/support｜HQ radar_pulse@K7 |
| 63.7 | [frame-01274.jpg](frames-blue/frame-01274.jpg) | 13655ms | accepted | 1. 中繼點狀態：陰眼(F4)由藍方持有但敵軍於 H4 橋頭壓境交戰；陽眼(K7)由紅方持有，軌道打擊已對己方主營造成 540 傷害。
2. 敵軍位置：紅方重裝與工蜂集結於 H4/H5 橋頭區域對 F4 施壓。靜電風暴影響 E5-K9 區域。
3. 主營血量：目前 1860 HP，仍持續受 K7 軌道光束打擊，急需全滅前線敵軍後轉向奪取 K7。
4. 本輪目標：集中 B1 重裝與 B2 機器狗在  | B1→F4/advance/low_hp；B2→F4/advance/low_hp；B3→F4/evade/support；B4→D3/evade/support｜HQ focus_fire@K7 |
| 82.7 | [frame-01654.jpg](frames-blue/frame-01654.jpg) | 8938ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)藍方持有但正處於爭奪中；陽眼中繼點(K7)由紅方持有並持續打擊我方主營造成血量降至1680。2. 敵軍動向：紅方主力(R2, R5等)集中於F4/G4強攻陰眼中繼點。3. 己方血量與主營：主營1680/2400(70%)，B1重裝與B2機器狗均過半殘血。4. 戰術目標：必須守住F4中繼點防線防止雙中繼點淪陷，同時B3工蜂隨隊補血，主營轉為repair_aura維 | B1→F4/hold/low_hp；B2→F4/advance/low_hp；B3→F4/evade/support；B4→D4/skirmish/support｜HQ repair_aura@F4 |
| 98 | [frame-01959.jpg](frames-blue/frame-01959.jpg) | 9507ms | accepted | 1. 中繼點狀態：陰眼中繼點 (F4) 與陽眼中繼點 (K7) 均為紅方持有，己方主營失血至 1560。 2. 敵軍與戰況：紅方多名重裝與單位 (R1, R2, R5) 嚴守 F4 附近，且濃霧再起遮蔽視線。 3. 己方狀態：主力 B1 (368 HP)、B2 (111 HP)、B4 (83 HP) 全員殘血，強行硬碰 F4 會全數陣亡。 4. 戰術調整：將全軍撤回 B2 主營周邊配合 repai | B1→B2/skirmish/nearest；B2→B2/evade/nearest；B3→B2/evade/support；B4→B2/evade/support｜HQ repair_aura@F4 |
| 113.7 | [frame-02273.jpg](frames-blue/frame-02273.jpg) | 5906ms | accepted | 1. 中繼點狀態：紅方持有陰眼中繼點(F4)與陽眼中繼點(K7)，導致藍方主營持續受打擊降至1200。
2. 敵軍狀況：紅方主力(R1, R2, R5)集中於F4陰眼中繼點周邊。
3. 己方主營與單位狀況：主營HP 1200/2400；前線B1、B2、B4均呈現殘血狀態(B2極度殘血1HP)，無法直接硬頂敵人。
4. 主要目標：立即全軍回撤至主營B2附近大修補血重組戰力，避免零星送頭，待恢復健康後 | B1→B2/skirmish/heavy；B2→B2/evade/nearest；B3→B2/evade/support；B4→B2/evade/support｜HQ repair_aura@F4 |
| 126.4 | [frame-02528.jpg](frames-blue/frame-02528.jpg) | 6941ms | accepted | 1. 中繼點狀態：紅方同時佔領 F4 與 K7 雙中繼點，己方主營 HP 已降至 960，被持續打擊中。
2. 敵軍動向：紅方主力 (R1, R2, R3, R5) 集結於 F4 區域，己方兵力劣勢且 B1 重裝殘血 (377/960)。
3. 主營狀況：主營 HP 960 嚴重受損，急需維修工蜂與主營 repair_aura 穩定血量。
4. 戰術目標：己方只剩 B1, B3, B4，不可盲目衝 | B1→E2/hold/nearest；B3→E2/evade/support；B4→B2/evade/support｜HQ repair_aura@F4 |
| 140 | [frame-02800.jpg](frames-blue/frame-02800.jpg) | 7693ms | accepted | 1.中繼點狀況：紅方雙佔陰眼(F4)與陽眼(K7)，藍方主營血量剩720急需止血；敵方單位集結於F4周圍。2.敵軍位置：紅方重裝與工蜂位於F4/F3區域。3.己方血量：B1殘血287，工蜂B3滿血。4.戰術調整：調低B1撤退血線至20%避免其棄守撤退，令B1進攻F4中繼點打擊殘血敵軍；工蜂B3前移至E3緊隨B1持續治療；無人機B4後撤至C2避免無謂陣亡。 | B1→F4/advance/low_hp；B3→E3/evade/support；B4→C2/evade/nearest｜HQ repair_aura@F4 |
| 154.2 | [frame-03084.jpg](frames-blue/frame-03084.jpg) | 8645ms | accepted | 1. 雙中繼點均被紅方佔領，陰眼中繼點 (F4) 紅方光束正打擊我方主營。主營僅剩 360 HP，必須依賴 repair_aura (18 HP/s) 抵消軌道打擊傷害 (10 DPS)。
2. 敵方重裝與機器狗位於 F4/E3 逼近。己方 B1 重裝僅剩 165 HP (17.1%) 已觸發撤退。
3. 我方主營血量危急，B1 必須退守 E2 高地掩體配合主營光環與 B3 工蜂迅速補血，形成防線 | B1→E2/hold/nearest；B3→E2/evade/support；B4→F4/skirmish/low_hp｜HQ repair_aura@F4 |
