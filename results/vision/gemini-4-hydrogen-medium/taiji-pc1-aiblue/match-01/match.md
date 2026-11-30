# 第 1 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | A5VAVQ |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini-4-hydrogen-medium |
| 紅方 | PC1 |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | blue（時間到｜依主營剩餘血量判定 (2400 vs 120)） |
| 遊戲時間 / 實際耗時 | 240s / 311.1s |
| 藍方評分 | 80分 [S] 營24/殲11/控11/存7/賞2/勝25 |
| 紅方評分 | 13分 [D] 營0/殲0/控4/存4/賞0/勝5 |
| 回放檔 | `replays/match-2026-11-30T04-00-42-A5VAVQ-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 2400 | 0 | 0 次 / 0 | 0% | 0 | 0 | 226.2s | 0 |
| 紅方 | 2400 → 120 | 2280 | 38 次 / 2280 | 100% | 0 | 0 | 0s | 3 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 1 | 藍方 |
| 陽眼中繼點（K7） | 無 | 0 | 中立 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 720 | 420 | 120 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 思考強度 | 輸入 / 快取 / 輸出 / 思考 token | 估算費用 |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|---|---:|
| blue | 13 | 13 | 13 | 0 | 0 | 0 | 0 | 否 | 13097ms | 17583ms | medium | 93962 / 0 / 7495 / 21189 | US$0.356 |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 13682ms | 開局 | 1.中繼點狀態：開局前陰眼中繼點(F4)與陽眼中繼點(K7)皆為中立，無人佔領。2.敵軍情報：迷霧覆蓋，尚未發現敵軍位置與兵種。3.主營血量：藍方主營2400/2400滿血，無下降。4.本輪目標：以100點配置重裝1+機器狗1+維修工蜂2+無人機1，雷達掃描F4，集結主力搶佔並固守陰眼中繼點F4，無人機前往P4(H4)開圖偵察。 | heavy→P3/hold/nearest；dog→P3/advance/support；repair→P3/evade/support；repair→P6/evade/support；drone→P4/skirmish/support｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 7947ms | accepted | 1. 中繼點狀態：陰眼中繼點 F4 與陽眼中繼點 K7 目前皆為中立，無佔領進度弧。2. 敵軍情報：開局 0.1 秒，已探索區域（含 F4 與北太極橋 H4）尚未發現紅方單位。3. 己方主營血量：2400/2400 滿血無受損。4. 本輪目標：維持主力搶佔 F4 陰眼中繼點（B1 重裝固守、B2 機器狗推進、B3/B4 工蜂於 F4 與 E4 掩體支援治療），B5 無人機飛往 H4 偵察敵軍動向， | B1→F4/hold/nearest；B2→F4/advance/support；B3→F4/evade/support；B4→E4/evade/support；B5→H4/evade/support｜HQ radar_pulse@K7 |
| 14.5 | [frame-00290.jpg](frames-blue/frame-00290.jpg) | 13438ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前由藍方持有並已對紅方主營發射軌道光束；陽眼中繼點(K7)為中立但出現紅色進度弧，紅方正在佔領中。2. 敵軍情資：共見4隻紅軍，I4有機器狗R2、I5有無人機R5逼近北橋H4；K6附近有維修工蜂R3、K5/L5有重裝R1。3. 己方主營血量：維持2400/2400，未下降。4. 本輪目標：穩固F4中繼點防線，將H4的B2機器狗與B5無人機拉回F4與B1重裝及雙 | B1→F4/hold/nearest；B2→F4/hold/nearest；B3→F4/evade/support；B4→E4/evade/support；B5→F4/evade/support｜HQ radar_pulse@K7 |
| 33.4 | [frame-00667.jpg](frames-blue/frame-00667.jpg) | 13877ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為藍方持有，陽眼中繼點(K7)為中立，但K7圓環右側有紅色佔領進度弧，顯示紅方曾嘗試佔領。2. 敵軍情資：G5-H5至I5一帶（區域性暴雨G4-K7內）可見紅方3隻單位，分別為R5機器狗（前壓攻擊F4）、R1重裝兵（H5，受暴雨減速與降傷影響）與R3維修工蜂（I5，支援R1）。3. 主營血量：己方主營HP為2400/2400，未下降，因為我方持有F4中繼點且 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→F4/evade/support；B4→F4/evade/support；B5→F4/evade/support｜HQ radar_pulse@K7 |
| 52.6 | [frame-01052.jpg](frames-blue/frame-01052.jpg) | 14877ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為藍方持有，陽眼中繼點(K7)為中立但圓環右側已出現紅色進度弧，顯示紅方正在佔領K7。2. 敵軍位置與兵種：北太極橋南方H4至I5一帶偵測到紅方無人機(R5)、重裝兵(R1)與維修工蜂(R3)，正在與我方交戰或推進；另K7應有紅方單位正在佔點。3. 己方主營血量：目前2400/2400未下降，因紅方尚未完成K7佔領且未攻擊我方主營。4. 本輪主要目標：區域性 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→F4/evade/support；B4→F4/evade/support；B5→F4/evade/support｜HQ radar_pulse@K7 |
| 72.6 | [frame-01452.jpg](frames-blue/frame-01452.jpg) | 16794ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為藍方持有；陽眼中繼點(K7)為中立，圓環顯示約40%紅色進度弧但雷達範圍內暫無敵軍。2. 敵軍情資：北太極橋H4至I5一帶發現至少4隻紅軍（H4有R2與R5、H5有R4、I5有維修工蜂R3），正往F4方向集結逼近。3. 主營血量：藍方主營維持2400/2400滿血未受損；紅方主營已降至1800/2400，主要來自F4中繼點軌道打擊。4. 本輪目標：沙塵暴剩 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→F4/evade/support；B4→F4/evade/support；B5→F4/evade/support｜HQ radar_pulse@K7 |
| 94.2 | [frame-01883.jpg](frames-blue/frame-01883.jpg) | 17583ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為藍方持有，陽眼中繼點(K7)目前中立但有紅色進度弧約35%，紅方正在佔領K7。2. 敵軍情資：在H4北太極橋與H5附近可見紅方R1(重裝，約6-7成血)、R2、R5，以及I5附近有R3(支援/無人機)，另推測L7/K7迷霧掩體處有紅方單位正在佔領K7；全圖目前處於沙塵暴(剩19s)。3. 主營血量：藍方主營2400/2400未受損，紅方主營1800/240 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→F4/evade/support；B4→F4/evade/support；B5→F4/evade/support｜HQ radar_pulse@K7 |
| 116.3 | [frame-02327.jpg](frames-blue/frame-02327.jpg) | 13472ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)為藍方持有，目前無敵方進入圓環；陽眼中繼點(K7)為中立，圓環右側有約35%紅色進度弧，但雷達掃描範圍內目前未見紅方單位在K7圈內。2. 敵軍情資：北太極橋附近共見4隻敵軍，分別為H5的重裝R1(約70%血量)、G4的R2(殘血)、H4/H5的機器狗R5(約半血)與I5的無人機R3(約70%血量)，正在與我方F4守軍交火；全圖沙塵暴生效中(視野-50%、遠程射程 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→F4/evade/support；B4→F4/evade/support；B5→F4/evade/support｜HQ radar_pulse@K7 |
| 135.3 | [frame-02705.jpg](frames-blue/frame-02705.jpg) | 15357ms | accepted | 1. 陰眼中繼點F4目前由藍方持有，陽眼中繼點K7為中立但圓環右側有約40%紅色佔領進度弧，顯示紅方曾嘗試或正在邊緣佔領K7。2. 圖上可見北太極橋H4至I5一帶有4個紅方單位集結逼近F4：H4西側有殘血機器狗R2、H4-H5間有R5、H5河道上有滿血重裝R1、I5上空有無人機R3；區域性暴雨在J2-N5對目前交戰區無影響。3. 己方主營HP為2400/2400完全未受損，紅方主營因F4軌道打擊已 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→F4/evade/support；B4→F4/evade/support；B5→F4/evade/support｜HQ radar_pulse@K7 |
| 155.7 | [frame-03113.jpg](frames-blue/frame-03113.jpg) | 13797ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)由藍方持有，陽眼中繼點(K7)為中立（圓環右側有殘留粉紅進度弧但圈內目前無敵軍）。2. 敵軍情資：H5-I5 區域可見約 3 隻紅方單位集結（包含至少 1 隻重裝/機器狗與 I5 的 1 隻維修工蜂 R3），正位於北太極橋南側河道附近；K7 靜電風暴區內目前未見敵軍。3. 己方主營：HP 2400/2400 滿血未下降，紅方主營已降至 1200/2400，我方憑 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→F4/evade/support；B4→F4/evade/support；B5→F4/evade/support｜HQ radar_pulse@K7 |
| 174.8 | [frame-03496.jpg](frames-blue/frame-03496.jpg) | 12251ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)由藍方持有，陽眼中繼點(K7)為中立（圓環尚有紅方殘留進度弧但圈內目前無敵軍）。2. 敵軍情資：北太極橋附近共見3隻紅方單位，分別為H4的R5、H5的紅方重裝兵，以及J5的R2。3. 主營血量：己方主營維持滿血2400/2400未下降，紅方主營已降至1200/2400，因藍方持續持有F4軌道打擊。4. 本輪目標：紅方正從H4/H5逼近F4，我方全軍滿血集結於F4 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→F4/evade/support；B4→F4/evade/support；B5→F4/evade/support｜HQ radar_pulse@K7 |
| 192.7 | [frame-03854.jpg](frames-blue/frame-03854.jpg) | 13688ms | accepted | 1. 陰眼中繼點(F4)目前由藍方持有，陽眼中繼點(K7)中立但有紅色佔領進度弧，顯示紅方可能正在佔領K7。2. 圖上可見H5有一台紅方重裝兵(R1)接近中，因全圖沙塵暴視野減半，其餘敵軍位置不明。3. 己方主營血量維持2400滿血未下降，紅方主營僅剩600血且時間只剩48秒。4. 本輪主要目標為全軍穩守F4確保陰眼中繼點不失守，利用雙工蜂續航擊退H5進犯的敵方重裝，並將雷達移至H5監控F4外圍敵 | B1→F4/hold/nearest；B2→F4/hold/nearest；B3→F4/evade/support；B4→F4/evade/support；B5→F4/evade/support｜HQ radar_pulse@H5 |
| 211.8 | [frame-04235.jpg](frames-blue/frame-04235.jpg) | 8760ms | accepted | 1. 中繼點狀態：陰眼中繼點 F4 目前由藍方持有（藍色圓環），陽眼中繼點 K7 目前為中立，但圓環出現約 35% 紅色佔領進度弧，顯示紅方正在佔領 K7。2. 敵軍位置與兵種：畫面 H5 河道處可見 1 隻滿血紅方重裝兵 R1，另有未知紅方單位在 K7 圓環內佔領。3. 己方主營血量：維持 2400/2400 未下降，因我方穩定持有 F4 且紅方尚未完成任何軌道打擊或近身攻擊。4. 本輪目標：殘 | B1→F4/hold/nearest；B2→F4/hold/nearest；B3→F4/evade/support；B4→F4/evade/support；B5→F4/evade/support｜HQ radar_pulse@H5 |
| 226.8 | [frame-04536.jpg](frames-blue/frame-04536.jpg) | 8423ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)由藍方持有，我方全軍位於圈內穩固防守；陽眼中繼點(K7)為中立狀態，周圍有濃霧再起(G4-L8)。2. 敵軍位置與兵種：目前僅見H5河道處有一台紅方重裝R1，其餘敵軍隱沒於迷霧中。3. 己方主營血量：藍方主營維持2400/2400滿血未受損，紅方主營僅剩600/2400。4. 本輪目標：比賽僅剩約13秒，優勢極大，全軍繼續固守F4中繼點不冒進送頭，保持雙工蜂治療 | B1→F4/hold/nearest；B2→F4/hold/nearest；B3→F4/evade/support；B4→F4/evade/support；B5→F4/evade/support｜HQ radar_pulse@H5 |
