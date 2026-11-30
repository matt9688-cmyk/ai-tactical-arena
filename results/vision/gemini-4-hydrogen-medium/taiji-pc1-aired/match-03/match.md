# 第 3 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | KNZD39 |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | PC1 |
| 紅方 | gemini-4-hydrogen-medium |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | red（時間到｜依主營剩餘血量判定 (162 vs 2280)） |
| 遊戲時間 / 實際耗時 | 240s / 308.5s |
| 藍方評分 | 16分 [D] 營1/殲0/控5/存5/賞0/勝5 |
| 紅方評分 | 80分 [S] 營23/殲10/控13/存7/賞2/勝25 |
| 回放檔 | `replays/match-2026-11-30T04-26-35-KNZD39-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 162 | 2238 | 38 次 / 2280 | 100% | 0 | 42 | 10s | 3 |
| 紅方 | 2400 → 2280 | 120 | 2 次 / 120 | 100% | 0 | 0 | 225.8s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 230.1s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 14.2s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 720 | 420 | 162 |
| 紅方主營 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2280 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 思考強度 | 輸入 / 快取 / 輸出 / 思考 token | 估算費用 |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|---|---:|
| red | 14 | 14 | 14 | 0 | 0 | 0 | 0 | 否 | 11038ms | 16435ms | medium | 100703 / 0 / 8300 / 18579 | US$0.353 |

## 紅方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-red/prematch.jpg) | 11174ms | 開局 | 1. 陰眼中繼點(F4)與陽眼中繼點(K7)目前皆為中立且無人佔領。2. 戰前階段未開圖，畫面上尚無可見敵軍。3. 己方紅方主營(O9)滿血2400/2400，無血量下降。4. 開局主要目標為集結重裝、機器狗與雙工蜂共4隻單位搶佔並固守己方側中繼點K7(P3/P6)，並派1架無人機偵察F4開圖，主營使用radar_pulse掃描K7周邊。 | heavy→P3/hold/nearest；dog→P3/hold/support；repair→P3/evade/support；repair→P6/evade/support；drone→F4/skirmish/support｜HQ radar_pulse@K7 |
| 0.1 | [frame-00002.jpg](frames-red/frame-00002.jpg) | 8892ms | accepted | 1. 中繼點狀態：陽眼中繼點 K7 與陰眼中繼點 F4 目前皆為中立，無人佔領。2. 敵軍位置：開局第 0.1 秒，已開圖區域（主營 O9 與 K7 周邊）尚未發現任何藍方單位。3. 己方主營血量：2400/2400 滿血無損傷。4. 本輪目標：主力 R1 重裝、R2 機器狗與 R3、R4 工蜂集中前往 K7 搶佔並固守陽眼中繼點；主營雷達改掃 F4 偵察敵方動向，R5 無人機改以 evade 姿 | R1→K7/hold/nearest；R2→K7/hold/support；R3→K7/evade/support；R4→L7/evade/support；R5→G4/evade/support｜HQ radar_pulse@F4 |
| 15.3 | [frame-00305.jpg](frames-red/frame-00305.jpg) | 13029ms | accepted | 1. 陽眼中繼點(K7)目前由紅方持有並正在對藍方主營發射軌道打擊；陰眼中繼點(F4)顯示中立但圓環出現藍色佔領進度弧，顯示藍方可能正在嘗試搶佔F4。 2. 圖上可見藍方4個單位集結於中路河道：B1在H5、B3(工蜂)在H6、B2與B5在I6至J6一帶，正朝我方K7逼近並已進入交戰。 3. 己方主營血量維持2400/2400滿血，無任何損失。 4. 本輪主要目標為集結主力於K7固守陽眼中繼點，將工 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L7/evade/support｜HQ radar_pulse@F4 |
| 33.8 | [frame-00675.jpg](frames-red/frame-00675.jpg) | 11281ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前中立（上方有少許藍色進度條），陽眼中繼點(K7)由紅方持有。2. 敵軍情資：藍方B3(工蜂)在G5、B1(重裝)在I5、B5(無人機)在I6/J6、B2(機器狗)在J6，正從中路向我方K7中繼點推進；濃霧再起警告區域為E4-J8。3. 己方主營血量：2400/2400，未受任何損傷。4. 本輪目標：R1重裝與R2機器狗固守K7並集火殘血敵軍（先打掉進逼的B2 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L7/evade/support｜HQ radar_pulse@F4 |
| 50.9 | [frame-01017.jpg](frames-red/frame-01017.jpg) | 16435ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為中立，未見敵軍佔領進度；陽眼中繼點(K7)由紅方持有，但圓環顯示粉紅虛線且標示「爭奪中」，藍方正試圖搶奪。2. 敵軍位置與兵種：在I6至K6一帶偵測到至少4隻藍軍單位進逼K7，包含I6的工蜂B3、J6的重裝B1、J6/K6的無人機B5以及K6切入K7交戰的機器狗B2。3. 己方主營血量：目前2400/2400滿血，未受任何傷害。4. 本輪主要目標：利用L7 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L7/evade/support｜HQ radar_pulse@F4 |
| 72.1 | [frame-01442.jpg](frames-red/frame-01442.jpg) | 9878ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前中立(有少許藍色進度條但無人)，陽眼中繼點(K7)為紅方持有，目前正有敵軍逼近邊緣造成爭奪警戒。2. 敵軍情報：在I6-K6一帶發現藍方主力集結逼近K7，包含重裝B1(J6)、機器狗B2(K6)、維修工蜂B3(I6)與B5(K6附近)；目前為全圖沙塵暴剩15秒(視野-50%/射程-20%)。3. 己方主營血量：2400/2400滿血未受損(藍方主營1800/ | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L7/evade/support｜HQ radar_pulse@F4 |
| 88 | [frame-01761.jpg](frames-red/frame-01761.jpg) | 11383ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前中立；陽眼中繼點(K7)由紅方持有，但藍方已逼近進入爭奪中狀態。2. 敵軍位置與兵種：K6與J6附近出現藍方B1重裝兵、B2與B5機動單位，I6河邊有B3維修工蜂支援，正集結進攻K7。3. 己方主營血量：紅方主營維持2400滿血未受損，藍方主營因我方K7軌道打擊已降至1800。4. 本輪主要目標：全力守住K7中繼點並擊退藍方進攻部隊，維持R1重裝與R2機器狗 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L7/evade/support｜HQ radar_pulse@F4 |
| 105.3 | [frame-02105.jpg](frames-red/frame-02105.jpg) | 11693ms | accepted | 1. 中繼點狀態：陰眼F4為中立（圓環有藍方殘留進度但雷達內無敵軍），陽眼K7由紅方持有且目前正處於爭奪中。2. 敵軍情資：I6、J6、K6方向有藍方主力（含B1、B2、B5等重裝與支援單位）正向K7推進交戰。3. 主營血量：己方主營維持2400/2400滿血，敵方主營已降至1800/2400。4. 本輪目標：集中R1重裝與R2機器狗固守K7清剿來犯藍軍，雙工蜂R3、R4留守L7掩體後方持續治療前 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→K7/skirmish/low_hp｜HQ radar_pulse@F4 |
| 122.7 | [frame-02453.jpg](frames-red/frame-02453.jpg) | 10665ms | accepted | 1.中繼點狀態：陽眼中繼點K7為紅方持有，目前顯示爭奪中但仍屬紅方；陰眼中繼點F4目前中立，圓環上方有約四分之一的藍色殘留進度弧，圈內未見敵軍。2.敵軍位置與兵種：於J6至K6一帶發現藍方B1、B2、B3、B4、B5共五個單位集結進逼K7，包含I6後方支援的工蜂B3及前線重裝、機器狗與無人機等主力。3.己方主營血量：紅方主營2400/2400維持滿血未受損，藍方主營則因我方持有K7軌道打擊已降至1 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L7/evade/support｜HQ radar_pulse@F4 |
| 139.3 | [frame-02785.jpg](frames-red/frame-02785.jpg) | 11762ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前中立且圈內無敵軍，上方有少許藍色進度條殘留，正受區域性暴雨覆蓋；陽眼中繼點(K7)由我方紅方持有，目前顯示爭奪中。2. 敵軍情資：藍方主力(B1至B5約5隻單位，包含前排突擊單位B5與後排支援/遠程B1-B4)集中於I6-J6-K7一線強攻我方K7中繼點。3. 己方主營血量：維持2400/2400未下降，因我方穩守K7並持續對藍方主營造成軌道打擊(藍方剩12 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L7/evade/support｜HQ radar_pulse@F4 |
| 156.8 | [frame-03135.jpg](frames-red/frame-03135.jpg) | 8759ms | accepted | 1. 中繼點狀態：陽眼中繼點 K7 目前為紅方持有但進入爭奪中，陰眼中繼點 F4 為中立。2. 敵軍情資：I6 至 K6 一帶集結了藍方 B1、B2、B3(工蜂)、B4、B5 共 5 隻部隊正強攻 K7，區域性暴雨在 F2-J5 不影響 K7 戰區。3. 主營血量：己方主營維持滿血 2400/2400 未受損，藍方主營剩 1200/2400。4. 主要目標：我方優勢極大且雙工蜂滿血支援，全力固守  | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L7/evade/support｜HQ radar_pulse@F4 |
| 171.8 | [frame-03436.jpg](frames-red/frame-03436.jpg) | 11302ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為中立，陽眼中繼點(K7)由我方紅方持有，目前圓環內顯示爭奪中。2. 敵軍情資：I6有藍方工蜂B3，J6有重裝B1與無人機B5，K6至L6一帶另有藍方機動單位(B2與疑似B4/B6)正在向K7集火推進。3. 己方主營血量：2400/2400完全無損，且藍方主營僅剩1200/2400，我方在血量與持有K7中繼點上佔據絕對優勢；北方H1-N5有靜電風暴(剩18秒 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L7/evade/support｜HQ radar_pulse@F4 |
| 188.9 | [frame-03778.jpg](frames-red/frame-03778.jpg) | 10947ms | accepted | 1. 中繼點狀態：陽眼中繼點(K7)目前為紅方持有，但圓環顯示爭奪中；陰眼中繼點(F4)為中立。2. 敵軍位置與兵種：在I6-K6一帶發現藍方4隻單位，包含I6工蜂B3、J6重裝B1與無人機B5、K6機器狗B2，正朝我方K7集結進攻。3. 己方主營血量：紅方主營維持滿血2400/2400（藍方1200/2400），無任何損失。4. 本輪目標：剩餘約52秒且我方主營領先1200血，核心策略為穩守K7 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L7/skirmish/low_hp｜HQ radar_pulse@F4 |
| 205.8 | [frame-04115.jpg](frames-red/frame-04115.jpg) | 9320ms | accepted | 1.中繼點狀態：陽眼中繼點K7為紅方持有但目前處於爭奪中，陰眼中繼點F4為中立且圓環有部分藍色進度弧。2.敵軍位置與兵種：K6與J6河道處有藍方B1重裝、B2機器狗、B5無人機，I6有B3維修工蜂正在治療友軍；上方J2-N5有區域性暴雨。3.己方主營血量：2400/2400滿血未下降，藍方主營僅剩600/2400。4.主要目標：時間僅剩約34秒且我方主營血量大幅領先並持有K7，所有部隊絕不追進上方 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L7/skirmish/low_hp｜HQ radar_pulse@F4 |
| 221.3 | [frame-04425.jpg](frames-red/frame-04425.jpg) | 9186ms | accepted | 1. 陰眼中繼點(F4)目前中立、有部分藍色進度弧但圈內無敵軍；陽眼中繼點(K7)由紅方持有，目前雙方在K7處於爭奪狀態。2. 圖上見藍軍集中於陽眼中繼點西北側(I6-K6)，包含重裝B1(J6)、機器狗B2(K6)、維修工蜂B3(I6/J6)與無人機B5(J6/K6)。3. 己方主營血量維持2400/2400未下降，且藍方主營僅剩600血，時間僅餘約19秒。4. 本輪目標為穩守K7陽眼中繼點與保 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L7/skirmish/low_hp｜HQ radar_pulse@F4 |
