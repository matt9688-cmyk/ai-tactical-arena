# 第 3 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | BM3CHH |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini-4-hydrogen-medium |
| 紅方 | PC1 |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | blue（時間到｜依地圖探索率判定 (66% vs 57%)） |
| 遊戲時間 / 實際耗時 | 240s / 309.3s |
| 藍方評分 | 37分 [C] 營0/殲1/控5/存6/賞0/勝25 |
| 紅方評分 | 17分 [D] 營0/殲1/控4/存7/賞0/勝5 |
| 回放檔 | `replays/match-2026-11-30T04-11-03-BM3CHH-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 2400 | 0 | 0 次 / 0 | 0% | 0 | 0 | 0s | 0 |
| 紅方 | 2400 → 2400 | 0 | 0 次 / 0 | 0% | 0 | 0 | 0s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 無 | 0 | 中立 |
| 陽眼中繼點（K7） | 無 | 0 | 中立 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 |
| 紅方主營 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 思考強度 | 輸入 / 快取 / 輸出 / 思考 token | 估算費用 |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|---|---:|
| blue | 15 | 14 | 14 | 0 | 1 | 1 | 0 | 否 | 10622ms | 14625ms | medium | 100694 / 0 / 7961 / 19005 | US$0.353 |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 12201ms | 開局 | 1.中繼點目前狀態：陰眼中繼點(F4)與陽眼中繼點(K7)皆為中立，無人佔領。2.敵軍情資：戰前階段迷霧未開，圖上未見敵軍。3.己方主營血量：2400/2400滿血未受損。4.本輪主要目標：以1重裝、1機器狗、1工蜂、2無人機(共100點)開局，機器狗直取F4(P3)陰眼中繼點，重裝與工蜂進駐前線掩體E4(P6)支援並固守中繼點，雙無人機分赴H4(P4)與E7(P2)安全開圖，主營雷達掃描H4監控 | heavy→P6/hold/heavy；dog→P3/hold/support；repair→P6/evade/support；drone→P4/skirmish/support；drone→P2/evade/support｜HQ radar_pulse@H4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 7587ms | accepted | 1. 中繼點F4與K7目前皆為中立，無單位佔領中。2. 畫面視野內尚未發現敵軍，紅方應剛從O9出發。3. 己方主營HP 2400/2400無損。4. 開局維持主力搶佔F4陰眼中繼點與E4掩體，並將雷達改掃K7陽眼中繼點以偵測敵方主力動向，無人機B4改為evade避免開圖時交戰送頭。 | B1→E4/hold/heavy；B2→F4/hold/support；B3→E4/evade/support；B4→H4/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 14.2 | [frame-00284.jpg](frames-blue/frame-00284.jpg) | 11950ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前中立且顯示爭奪中(藍狗B2與紅狗R2在圈內)；陽眼中繼點(K7)中立但紅方進度弧已過半，由紅重裝R1佔領中。2. 敵軍情資：K7有R1重裝；F4/G5有R2機器狗；G3/G4有R5無人機正與B4交火；北太極橋東側I4有R3維修工蜂。3. 己方主營血量2400/2400未下降。4. 本輪主要目標：讓E4掩體的重裝B1與F4機器狗B2轉火low_hp/neare | B1→E4/hold/low_hp；B2→F4/hold/nearest；B3→E4/evade/support；B4→D3/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 31.9 | [frame-00637.jpg](frames-blue/frame-00637.jpg) | 14625ms | accepted | 1. 陰眼中繼點F4目前中立爭奪中，陽眼中繼點K7中立無人佔領。2. 圖上見紅方R2機器狗在F4/G4、R1重裝在G5、R5無人機在G3/G4、R3工蜂在I4遠距治療；K7雷達圈內暫無敵軍。3. 己方主營HP 2400未下降，尚未受到軌道打擊或直接攻擊。4. 全圖沙塵暴剩18秒導致遠程射程-20%，主要目標是讓B1重裝推進至F4圈內確保射程與共同佔點，與B2機器狗集火low_hp擊退F4敵軍，B3 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→D3/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 51.6 | [frame-01033.jpg](frames-blue/frame-01033.jpg) | 11818ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為中立且正在爭奪中（藍色虛線圈），陽眼中繼點(K7)為中立且無敵方單位。2. 敵軍位置與兵種：在F4東側看到4隻紅軍，包含G5的R1(重裝)、G4的R2(機器狗)與R5(無人機)、以及H4北太極橋上的R3(維修工蜂正在連線治療)。3. 己方主營血量：目前2400/2400滿血未下降，因雙方均未佔領中繼點且未攻擊主營。4. 本輪主要目標：在全圖沙塵暴視野與射程 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→D3/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 69.2 | [frame-01384.jpg](frames-blue/frame-01384.jpg) | 11043ms | accepted | 1. 陰眼中繼點(F4)目前為中立且正在爭奪中，陽眼中繼點(K7)為中立無人佔領。2. 圖上可見敵軍4隻：R1重裝在G5、R2機器狗在G4(殘血)、R3工蜂在H4北橋、R5無人機在G3。3. 己方主營血量維持2400滿血未下降。4. 靜電風暴[C2-I6]剩10秒使雙方重裝護甲歸零，我方B1重裝與B2機器狗在F4有B3工蜂於E4掩體支援補血，維持集火殘血先擊殺R2並守住F4中繼點，同時將B1撤退線 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→D3/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 86.1 | [frame-01722.jpg](frames-blue/frame-01722.jpg) | 13680ms | accepted | 1. 陰眼中繼點(F4)為中立爭奪中，我方B1、B2與敵方R2在邊緣對峙；陽眼中繼點(K7)目前中立且圈內無敵軍。2. 圖上可見敵軍5隻：R1重裝在G5(約半血)、R2機器狗在G4(殘血)、R3工蜂在H4(滿血)、R4無人機在G3/G4、R5無人機在G3(約半血)。3. 己方主營血量2400滿血未下降，因雙方均未佔領中繼點且無單位接觸主營。4. 本輪目標為穩守F4並集火殘血敵軍(R2/R5)，清出 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→D3/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 105.2 | [frame-02103.jpg](frames-blue/frame-02103.jpg) | 9070ms | accepted | 1. 陰眼中繼點(F4)目前為中立且正在爭奪中，陽眼中繼點(K7)為中立無人佔領。2. 敵方主力約5隻單位集中在F4東側的G3-H4一帶，包含G5的R1、G4的R2機器狗、H4的R3維修工蜂，以及G3附近的R4、R5（含無人機與殘血單位）。3. 己方主營血量2400滿血未下降，因雙方中繼點皆中立且主營未受攻擊。4. 本輪主要目標為固守F4陰眼中繼點，利用B3工蜂在E4掩體持續治療B1重裝與B2機器 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→D3/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 120.5 | [frame-02409.jpg](frames-blue/frame-02409.jpg) | 13517ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)為中立且顯示爭奪中(藍黃虛線環)，陽眼中繼點(K7)HUD顯示中立(紅黃虛線環但雷達下無敵軍)。2. 敵軍位置與兵種：F4/G4周邊共有5隻紅軍，包括R1重裝(G5)、R2機器狗(G4圈邊)、R3工蜂(H4北橋)及R4、R5無人機(G3-G4)。3. 己方主營血量維持2400/2400未下降，因雙方均未佔領中繼點且主營未受攻擊。4. 本輪目標：維持B1重裝與B2 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→D3/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 139.3 | [frame-02787.jpg](frames-blue/frame-02787.jpg) | 10218ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前中立爭奪中，陽眼中繼點(K7)中立無敵軍。2. 敵軍位置與兵種：紅方主力集中於北路，R1重裝在G5(位於靜電風暴B5-H9內，護甲歸零)、R2機器狗在G4殘血、R3工蜂在H4、R4與R5無人機在G3-G4。3. 己方主營血量：2400/2400滿血未受損，無軌道打擊威脅。4. 本輪目標：B1重裝與B2機器狗維持hold守在F4集火殘血敵軍奪取陰眼中繼點，B3 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→D3/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 155.6 | [frame-03112.jpg](frames-blue/frame-03112.jpg) | 9844ms | accepted | 1. 中繼點狀態：F4陰眼中繼點目前為中立但呈現藍黃虛線「爭奪中」，K7陽眼中繼點為中立且圈內無敵軍。2. 敵軍情資：F4與G4/G5交界處有紅方R1重裝(G5)、R2機器狗(G4)、R4/R5等單位，H4橋上有R3，正與我方主力交戰；天候為濃霧再起[F4-K8]剩4秒。3. 主營血量：藍方主營2400/2400滿血未受損，紅方亦2400/2400。4. 本輪目標：讓B1重裝與B2機器狗繼續固守F | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→D3/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 171.6 | [frame-03431.jpg](frames-blue/frame-03431.jpg) | 11822ms | accepted | 1.中繼點狀態：陰眼中繼點(F4)為中立爭奪中(藍黃虛線)，陽眼中繼點(K7)為中立且雷達顯示圈內無敵軍。2.敵軍位置：紅方主力集結於F4東側，G5有R1重裝(約半血)、G4有R2機器狗(殘血)與R4、G3有R5無人機、H4有R3。3.己方主營血量：維持2400/2400未下降，尚未受到軌道打擊。4.主要目標：B1重裝與B2機器狗繼續於F4固守並集火殘血敵軍，B3工蜂留守E4提供治療以奪回F4控制 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→D3/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 189.1 | [frame-03782.jpg](frames-blue/frame-03782.jpg) | 11742ms | accepted | 1. 中繼點狀態：陰眼中繼點F4目前中立且顯示爭奪中，陽眼中繼點K7在雷達圈內為中立無敵軍。2. 敵軍位置與兵種：G5有紅方重裝R1、G4與G3附近有紅方R2與R5、北太極橋I4有紅方R3正在治療支援。3. 己方主營血量：維持2400滿血未受損，目前剩51秒且處於全圖沙塵暴。4. 本輪主要目標：集中B1重裝與B2機器狗固守F4清除圈內敵軍以搶下陰眼中繼點，B3工蜂於E4持續治療前線，B4與B5無人 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→D3/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 206.6 | [frame-04132.jpg](frames-blue/frame-04132.jpg) | 290ms | 錯誤：HTTP 503: {
  "error": {
    "code": 503,
    "message": "The service is currently unavailable.",
    "status": "UNAVAILABLE"
  }
}
 |  |  |
| 209.1 | [frame-04182.jpg](frames-blue/frame-04182.jpg) | 9901ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前中立並處於爭奪中，陽眼中繼點(K7)中立且雷達範圍內無敵軍。2. 敵軍位置：G5有紅方R1重裝兵(約半血)、G4有紅方R5、北太極橋H4附近有紅方R3，目前處於全圖沙塵暴最後4秒。3. 己方主營HP 2400未受損，與紅方平手。4. 主要目標：比賽剩31秒，集結B1重裝、B2機器狗與B3工蜂在F4穩固清場並治療，爭取奪下陰眼中繼點打出主營血差，同時讓B4、B | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→F4/evade/support；B4→D3/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 225.1 | [frame-04502.jpg](frames-blue/frame-04502.jpg) | 12225ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前中立且正由雙方爭奪中（藍黃虛線）；陽眼中繼點(K7)顯示中立但有紅黃虛線光環，可能曾有紅方接觸。 2. 敵軍情資：F4東側G4/G5及H4附近有多名紅軍，包含G5靜電風暴內護甲歸零的R1(重裝)、G4附近的R5以及H4附近的敵軍單位(疑似R3)。 3. 主營血量：己方主營2400/2400滿血未下降，紅方主營亦為2400/2400。 4. 本輪目標：比賽剩約 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→F4/evade/support；B4→D3/evade/support；B5→D6/evade/support｜HQ radar_pulse@K7 |
