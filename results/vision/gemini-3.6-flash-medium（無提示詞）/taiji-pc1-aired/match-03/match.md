# 第 3 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | RYCD8Z |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | PC1 |
| 紅方 | gemini:gemini-3.5-flash |
| 戰術提示詞 | 無（只有規則書） |
| 勝方 | blue（藍方摧毀紅方主營） |
| 遊戲時間 / 實際耗時 | 165.6s / 210.8s |
| 藍方評分 | 75分 [A] 營25/殲7/控12/存6/賞0/勝25 |
| 紅方評分 | 21分 [D] 營4/殲1/控7/存4/賞0/勝5 |
| 回放檔 | `replays/match-2026-11-29T19-13-12-RYCD8Z-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、3312 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 1980 | 420 | 7 次 / 420 | 100% | 0 | 0 | 232.3s | 0 |
| 紅方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 42.4s | 1 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 42.8s | 2 | 藍方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 166 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2400 | 2220 | 1980 | 1980 | 1980 | 1980 |
| 紅方主營 | 2400 | 2220 | 1920 | 1560 | 960 | 360 | 0 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| red | 11 | 11 | 11 | 0 | 0 | 0 | 0 | 否 | 9509ms | 11096ms | 69138/4673 |

## 紅方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-red/prematch.jpg) | 5532ms | 開局 | 紅方太極雙環地圖開局：配置重裝兵駐守 P1 南砲台，機器狗前往 P3 陽眼中繼點快速佔領，維修工蜂隨重裝提供續航，雙無人機遠程偵察開圖與搶佔陰眼資訊。總花費100點符合預算上限。 | heavy→P1/hold/heavy；dog→P3/advance/support；repair→P1/evade/support；drone→F4/skirmish/support；drone→F4/skirmish/nearest｜HQ radar_pulse@K7 |
| 0.1 | [frame-00002.jpg](frames-red/frame-00002.jpg) | 7416ms | accepted | 開局快速搶佔陽眼中繼點K7，雙無人機分頭前往陰眼中繼點F4與北橋H4開圖偵察敵情，重裝配合工蜂佈防南砲台J9。 | R1→J9/hold/heavy；R2→K7/advance/support；R3→J9/evade/support；R4→F4/skirmish/support；R5→H4/skirmish/nearest｜HQ radar_pulse@K7 |
| 14.1 | [frame-00282.jpg](frames-red/frame-00282.jpg) | 9951ms | accepted | 藍方已佔領 F4 中繼點且在 H5 發生接戰。R1 重裝目前滯留後方 J9，需立即壓上前線 K7 協助佔領與防守；R2 機器狗於 H5 戰術交戰中，集火目標轉為 low_hp 以盡快清掉敵方前術單位；R3 維修工蜂前移至 K7 支援重裝與機器狗；R4 殘血無人機拉高撤退血線至 50% 觸發回修；R5 無人機維持 H4 游擊提供視野並協助收割殘血。 | R1→K7/advance/nearest；R2→K7/advance/low_hp；R3→K7/evade/support；R4→K7/skirmish/low_hp；R5→H4/skirmish/low_hp｜HQ radar_pulse@K7 |
| 30.1 | [frame-00603.jpg](frames-red/frame-00603.jpg) | 10623ms | accepted | 暴雨覆蓋 F6-J9 區域使重裝減速，將單位集中至暴雨外的陽眼中繼點 K7 固守並由 R3 治療殘血 R2、R4、R5，雷達轉掃敵方中繼點 F4。 | R1→K7/hold/nearest；R2→K7/evade/low_hp；R3→K7/evade/support；R4→K7/skirmish/low_hp；R5→K7/skirmish/low_hp｜HQ radar_pulse@F4 |
| 46.7 | [frame-00934.jpg](frames-red/frame-00934.jpg) | 9099ms | accepted | 藍方主力推進至 J6 欲爭奪 K7 中繼點。R1 重裝於 K7 繼續固守防禦，R3 工蜂調往 K7 支援血量恢復；R2 機器狗與 R4、R5 無人機協助集火進入 K7 範圍之藍方殘血單位。 | R1→K7/hold/low_hp；R2→K7/skirmish/low_hp；R3→K7/evade/support；R4→K7/skirmish/low_hp；R5→K7/skirmish/low_hp｜HQ focus_fire@J6 |
| 62 | [frame-01241.jpg](frames-red/frame-01241.jpg) | 10446ms | accepted | 藍方主力從 H5/I6 向陽眼中繼點 K7 壓迫，濃霧再起即將結束。己方 R1 與 R2 殘血需工蜂 R3 前往 K7 積極治療；R4 前往 I6 提供前線視野與游擊騷擾，全軍集中火力清理推進敵軍以死守 K7 陽眼中繼點。 | R1→K7/hold/low_hp；R2→K7/advance/low_hp；R3→K7/evade/support；R4→I6/skirmish/low_hp；R5→K7/skirmish/low_hp｜HQ focus_fire@I6 |
| 78.5 | [frame-01570.jpg](frames-red/frame-01570.jpg) | 7387ms | accepted | 敵軍重裝與工蜂逼近K7/J7區域，我方R1重裝與R2機器狗血量偏低。調整姿態為游擊與固守，R3工蜂就近進行搶修與支援，無人機優先打擊敵方後排工蜂與殘血單位。 | R1→L8/skirmish/low_hp；R2→K7/skirmish/low_hp；R3→L8/evade/support；R4→I7/skirmish/support；R5→K7/skirmish/low_hp｜HQ focus_fire@K7 |
| 92.5 | [frame-01849.jpg](frames-red/frame-01849.jpg) | 9992ms | accepted | 我方主力部隊（R1重裝、R2機器狗、R4無人機）皆處於殘血狀態，在K7與敵軍交戰不利。應立即全軍向後撤退至主營與掩體區域（M9/N8），主營切換為修復光環（repair_aura）配合R3工蜂迅速拉回全隊血量，待重整旗鼓後再爭奪陽眼中繼點。 | R1→M9/hold/low_hp；R2→M9/evade/low_hp；R3→M9/evade/support；R4→N8/skirmish/support；R5→L8/skirmish/low_hp｜HQ repair_aura@K7 |
| 108.5 | [frame-02170.jpg](frames-red/frame-02170.jpg) | 7580ms | accepted | 藍方主力於 K7/L7 壓境且靜電風暴仍在持續，己方 R1 與無人機皆處殘血狀態。立即指示全軍後撤至 M9/N9 主營防線，利用主營 repair_aura 與 R3 工蜂加速修復，待血量回升後再行反擊。 | R1→M9/hold/nearest；R3→M9/evade/support；R4→N9/evade/low_hp；R5→N8/skirmish/low_hp｜HQ repair_aura@K7 |
| 122.7 | [frame-02453.jpg](frames-red/frame-02453.jpg) | 11096ms | accepted | 判讀敵軍藍方主力已佔領 K7 陽眼中繼點並逼近 L7/J7。頂部顯示靜電風暴覆蓋 C5-I9 及交戰區，R1 重裝護甲歸零且 HP 僅剩 316。主營 HP 900 需急救。策略：主營保持 repair_aura 模式，指令 R1 重裝退守 L9 主營光圈內固守，由 R3 工蜂持續補血；R4、R5 無人機拉至 M8 進行游擊並優先收割殘血敵軍。 | R1→L9/hold/heavy；R3→L9/evade/support；R4→M8/skirmish/low_hp；R5→M8/skirmish/low_hp｜HQ repair_aura@K7 |
| 139.6 | [frame-02792.jpg](frames-red/frame-02792.jpg) | 10130ms | accepted | 藍方大部隊逼近至 J6-J7 且控制 K7 中繼點，我方主營極度危險(600HP)。切換主營模式為火網重壓火力全開，命令殘血重裝 R1 與工蜂 R3 回撤至主營與砲台陣地 O9/J9 固守拉血，無人機遊擊收割敵方進攻殘血單位。 | R1→J9/hold/low_hp；R3→O9/evade/support；R4→L8/skirmish/low_hp；R5→L8/skirmish/low_hp｜HQ focus_fire@J6 |
| 155.8 | [frame-03115.jpg](frames-red/frame-03115.jpg) | 10878ms | accepted | 紅方主營僅剩 240 HP，敵方重裝與主力壓至 J7/K7 區域。R1 重裝殘血 93 需要拉回 L9 由 R3 工蜂治療，同時無人機 R4、R5 協防集火逼近敵軍，主營維持 focus_fire 強化基地防禦火力。 | R1→L9/hold/heavy；R3→L9/evade/support；R4→J7/skirmish/low_hp；R5→J7/skirmish/low_hp｜HQ focus_fire@J7 |
