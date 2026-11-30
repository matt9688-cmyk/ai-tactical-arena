# 第 1 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | YS3APJ |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini-4-hydrogen-medium |
| 紅方 | PC2 |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | blue（時間到｜依主營剩餘血量判定 (2400 vs 660)） |
| 遊戲時間 / 實際耗時 | 240s / 313s |
| 藍方評分 | 63分 [A] 營18/殲2/控11/存7/賞0/勝25 |
| 紅方評分 | 12分 [D] 營0/殲0/控4/存3/賞0/勝5 |
| 回放檔 | `replays/match-2026-11-30T04-31-49-YS3APJ-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 2400 | 0 | 0 次 / 0 | 0% | 0 | 0 | 171.3s | 0 |
| 紅方 | 2400 → 660 | 1740 | 29 次 / 1740 | 100% | 0 | 0 | 0s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 68.7s | 1 | 藍方 |
| 陽眼中繼點（K7） | 無 | 0 | 中立 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 |
| 紅方主營 | 2400 | 2400 | 2400 | 2160 | 1860 | 1560 | 1260 | 960 | 660 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 思考強度 | 輸入 / 快取 / 輸出 / 思考 token | 估算費用 |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|---|---:|
| blue | 13 | 13 | 13 | 0 | 0 | 0 | 0 | 否 | 12858ms | 18512ms | medium | 93969 / 0 / 7375 / 18860 | US$0.338 |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 15594ms | 開局 | 1. 中繼點狀態：開局陰眼中繼點F4與陽眼中繼點K7皆為中立，無人佔領。2. 敵軍情報：戰前迷霧視角尚未發現敵軍，紅方主營位於O9。3. 主營血量：2400/2400滿血無損傷。4. 本輪目標：預算100點配置1重裝+1機器狗+2工蜂+1無人機，主力集中搶佔並固守己方側陰眼中繼點F4(P3)與相鄰掩體E4(P6)，無人機偵察北橋H4與中路動向，主營開啟雷達掃描H4防範敵軍推進。 | heavy→P6/hold/nearest；dog→P3/hold/support；repair→P6/evade/support；repair→P3/evade/support；drone→H4/skirmish/support｜HQ radar_pulse@H4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 7251ms | accepted | 1. 陰眼中繼點(F4)與陽眼中繼點(K7)目前皆為中立，圓環無陣營色或佔領進度弧。2. 視野內及H4雷達掃描區目前未見敵軍。3. 己方主營血量2400/2400無下降。4. 本輪目標為全軍集中搶佔F4中繼點並於E4掩體建立防線，同時派無人機至H4偵察北橋敵情。 | B1→E4/hold/nearest；B2→F4/hold/support；B3→E4/evade/support；B4→F4/evade/support；B5→H4/skirmish/support｜HQ radar_pulse@H4 |
| 13.9 | [frame-00279.jpg](frames-blue/frame-00279.jpg) | 13543ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前中立爭奪中，圓環內有我方B2、B4與敵方R2；陽眼中繼點(K7)中立但有紅色進度弧，敵方重裝R1正在佔領。2. 敵軍情資：北路發現敵方機器狗R2(G5)、工蜂R3(H5/I5)、無人機R5(G3/G4)及G4處敵軍；南路陽眼K7有重裝R1(J7)。3. 主營血量：己方主營2400/2400未受損。4. 本輪目標：集中火力清掉F4圈內敵軍以奪下陰眼中繼點，將B | B1→E4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E3/evade/support｜HQ radar_pulse@K7 |
| 32.9 | [frame-00658.jpg](frames-blue/frame-00658.jpg) | 11310ms | accepted | 1.中繼點狀態：陰眼中繼點(F4)目前中立且顯示爭奪中，陽眼中繼點(K7)中立無敵方佔領跡象。2.敵軍位置與兵種：G4-F4交界有紅方R5(半血，疑似機器狗或無人機)、G5有紅方R1重裝兵(接近滿血)、H4北太極橋上有紅方R3維修工蜂(約八成血)。3.己方主營血量：2400/2400未下降，無軌道打擊威脅。4.本輪主要目標：利用E4掩體讓B1重裝配合雙工蜂B3/B4穩固陣線，集火殘血敵軍清出F4圓 | B1→E4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E3/evade/support｜HQ radar_pulse@K7 |
| 50 | [frame-01001.jpg](frames-blue/frame-01001.jpg) | 11529ms | accepted | 1. 陰眼中繼點(F4)目前中立且顯示爭奪中，我方B2與敵方R5在圈內對峙；陽眼中繼點(K7)目前亦為中立，但外圍有紅黃警示圈。 2. 圖上可見敵軍共3隻：R5機器狗在G4爭奪點位、R1重裝在G5推進、R3工蜂在H4/H5治療友軍。 3. 己方主營血量2400未下降，因中繼點尚未被敵方佔領且敵軍未接近主營。 4. 本輪主要目標是憑藉E4掩體與雙工蜂續航優勢，在F4集火殘血清除R5與敵軍以奪下陰眼中 | B1→E4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E3/evade/support｜HQ radar_pulse@K7 |
| 67.3 | [frame-01347.jpg](frames-blue/frame-01347.jpg) | 12978ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前中立，圓環呈藍黃爭奪中（B2正在點內）；陽眼中繼點(K7)目前中立且雷達視野內無敵軍。2. 敵軍位置與兵種：共看到5隻敵軍，R1重裝位於暴雨區內G5/G6，R2機器狗與R5無人機位於G4，R3(近戰/重裝)與R4維修工蜂位於H4北太極橋附近。3. 己方主營血量：2400/2400，無下降。4. 本輪目標：利用E4掩體與雙工蜂續航優勢固守陣線，B1在暴雨區外E | B1→E4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E3/evade/support｜HQ radar_pulse@K7 |
| 85.8 | [frame-01716.jpg](frames-blue/frame-01716.jpg) | 14036ms | accepted | 1. 陰眼中繼點(F4)剛由藍方佔領持有，陽眼中繼點(K7)目前中立且圈內無敵軍。2. 圖上見敵方重裝R1位於G5，北太極橋H4附近有敵方工蜂R3及R5等單位集結，意圖向F4推進。3. 己方主營血量2400/2400未下降，因我方未讓敵方佔領中繼點且無敵軍威脅主營。4. 本輪主要目標為利用E4掩體與雙工蜂續航優勢，配合B2固守F4中繼點，攔截G5與H4來犯敵軍並維持K7雷達偵察。 | B1→E4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E3/evade/support｜HQ radar_pulse@K7 |
| 105.1 | [frame-02102.jpg](frames-blue/frame-02102.jpg) | 11771ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為藍方持有，但敵軍接近進入圓環顯示「爭奪中」；陽眼中繼點(K7)為中立且無人佔領。2. 敵軍位置與兵種：F4至H4一帶共有4隻紅軍，包含G5重裝兵R1、G4機器狗R4、F4至G4間無人機R5、以及H4北太極橋上的維修工蜂R3。3. 己方主營血量：維持2400/2400未下降，因F4由我方持有且敵軍未接觸主營。4. 本輪目標：沙塵暴剩8秒，維持雙工蜂在E4支援 | B1→E4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E3/evade/support｜HQ radar_pulse@K7 |
| 122.6 | [frame-02452.jpg](frames-blue/frame-02452.jpg) | 18512ms | accepted | 1. 陰眼中繼點(F4)目前為藍方持有，顯示爭奪中(紅方單位在圓環邊緣干擾)；陽眼中繼點(K7)為中立且無敵軍。2. 圖上看到4隻紅方單位集結於F4東側進攻：R1重裝在G5、R2機器狗在G4(殘血交戰中)、R5無人機在G4/H4附近、R3工蜂在H4。3. 己方主營血量維持2400/2400未下降。4. 全圖沙塵暴剩21秒，我方B1在E4廢墟掩體搭配雙工蜂治療與B2固守F4陣型極佳，本輪目標為維持防 | B1→E4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E3/evade/support｜HQ radar_pulse@K7 |
| 145.6 | [frame-02911.jpg](frames-blue/frame-02911.jpg) | 12928ms | accepted | 1. 中繼點：陰眼中繼點 F4 目前由藍方持有（顯示爭奪中），陽眼中繼點 K7 為中立狀態。2. 敵軍情資：可見紅方 4 隻單位，R1 重裝位於 G5 河道、R3 工蜂位於 H4 北太極橋、R4 與 R5 位於 G4 附近正試圖干擾 F4；全圖沙塵暴中，視野-50%、遠程射程-20%。3. 主營血量：己方主營維持 2400/2400 滿血未受損，紅方主營已降至 1800/2400（受我方持有 F4 | B1→E4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E3/evade/support｜HQ radar_pulse@K7 |
| 164 | [frame-03280.jpg](frames-blue/frame-03280.jpg) | 14233ms | accepted | 1. 陰眼中繼點(F4)目前由藍方持有，顯示藍圈並處於爭奪中狀態；陽眼中繼點(K7)目前為中立，雷達視野內無敵軍。2. 圖上可見敵軍4隻：G5有紅方重裝R1，G4有R4與R5（疑似機器狗/無人機），H4北太極橋頭有紅方維修工蜂R3。3. 己方主營血量維持2400/2400未下降，紅方主營已降至1800/2400，主因我方持有F4持續軌道打擊。4. 本輪主要目標是憑藉E4掩體與雙工蜂續航守住F4中繼 | B1→E4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E3/evade/support｜HQ radar_pulse@K7 |
| 183.5 | [frame-03670.jpg](frames-blue/frame-03670.jpg) | 10559ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)由藍方持有，目前雖顯示爭奪中但HUD確認為藍方持有；陽眼中繼點(K7)目前中立，雷達掃描圈內無敵軍。2. 敵軍位置與兵種：G4至H4一帶有紅方兩架無人機(R4、R5)與一隻維修工蜂(R3)，G5河道旁有一隻紅方重裝兵(R1)且血量已損耗約一半。3. 己方主營血量：維持滿血2400/2400未下降，因我方穩控F4中繼點且敵軍未能接近我方主營。4. 本輪主要目標：時 | B1→E4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E3/evade/support｜HQ radar_pulse@K7 |
| 200 | [frame-04000.jpg](frames-blue/frame-04000.jpg) | 17859ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)由藍方持有，目前顯示「爭奪中」；陽眼中繼點(K7)為中立且雷達掃描範圍內無人佔領。2. 敵軍位置與兵種：G4-F4交界處有敵方近戰/輔助單位正在干擾爭奪F4，G5有敵方重裝兵(R1)支援火力。3. 己方主營血量：藍方主營維持滿血2400/2400，紅方主營僅剩1200/2400，時間僅剩40秒。4. 本輪主要目標：穩固E4掩體與F4中繼點防線，雙工蜂持續治療B1 | B1→E4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E3/evade/support｜HQ radar_pulse@K7 |
| 222.4 | [frame-04448.jpg](frames-blue/frame-04448.jpg) | 10641ms | accepted | 1. 中繼點狀態：陰眼中繼點 F4 目前由藍方持有，圓環顯示藍圈並標示爭奪中；陽眼中繼點 K7 為中立，雷達區內無敵軍。2. 敵軍位置與兵種：G4 有 1 隻紅方無人機（R5），G5 有 1 隻紅方重裝兵（R1），其餘區域無可見敵軍。3. 己方主營血量：維持 2400/2400 滿血未下降，因我方穩定持有 F4 並將敵方壓制於中繼點外圍，紅方主營僅剩 1200/2400。4. 本輪目標：比賽僅剩約 | B1→E4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E3/evade/support｜HQ radar_pulse@K7 |
