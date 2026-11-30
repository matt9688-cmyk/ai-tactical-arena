# 第 3 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | FX2TTU |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini-3.8-flash |
| 紅方 | PC1 |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | blue（時間到｜依主營剩餘血量判定 (476 vs 253)） |
| 遊戲時間 / 實際耗時 | 240s / 319.1s |
| 藍方評分 | 71分 [A] 營22/殲7/控12/存5/賞0/勝25 |
| 紅方評分 | 44分 [C] 營20/殲3/控11/存5/賞0/勝5 |
| 回放檔 | `replays/match-2026-11-30T00-45-02-FX2TTU-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 476 | 1924 | 37 次 / 2220 | 100% | 0 | 296 | 226.2s | 0 |
| 紅方 | 2400 → 253 | 2147 | 38 次 / 2280 | 100% | 0 | 133 | 222.1s | 2 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 17.9s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2280 | 1980 | 1687 | 1387 | 1087 | 1076 | 776 | 476 |
| 紅方主營 | 2400 | 2220 | 2053 | 1753 | 1453 | 1153 | 853 | 553 | 253 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 思考強度 | 輸入 / 快取 / 輸出 / 思考 token | 估算費用 |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|---|---:|
| blue | 12 | 12 | 12 | 0 | 0 | 0 | 0 | 否 | 15635ms | 21015ms | 預設 | 87731 / 0 / 6580 / 13795 | - |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 21981ms | 開局 | 1. 中繼點目前為中立（陰眼F4、陽眼K7皆中立），首要目標是搶佔並固守己方側的F4中繼點。
2. 開局敵軍尚在迷霧中，需要無人機前出北橋H4偵察敵方動向。
3. 己方主營滿血2400/2400，主營雷達鎖定F4提供持續視野。
4. 本輪主要目標：狗速奔F4搶踩中繼點，重裝跟進接管陣地固守，雙工蜂提供44HP/s強效續航保證站圈止血，無人機開圖警戒。 | heavy→P3/hold/heavy；dog→P3/advance/support；repair→P3/evade/support；repair→P6/evade/support；drone→P4/skirmish/support｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 10908ms | accepted | 1. 陰眼中繼點(F4)目前為中立狀態，無人佔領。2. 敵軍尚未出現在已開拓視野內，正處於開局集結行軍階段。3. 己方主營HP為2400滿血，未受損。4. 當前主要目標：全軍速推陰眼中繼點(F4)建立佔領優勢，B2機器狗與B3工蜂進圈觸發10秒佔領，B1重裝壓前防守，B5無人機控制北太極橋(H4)視野掌握敵軍動態。 | B1→F4/advance/heavy；B2→F4/hold/low_hp；B3→F4/evade/support；B4→E4/evade/support；B5→H4/skirmish/support｜HQ radar_pulse@F4 |
| 16.9 | [frame-00338.jpg](frames-blue/frame-00338.jpg) | 13469ms | accepted | 1. 陰眼中繼點(F4)已被己方完全佔領，現每6秒轟擊敵營一次；陽眼中繼點(K7)為中立，敵方R3工蜂正接近中。
2. 敵方主力現身於J5/K5（R1重裝、R2機器狗、R5無人機），正朝北橋H4逼近，R3工蜂往K6移動。
3. 己方主營2400滿血未受傷。
4. 主要目標：依託北橋(H4)防禦隘口迎擊敵主力，確保F4中繼點不失；雷達改掃K7監視敵方佔領進度；B5無人機拉回防白損，重裝與狗卡住橋頭。 | B1→H4/hold/heavy；B2→G4/skirmish/low_hp；B3→F4/evade/support；B4→F4/evade/support；B5→G3/evade/support｜HQ radar_pulse@K7 |
| 35.8 | [frame-00715.jpg](frames-blue/frame-00715.jpg) | 15341ms | accepted | 1. 中繼點狀態：己方持有陰眼中繼點(F4)；敵方持有陽眼中繼點(K7)，並持續向我方主營發動軌道打擊。
2. 敵軍情報：敵方R1重裝、R2機器狗、R5工蜂集結於北橋東側(I4-I5)，其中工蜂R5在前線持續維修。
3. 主營血量：己方主營降至2220，損失的180血量完全來自紅方陽眼中繼點(K7)的3次軌道打擊。
4. 主要目標：當前處於全圖沙塵暴(射程-20%)，有利近戰；B1卡死北橋(H4) | B1→H4/hold/support；B2→I4/advance/support；B3→F4/evade/support；B4→F4/evade/support；B5→G3/evade/support｜HQ radar_pulse@K7 |
| 56.1 | [frame-01122.jpg](frames-blue/frame-01122.jpg) | 13295ms | accepted | 1. 中繼點現狀：陰眼(F4)由藍方持有且無人爭奪；陽眼(K7)由紅方持有，持續打擊我方主營。2. 敵軍情報：北橋東側I4-J4聚集敵軍，包括破甲狀態的重裝R1(J4，受靜電風暴影響護甲歸零帶紫框)、機器狗R2(I4)、維修工蜂R5(I5)以及河道附近的工蜂R3(I6)。3. 己方主營HP為1980/2400，因紅方持有陽眼中繼點軌道打擊而持續失血。4. 本輪目標：趁敵方重裝R1陷入靜電風暴破甲之 | B1→H4/hold/support；B2→I4/advance/support；B3→G4/evade/support；B4→G4/evade/support；B5→G4/skirmish/support｜HQ radar_pulse@K7 |
| 74.8 | [frame-01497.jpg](frames-blue/frame-01497.jpg) | 16899ms | accepted | 1. 中繼點狀態：己方持有陰眼中繼點(F4)，敵方持有陽眼中繼點(K7)，無人正在直接搶奪F4。2. 敵軍情報：敵方主力R1重裝、R2機器狗、R4/R5等聚集在北橋東側(I4-J4)，正處於靜電風暴範圍內護甲歸零。3. 己方主營血量：1807/2400，因紅方持有K7持續遭受軌道打擊受損。4. 這一輪主要目標：利用敵方處於靜電風暴破甲弱點，B1重裝與B2在H4橋頭卡位集火殘血敵軍，B3/B4工蜂跟 | B1→H4/hold/low_hp；B2→H4/skirmish/low_hp；B3→G4/evade/support；B4→G4/evade/support；B5→G4/evade/low_hp｜HQ radar_pulse@K7 |
| 96.5 | [frame-01930.jpg](frames-blue/frame-01930.jpg) | 12270ms | accepted | 1. 中繼點：藍方穩持F4陰眼，紅方持有K7陽眼並持續轟擊我方主營。2. 敵軍：北太極橋東側I4-J5集結了紅方重裝、機器狗與工蜂，其工蜂正在為前線補血。3. 己方主營HP跌至1627，全因K7軌道砲持續打擊。4. 本輪目標：B1重裝扼守H4橋頭轉火敵方工蜂斷其續航；B2機器狗殘血拉回H4掩護並接受B3/B4雙工蜂治療，鞏固橋頭防線避免減員後再反推K7。 | B1→H4/hold/support；B2→H4/skirmish/low_hp；B3→G4/evade/support；B4→G4/evade/support；B5→F4/evade/low_hp｜HQ radar_pulse@K7 |
| 114.4 | [frame-02288.jpg](frames-blue/frame-02288.jpg) | 21015ms | accepted | 1. 中繼點：陰眼(F4)藍方持有，陽眼(K7)紅方持有且有工蜂R3駐守。2. 敵軍情報：北橋東側I4/J4有紅方R2等單位正與我方交火；南側K6有敵工蜂。3. 主營血量：己方1447落後紅方1800，主因雙方互換軌道打擊但初期失血較多，若持續僵持到終局將以血量劣勢落敗。4. 本輪目標：利用B1重裝的高血量與雙工蜂跟進治療，在北太極橋H4-I4線集火殲滅敵方前鋒，站穩北橋頭以圖後續突破。 | B1→H4/advance/low_hp；B2→H4/skirmish/low_hp；B3→H4/evade/support；B4→H4/evade/support；B5→G5/evade/support｜HQ radar_pulse@K7 |
| 139.3 | [frame-02787.jpg](frames-blue/frame-02787.jpg) | 13791ms | accepted | 1. 中繼點狀態：F4由藍方持有，K7由紅方持有，雙方各自對敵方主營造成持續打擊。2. 敵軍情報：敵方重裝R2與部隊集結於北太極橋東側(I4)，且後方I5有工蜂R5進行維修支援。3. 己方主營血量1207(約50%)低於紅方1800，主因是紅方持有K7軌道打擊。4. 本輪主要目標：全圖沙塵暴期間射程降低，B2機器狗殘血拉回G4由雙工蜂搶修；B1重裝在H4卡橋固守並優先集火擊殺敵方工蜂(R5)斷其續 | B1→H4/hold/support；B2→G4/evade/low_hp；B3→H4/evade/support；B4→H4/evade/support；B5→F4/evade/support｜HQ radar_pulse@K7 |
| 158.5 | [frame-03170.jpg](frames-blue/frame-03170.jpg) | 17368ms | accepted | 1. 中繼點狀態：藍方持有F4，紅方持有K7，各自承受打擊，但藍方主營HP(1047)落後紅方(1200)，若無變動時間到將判定落敗。
2. 敵軍情資：沙塵暴下北橋H4東側發現紅方前鋒(R1機器狗、R2重裝及後方R3工蜂)，正於I4/J4一帶與我軍對峙。
3. 主營血量因K7軌道打擊持續消耗至1047。
4. 主要目標：B1重裝在北橋H4卡位守護咽喉並優先擊殺殘血敵軍；B2殘血狗拉回G4由趕來的B | B1→H4/hold/low_hp；B2→G4/skirmish/low_hp；B3→G4/evade/support；B4→G4/evade/support；B5→F4/evade/support｜HQ radar_pulse@K7 |
| 180.5 | [frame-03610.jpg](frames-blue/frame-03610.jpg) | 18882ms | accepted | 1. 中繼點現況：陰眼(F4)由藍方持有，陽眼(K7)由紅方持有且持續對我方主營軌道轟炸。 2. 敵軍情報：I4見紅方重裝R2正與我方B1隔橋交火，J6發現紅方工蜂R3。 3. 主營狀況：主營HP降至1076，落後紅方主營(1200)，主因紅方持有K7每6秒打擊60血；剩餘不到60秒，不搶回K7必敗。 4. 本輪主要目標：B2與雙工蜂迅速抵達H4橋頭，集火收割殘血R2並搶修重裝B1，隨後全軍直撲K | B1→H4/hold/low_hp；B2→H4/advance/low_hp；B3→H4/evade/support；B4→H4/evade/support；B5→G4/skirmish/low_hp｜HQ radar_pulse@K7 |
| 203.8 | [frame-04075.jpg](frames-blue/frame-04075.jpg) | 17816ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)為藍方持有，陽眼中繼點(K7)為紅方持有，雙方軌道打擊互相抵銷，但藍方主營HP(836)落後紅方(1200)，剩餘36秒必須保證存活單位總造價優勢並擊破眼前敵軍。
2. 敵軍情報：北橋東側I4有紅方重裝R2與工蜂R3正在與B1交火。
3. 己方主營血量正隨時間受K7軌道打擊緩慢下降至836。
4. 本輪主要目標：B1死守H4橋頭，B2狗與B5無人機協同集火殲滅I | B1→H4/hold/low_hp；B2→I4/advance/low_hp；B3→H4/skirmish/support；B4→F4/hold/support；B5→I4/skirmish/low_hp｜HQ radar_pulse@K7 |
| 226.2 | [frame-04523.jpg](frames-blue/frame-04523.jpg) | 16560ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)為藍方持有且光束正在打擊敵方，陽眼中繼點(K7)為紅方持有。2. 敵軍情報：北太極橋I4處發現敵方殘血重裝R1與機器狗R2，另有工蜂R3在K6。3. 己方主營血量相較上次下降至596，落後紅方4點，主因紅方K7中繼點打擊。4. 剩餘13.8秒即終局，此為最後指令：撤退血線全降至0%死戰不退；B4堅守F4確保軌道打擊生效扣減敵方主營；前線B1、B2、B5全力集火殘 | B1→I4/advance/low_hp；B2→I4/advance/low_hp；B3→H4/skirmish/support；B4→F4/hold/support；B5→I4/skirmish/low_hp｜HQ focus_fire@K7 |
