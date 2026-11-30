# 第 1 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | 3SKPPJ |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | PC2 |
| 紅方 | gemini-4-hydrogen-medium |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | red（時間到｜依主營剩餘血量判定 (840 vs 2400)） |
| 遊戲時間 / 實際耗時 | 240s / 311.2s |
| 藍方評分 | 12分 [D] 營0/殲0/控4/存3/賞0/勝5 |
| 紅方評分 | 72分 [A] 營16/殲10/控12/存7/賞2/勝25 |
| 回放檔 | `replays/match-2026-11-30T04-47-22-3SKPPJ-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 840 | 1560 | 26 次 / 1560 | 100% | 0 | 0 | 0s | 3 |
| 紅方 | 2400 → 2400 | 0 | 0 次 / 0 | 0% | 0 | 0 | 152.7s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 無 | 0 | 中立 |
| 陽眼中繼點（K7） | 紅方 @ 87.3s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2400 | 2400 | 2340 | 2040 | 1740 | 1440 | 1140 | 840 |
| 紅方主營 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 思考強度 | 輸入 / 快取 / 輸出 / 思考 token | 估算費用 |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|---|---:|
| red | 13 | 13 | 13 | 0 | 0 | 0 | 0 | 否 | 12614ms | 17880ms | medium | 93960 / 0 / 7651 / 20287 | US$0.350 |

## 紅方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-red/prematch.jpg) | 13698ms | 開局 | 1. 中繼點F4與K7目前皆為中立，無人佔領。2. 戰前地形圖尚無敵軍視野。3. 己方主營血量2400/2400未下降。4. 本輪目標為配置100點部隊（1重裝、1機器狗、2工蜂、1無人機），主力集中搶佔並固守陽眼中繼點P3(K7)，雙工蜂於後方掩體P6(L7)支援續航，無人機飛往F4偵察開圖，主營雷達掃描F4。 | heavy→P3/hold/heavy；dog→P3/hold/low_hp；repair→P6/evade/support；repair→P6/evade/support；drone→F4/skirmish/support｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-red/frame-00002.jpg) | 8335ms | accepted | 1. 中繼點狀態：F4陰眼中繼點與K7陽眼中繼點目前皆為中立，無進度弧。2. 敵軍位置：開局0.1秒，F4雷達範圍內與己方視野內均尚未看見藍方單位。3. 己方主營血量：2400/2400，未下降。4. 本輪目標：維持主營雷達掃描F4監控敵方動向，R1重裝與R2機器狗集中前往K7搶佔陽眼中繼點，R3與R4維修工蜂進駐K7旁L7掩體進行減傷支援與治療，R5無人機改以evade姿態前往F4偵察敵軍主力去 | R1→K7/hold/heavy；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→F4/evade/support｜HQ radar_pulse@F4 |
| 14.8 | [frame-00297.jpg](frames-red/frame-00297.jpg) | 14401ms | accepted | 1.中繼點：陽眼中繼點(K7)目前中立且顯示爭奪中(紅弧)，陰眼中繼點(F4)中立(有少許藍弧但目前圈內無敵軍)。2.敵情：J6/J7處有藍方B5等單位在K7邊緣爭奪，I6有藍方工蜂B3正在治療前線，H4/H5北太極橋附近有藍方B1。3.主營血量：紅方主營2400/2400未受損。4.本輪目標：集中K7兵力清掉J6/J7爭奪敵軍以搶下陽眼中繼點，R1重裝改集火殘血(low_hp)配合R2機器狗固守 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→K6/evade/support｜HQ radar_pulse@F4 |
| 34.5 | [frame-00689.jpg](frames-red/frame-00689.jpg) | 11347ms | accepted | 1.中繼點：陰眼中繼點F4目前中立但有藍色進度弧，陽眼中繼點K7目前中立且我方正在佔領（紅色進度約四成）。2.敵軍：I6至J6發現藍方4隻單位壓近，包含B1重裝、B2機器狗、B3工蜂與B5無人機，正準備衝擊K7。3.主營血量：紅方主營維持2400滿血未受損。4.本輪目標：R1重裝與R2機器狗固守K7完成佔領並集火殘血敵軍，雙工蜂退至L7安全補血，無人機拉回L6協助視野並避免送頭，雷達續掃F4監控動 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L6/evade/support｜HQ radar_pulse@F4 |
| 51.6 | [frame-01032.jpg](frames-red/frame-01032.jpg) | 12712ms | accepted | 1. 中繼點狀態：F4 陰眼中繼點目前中立（有約25%藍色進度弧但圈內無敵軍）；K7 陽眼中繼點目前中立爭奪中（紅方已有約65%進度弧）。2. 敵軍位置與兵種：在 J6-K6-K7 一線集結了藍方主力，包含 I6 工蜂 B3、J6 重裝/機動單位 B1 與 B4，以及 K6-K7 邊緣突進的 B2/B5 正在干擾我方佔領 K7；A2-G6 區有靜電風暴，K7 戰區未受影響。3. 主營血量：己方紅方 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L6/evade/support｜HQ radar_pulse@F4 |
| 69.8 | [frame-01397.jpg](frames-red/frame-01397.jpg) | 11931ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前中立但有藍方約20%進度弧；陽眼中繼點(K7)中立，紅方正在佔領中(約45%紅弧)。2. 敵軍情報：在J6至I6一帶發現藍方主力，包含B1重裝(J6)、B2機器狗(J6-K6)、B3工蜂(I6)與B5無人機(J6)，正從南太極橋北側逼近K7。3. 己方主營血量：維持2400/2400滿血，尚未受到任何攻擊。4. 本輪目標：雖然靜電風暴[I3-O7]剩14秒使 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L6/evade/support｜HQ radar_pulse@F4 |
| 87.5 | [frame-01750.jpg](frames-red/frame-01750.jpg) | 9475ms | accepted | 1. 中繼點狀態：陽眼中繼點(K7)剛由紅方佔領(粉紅光環)；陰眼中繼點(F4)目前中立，但圓環有少許藍色進度弧，顯示藍方曾嘗試佔領。 2. 敵軍位置與兵種：I6-J6一帶聚集藍方部隊(可見B1重裝、B3工蜂及B5等)，正朝K7推進並已與K7我軍交火。 3. 己方主營血量：2400/2400未下降，因我方剛佔領K7即將開始對藍方主營軌道打擊。 4. 本輪目標：穩固K7陽眼中繼點防線，R1重裝與R2 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L6/evade/support｜HQ radar_pulse@F4 |
| 103.2 | [frame-02063.jpg](frames-red/frame-02063.jpg) | 16158ms | accepted | 1. 中繼點狀態：陽眼中繼點(K7)目前為紅方持有（粉紅光環），陰眼中繼點(F4)目前為中立（黃色虛線圈，無雙方佔領中）。2. 敵軍位置與兵種：於J6與I6附近（南太極橋北側河道區）發現藍方3隻單位，包含重裝兵B1、維修工蜂B3及1隻機動單位B4，正處於區域性暴雨[G4-K7]範圍內。3. 主營血量變化：己方紅方主營HP維持2400/2400未下降，因我方成功持有K7且敵軍尚未威脅主營。4. 本輪 | R1→L7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L6/evade/support｜HQ radar_pulse@F4 |
| 124.2 | [frame-02484.jpg](frames-red/frame-02484.jpg) | 13814ms | accepted | 1. 中繼點狀態：陽眼中繼點(K7)由紅方持有並正對藍方主營發射軌道光束；陰眼中繼點(F4)目前中立，雖有藍色進度弧但雷達範圍內未見敵方單位佔領。2. 敵軍情資：圖上可見2隻敵軍，分別為位於I6暴雨區內的藍方重裝B1，以及位於H5河道附近的藍方維修工蜂B3。3. 主營血量：己方主營維持2400/2400滿血，未受任何傷害。4. 本輪目標：區域性暴雨涵蓋G4-K7，讓R1重裝與雙工蜂R3/R4穩守雨 | R1→L7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L6/evade/support｜HQ radar_pulse@F4 |
| 143.3 | [frame-02867.jpg](frames-red/frame-02867.jpg) | 10615ms | accepted | 1. 陰眼中繼點(F4)目前中立，陽眼中繼點(K7)由紅方持有且無敵軍踩點；2. 視野內可見敵方B1重裝位於J6河道旁、B3工蜂位於H5，其餘敵軍在迷霧中；3. 己方主營HP維持2400/2400滿血未受損，藍方主營已降至1800/2400，因紅方持續持有K7中繼點發動軌道打擊；4. 本輪目標為穩守K7中繼點與L7掩體陣線，利用雙工蜂續航與R1重裝、R2機器狗迎擊進犯的B1重裝，同時持續雷達監控F | R1→L7/hold/heavy；R2→K7/hold/nearest；R3→L7/evade/support；R4→L7/evade/support；R5→L6/evade/support｜HQ radar_pulse@F4 |
| 159.9 | [frame-03198.jpg](frames-red/frame-03198.jpg) | 13763ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前中立，陽眼中繼點(K7)由我方紅方持有，持續對藍方主營造成軌道打擊。 2. 敵軍情資：圖上可見藍方B1位於J6（靠近我方K7/L7防線），B3(工蜂)位於H5河道/橋附近，其餘敵軍在迷霧中。 3. 主營血量：己方主營維持2400/2400滿血，藍方主營已降至1800/2400，我方目前大幅領先。 4. 本輪目標：穩固K7與L7防線確保持有陽眼中繼點，R1重裝 | R1→L7/hold/nearest；R2→K7/hold/nearest；R3→L7/evade/support；R4→L7/evade/support；R5→L7/evade/support｜HQ radar_pulse@F4 |
| 179 | [frame-03580.jpg](frames-red/frame-03580.jpg) | 17880ms | accepted | 1. 中繼點狀態：陽眼中繼點(K7)由紅方持有並持續對藍方主營發動軌道打擊；陰眼中繼點(F4)目前為中立，雷達視野內無敵軍佔領。2. 敵軍位置與兵種：視野內可見藍方B1重裝兵位於J6（處於靜電風暴H6-N10內，護甲歸零），B3維修工蜂位於H5/I5附近治療B1。3. 己方主營血量：維持2400/2400滿血未下降，藍方主營已降至1800/2400。4. 本輪主要目標：時間僅剩61秒，穩守K7中繼 | R1→L7/hold/heavy；R2→K7/hold/nearest；R3→L7/evade/support；R4→L7/evade/support；R5→L7/evade/support｜HQ radar_pulse@F4 |
| 201.4 | [frame-04029.jpg](frames-red/frame-04029.jpg) | 12772ms | accepted | 1. 中繼點狀態：陽眼中繼點(K7)由紅方持有，圓環為紅色且紅方單位駐守中；陰眼中繼點(F4)目前中立，圓環上有藍色殘留進度弧但圈內目前無敵軍。2. 敵軍位置與兵種：圖上可見藍方重裝兵B1位於J6河道，正逼近K7/L7防線；藍方維修工蜂B3位於H5河道，可能準備前往F4或支援前線。3. 己方主營血量：目前2400/2400滿血未下降，因我方穩固持有K7中繼點並持續對藍方主營(1800/2400)造 | R1→L7/hold/heavy；R2→K7/hold/nearest；R3→L7/evade/support；R4→L7/evade/support；R5→L7/evade/support｜HQ radar_pulse@F4 |
| 219.8 | [frame-04395.jpg](frames-red/frame-04395.jpg) | 10781ms | accepted | 1. 中繼點狀態：陽眼中繼點(K7)為紅方持有（粉色圓環），陰眼中繼點(F4)為中立（黃色圓環上方有一小段藍色進度條但目前無人佔領）。2. 敵軍位置與兵種：圖上可見藍方 B1 重裝兵位於 J6 河道逼近 K7，藍方 B3 殘血機器狗位於 H5 河道。3. 己方主營血量為 2400/2400 滿血未下降，因我方穩控 K7 並防守嚴密，反觀藍方主營僅剩 1200。4. 剩餘約 20 秒，主要目標是將重 | R1→K7/hold/heavy；R2→K7/hold/nearest；R3→L7/evade/support；R4→L7/evade/support；R5→L7/evade/support｜HQ radar_pulse@F4 |
