# 第 3 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | 9EXUGX |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini-4-hydrogen-medium |
| 紅方 | PC2 |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | blue（時間到｜依主營剩餘血量判定 (2220 vs 360)） |
| 遊戲時間 / 實際耗時 | 240s / 308.9s |
| 藍方評分 | 79分 [S] 營21/殲14/控13/存6/賞0/勝25 |
| 紅方評分 | 18分 [D] 營2/殲2/控5/存4/賞0/勝5 |
| 回放檔 | `replays/match-2026-11-30T04-42-10-9EXUGX-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 2220 | 180 | 3 次 / 180 | 100% | 0 | 0 | 199.8s | 0 |
| 紅方 | 2400 → 360 | 2040 | 34 次 / 2040 | 100% | 0 | 0 | 16.9s | 4 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 157.4s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 105.8s | 2 | 藍方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2400 | 2400 | 2400 | 2220 | 2220 | 2220 | 2220 | 2220 |
| 紅方主營 | 2400 | 2400 | 2400 | 2400 | 2400 | 2100 | 1560 | 960 | 360 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 思考強度 | 輸入 / 快取 / 輸出 / 思考 token | 估算費用 |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|---|---:|
| blue | 14 | 14 | 14 | 0 | 0 | 0 | 0 | 否 | 12587ms | 20280ms | medium | 100688 / 0 / 7981 / 20434 | US$0.364 |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 11641ms | 開局 | 1. 陰眼中繼點(F4)與陽眼中繼點(K7)目前皆為中立，無人佔領。2. 開局戰前迷霧視角尚未看到任何敵軍位置與兵種。3. 己方主營血量為2400/2400，未下降。4. 本輪主要目標為花滿100點配出重裝+機器狗+雙工蜂+無人機的均衡陣容，集中主力搶佔並固守F4陰眼中繼點，同時派無人機開圖偵察北橋H4一帶動向。 | heavy→P3/hold/heavy；dog→P3/hold/support；repair→P6/evade/support；repair→P3/evade/support；drone→P4/skirmish/support｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 7793ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為中立（黃色虛線圈無進度弧），陽眼中繼點(K7)在迷霧中顯示中立。2. 敵軍情報：開局0.1秒，雷達掃描F4周圍及H4北太極橋區域均尚未發現敵軍，天候穩定。3. 主營血量：己方主營HP 2400滿血未下降。4. 本輪目標：主力(B1重裝、B2機器狗、B4工蜂)集中推進搶佔陰眼中繼點F4，B3工蜂於E4掩體旁協助治療，B5無人機前往H4偵察北橋敵情，主營雷達改 | B1→F4/hold/heavy；B2→F4/hold/low_hp；B3→E4/evade/support；B4→F4/evade/support；B5→H4/skirmish/support｜HQ radar_pulse@H4 |
| 14.4 | [frame-00288.jpg](frames-blue/frame-00288.jpg) | 13967ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前中立且顯示爭奪中，陽眼中繼點(K7)目前中立但邊緣出現進度弧。2. 敵軍位置與兵種：R1(重裝)位於J7靠近K7中繼點，R2(機器狗)位於F5與我方爭奪F4，R3(工蜂)位於H5，R5(無人機)位於G4。3. 己方主營血量：維持2400/2400無下降。4. 本輪主要目標：集中火力擊殺F5的R2以奪取F4陰眼中繼點，無人機改規避開圖，並將雷達移至K7偵察紅方 | B1→F4/hold/low_hp；B2→F4/skirmish/low_hp；B3→E4/evade/support；B4→F4/evade/support；B5→H4/evade/support｜HQ radar_pulse@K7 |
| 33.7 | [frame-00674.jpg](frames-blue/frame-00674.jpg) | 12999ms | accepted | 1. 陰眼中繼點F4目前中立（藍方有進度弧但受敵阻擋），陽眼中繼點K7中立且無人。2. 圖上可見F4有紅方R2機器狗與R5無人機，G5有紅方R1重裝兵逼近，H4有紅方R3維修工蜂。3. 己方主營HP維持2400/2400未下降。4. 本輪目標為集中火力清掉F4的R2機器狗並由B1固守F4搶佔中繼點，B3在E4掩體持續治療B1/B2，B4殘血先設目標E4待其自動回血歸隊，B5無人機於H4周邊安全開圖 | B1→F4/hold/low_hp；B2→F4/skirmish/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→H4/evade/support｜HQ radar_pulse@K7 |
| 52.2 | [frame-01044.jpg](frames-blue/frame-01044.jpg) | 16085ms | accepted | 1. 中繼點狀態：HUD顯示陰眼中繼點(F4)與陽眼中繼點(K7)目前皆為中立；圖上F4有藍色進度弧約七成但因紅軍在旁爭奪而暫停，K7雖有紅色外環但雷達掃描內未見敵軍。2. 敵軍位置與兵種：D3/E3高地有R2(約為機器狗)騷擾我方工蜂；F4/G4交戰區有R1、R4、R5(重裝與機器狗等主力)與我方接戰；G4/H4北太極橋頭有R3(維修工蜂)支援。3. 己方主營血量：2400/2400，未下降。4 | B1→F4/hold/low_hp；B2→F4/advance/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→F3/evade/support｜HQ radar_pulse@K7 |
| 73.2 | [frame-01464.jpg](frames-blue/frame-01464.jpg) | 9725ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前中立且雙方正在圓環內爭奪中；陽眼中繼點(K7)在雷達視野內顯示為中立(HUD亦顯示F4、K7皆中立)，K7圈內無敵軍。2. 敵軍位置與兵種：F4戰區看到紅方R1重裝(F4-F5)、R2殘血機器狗(D3-E3)、R3工蜂(F3)與R5無人機(F5)。3. 主營血量：己方主營2400/2400無損。4. 本輪主要目標：我方F4擁有雙工蜂與滿血重裝、機器狗，團戰優 | B1→F4/hold/low_hp；B2→F4/advance/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→G3/skirmish/support｜HQ radar_pulse@K7 |
| 89 | [frame-01781.jpg](frames-blue/frame-01781.jpg) | 13722ms | accepted | 1. 陰眼中繼點F4目前中立但處於爭奪狀態，陽眼中繼點K7目前中立且雷達區內無敵軍。2. 圖上可見兩隻紅軍：R1位於F4/G4與我軍接戰且血量略損，R2位於E3高地邊緣。3. 己方主營血量2400/2400未下降。4. 本輪目標為集火擊殺F4周圍殘血敵軍以奪取F4，同時避開D6-H9區域性暴雨，並持續雷達監控K7。 | B1→F4/hold/low_hp；B2→F4/advance/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→G3/skirmish/support｜HQ radar_pulse@K7 |
| 108.1 | [frame-02162.jpg](frames-blue/frame-02162.jpg) | 12521ms | accepted | 1. 中繼點狀態：陰眼中繼點 F4 目前中立爭奪中，陽眼中繼點 K7 由紅方持有（無人爭奪）。2. 敵軍情資：F4 有 R1 與我方 B1 交戰，L6 有紅方無人機 R5 攻擊我方 B2，M7-M8 處有 R2。3. 己方主營 HP 2340/2400，損失 60 血來自紅方持有 K7 的軌道打擊。4. 本輪主要目標：集中 F4 兵力（B1 重裝固守、雙工蜂 B3/B4 在 E4 掩體治療、B2  | B1→F4/hold/low_hp；B2→F4/advance/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→G3/skirmish/support｜HQ radar_pulse@K7 |
| 126.2 | [frame-02524.jpg](frames-blue/frame-02524.jpg) | 15590ms | accepted | 1. 中繼點狀態：陽眼中繼點(K7)剛由藍方佔領持有中；陰眼中繼點(F4)目前為中立爭奪中（黃色虛線圓環），己方重裝B1與敵方重裝R1同在圈內。2. 敵軍位置與兵種：圖上可見兩隻敵軍，分別是位於F4/G4交界與B1交戰的重裝兵R1，以及位於紅方主營O9旁(N8/N9附近)的R5（疑似無人機或輕型單位）。3. 己方主營血量：目前2220/2400（無先前基準對比，但紅方未持有中繼點且無敵軍逼近藍方主 | B1→F4/hold/heavy；B2→F4/advance/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→G3/skirmish/support｜HQ radar_pulse@K7 |
| 146.8 | [frame-02936.jpg](frames-blue/frame-02936.jpg) | 14989ms | accepted | 1. 中繼點狀態：陽眼中繼點(K7)目前由藍方持有（藍圈無敵軍）；陰眼中繼點(F4)為中立爭奪中，藍方B1與紅方R1正在圈內交戰。2. 敵軍位置與兵種：F4圈內右側有紅方R1重裝（血量約一半），紅方主營O9旁(N8/N9)有R5無人機，紅方主營HP 2160。3. 己方主營血量：藍方主營HP 2220/2400，目前主營周邊安全且未受中繼點軌道打擊。4. 本輪目標：讓B3、B4工蜂前往E4掩體支援 | B1→F4/hold/heavy；B2→F4/advance/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→G3/evade/support｜HQ radar_pulse@L7 |
| 166.9 | [frame-03338.jpg](frames-blue/frame-03338.jpg) | 20280ms | accepted | 1.中繼點狀態：陰眼中繼點(F4)與陽眼中繼點(K7)目前皆由藍方持有，圓環均為藍色且暫無敵方佔領進度弧。2.敵軍情報：僅在L6/L7交界發現1隻紅方重裝兵(R1，血量偏滿)逼近陽眼中繼點K7並與B2交戰。3.主營血量：藍方主營2220/2400，紅方1800/2400，我方目前掌握雙中繼點優勢。4.本輪目標：B1續守F4(位於暴雨區A1-E4外)，將原本要回F4的B2改為固守K7拖住R1，並令J | B1→F4/hold/heavy；B2→K7/hold/nearest；B3→J7/evade/support；B4→J7/evade/support；B5→L5/evade/support｜HQ radar_pulse@M7 |
| 191.3 | [frame-03825.jpg](frames-blue/frame-03825.jpg) | 9165ms | accepted | 1.中繼點狀態：陰眼中繼點(F4)與陽眼中繼點(K7)均為藍方持有，無人爭奪。2.敵軍情資：在紅方主營O9旁的N9位置發現1隻紅方重裝兵(R3)，其餘區域未見敵軍，紅方主營HP為1320/2400。3.己方主營狀態：藍方主營HP 2220/2400，血量健康無立即威脅，雙中繼點皆在我方控制下。4.本輪目標：剩餘時間不到50秒且我方大幅領先，採取穩守策略，讓B1固守F4、B2固守K7，B3與B4工蜂 | B1→F4/hold/heavy；B2→K7/hold/nearest；B3→K7/evade/support；B4→K7/evade/support；B5→L5/evade/support｜HQ radar_pulse@M7 |
| 199.7 | [frame-03994.jpg](frames-blue/frame-03994.jpg) | 11161ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)與陽眼中繼點(K7)目前皆由藍方持有，圓環為純藍無敵軍爭奪進度弧。2. 敵軍情資：僅見紅方重裝R3於N9(紅方主營O9旁)疑似殘血固守或回補，其餘區域未見敵軍推進。3. 己方主營狀態：藍方主營HP 2220/2400(紅方僅1200/2400)，血量極為健康且大幅領先。4. 本輪目標：距離結束僅剩約40秒，全力固守F4與K7雙中繼點即可穩贏；讓B1固守F4，B2 | B1→F4/hold/heavy；B2→K7/hold/nearest；B3→K7/evade/support；B4→K7/evade/support；B5→L5/evade/support｜HQ radar_pulse@N7 |
| 209.8 | [frame-04195.jpg](frames-blue/frame-04195.jpg) | 8101ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)與陽眼中繼點(K7)目前皆為藍方持有，無人爭奪，北太極橋(H4)與南太極橋(I7)皆為斷裂狀態。2. 敵軍位置：畫面右下方僅見紅方重裝兵 R1 位於 N8、紅方主營 R0 位於 O9（HP 960/2400），其餘區域未見敵軍。3. 己方主營血量：目前 2220/2400，幾乎滿血且大幅領先紅方主營，剩餘約 30 秒，雙中繼點軌道打擊將持續削弱紅方主營。4. 本 | B1→F4/hold/heavy；B2→K7/hold/nearest；B3→K7/evade/support；B4→K7/evade/support；B5→L5/evade/support｜HQ radar_pulse@N7 |
| 224.3 | [frame-04486.jpg](frames-blue/frame-04486.jpg) | 10113ms | accepted | 1. 陰眼中繼點(F4)與陽眼中繼點(K7)目前皆為藍方持有，圓環呈藍色且無敵方佔領進度弧。2. 圖上可見敵方R1重裝兵位於N8正射擊我方K7的B2機器狗，敵方主營R0位於O9(HP 720/2400)；濃霧再起[G5-L9]剩5秒。3. 己方主營HP 2220/2400，未受威脅且大幅領先敵方主營血量，僅剩約16秒結束。4. 本輪主要目標為穩守F4與K7雙中繼點至時間結束，讓B3/B4工蜂在J6 | B1→F4/hold/heavy；B2→K7/hold/nearest；B3→J6/evade/support；B4→J6/evade/support；B5→L5/evade/support｜HQ radar_pulse@K7 |
