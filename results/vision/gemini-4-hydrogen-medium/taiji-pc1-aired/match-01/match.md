# 第 1 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | SWW53P |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | PC1 |
| 紅方 | gemini-4-hydrogen-medium |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | red（時間到｜依主營剩餘血量判定 (120 vs 759)） |
| 遊戲時間 / 實際耗時 | 240s / 310.3s |
| 藍方評分 | 41分 [C] 營17/殲2/控12/存5/賞0/勝5 |
| 紅方評分 | 74分 [A] 營24/殲7/控12/存4/賞2/勝25 |
| 回放檔 | `replays/match-2026-11-30T04-16-14-SWW53P-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 120 | 2280 | 38 次 / 2280 | 100% | 0 | 0 | 217.6s | 2 |
| 紅方 | 2400 → 759 | 1641 | 36 次 / 2160 | 100% | 0 | 519 | 225.8s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 22.4s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 14.2s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 720 | 420 | 120 |
| 紅方主營 | 2400 | 2280 | 1980 | 1680 | 1380 | 1080 | 871 | 1059 | 759 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 思考強度 | 輸入 / 快取 / 輸出 / 思考 token | 估算費用 |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|---|---:|
| red | 12 | 12 | 12 | 0 | 0 | 0 | 0 | 否 | 14162ms | 19557ms | medium | 87241 / 0 / 7038 / 23911 | US$0.363 |

## 紅方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-red/prematch.jpg) | 12871ms | 開局 | 1. 目前開局階段，陰眼中繼點(F4)與陽眼中繼點(K7)皆為中立，無人佔領。2. 圖上為紅方迷霧戰前地形圖，尚未發現敵軍動向，敵主營位於B2。3. 己方主營血量為2400/2400滿血無下降。4. 本輪主要目標為以100點預算配置均衡陣容(1重裝35+1機器狗20+2工蜂30+1無人機15=100點)，搶佔並固守陽眼中繼點K7(P3)與前線掩體L7(P6)，並以無人機與主營雷達偵察陰眼中繼點F4 | heavy→P6/hold/nearest；dog→P3/hold/support；repair→P3/evade/support；repair→P6/evade/support；drone→F4/evade/support｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-red/frame-00002.jpg) | 9139ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)與陽眼中繼點(K7)目前皆為中立，無人佔領。2. 敵軍位置：開局0.1秒，F4雷達掃描圈內與地圖可見區域尚未發現藍方單位，藍軍應剛從B2出發。3. 己方主營血量：2400/2400，無損血。4. 本輪主要目標：維持部隊前往K7與L7集結搶佔陽眼中繼點K7，同時將R5無人機目標由F4調整至H6，避免在已有F4雷達的情況下孤軍深入藍方半場送頭，改為安全偵察中路與南橋 | R1→L7/hold/nearest；R2→K7/hold/nearest；R3→K7/evade/support；R4→L7/evade/support；R5→H6/evade/support｜HQ radar_pulse@F4 |
| 15.5 | [frame-00310.jpg](frames-red/frame-00310.jpg) | 11007ms | accepted | 1.中繼點狀態：陽眼中繼點(K7)由紅方持有，陰眼中繼點(F4)目前中立但圓環有藍色進度弧，顯示藍方正在嘗試佔領或推進。2.敵軍位置與兵種：圖上可見4隻藍軍，B1(重裝)與B3(工蜂)在G5/H5靠近F4處，B2(機器狗)與B5(無人機)在I6/J6逼近K7。3.己方主營血量：2400/2400未下降，因K7剛由我方佔領。4.本輪主要目標：固守K7陽眼中繼點，R1重裝與R3/R4工蜂利用L7掩體支 | R1→L7/hold/nearest；R2→K7/hold/nearest；R3→L7/evade/support；R4→L7/evade/support；R5→K8/evade/support｜HQ radar_pulse@F4 |
| 32.4 | [frame-00648.jpg](frames-red/frame-00648.jpg) | 11982ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)由藍方持有，陽眼中繼點(K7)由紅方持有，目前藍方部隊正從J6-J7逼近K7。2. 敵軍位置與兵種：南太極橋東側I6-J6-J7一帶有藍方B1重裝、B2機器狗、B3工蜂與B5。3. 主營血量：紅方主營降至2280(-120)，主因是藍方持有F4中繼點造成的軌道打擊。4. 本輪目標：穩守K7陽眼中繼點與L7掩體防線，利用R1重裝與R2機器狗搭配雙工蜂(R3/R4) | R1→L7/hold/low_hp；R2→K7/hold/nearest；R3→L7/evade/support；R4→L8/evade/support；R5→K8/evade/support｜HQ radar_pulse@I6 |
| 50 | [frame-01001.jpg](frames-red/frame-01001.jpg) | 13882ms | accepted | 1.中繼點狀態：陰眼中繼點F4為藍方持有，陽眼中繼點K7為紅方持有（我方R2正於K7圈內固守）。2.敵軍判讀：藍方主力約4隻單位集結於I6至J7推進K7，包含B1重裝兵在I6、B2機器狗在J6/J7衝鋒、以及B3與B5支援單位（含工蜂/無人機）。3.主營血量：紅方主營HP降至2100/2400（損失300），主因是藍方持續持有F4並發動軌道打擊。4.本輪目標：守住K7中繼點並擊退藍方進攻主力；維持 | R1→L7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L8/evade/support；R5→L8/evade/support｜HQ radar_pulse@I6 |
| 69.3 | [frame-01385.jpg](frames-red/frame-01385.jpg) | 15465ms | accepted | 1. 陽眼中繼點 K7 目前為紅方持有但處於爭奪中，陰眼中繼點 F4 為藍方持有。2. 敵軍 B1 重裝（中靜電紫框）位於 J6、B2 位於 K7/J6 交界、B3 位於 I6、B5 無人機位於 J6/K6，正從中路逼近 K7。3. 己方主營 HP 1920/2400，因藍方持有 F4 軌道打擊而扣血。4. 本輪目標：靜電風暴 [G6-M10] 剩 20 秒使重裝護甲歸零，立即將 R1 重裝撤出風 | R1→L5/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→L8/evade/support；R5→L8/evade/support｜HQ radar_pulse@I6 |
| 89.8 | [frame-01795.jpg](frames-red/frame-01795.jpg) | 14845ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)由藍方持有並持續對紅方主營發射軌道打擊；陽眼中繼點(K7)由紅方持有，但目前顯示「爭奪中」。 2. 敵軍情報：在J6-J7附近看到藍方重裝B1與機器狗B2逼近陽眼中繼點K7，後方H6有藍方維修工蜂B3支援。靜電風暴涵蓋G6-M10，該區內所有單位護甲歸零。 3. 己方主營狀況：紅方主營O9血量降至1680/2400（70%），主要來自藍方持有F4中繼點的軌道打擊 | R1→L5/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→N8/evade/support；R5→L7/evade/support｜HQ radar_pulse@I6 |
| 109.8 | [frame-02195.jpg](frames-red/frame-02195.jpg) | 16059ms | accepted | 1.中繼點狀態：陰眼中繼點(F4)由藍方持有；陽眼中繼點(K7)目前為紅方持有，但K7圓環顯示「爭奪中」，有藍方單位進入干擾。2.敵軍位置與兵種：在K6/K7交界處有藍方單位(B2機器狗/近戰單位)爭奪K7，J6有藍方重裝(B1)與無人機(B5)，I6有藍方維修工蜂(B3)支援，共約4隻藍軍集中於中南路進攻K7。3.己方主營血量：目前1500/2400(62.5%，低於70%)，主因是藍方持續持有 | R1→L6/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→O8/evade/support；R5→L6/evade/support｜HQ repair_aura@I6 |
| 130.7 | [frame-02614.jpg](frames-red/frame-02614.jpg) | 13555ms | accepted | 1. 中繼點狀態：陰眼中繼點F4由藍方持有，陽眼中繼點K7目前紅方持有但呈現爭奪中（粉紅虛線圈）。2. 敵軍位置與兵種：在I6至J7一帶出現藍方重裝B1、機器狗B2、維修工蜂B3與無人機B5，正壓向K7意圖搶點；頂部提示區域性暴雨位於J7-N10。3. 己方主營血量為1320/2400，因藍方持有F4持續受軌道打擊扣血，但仍微幅領先藍方主營的1200。4. 本輪目標：守住K7中繼點並清退進犯藍軍， | R1→L6/hold/low_hp；R2→K7/hold/low_hp；R3→L6/evade/support；R4→O8/evade/support；R5→M6/evade/support｜HQ repair_aura@I6 |
| 149.7 | [frame-02993.jpg](frames-red/frame-02993.jpg) | 15216ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)由藍方持有；陽眼中繼點(K7)由紅方持有，但目前圓環顯示爭奪中。2. 敵軍位置與兵種：I6有藍方重裝B1（處於C3-I7靜電風暴內護甲歸零），J6-J7有藍方機器狗B2與無人機B5逼近K7，I5有藍方工蜂B3支援治療。3. 己方主營血量：1140/2400（低於70%），主因是藍方持有F4持續發動軌道打擊（每6秒60傷）。4. 本輪目標：維持主營repair_a | R1→K6/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→O8/evade/support；R5→M6/evade/support｜HQ repair_aura@I6 |
| 169.9 | [frame-03398.jpg](frames-red/frame-03398.jpg) | 19557ms | accepted | 1. 中繼點：陰眼中繼點 F4 由藍方持有；陽眼中繼點 K7 目前為紅方持有但正在爭奪中（圈內有紅方 R2 與藍方 B1、B2 交戰）。2. 敵軍情資：K7 西北側 J6-K7 交界有藍方重裝 B1（約半血）與機器狗 B2（殘血），後方 I5 有藍方工蜂 B3（滿血）正在治療 B1；靜電風暴位於 C3-I7，尚未覆蓋 K6/K7。3. 己方主營：HP 931/2400，落後藍方 1200/2400 | R1→K7/hold/low_hp；R2→K7/hold/low_hp；R3→L7/evade/support；R4→O8/evade/support；R5→L6/skirmish/low_hp｜HQ radar_pulse@I5 |
| 193.7 | [frame-03874.jpg](frames-red/frame-03874.jpg) | 12724ms | accepted | 1.中繼點狀態：藍方持有陰眼中繼點F4，紅方持有陽眼中繼點K7但目前為爭奪中。2.敵軍情資：K7與J6一帶有藍方重裝B1、工蜂B3及B2、B5至少4隻單位集結搶點。3.主營血量：紅方主營降至953/2400（低於70%），主因為藍方持有F4持續軌道打擊（每6秒60傷）。4.本輪目標：主營切repair_aura並留R4工蜂在O8持續修補主營，R1重裝與R2機器狗固守K7拖住並擊殺敵方搶點單位（保住 | R1→K7/hold/low_hp；R2→K7/hold/support；R3→L7/evade/support；R4→O8/evade/support；R5→M6/evade/support｜HQ repair_aura@J6 |
| 211.9 | [frame-04239.jpg](frames-red/frame-04239.jpg) | 16510ms | accepted | 1. 中繼點狀態：陽眼中繼點(K7)由紅方持有，目前圈內顯示「爭奪中」；陰眼中繼點(F4)由藍方持有（目前被濃霧再起 F3-K7 覆蓋）。2. 敵軍位置與兵種：K7 周邊可見 4 隻藍軍，分別為 K6 的 B3(維修工蜂)、L6 的 B1(重裝兵)、L7 的 B2(地面單位) 與 B5(無人機)。3. 己方主營血量：目前 999/2400（領先藍方 600/2400），因藍方持有 F4 中繼點每  | R1→K7/hold/low_hp；R2→K7/hold/support；R3→L7/evade/support；R4→O9/evade/support；R5→M6/evade/support｜HQ repair_aura@K7 |
