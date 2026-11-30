# 第 2 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | B2VQ6Y |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini-4-hydrogen-medium |
| 紅方 | PC1 |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | blue（時間到｜依主營剩餘血量判定 (878 vs 120)） |
| 遊戲時間 / 實際耗時 | 240s / 311.1s |
| 藍方評分 | 70分 [A] 營24/殲5/控12/存4/賞0/勝25 |
| 紅方評分 | 40分 [C] 營16/殲2/控12/存5/賞0/勝5 |
| 回放檔 | `replays/match-2026-11-30T04-05-54-B2VQ6Y-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 878 | 1522 | 38 次 / 2280 | 100% | 0 | 758 | 226.2s | 0 |
| 紅方 | 2400 → 120 | 2280 | 38 次 / 2280 | 100% | 0 | 0 | 225.8s | 1 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.9s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 14.3s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 1184 | 884 | 878 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 720 | 420 | 120 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 思考強度 | 輸入 / 快取 / 輸出 / 思考 token | 估算費用 |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|---|---:|
| blue | 13 | 13 | 13 | 0 | 0 | 0 | 0 | 否 | 13162ms | 15920ms | medium | 93967 / 0 / 7632 / 22093 | US$0.364 |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 13908ms | 開局 | 1. 陰眼中繼點(F4)與陽眼中繼點(K7)目前皆為中立，圓環無佔領進度。2. 戰前開局階段，迷霧中尚未偵測到敵軍位置與兵種。3. 己方主營血量2400/2400，尚未受損。4. 本輪主要目標為配兵搶佔並固守己方側陰眼中繼點F4(P3)，以1重裝+1機器狗+2工蜂組成高續航佔點核心，搭配1無人機前推H4開圖與主營雷達監控K7動向。 | heavy→P3/hold/nearest；dog→P3/advance/support；repair→P3/evade/support；repair→P6/evade/support；drone→H4/skirmish/support｜HQ radar_pulse@K7 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 10140ms | accepted | 1. 陰眼中繼點(F4)與陽眼中繼點(K7)目前皆為中立，圓環為黃色虛線無佔領進度弧。2. 雷達掃描區(K7)與己方視野內均尚未發現敵軍蹤跡。3. 己方主營血量為 2400/2400，開局未下降。4. 本輪主要目標為繼續用雷達監控 K7，主力 B1-B4 集中搶佔並穩固 F4 中繼點，B5 無人機前往 H4 開圖偵察北路敵情。 | B1→F4/hold/nearest；B2→F4/advance/support；B3→F4/evade/support；B4→E4/evade/support；B5→H4/evade/support｜HQ radar_pulse@K7 |
| 16.3 | [frame-00326.jpg](frames-blue/frame-00326.jpg) | 12208ms | accepted | 1. 陰眼中繼點(F4)由藍方持有，陽眼中繼點(K7)剛被紅方佔領；2. 圖上看到紅方R1重裝在K5、R3工蜂在K6、R2與R4/R5等部隊集中在I5附近往中路與北橋移動；3. 己方主營血量由2400降至2340，原因是紅方佔領K7觸發第一次軌道打擊(60傷)；4. 本輪主要目標是固守F4陰眼中繼點防禦紅方I5部隊推進，將B5無人機微調後撤至G4安全開圖，並讓B2機器狗回防F4與B1重裝、雙工蜂集 | B1→F4/hold/nearest；B2→F4/hold/support；B3→F4/evade/support；B4→E4/evade/support；B5→G4/evade/support｜HQ radar_pulse@K7 |
| 34.1 | [frame-00683.jpg](frames-blue/frame-00683.jpg) | 13745ms | accepted | 1. 陰眼中繼點(F4)目前由藍方持有且無爭奪，陽眼中繼點(K7)由紅方持有且圈內無人。2. 圖上在H5至I6河道一帶看到紅方重裝R1、機器狗/無人機R2/R4/R5與工蜂R3集結推進。3. 己方主營血量降至2160(掉240)，主因是紅方持有陽眼中繼點造成的軌道打擊。4. 本輪目標為穩固F4防線迎擊紅方前壓部隊，將雙工蜂集中至安全掩體E4治療前排，無人機退守F4避戰維持視野，雷達改掃H6應對E5 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→F4/evade/support｜HQ radar_pulse@H6 |
| 53.3 | [frame-01065.jpg](frames-blue/frame-01065.jpg) | 13612ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為藍方持有（藍色虛線圓環），無人正在佔領；陽眼中繼點(K7)為紅方持有（粉色虛線圓環）。2. 敵軍情資：於G5至I6河道與南側一帶發現紅軍主力集結，包含I5的R1重裝兵、I6的R3維修工蜂，以及G5-H5交戰中的R2、R4、R5（機器狗/無人機等），正從東側逼近F4。3. 主營血量：藍方主營目前1980/2400（低於紅方2400），主因為紅方持有K7中繼點 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E4/evade/support｜HQ radar_pulse@I6 |
| 72.3 | [frame-01445.jpg](frames-blue/frame-01445.jpg) | 9932ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為藍方持有，陽眼中繼點(K7)為紅方持有，F4圓環內有我方重裝與機器狗固守。2. 敵軍情資：G5至I6一帶發現紅方R1重裝、R2機器狗、R5無人機與R3維修工蜂集結逼近F4。3. 主營血量：藍紅雙方主營皆為1800/2400，主因為雙方各持有一座中繼點互受軌道打擊。4. 本輪目標：A3-G7靜電風暴僅剩10秒且我方雙工蜂B3/B4已進駐E4掩體，維持B1重裝 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E4/evade/support｜HQ radar_pulse@H5 |
| 88.3 | [frame-01765.jpg](frames-blue/frame-01765.jpg) | 14313ms | accepted | 1.中繼點狀態：陰眼中繼點(F4)目前由藍方持有，陽眼中繼點(K7)由紅方持有，F4圓環內暫無敵軍爭奪但紅方部隊正在逼近。2.敵軍情資：H5至I5一帶可見紅方重裝(R1)及R2、R4、R5集結並對F4開火，J6有紅方工蜂(R3)支援治療。3.主營血量：藍方主營目前1620/2400(低於70%)，主因為紅方持有K7中繼點持續發動軌道打擊。4.本輪目標：B1重裝與B2機器狗固守F4中繼點防止被奪，B | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→B2/evade/support；B5→E4/evade/support｜HQ repair_aura@H5 |
| 107.8 | [frame-02156.jpg](frames-blue/frame-02156.jpg) | 13647ms | accepted | 1. 中繼點：陰眼中繼點(F4)目前由藍方持有且圈內無敵軍爭奪；陽眼中繼點(K7)由紅方持有（部分區域被濃霧再起F5-K9覆蓋）。2. 敵軍情資：在G5-H5-I5河道南岸聚集至少5隻敵軍，包含I5的R1重裝、G5/H5的R2/R5/R6（含近戰與空中單位）以及I6的R3維修工蜂正在治療前線。3. 主營血量：己方主營目前1440/2400（60%，低於70%），主要因紅方持有K7中繼點每6秒造成6 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E4/evade/support｜HQ repair_aura@G5 |
| 126.8 | [frame-02536.jpg](frames-blue/frame-02536.jpg) | 13113ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)由藍方持有且圓環為藍色，無敵方進圈佔領；陽眼中繼點(K7)由紅方持有，圓環為粉色。 2. 敵軍情資：H5-I6 一帶可見紅方部隊，包含 I5 處中了靜電風暴（紫框護甲歸零）的紅方重裝 R1、H5 交火中的前鋒 R2/R5（血量偏低，疑為機器狗/無人機），以及 I6 河道治療 R1 的紅方工蜂 R3。 3. 主營血量：己方主營 1260/2400（低於紅方 180 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E4/evade/support｜HQ repair_aura@I5 |
| 145.4 | [frame-02908.jpg](frames-blue/frame-02908.jpg) | 15920ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為藍方持有，B1與B2正站在圈內固守；陽眼中繼點(K7)為紅方持有。 2. 敵軍位置與兵種：紅方部隊在G5-I6一線與我方交火，可見R2(前線單位)與R5(無人機)在G5/H5，R1(重裝)在I5且正處於靜電風暴(F5-L9，剩5秒)中護甲歸零，R3(工蜂)在I6支援。 3. 己方主營血量：1080/2400，因紅方持有K7且先前累計傷害使我方主營比紅方(1 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E4/evade/support｜HQ repair_aura@K7 |
| 166.3 | [frame-03325.jpg](frames-blue/frame-03325.jpg) | 15748ms | accepted | 1. 陰眼中繼點(F4)目前為藍方持有，但圓環顯示爭奪中；陽眼中繼點(K7)為紅方持有，雙方正互相發射軌道光束。 2. 圖上在F4右側至H6一帶可見敵軍：G4-G5有R2、R5兩隻單位正貼近F4干擾，H5有R1（疑似重裝），H6有R3維修工蜂；I3-M6區域正發生區域性暴雨（剩29秒）。 3. 己方主營血量目前為965/2400（低於70%且落後紅方1200），主因是紅方持有K7持續軌道打擊我方主 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→B2/hold/support；B5→E4/evade/support｜HQ repair_aura@K7 |
| 186.9 | [frame-03739.jpg](frames-blue/frame-03739.jpg) | 11678ms | accepted | 1. 中繼點：陰眼中繼點F4目前藍方持有但處於爭奪中，陽眼中繼點K7為紅方持有。2. 敵軍位置：G4有紅方R2與R5逼近F4圓環，G5有紅方R1重裝，H6有紅方R3工蜂連線治療。3. 主營血量：藍方1124/2400略低於紅方1200/2400，扣血主因是紅方持有K7軌道打擊；剩餘54秒，絕不能丟掉F4。4. 本輪目標：B1與B2死守F4並集火G4敵軍，將位於D3的B3與B4雙工蜂全數派往E4支援 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E4/evade/support｜HQ repair_aura@K7 |
| 204.4 | [frame-04088.jpg](frames-blue/frame-04088.jpg) | 14883ms | accepted | 1. 中繼點狀態：陰眼中繼點 F4 目前為藍方持有（藍圈顯示爭奪中），陽眼中繼點 K7 為紅方持有（紅圈）。2. 敵軍情資：G4 至 H6 一帶可見紅軍 R1（重裝）於 G5/H5、R4 與 R5 於 G4 附近進逼 F4，另有 R3（工蜂）於 H6 支援，全圖沙塵暴剩 19 秒。3. 主營血量變化：藍方主營 944/2400、紅方主營 600/2400，雙方各持有一座中繼點互打軌道砲，藍方血量領 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E4/evade/support｜HQ repair_aura@F4 |
| 224.4 | [frame-04488.jpg](frames-blue/frame-04488.jpg) | 12170ms | accepted | 1. 陰眼中繼點(F4)目前為藍方持有但處於爭奪中，陽眼中繼點(K7)由紅方持有。2. 圖上可見紅方R2、R5位於E4-F4一帶，R1與R3(工蜂)位於F5-G5一帶，共4個單位集中爭奪F4。3. 己方主營血量降至1058，主要因紅方持有K7中繼點持續發動軌道打擊(每6秒60傷)，目前仍領先紅方主營(600)達458血且僅剩約16秒。4. 本輪目標為死守F4中繼點不讓紅方奪取並維持血量優勢至時間結 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E4/evade/support｜HQ repair_aura@F4 |
