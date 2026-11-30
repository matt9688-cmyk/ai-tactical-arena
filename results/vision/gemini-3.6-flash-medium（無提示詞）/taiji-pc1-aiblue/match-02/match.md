# 第 2 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | 68CXHE |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini:gemini-3.5-flash |
| 紅方 | PC1 |
| 戰術提示詞 | 無（只有規則書） |
| 勝方 | red（紅方摧毀藍方主營） |
| 遊戲時間 / 實際耗時 | 162.2s / 209.2s |
| 藍方評分 | 24分 [D] 營5/殲3/控7/存4/賞0/勝5 |
| 紅方評分 | 80分 [S] 營25/殲12/控13/存5/賞0/勝25 |
| 回放檔 | `replays/match-2026-11-29T18-58-48-68CXHE-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、3244 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 48.8s | 3 |
| 紅方 | 2400 → 1920 | 480 | 8 次 / 480 | 100% | 0 | 0 | 233.2s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 28.2s | 2 | 紅方 |
| 陽眼中繼點（K7） | 紅方 @ 14.3s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 162 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1440 | 840 | 300 | 0 |
| 紅方主營 | 2400 | 2340 | 2040 | 1920 | 1920 | 1920 | 1920 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| blue | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 否 | 11124ms | 14897ms | 63121/3932 |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 8216ms | 開局 | 太極雙環地形預算100點配置：派重裝兵帶工蜂駐守G2北砲台，機器狗快速搶佔F4陰眼中繼點，雙無人機分別往F4與I7進行大範圍開圖偵察與拉扯，總造價恰好100點。 | heavy→P1/hold/heavy；dog→P3/advance/low_hp；repair→P1/evade/support；drone→P3/skirmish/nearest；drone→I7/skirmish/nearest｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 9370ms | accepted | 開局對局剛開始，保持 B2 機器狗搶佔 F4 陰眼中繼點，B1 重裝與 B3 工蜂佔領 G2 北砲台坑位構築防線；B4 無人機巡邏 H4 北橋，B5 無人機持續深入偵察 K7 陽眼中繼點；主營雷達切換至 K7 掃描紅方動向。 | B1→G2/hold/heavy；B2→F4/advance/low_hp；B3→G2/evade/support；B4→H4/skirmish/nearest；B5→K7/skirmish/nearest｜HQ radar_pulse@K7 |
| 15.7 | [frame-00314.jpg](frames-blue/frame-00314.jpg) | 9175ms | accepted | 敵方已佔領陽眼中繼點K7對我方主營施加打擊。B1重裝與B3工蜂滯留後方G2太久，需立即推進至F4陰眼中繼點協助B2機甲狗狗穩固佔領，並對H6/I6敵方主力展開防禦與反擊；無人機B4、B5集中游擊壓制殘血敵機。 | B1→F4/advance/low_hp；B2→F4/hold/nearest；B3→F4/evade/support；B4→H6/skirmish/low_hp；B5→H6/skirmish/support｜HQ radar_pulse@K7 |
| 31.1 | [frame-00622.jpg](frames-blue/frame-00622.jpg) | 9120ms | accepted | 全圖沙塵暴下視野與射程受限。殘血B5無人機(39HP)提高撤退線並撤回主營B2補血；殘血B2機器狗(102HP)改為規避姿勢保全性命；滿血B1重裝兵推進至I5切入前線集火敵軍；B3工蜂前往F4持續支援；B4無人機在H5游擊收割殘血。 | B1→I5/advance/nearest；B2→F4/evade/nearest；B3→F4/evade/support；B4→H5/skirmish/low_hp；B5→B2/evade/support｜HQ radar_pulse@K7 |
| 46.5 | [frame-00929.jpg](frames-blue/frame-00929.jpg) | 12440ms | accepted | 全圖沙塵暴即將結束，遠程射程將恢復。紅方主力（重裝、機器狗與工蜂）集中於 I5-J6 區域。藍方 B1 重裝正於 H4 橋頭交戰，需調派 B3 工蜂前往 H4 進行即時治療續航；B1 姿態轉為游擊拉打並優先集火敵方後勤工蜂；殘血的 B2 機器狗與 B4、B5 無人機撤至 F4 陰眼中繼點鞏固陣地並接受治療。 | B1→H4/skirmish/support；B2→F4/evade/nearest；B3→H4/evade/support；B4→F4/skirmish/low_hp；B5→F4/evade/support｜HQ radar_pulse@K7 |
| 64.5 | [frame-01290.jpg](frames-blue/frame-01290.jpg) | 11823ms | accepted | 暴雨覆蓋中路E5-I8，敵方重裝R1正進犯H4北太極橋頭。指揮B1重裝推進至H4交戰並優先封鎖敵重裝，B3工蜂跟進維修；B2機器狗與B4/B5無人機維持F4陰眼中繼點控制，遊走集火敵方殘血及後勤單位。 | B1→H4/advance/heavy；B2→F4/skirmish/low_hp；B3→H4/evade/support；B4→F4/skirmish/low_hp；B5→H4/skirmish/support｜HQ radar_pulse@H4 |
| 82 | [frame-01641.jpg](frames-blue/frame-01641.jpg) | 11333ms | accepted | 判讀敵軍主力集結於 F4 陰眼中繼點，B2 機器狗殘血 (152 HP) 需撤回 G2 砲台格接受 B3 工蜂治療；B1 重裝兵推進至 F4 爭奪中繼點並優先集火敵方殘血單位，雷達掃描重置於 F4。 | B1→F4/advance/low_hp；B2→G2/evade/nearest；B3→G2/evade/support｜HQ radar_pulse@F4 |
| 99.2 | [frame-01984.jpg](frames-blue/frame-01984.jpg) | 8706ms | accepted | 辨識到天候『區域性暴雨』覆蓋 E4-I7 區域（剩17秒），敵方主力（重裝與工蜂）集中在 F4/E4 陰眼中繼點附近。己方 B1(重裝) 在 G2 砲台位，應利用砲台減傷加成固守；B2(機器狗) 殘血 113HP 需撤回 B2 主營防區接受治療；B3(工蜂) 前往 G2 為 B1 重裝推進補血。主營切換為 focus_fire 提高防禦與支援火力。 | B1→G2/hold/low_hp；B2→B2/evade/nearest；B3→G2/evade/support｜HQ focus_fire@F4 |
| 114.2 | [frame-02284.jpg](frames-blue/frame-02284.jpg) | 14332ms | accepted | 藍方主營受紅方雙中繼點打擊血量降至960。B1重裝持續據守G2砲台格享地形加成並壓制F4敵軍，B3工蜂前往G2貼身修復重裝，殘血B2撤回B2主營防區補血，主營開啟砲台集火模式鎖定F4。 | B1→G2/hold/low_hp；B2→B2/evade/nearest；B3→G2/evade/support｜HQ focus_fire@F4 |
| 133.8 | [frame-02675.jpg](frames-blue/frame-02675.jpg) | 14897ms | accepted | 戰局極度危急（主營僅剩 600 HP 且全圖沙塵暴中）。敵方 R1、R4、R5 已經逼近 F3/E3 前線威脅 B2 主營。B1 重裝必須在 E3/G2 防線死守迎擊敵方殘血單位，撤退血線降至 15% 拼死一搏；B3 工蜂維持後方修復 B1；主營維持防衛集火鎖定 F3 敵軍。 | B1→E3/hold/low_hp；B3→E3/evade/support｜HQ focus_fire@F3 |
| 153.8 | [frame-03076.jpg](frames-blue/frame-03076.jpg) | 10044ms | accepted | 己方主營極度殘血（240/2400），敵方多名單位已逼近至 E3/F3 區域。B3工蜂僅剩 73 HP 需退回 B2 主營區進行維修與自我保護；B1重裝留在 E3 堅守並集火殘血敵軍，HQ維持防衛集火模式以最大化砲台輸出。 | B1→E3/hold/low_hp；B3→B2/evade/support｜HQ focus_fire@F4 |
