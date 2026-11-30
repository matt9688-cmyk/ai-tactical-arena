# 第 2 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | L3QKB4 |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini-4-hydrogen-medium |
| 紅方 | PC2 |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | blue（時間到｜依主營剩餘血量判定 (1302 vs 660)） |
| 遊戲時間 / 實際耗時 | 240s / 311.6s |
| 藍方評分 | 74分 [A] 營18/殲11/控14/存4/賞2/勝25 |
| 紅方評分 | 35分 [C] 營11/殲4/控13/存2/賞0/勝5 |
| 回放檔 | `replays/match-2026-11-30T04-37-01-L3QKB4-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 1302 | 1098 | 18 次 / 1080 | 98% | 18 | 0 | 169.5s | 1 |
| 紅方 | 2400 → 660 | 1740 | 29 次 / 1740 | 100% | 0 | 0 | 101.5s | 3 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 3 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 195.2s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2340 | 1860 | 1302 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 780 | 780 | 660 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 思考強度 | 輸入 / 快取 / 輸出 / 思考 token | 估算費用 |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|---|---:|
| blue | 13 | 13 | 13 | 0 | 0 | 0 | 0 | 否 | 13308ms | 19624ms | medium | 93827 / 0 / 7457 / 22586 | US$0.366 |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 14361ms | 開局 | 1.目前陰眼中繼點(F4)與陽眼中繼點(K7)皆為中立無人佔領。2.開局迷霧中尚未發現敵軍。3.己方主營血量2400/2400滿血無損。4.本輪主要目標為集中重裝、機器狗與工蜂搶佔並固守F4陰眼中繼點（工蜂駐守E4掩體支援治療），同時派出雙無人機分別往P4(H4北橋)與P2(E7南砲台)開圖偵察敵情，主營開啟雷達掃描F4周邊。 | heavy→P3/hold/heavy；dog→P3/advance/support；repair→P6/evade/support；drone→P4/skirmish/support；drone→P2/skirmish/support｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 8834ms | accepted | 1. 陰眼中繼點(F4)與陽眼中繼點(K7)目前皆為中立，圓環無佔領進度弧。2. 圖上目前未見任何敵軍單位。3. 己方主營血量為 2400 滿血，開局無損失。4. 本輪主要目標：派 B1 重裝與 B2 機器狗前往 F4 搶佔並固守陰眼中繼點，B3 工蜂至 E4 掩體支援，B4、B5 無人機分別偵察 H4 北橋與 E7 南砲台開圖，同時將雷達改掃 K7 陽眼中繼點以掌握敵方開局動向。 | B1→F4/hold/nearest；B2→F4/advance/low_hp；B3→E4/evade/support；B4→H4/skirmish/support；B5→E7/skirmish/support｜HQ radar_pulse@K7 |
| 15.2 | [frame-00304.jpg](frames-blue/frame-00304.jpg) | 11659ms | accepted | 1. 中繼點狀態：陰眼中繼點F4目前由藍方持有（藍圈）；陽眼中繼點K7目前為中立，但已有紅色進度弧，紅方正試圖佔領K7。 2. 敵軍位置與兵種：北路G4-H4附近有紅方R4、R5與我方交戰，I5有紅方機器狗R2與維修工蜂R3支援；南路K6-L6有紅方重裝R1正在佔領K7。 3. 主營血量：藍方主營2400/2400未下降，目前未受攻擊。 4. 本輪目標：集中B1、B2、B3在F4固守並集火擊退北路 | B1→F4/hold/low_hp；B2→F4/advance/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 32.6 | [frame-00652.jpg](frames-blue/frame-00652.jpg) | 12837ms | accepted | 1. 陰眼中繼點F4目前由藍方持有且正發射軌道光束，陽眼中繼點K7為中立尚未見敵方佔領。2. 敵方R4、R5(無人機)在H4北橋附近，R2(狗)與R3(工蜂)在I4-I5推進，R1(重裝)在K5且處於靜電風暴G3-M7內護甲歸零。3. 己方主營HP 2400/2400未受損。4. 因此本輪主要目標為讓B1重裝穩守靜電風暴外緣的F4中繼點，召回B2機器狗至F4協防避免在靜電風暴內孤軍深入，B3工蜂於 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 51 | [frame-01019.jpg](frames-blue/frame-01019.jpg) | 10168ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為藍方持有，但因紅軍進入圓環而顯示「爭奪中」，藍方持續對紅方主營發射軌道光束；陽眼中繼點(K7)為中立。2. 敵軍情資：F3/F4有紅方機器狗R2正在爭奪F4，G5有紅方無人機R4與維修工蜂R3，北太極橋H4/H5一帶有紅方部隊(R5等)壓進；目前G3-M7有靜電風暴（護甲歸零）。3. 己方主營血量：維持2400/2400未下降，因我方持有F4且敵軍未逼近主 | B1→F4/hold/low_hp；B2→E4/skirmish/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 67.2 | [frame-01343.jpg](frames-blue/frame-01343.jpg) | 9944ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為藍方持有，圈內顯示爭奪中；陽眼中繼點(K7)目前為中立(雷達監控中，圈內暫無可見敵軍)。2. 敵軍位置與兵種：F4東北側有紅方機器狗R2(殘血)正在近戰；G5有紅方維修工蜂R3；G6(區域性暴雨F6-J9內)有紅方重裝R1正受暴雨減速與腐蝕扣血。3. 己方主營血量維持2400滿血未下降。4. 本輪目標：B1重裝穩守F4中繼點並集火殘血R2，B2機器狗於F4 | B1→F4/hold/low_hp；B2→F4/skirmish/low_hp；B3→E4/evade/support；B4→E4/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 83.2 | [frame-01663.jpg](frames-blue/frame-01663.jpg) | 13317ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為藍方持有但處於爭奪中（敵方單位干擾圓環）；陽眼中繼點(K7)為中立無人佔領。2. 敵軍情資：F4周邊見紅方3個單位，分別為E5重裝(R1)、G4殘血機器狗(R2)及G5維修工蜂(R3)，其餘敵軍未現蹤。3. 己方主營血量：2400/2400未下降，因我方持有F4且未受軌道打擊或直接攻擊。4. 本輪目標：讓B1重裝固守F4並集火殘血敵軍（優先擊殺G4機器狗R | B1→F4/hold/low_hp；B2→F4/skirmish/low_hp；B3→E4/evade/support；B4→E3/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 101.9 | [frame-02038.jpg](frames-blue/frame-02038.jpg) | 12840ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前由藍方持有，但敵軍逼近中繼點正在爭奪；陽眼中繼點(K7)維持中立。2. 敵軍位置與兵種：F4周圍發現3隻紅軍，包括D4/E4附近的重裝兵R1、G4的機器狗R2以及F5的維修工蜂。3. 主營血量：己方主營HP 2400/2400無損，紅方主營因我方持有F4持續受到軌道打擊降至1800。4. 本輪目標：集中B1重裝與B2機器狗守住F4並優先擊殺敵方工蜂與殘血單位 | B1→F4/hold/low_hp；B2→F4/advance/support；B3→E4/evade/support；B4→E3/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 120.3 | [frame-02405.jpg](frames-blue/frame-02405.jpg) | 11315ms | accepted | 1.中繼點狀態：陰眼中繼點(F4)目前為藍方持有，圈內因敵我交火處於爭奪狀態，藍方持續獲得軌道打擊優勢；陽眼中繼點(K7)目前中立，雷達掃描範圍內暫無敵軍。2.敵軍情資：F4周邊發現紅方R1重裝兵位於E4高地邊緣、R2機器狗位於F4/G4交界、R3維修工蜂位於F5治療友軍；北部K1-O4有區域性暴雨。3.己方主營血量維持2400/2400滿血，無受損。4.本輪目標：B1重裝繼續死守F4阻止紅方奪點 | B1→F4/hold/low_hp；B2→F4/advance/support；B4→E3/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 137.4 | [frame-02748.jpg](frames-blue/frame-02748.jpg) | 15452ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為藍方持有，但圈內顯示爭奪中；陽眼中繼點(K7)為中立且無人佔領。2. 敵軍情資：F4周邊發現3隻紅方單位，分別為E4的重裝兵(R1)、F4圈內的機器狗(R2)與F5的維修工蜂(R3)；K7未見敵軍。3. 主營血量：己方主營維持滿血2400/2400，未受任何傷害，紅方主營則因我方持有F4已降至1200/2400。4. 本輪目標：雖然F4處於剩14秒的暴雨區 | B1→F4/hold/low_hp；B2→F4/advance/support；B4→E3/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 157.8 | [frame-03157.jpg](frames-blue/frame-03157.jpg) | 13607ms | accepted | 1. 中繼點狀態：陰眼中繼點 F4 目前由藍方持有，但圖上顯示爭奪中（藍方 B1 在圈內，紅方 R1/R2/R3 在邊緣與圈內）；陽眼中繼點 K7 為中立且雷達圈內無敵軍。2. 敵軍情資：F4 周邊可見 3 隻紅軍，分別為 E4 殘血重裝 R1、G4 機器狗 R2 及 F5 維修工蜂 R3。3. 主營狀態：藍方主營 2400/2400 滿血未下降（我方控住 F4 且紅方未佔領 K7，反觀紅方主營已 | B1→D3/evade/low_hp；B2→F4/advance/low_hp；B4→E3/evade/support；B5→E7/evade/support｜HQ radar_pulse@K7 |
| 176.8 | [frame-03537.jpg](frames-blue/frame-03537.jpg) | 19624ms | accepted | 1. 中繼點狀態：陰眼中繼點 F4 目前為紅方持有（粉紅圓環、無佔領進度弧），陽眼中繼點 K7 為中立。2. 敵軍情資：D3 有紅方機器狗 R2 與我方 B2 交戰，D4 有紅方重裝兵 R3，F4 附近亦有紅軍駐守；全圖沙塵暴剩 8 秒。3. 主營血量：己方主營 2340/2400（下降 60），主因為紅方 F4 中繼點軌道打擊；目前我方仍領先紅方主營（1200）達 1140 血，比賽僅剩約 63 | B1→B2/hold/low_hp；B2→C2/skirmish/low_hp；B4→C2/evade/support；B5→H7/evade/support｜HQ repair_aura@K7 |
| 200.7 | [frame-04014.jpg](frames-blue/frame-04014.jpg) | 18815ms | accepted | 1. 陰眼中繼點(F4)與陽眼中繼點(K7)目前皆為紅方持有（圓環呈紅色且無藍方佔領進度弧），F4正持續對藍方主營發射軌道光束。2. 圖上目前可見1隻紅方重裝兵(R1)位於D4附近，其餘敵軍位於迷霧中。3. 己方主營血量為2040（紅方1200），持續受到紅方雙中繼點軌道打擊扣血（每6秒共120點），若不奪回中繼點，剩餘40秒將被扣約720-840血導致領先優勢歸零甚至被逆轉。4. 本輪主要目標： | B1→B2/hold/nearest；B2→F4/hold/nearest；B4→F4/skirmish/heavy；B5→G5/skirmish/nearest｜HQ repair_aura@F4 |
| 223.9 | [frame-04478.jpg](frames-blue/frame-04478.jpg) | 14598ms | accepted | 1. 中繼點狀態：F4(陰眼)與K7(陽眼)目前皆為紅方持有，但己方B2機器狗正在F4圈內佔領中(進度弧約15%)且圈內無敵軍干擾。2. 敵軍情資：圖上可見兩名敵軍，分別是D4高地的殘血重裝R1，以及G5/G6河道的殘血維修工蜂R3。3. 主營血量：己方主營目前1620/2400(低於70%)，因紅方同時持有雙中繼點持續進行軌道打擊與R1逼近威脅，主營領先紅方(1200)共420血，時間僅剩約16 | B1→B2/hold/heavy；B2→F4/hold/nearest；B4→D3/skirmish/heavy；B5→G5/skirmish/support｜HQ repair_aura@F4 |
