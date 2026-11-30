# 第 2 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | 62X3BW |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | PC2 |
| 紅方 | gemini-4-hydrogen-medium |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | red（紅方摧毀藍方主營） |
| 遊戲時間 / 實際耗時 | 237.6s / 308.5s |
| 藍方評分 | 23分 [D] 營5/殲1/控9/存3/賞0/勝5 |
| 紅方評分 | 93分 [S+] 營25/殲20/控14/存6/賞3/勝25 |
| 回放檔 | `replays/match-2026-11-30T04-52-31-62X3BW-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、4752 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 81s | 5 |
| 紅方 | 2400 → 1920 | 480 | 14 次 / 840 | 100% | 0 | 360 | 234.5s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 53.2s | 2 | 紅方 |
| 陽眼中繼點（K7） | 紅方 @ 106.5s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 238 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2400 | 2400 | 2400 | 2220 | 1740 | 1140 | 540 | 0 |
| 紅方主營 | 2400 | 2400 | 2314 | 2213 | 2099 | 1919 | 1919 | 1919 | 1920 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 思考強度 | 輸入 / 快取 / 輸出 / 思考 token | 估算費用 |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|---|---:|
| red | 14 | 14 | 14 | 0 | 0 | 0 | 0 | 否 | 11917ms | 16429ms | medium | 100679 / 4669 / 8154 / 19626 | US$0.353 |

## 紅方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-red/prematch.jpg) | 14187ms | 開局 | 1. 目前為開局戰前階段，陰眼中繼點(F4)與陽眼中繼點(K7)皆為中立，無人佔領。2. 迷霧覆蓋戰場，圖上尚未偵測到任何藍方敵軍。3. 己方紅方主營血量為2400/2400滿血，無下降。4. 本輪主要目標為以100點預算組建均衡陣容（1重裝、1機器狗、2維修工蜂、1無人機），主力集中搶佔並固守己方半場的陽眼中繼點K7與前線掩體L7，同時派無人機與雷達偵察F4掌握敵情。 | heavy→P6/hold/heavy；dog→P3/hold/support；repair→P3/evade/support；repair→P6/evade/support；drone→F4/evade/support｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-red/frame-00002.jpg) | 8551ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)與陽眼中繼點(K7)目前皆為中立，無佔領進度弧。2. 敵軍情資：開局第0.1秒，F4雷達掃描圈內與己方視野內均尚未發現藍方單位，天候穩定。3. 己方主營血量：2400/2400，未受損。4. 本輪目標：維持開局部署，R2機器狗與R3工蜂搶佔陽眼中繼點K7，R1重裝與R4工蜂進駐前線掩體L7掩護K7並壓制南橋方向，R5無人機飛往F4周邊開圖偵察藍方動向，主營雷達持 | R1→L7/hold/heavy；R2→K7/hold/support；R3→K7/evade/support；R4→L7/evade/support；R5→F4/evade/support｜HQ radar_pulse@F4 |
| 15 | [frame-00300.jpg](frames-red/frame-00300.jpg) | 11981ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前中立（帶有部分藍色殘留進度弧，雷達圈內無藍軍）；陽眼中繼點(K7)顯示中立但有紅色進度弧且正在爭奪中。2. 敵軍位置與兵種：圖上可見藍方B1重裝於H5（北太極橋南側）、B3工蜂於H6、B5無人機於J6並正攻擊我方R5。3. 己方主營血量：2400/2400，未下降。4. 本輪目標：集中R1重裝、R2機器狗與雙工蜂(R3/R4)穩固佔領K7陽眼中繼點並擊退J6 | R1→K7/hold/low_hp；R2→K7/hold/support；R3→K7/evade/support；R4→K7/evade/support；R5→L7/evade/support｜HQ radar_pulse@F4 |
| 32.6 | [frame-00653.jpg](frames-red/frame-00653.jpg) | 13253ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前中立但圓環出現少許藍色進度弧；陽眼中繼點(K7)目前中立，紅方佔領進度已近半但圈內有藍軍干擾。2. 敵軍情資：I6/J6 交界處見藍方重裝 B1 與工蜂 B3 推進並攻擊 R5；K7 圓環西北緣(J6/J7)見藍方無人機 B5 與疑似機器狗 B2 干擾佔點。3. 主營血量：紅方主營維持 2400/2400 未受損，因雙方皆未佔領中繼點且無敵軍威脅主營。4.  | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→K7/evade/support；R4→K7/evade/support；R5→M7/evade/support｜HQ radar_pulse@F4 |
| 51.4 | [frame-01027.jpg](frames-red/frame-01027.jpg) | 11568ms | accepted | 1. 中繼點狀態：F4陰眼中繼點與K7陽眼中繼點目前皆為中立；F4圓環上方有藍方殘留進度弧，K7圓環目前處於紅藍爭奪狀態。2. 敵軍情資：K7西北側(J6-K6)發現藍方B1重裝與B5無人機；北太極橋南側(H5-G5)有藍方B3維修工蜂。目前靜電風暴位於A4-G8，未波及K7。3. 主營血量：己方主營2400/2400未下降，因雙方皆未佔領中繼點。4. 本輪目標：集中K7優勢兵力(R1重裝+R2狗 | R1→K7/hold/heavy；R2→K7/advance/low_hp；R3→L7/evade/support；R4→K7/evade/support；R5→J5/evade/support｜HQ radar_pulse@F4 |
| 68.7 | [frame-01374.jpg](frames-red/frame-01374.jpg) | 13238ms | accepted | 1. 中繼點狀態：陰眼中繼點 F4 目前由藍方持有（藍圈發亮），陽眼中繼點 K7 為中立爭奪中，目前有紅色進度弧約三成。2. 敵軍情資：K7 內有藍方 B1 與我方交戰；L5 有藍方無人機 B4；D3 有藍方無人機 B5。3. 己方主營血量為 2294/2400，較滿血下降 106 點，主要來自藍方持有 F4 中繼點的軌道打擊。4. 本輪目標：集中 R1 重裝與 R2 機器狗擊殺 K7 內的 B1 | R1→K7/hold/low_hp；R2→K7/advance/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→L4/evade/support｜HQ radar_pulse@F4 |
| 87.3 | [frame-01747.jpg](frames-red/frame-01747.jpg) | 14006ms | accepted | 1. 陰眼中繼點(F4)目前為藍方持有，陽眼中繼點(K7)為中立爭奪狀態，圓環內正進行激烈交戰。2. 畫面看到藍方在K7至L7及靜電風暴區[I6-O10]內集結了B1(疑似重裝，有紫框破甲)、B2(近戰單位)、B3(工蜂於J7)與B5(無人機於J6河道)。3. 我方主營血量降至2273(藍方2400)，主要原因是藍方持有F4中繼點持續發動軌道打擊扣血。4. 本輪主要目標為集火清除K7與L7的藍方單 | R1→K7/hold/low_hp；R2→K7/advance/low_hp；R3→M7/evade/support；R4→M7/evade/support；R5→L4/evade/support｜HQ radar_pulse@F4 |
| 106.7 | [frame-02133.jpg](frames-red/frame-02133.jpg) | 12774ms | accepted | 1.中繼點狀態：陰眼中繼點F4目前為藍方持有（圓環藍底且有部分紅方佔領弧），陽眼中繼點K7為我方紅方持有。2.敵軍情報：L7有一隻藍方重裝兵B1（半血左右，受靜電風暴影響呈紫框）正在與我方K7重裝交戰；F5河道有一隻藍方單位B2（半血左右）接近我方G5機器狗。3.主營血量：紅方主營2219/2400，下降主要原因是藍方持有F4中繼點定期發動軌道打擊。4.本輪目標：靜電風暴僅剩6秒，R1血量健康且有 | R1→K7/hold/low_hp；R2→K7/advance/low_hp；R3→M7/evade/support；R4→M7/evade/support；R5→L4/evade/support｜HQ radar_pulse@F4 |
| 125 | [frame-02499.jpg](frames-red/frame-02499.jpg) | 16429ms | accepted | 1. 陽眼中繼點 K7 目前為紅方持有，陰眼中繼點 F4 為藍方持有且圓環有少量紅方進度弧。2. 敵方 B0 主營在 B2，B2 在 C3 追擊我方 R2，B1 重裝兵在 L7 與我方 K7 的 R1 對峙交戰。3. 己方主營 HP 2039，下降原因是藍方持有 F4 持續發動軌道打擊。4. 本輪目標為穩固 K7 並擊退 L7 敵重裝，讓工蜂 R3、R4 移至 K8 就近治療 R1，R2 改為規避 | R1→K7/hold/heavy；R2→K7/evade/low_hp；R3→K8/evade/support；R4→K8/evade/support；R5→H4/evade/support｜HQ radar_pulse@F4 |
| 146.2 | [frame-02924.jpg](frames-red/frame-02924.jpg) | 12844ms | accepted | 1. 中繼點狀態：紅方目前同時持有陰眼中繼點(F4)與陽眼中繼點(K7)，F4安全無人爭奪，K7圓環內有紅方部隊固守並正與藍軍交戰。2. 敵軍情資：L7附近可見藍方部隊（疑似重裝兵）正與我方K7單位交火，西北F4周邊未見敵軍，藍方主營B2血量1860。3. 己方主營：紅方主營O9目前1919/2400，未受威脅且雙中繼點持續提供軌道打擊優勢。4. 本輪目標：讓R1重裝穩守K7並搭配R3、R4工蜂在 | R1→K7/hold/nearest；R2→K7/skirmish/low_hp；R3→K8/evade/support；R4→K8/evade/support；R5→H4/evade/support｜HQ radar_pulse@F4 |
| 164.6 | [frame-03291.jpg](frames-red/frame-03291.jpg) | 10895ms | accepted | 1.中繼點狀態：陰眼中繼點(F4)與陽眼中繼點(K7)目前皆為紅方持有，K7圈邊有藍方重裝B1進逼交戰中。2.敵軍位置與兵種：視野內僅見藍方重裝B1位於L7攻擊K7我軍，藍方主營B0位於B2(HP 1500/2400)，其餘區域暫無敵軍蹤影。3.己方主營血量：目前1919/2400，領先藍方419點，目前雙中繼點皆在手，未受敵方軌道打擊，持續對藍方主營輸出。4.本輪目標：集火擊退L7的藍方重裝B1 | R1→K7/hold/heavy；R2→K7/skirmish/heavy；R3→K8/evade/support；R4→K8/evade/support；R5→H4/evade/support｜HQ radar_pulse@F4 |
| 181.3 | [frame-03627.jpg](frames-red/frame-03627.jpg) | 13216ms | accepted | 1. 陰眼中繼點(F4)與陽眼中繼點(K7)目前皆為紅方持有，F4無敵軍且有雷達與R5視野覆蓋；K7圈內有我方R1與R2駐守，藍方僅在L7邊緣攻擊，無人成功搶點。2. 圖上僅見藍方1隻重裝兵B1位於L7附近與我方K7部隊交火，其餘藍軍未現身，藍方主營B0位於B2。3. 己方主營HP 1919/2400，目前雙中繼點皆在我方手中，主營未受軌道打擊，處於安全領先狀態。4. 本輪主要目標為穩守K7與F4 | R1→K7/hold/heavy；R2→K7/hold/heavy；R3→K8/evade/support；R4→K8/evade/support；R5→H4/evade/support｜HQ radar_pulse@F4 |
| 200 | [frame-04000.jpg](frames-red/frame-04000.jpg) | 10262ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)與陽眼中繼點(K7)皆為紅方持有，F4無敵軍爭奪，K7顯示爭奪中。2. 敵軍情資：K7處僅見藍方1名單位B1與我方交戰，B2為藍方主營B0，其餘視野內未見敵軍。3. 主營血量：己方主營1919/2400，領先藍方780/2400達1139點，目前雙中繼點皆在己方手中，未受軌道打擊威脅。4. 本輪目標：剩餘40秒，雖K7位於靜電風暴[I6-O10](剩19s)內導 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→K8/evade/support；R4→K8/evade/support；R5→H4/evade/support｜HQ radar_pulse@F4 |
| 216.3 | [frame-04325.jpg](frames-red/frame-04325.jpg) | 8168ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)與陽眼中繼點(K7)目前皆為紅方持有，無敵方佔領進度弧，兩者正同時對藍方主營B2發射軌道光束。2. 敵軍情資：圖上可見藍方主營位於B2(HP 420/2400)，F4雷達圈、H4與K7周邊視野均未發現藍方機動單位；靜電風暴(I6-O10)僅剩3秒。3. 己方主營血量：紅方主營HP 1919/2400，未受威脅且大幅領先對手，距結束僅剩24秒。4. 本輪目標：穩守 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→K8/evade/support；R4→K8/evade/support；R5→H4/evade/support｜HQ radar_pulse@F4 |
| 223.9 | [frame-04478.jpg](frames-red/frame-04478.jpg) | 9657ms | accepted | 1. 陰眼中繼點(F4)與陽眼中繼點(K7)目前皆為紅方持有，無佔領進度弧或敵軍干擾。2. 圖上僅見藍方主營B0(HP 300/2400)位於B2，已探明區域內未見任何藍方機動單位，僅左下角(A7-J10)尚有迷霧；靜電風暴位於I6-O10區。3. 己方主營HP 1919/2400，大幅領先藍方300/2400，且無受到攻擊跡象。4. 比賽僅剩16秒，主要目標為穩守K7與F4雙中繼點持續對藍方主營 | R1→K7/hold/nearest；R2→K7/hold/low_hp；R3→K8/evade/support；R4→K8/evade/support；R5→H4/evade/support｜HQ radar_pulse@E7 |
