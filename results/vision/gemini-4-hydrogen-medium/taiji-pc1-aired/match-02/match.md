# 第 2 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | XDZNL5 |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | PC1 |
| 紅方 | gemini-4-hydrogen-medium |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | blue（時間到｜依主營剩餘血量判定 (840 vs 168)） |
| 遊戲時間 / 實際耗時 | 240s / 311.5s |
| 藍方評分 | 67分 [A] 營23/殲3/控13/存3/賞0/勝25 |
| 紅方評分 | 49分 [B] 營16/殲8/控13/存5/賞2/勝5 |
| 回放檔 | `replays/match-2026-11-30T04-21-26-XDZNL5-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 840 | 1560 | 28 次 / 1680 | 100% | 0 | 120 | 284.3s | 2 |
| 紅方 | 2400 → 168 | 2232 | 48 次 / 2880 | 100% | 0 | 648 | 167.6s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 14.3s | 2 | 藍方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2340 | 2040 | 1740 | 1440 | 1140 | 840 | 840 | 840 |
| 紅方主營 | 2400 | 2340 | 2048 | 1748 | 1448 | 1148 | 855 | 590 | 168 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 思考強度 | 輸入 / 快取 / 輸出 / 思考 token | 估算費用 |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|---|---:|
| red | 14 | 14 | 14 | 0 | 0 | 0 | 0 | 否 | 13137ms | 15982ms | medium | 100716 / 0 / 8446 / 22660 | US$0.384 |

## 紅方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-red/prematch.jpg) | 14224ms | 開局 | 1.目前為戰前準備階段，陰眼中繼點(F4)與陽眼中繼點(K7)均為中立，無人佔領。2.圖上藍方區域全為戰爭迷霧覆蓋，尚未偵測到敵軍位置與兵種。3.己方紅方主營血量為滿血2400/2400，無下降。4.本輪開局目標為配兵100點：配置1重裝+1機器狗+1工蜂集中搶佔並固守陽眼中繼點K7與L7掩體，搭配2無人機分別偵察南橋I7與北砲台L4方向防繞後，主營開雷達掃描K7周邊。 | heavy→P6/hold/heavy；dog→P3/hold/support；repair→P6/evade/support；drone→I7/skirmish/support；drone→P2/skirmish/support｜HQ radar_pulse@K7 |
| 0.1 | [frame-00002.jpg](frames-red/frame-00002.jpg) | 9294ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)與陽眼中繼點(K7)皆為中立，圓環呈黃色虛線且無佔領進度弧。2. 敵軍情資：開局0.1秒，K7至南太極橋(I7)視野內未見敵軍，藍方主力尚在迷霧中。3. 己方主營血量：2400/2400，未下降。4. 本輪目標：維持R2搶佔K7、R1與R3進駐L7掩體支援、雙無人機開圖偵察，並將主營雷達轉往F4偵察敵方陰眼中繼點動向。 | R1→L7/hold/heavy；R2→K7/hold/support；R3→L7/evade/support；R4→I7/skirmish/support；R5→L4/skirmish/support｜HQ radar_pulse@F4 |
| 8.7 | [frame-00173.jpg](frames-red/frame-00173.jpg) | 8441ms | accepted | 1.中繼點狀態：陽眼中繼點(K7)目前中立，我方R2正在佔領(約45%)；陰眼中繼點(F4)中立，藍方正在佔領(約45%)。2.敵軍情資：透過F4雷達掃描，藍方主力(含B1、B5等)集結於E4/F4陰眼中繼點；南橋I7與我方半場未見敵蹤，戰場天候穩定。3.己方主營血量：2400/2400滿血未受損。4.本輪目標：穩固K7佔領並防止無人機孤軍深入，R1/R3守L7掩護R2拿下K7，R4退回J7、R5 | R1→L7/hold/heavy；R2→K7/hold/support；R3→L7/evade/support；R4→J7/evade/support；R5→L4/evade/support｜HQ radar_pulse@F4 |
| 16.5 | [frame-00330.jpg](frames-red/frame-00330.jpg) | 15359ms | accepted | 1. 中繼點狀態：紅方剛佔領陽眼中繼點 K7（紅圈），藍方持有陰眼中繼點 F4（藍圈），雙方目前各持有一座中繼點。2. 敵軍位置與兵種：F4 雷達視野內可見藍方工蜂 B3 位於 D3 高地，E4/F4 附近有 B5 等藍方部隊集結，北橋 H4 與南橋 I7 暫無敵軍渡橋。3. 己方主營血量：由 2400 降至 2340（減少 60 血），原因為藍方持有 F4 中繼點對我方主營發動一次軌道打擊。4. | R1→K7/hold/heavy；R2→K7/hold/low_hp；R3→L7/evade/support；R4→J7/evade/support；R5→L4/evade/support｜HQ radar_pulse@F4 |
| 36.9 | [frame-00738.jpg](frames-red/frame-00738.jpg) | 13906ms | accepted | 1. 中繼點狀態：陰眼中繼點F4為藍方持有，陽眼中繼點K7為紅方持有但目前處於爭奪中（圓環內有敵我單位）。2. 敵軍情資：圖上可見B1重裝位於I4、B2機器狗位於K7圈邊爭奪、B3工蜂位於H6支援、B5無人機位於J7附近，且E3-J7剛觸發濃霧再起。3. 主營血量：紅方主營HP降至2288，損失112血，主因是藍方持有F4中繼點的軌道打擊。4. 本輪目標：集中R1重裝與R2機器狗在K7使用hold | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→M4/evade/support｜HQ radar_pulse@F4 |
| 56.1 | [frame-01122.jpg](frames-red/frame-01122.jpg) | 13231ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)由藍方持有，陽眼中繼點(K7)由紅方持有，目前K7圓環無佔領進度弧但藍軍正逼近。2. 敵軍位置與兵種：圖上可見4隻藍軍，B1重裝位於J4(暴雨區邊緣)，B3工蜂位於H6支援，B2機器狗位於J6、B5單位位於J7，正從西側逼近K7。3. 主營血量：紅方主營HP降至2108/2400，主因為藍方持有F4中繼點定期發動軌道打擊。4. 本輪目標：R1重裝與R2機器狗固守 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→M8/evade/support；R5→N4/evade/support｜HQ radar_pulse@F4 |
| 74.8 | [frame-01496.jpg](frames-red/frame-01496.jpg) | 10938ms | accepted | 1.中繼點狀態：陰眼中繼點(F4)由藍方持有，陽眼中繼點(K7)由紅方持有，K7目前正在交火爭奪中。2.敵軍情資：區域性暴雨[J4-N7]剩11秒；圖上見藍方B1(重裝)在J4暴雨區、B2在J6/K6推進、B3在H6/I6遠程支援、B5(無人機)在J7干擾K7。3.主營血量：己方主營1928/2400(80%)，主因藍方持有F4的軌道打擊扣血。4.本輪目標：全力固守K7陽眼中繼點，R1與R2繼續h | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→M8/evade/support；R5→N6/evade/support｜HQ radar_pulse@F4 |
| 91.7 | [frame-01833.jpg](frames-red/frame-01833.jpg) | 15172ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)由藍方持有；陽眼中繼點(K7)目前為紅方持有，但圈內顯示爭奪中。2. 敵軍位置與兵種：於中路靜電風暴[E5-K9]附近可見藍方4隻單位，包括J5的重裝(B1)、J6的機器狗(B2)、I6的工蜂(B3)與J7帶紫框的重裝(B5)，正在集火K7。3. 己方主營血量：目前1748/2400，下降原因主要為藍方持有F4中繼點的軌道打擊傷害。4. 本輪目標：因靜電風暴[E | R1→L7/hold/low_hp；R2→K7/hold/low_hp；R3→M7/evade/support；R4→M8/evade/support；R5→N7/evade/support｜HQ radar_pulse@G5 |
| 111.9 | [frame-02238.jpg](frames-red/frame-02238.jpg) | 15982ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)由藍方持有；陽眼中繼點(K7)雖由紅方持有，但目前有多隻藍軍進圈處於「爭奪中」。2. 敵軍位置與兵種：K7附近可見藍方B2、B5（處於E5-K9靜電風暴內呈紫框破甲）及河道旁殘血B3工蜂，J4-J5高地旁另有B1。3. 己方主營狀況：紅方主營HP 1508/2400已低於70%，主要受藍方F4軌道打擊損血，且前線R1重裝與R2機器狗血量皆僅剩37%。4. 本輪目 | R1→L7/hold/low_hp；R2→L7/skirmish/low_hp；R3→M7/evade/support；R4→M8/evade/support；R5→N7/evade/support｜HQ repair_aura@K7 |
| 132.8 | [frame-02656.jpg](frames-red/frame-02656.jpg) | 14720ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)由藍方持有；陽眼中繼點(K7)目前為紅方持有，但圓環顯示爭奪中，藍方正在試圖搶佔。2. 敵軍位置與兵種：圖上可見藍方重裝B1位於J5、維修工蜂B3位於I6、機器狗B2位於K6-K7一帶、無人機B5位於K7上空。3. 己方主營血量：紅方主營HP降至1328/2400（低於70%），主要受藍方長期持有F4中繼點軌道打擊所致。4. 本輪主要目標：目前F5-L9區域有靜 | R1→N8/evade/low_hp；R2→N8/evade/low_hp；R3→N8/evade/support；R4→N8/evade/support；R5→M7/evade/support｜HQ repair_aura@K7 |
| 152.7 | [frame-03053.jpg](frames-red/frame-03053.jpg) | 11309ms | accepted | 1. 中繼點狀況：藍方持有陰眼中繼點(F4)；紅方雖持有陽眼中繼點(K7)，但藍方單位正在圈內爭奪中。2. 敵軍位置與兵種：K7圈內及周邊有藍方重裝(B1於J5)、機器狗(B2於J6-K6)、維修工蜂(B3於I6)與無人機(B5於K7)，且F5-L9區域正處於靜電風暴，重裝護甲歸零極度危險。3. 己方主營血量：紅方主營1148/2400(藍方1200/2400)，主要受藍方F4中繼點軌道打擊扣血； | R1→N8/evade/low_hp；R2→N8/evade/low_hp；R3→N8/evade/support；R4→M7/skirmish/low_hp；R5→N7/skirmish/support｜HQ repair_aura@K7 |
| 169.8 | [frame-03395.jpg](frames-red/frame-03395.jpg) | 11432ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)由藍方持有；陽眼中繼點(K7)雖仍顯示紅方持有，但圓環內正處於爭奪中，藍方已踩點。2. 敵軍位置：K7 圈內有藍方 B2 與 B5 正在爭奪，I6 有藍方 B3 維修工蜂支援治療，J5 有藍方 B1 重裝兵在區域性暴雨邊緣遠程射擊。3. 主營血量：己方主營目前 968/2400，落後藍方的 1200/2400，主因是藍方持有 F4 持續軌道打擊。4. 本輪目標： | R1→K7/hold/low_hp；R2→K7/advance/low_hp；R3→L7/evade/support；R4→K7/skirmish/low_hp；R5→J6/skirmish/support｜HQ repair_aura@K7 |
| 186.9 | [frame-03739.jpg](frames-red/frame-03739.jpg) | 13318ms | accepted | 1.中繼點狀態：陰眼中繼點(F4)與陽眼中繼點(K7)目前皆由藍方持有，K7剛被藍方佔領、圓環為藍色且無紅方進度弧。2.敵軍位置：K6河道旁有藍方重裝B1，J7有維修工蜂B3，L7與K7之間有B2、B5等單位（其中有殘血目標）。3.己方主營血量：紅方主營降至833/2400，主因是藍方雙中繼點每6秒造成120點軌道打擊傷害，剩餘54秒若不奪回K7主營將被直接擊毀。4.本輪目標：維持主營repair | R1→L7/hold/low_hp；R2→K7/advance/low_hp；R3→M7/evade/support；R4→L7/skirmish/low_hp；R5→K7/skirmish/low_hp｜HQ repair_aura@K7 |
| 205.7 | [frame-04114.jpg](frames-red/frame-04114.jpg) | 15683ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)與陽眼中繼點(K7)目前皆為藍方持有，圖上無我方佔領進度弧，藍方雙持中繼點每6秒對我方造成120點軌道傷害。2. 敵軍位置與兵種：K7與暴雨區[I5-M8]內有藍方重裝B1(約K6)、工蜂B3(約J7)以及L7附近交戰中的B2/B5等單位；藍方主營HP 1200。3. 己方主營血量：HP僅剩682/2400，主因是藍方持有雙中繼點持續軌道打擊。4. 本輪主要目標 | R1→N7/hold/low_hp；R2→M7/skirmish/low_hp；R3→N7/evade/support；R4→L7/skirmish/support；R5→K7/skirmish/low_hp｜HQ repair_aura@K7 |
| 226.3 | [frame-04527.jpg](frames-red/frame-04527.jpg) | 15131ms | accepted | 1. 中繼點目前屬於藍方：F4陰眼中繼點與K7陽眼中繼點皆為藍色光環並持續對紅方主營發射軌道光束，目前無我方單位在圈內爭奪。2. 圖上看到的敵軍：K7至L7一帶可見藍方B1重裝（約L6）、B3工蜂（約J7/K7），以及L7附近集結的B2、B5、B6等單位。3. 己方主營血量剩318/2400，因藍方持有雙中繼點持續遭受軌道打擊而大幅下降。4. 本輪主要目標：時間僅剩約14秒，讓處於I5-M8暴雨區 | R1→N8/evade/low_hp；R2→N8/evade/low_hp；R3→O9/evade/support；R4→M7/skirmish/low_hp；R5→M7/skirmish/low_hp｜HQ repair_aura@L7 |
