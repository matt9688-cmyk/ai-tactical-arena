# 第 1 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | 7PBQCB |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini:gemini-3.5-flash |
| 紅方 | PC2 |
| 戰術提示詞 | 無（只有規則書） |
| 勝方 | blue（時間到｜依存活部隊價值判定 (100 vs 35)） |
| 遊戲時間 / 實際耗時 | 240s / 306.7s |
| 藍方評分 | 71分 [A] 營14/殲14/控13/存3/賞2/勝25 |
| 紅方評分 | 39分 [C] 營14/殲3/控12/存5/賞0/勝5 |
| 回放檔 | `replays/match-2026-11-29T19-18-19-7PBQCB-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 1020 | 1380 | 23 次 / 1380 | 100% | 0 | 0 | 134.4s | 0 |
| 紅方 | 2400 → 1020 | 1380 | 23 次 / 1380 | 100% | 0 | 0 | 138.8s | 4 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 23.6s | 2 | 紅方 |
| 陽眼中繼點（K7） | 藍方 @ 183.3s | 1 | 藍方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2400 | 2400 | 2400 | 2160 | 1920 | 1620 | 1320 | 1020 |
| 紅方主營 | 2400 | 2340 | 2040 | 1740 | 1620 | 1620 | 1620 | 1320 | 1020 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| blue | 18 | 18 | 18 | 0 | 0 | 0 | 0 | 否 | 8565ms | 11795ms | 109661/7791 |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 9228ms | 開局 | 預算100點配置：1重裝(35)+1機器狗(20)+1維修工蜂(15)+2無人機(30)=100點。雙無人機分頭偵察陰陽兩眼中繼點與北橋，機器狗高速佔領F4陰眼中繼點，重裝兵駐守G2砲台提供火力支援，工蜂跟隨維修補給。 | heavy→P1/hold/heavy；dog→P3/advance/support；repair→P1/evade/support；drone→P4/skirmish/nearest；drone→K7/skirmish/nearest｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 4614ms | accepted | 開局展開階段，維持既定陣型：B1重裝佔領北砲台G2，B2機器狗直取陰眼中繼點F4，B3工蜂跟隨B1護航，雙無人機B4、B5分別前往北橋H4與陽眼中繼點K7進行雙向開圖偵察。 | B1→G2/hold/heavy；B2→F4/advance/support；B3→G2/evade/support；B4→H4/skirmish/nearest；B5→K7/skirmish/nearest｜HQ radar_pulse@F4 |
| 4.8 | [frame-00097.jpg](frames-blue/frame-00097.jpg) | 8199ms | accepted | 判讀圖中情報：B2 已在 F4 進行中繼點佔領，敵方 R4/R5 於 J6 區域出現。指示 B1 繼續佔據 G2 砲台坑位，HQ 雷達掃描 K7 陽眼區域，無人機前往 I6/H4 攔截敵方前鋒並壓制敵軍無人機。 | B1→G2/hold/heavy；B2→F4/hold/low_hp；B3→G2/evade/support；B4→H4/skirmish/support；B5→I6/skirmish/low_hp｜HQ radar_pulse@K7 |
| 19.5 | [frame-00390.jpg](frames-blue/frame-00390.jpg) | 8215ms | accepted | 判讀地圖敵情：紅方主力正突擊 G2 砲台區，己方 B4、B5 無人機血量受損。指示 B1 繼續依托 G2 砲台掩體輸出並轉火殘血；B3 工蜂前往 G2 優先為 B1 及空軍補血；B2 機器狗穩固佔領 F4 陰眼中繼點；受損無人機 B4、B5 轉為游擊並拉回 E2/G2 接受治療；主營開啟集火火力支援前線。 | B1→G2/hold/low_hp；B2→F4/hold/low_hp；B3→G2/evade/support；B4→E2/skirmish/nearest；B5→F2/skirmish/low_hp｜HQ focus_fire@K7 |
| 34.1 | [frame-00683.jpg](frames-blue/frame-00683.jpg) | 9064ms | accepted | G2北線交戰激烈，紅方單位聚集於G2/H3區域。B1重裝兵防禦極佳，B3工蜂持續赴前線治療；B2機器狗滿血可由F4前推進至G3配合B1集火敵方殘血前鋒；兩隻受損無人機B4、B5拉在F2游擊輸出並優先收割殘血。主營切換為雷達掃描K7中立中繼點。現處交戰狀態將鎖定10秒。 | B1→G2/hold/low_hp；B2→G3/advance/low_hp；B3→G2/evade/support；B4→F2/skirmish/low_hp；B5→F2/skirmish/low_hp｜HQ radar_pulse@K7 |
| 49.5 | [frame-00989.jpg](frames-blue/frame-00989.jpg) | 10849ms | accepted | 判讀圖中動態：B4與B5無人機殘血刻正於E2由B3工蜂進行治療，令兩機持續退守E2優先恢復；B1重裝在G2擋住北橋敵重裝R1，B2機器狗自陰眼中繼點F4前進至H3壓制敵重裝與切斷北橋通路。靜電風暴位於J4-P8區，我方北線不受影響。雷達維持掃描K7中繼點。 | B1→G2/hold/heavy；B2→H3/advance/heavy；B3→E2/evade/support；B4→E2/evade/low_hp；B5→E2/evade/low_hp｜HQ radar_pulse@K7 |
| 66.2 | [frame-01324.jpg](frames-blue/frame-01324.jpg) | 9828ms | accepted | 北方 G3/H3 區域發生交戰，B1 守住 G2 砲台高地，B2 機器狗從 I4 切入 H3 夾擊敵軍。B4 與 B5 殘血於 E2 接受 B3 工蜂治療，暫維持後方補血姿態。雷達繼續監控 K7 中繼點。 | B1→G2/hold/low_hp；B2→H3/advance/low_hp；B3→F2/evade/support；B4→E2/evade/nearest；B5→E2/evade/nearest｜HQ radar_pulse@K7 |
| 82.2 | [frame-01643.jpg](frames-blue/frame-01643.jpg) | 9258ms | accepted | 北側 B1 在 G2 砲台與紅方重裝交戰，派 B3 工蜂前往 G2 支援修復；B2 機器狗直切南側 K7 陽眼中繼點打擊敵方後排與工蜂干擾佔點；殘血無人機 B4/B5 暫撤至 D4 高地規避；主營雷達持續掃描 K7 揭露濃霧下的敵軍動向。 | B1→G2/hold/heavy；B2→K7/advance/support；B3→G2/evade/support；B4→D4/evade/nearest；B5→D4/evade/nearest｜HQ radar_pulse@K7 |
| 97.6 | [frame-01952.jpg](frames-blue/frame-01952.jpg) | 10483ms | accepted | 判讀圖中敵方重裝位於 H3 處於靜電風暴紫框內（護甲歸零）。己方 B1 位於 G2 砲台具備防禦加成，應立即集火消滅敵方重裝；B2 機器狗持續推進佔領中立的陽眼中繼點 K7；B4/B5 無人機調往 K7 支援開圖與游擊；B3 工蜂留在 G2 為 B1 補血。 | B1→G2/hold/heavy；B2→K7/advance/nearest；B3→G2/evade/support；B4→K7/skirmish/nearest；B5→H3/skirmish/low_hp｜HQ radar_pulse@K7 |
| 114 | [frame-02281.jpg](frames-blue/frame-02281.jpg) | 8455ms | accepted | 判讀天候：靜電風暴正作用於 H3-N7 區域，敵方 G3 處重裝兵呈現紫色發光框（護甲歸零）。B2 機器狗僅剩 132 HP (27.5%) 瀕臨陣亡，必須提高撤退血線回後方補血；B1 重裝兵配合靜電風暴破甲時機對敵方 G3 進行強攻集火；維修工蜂 B3 緊跟 B1 提供持續治療；無人機 B4 繼續前往 K7 中立中繼點開圖佔領，B5 則在 G3 周邊游擊收割殘血。 | B1→G3/advance/heavy；B2→E2/evade/low_hp；B3→G2/evade/support；B4→K7/skirmish/nearest；B5→G3/skirmish/low_hp｜HQ radar_pulse@K7 |
| 128.8 | [frame-02577.jpg](frames-blue/frame-02577.jpg) | 6420ms | accepted | 紅方已佔領陰眼中繼點(F4)並以重裝逼近G3；命令B1於G2據守對射，B3工蜂前往G2持續治療B1，B2殘血機器狗後撤至E2會合補血，B4繼續前往K7中立中繼點開圖，B5於G3游擊干擾敵軍重裝。 | B1→G2/hold/heavy；B2→E2/evade/low_hp；B3→G2/evade/support；B4→K7/skirmish/nearest；B5→G3/skirmish/low_hp｜HQ radar_pulse@F4 |
| 142.1 | [frame-02841.jpg](frames-blue/frame-02841.jpg) | 8422ms | accepted | 全圖沙塵暴剩餘 18 秒有利於近戰突襲。紅方正佔領 F4 陰眼中繼點，且陽眼中繼點 K7 處於中立狀態。指令鎖定即將解除，立即調動 G2 的 B1 重裝與 E3 的 B2 機器狗配合沙塵暴視野壓制強攻 F4 中繼點，工蜂 B3 隨行治療；殘血無人機 B4 拉回 H4 避險，B5 無人機續探 K7 中繼點情報。 | B1→F4/advance/low_hp；B2→F4/advance/low_hp；B3→E3/evade/support；B4→H4/evade/nearest；B5→K7/skirmish/support｜HQ radar_pulse@F4 |
| 156.8 | [frame-03137.jpg](frames-blue/frame-03137.jpg) | 8027ms | accepted | 全圖沙塵暴即將結束。目前陽眼中繼點(K7)為中立狀態，派遣距離最近的B2機器狗搶佔K7；B1重裝兵繼續推進奪取紅方陰眼中繼點(F4)；B3維修工蜂跟進B1提供持續治療；殘血無人機B4、B5拉回安全區保命。 | B1→F4/advance/low_hp；B2→K7/advance/nearest；B3→I5/evade/support；B4→B2/evade/support；B5→B2/evade/nearest｜HQ focus_fire@K7 |
| 171.3 | [frame-03426.jpg](frames-blue/frame-03426.jpg) | 9961ms | accepted | 敵方持有 F4 陰眼中繼點且剛觸發濃霧再起；己方 B1 重裝在 K7 陽眼狀態良好，但 B2 機器狗大殘血需回撤 HQ 補血。指示 B1 固守 K7 確保陽眼打擊，B3 工蜂前往 K7 為 B1 提供續航，B2 與半血無人機 B5 回撤 B2 主營維修，B4 無人機前往 F4 進行偵察開圖，主營切換雷達掃描 F4。 | B1→K7/hold/low_hp；B2→B2/evade/nearest；B3→K7/evade/support；B4→F4/skirmish/support；B5→B2/evade/nearest｜HQ radar_pulse@F4 |
| 187.3 | [frame-03747.jpg](frames-blue/frame-03747.jpg) | 8085ms | accepted | 殘局約50秒，雙方主營血量相當(1500 vs 1560)。B1持續固守K7陽眼中繼點提供軌道打擊；B3維修工蜂轉向B2主營區，為殘血回撤的B2機器狗與B5無人機治療，維護場上單位總價值；B4維持F4陰眼點偵察。 | B1→K7/hold/low_hp；B2→B2/evade/nearest；B3→B2/evade/support；B4→F4/skirmish/low_hp；B5→B2/evade/nearest｜HQ radar_pulse@K7 |
| 194.9 | [frame-03898.jpg](frames-blue/frame-03898.jpg) | 7622ms | accepted | 戰局剩餘約 45 秒，藍方主營 1440 落後紅方 1500。需鞏固陽眼 K7 並進攻陰眼 F4。B1 繼續固守 K7 中繼點；B2 在 E2 接受 B3 工蜂治療；B4 與 B5 無人機前往 F4 奪取陰眼控制權；雷達掃描轉至 F4。 | B1→K7/hold/nearest；B2→E2/hold/low_hp；B3→E2/evade/support；B4→F4/skirmish/low_hp；B5→F4/advance/support｜HQ radar_pulse@F4 |
| 202.1 | [frame-04042.jpg](frames-blue/frame-04042.jpg) | 9591ms | accepted | 戰局僅剩 38 秒，主營血量持平。B1 穩守 K7 陽眼中繼點持續射擊敵營；無人機無法佔領中繼點，故派 B2 機器狗配合 B3 工蜂推進至 F4 爭奪陰眼中繼點；B4、B5 無人機於 F4 周邊游擊牽制。 | B1→K7/hold/hq；B2→F4/advance/low_hp；B3→F4/evade/support；B4→F4/skirmish/support；B5→F4/skirmish/nearest｜HQ radar_pulse@F4 |
| 217.8 | [frame-04357.jpg](frames-blue/frame-04357.jpg) | 11795ms | accepted | 戰局剩餘 22 秒，紅方主營 HP 1260 高於藍方 1200。B1 重裝兵位於 K7 距離紅方主營 O9 僅兩格且在射程內，立即切換為強攻姿態直取敵主營 O9，並將撤退血線降至 0% 進行最後總攻；其餘單位強攻 F4 爭奪中繼點。 | B1→O9/advance/hq；B2→F4/advance/low_hp；B3→F4/evade/support；B4→F4/skirmish/low_hp；B5→F4/skirmish/low_hp｜HQ focus_fire@F4 |
| 235.3 | [frame-04707.jpg](frames-blue/frame-04707.jpg) | 5278ms | accepted | 戰鬥僅剩 4.7 秒，藍方主營血量 1020 略低於紅方 1080。依據勝負規則，時間結束將按主營血量判定勝負。必須集結所有可用火力（B1、B2、B4、B5）全力強攻紅方主營 O9 爭取翻盤！ | B1→O9/advance/hq；B2→O9/advance/hq；B3→K7/evade/support；B4→O9/advance/hq；B5→O9/advance/hq｜HQ focus_fire@O9 |
