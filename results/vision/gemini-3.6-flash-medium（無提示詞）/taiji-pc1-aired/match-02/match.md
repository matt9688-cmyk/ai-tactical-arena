# 第 2 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | LV7R76 |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | PC1 |
| 紅方 | gemini:gemini-3.5-flash |
| 戰術提示詞 | 無（只有規則書） |
| 勝方 | blue（藍方摧毀紅方主營） |
| 遊戲時間 / 實際耗時 | 161.4s / 207.8s |
| 藍方評分 | 72分 [A] 營25/殲5/控12/存5/賞0/勝25 |
| 紅方評分 | 21分 [D] 營4/殲2/控6/存4/賞0/勝5 |
| 回放檔 | `replays/match-2026-11-29T19-09-40-LV7R76-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、3229 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 2040 | 360 | 6 次 / 360 | 100% | 0 | 0 | 232.9s | 0 |
| 紅方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 33.4s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 42.9s | 2 | 藍方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 161 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2400 | 2220 | 2040 | 2040 | 2040 | 2040 |
| 紅方主營 | 2400 | 2220 | 1920 | 1440 | 840 | 240 | 0 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| red | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 否 | 9847ms | 11456ms | 63423/4264 |

## 紅方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-red/prematch.jpg) | 7856ms | 開局 | 太極雙環地圖預算100點：配置1重裝兵守備南砲台(P1=J9)、1機器狗搶佔陽眼中繼點(P3=K7)、1工蜂隨行維修，以及2架無人機分別前瞻陰眼中繼點(F4)與北橋(H4)開圖偵察。總造價35+20+15+15+15=100點。 | heavy→P1/hold/heavy；dog→P3/advance/support；repair→P1/evade/support；drone→F4/skirmish/nearest；drone→H4/skirmish/nearest｜HQ radar_pulse@K7 |
| 0.1 | [frame-00002.jpg](frames-red/frame-00002.jpg) | 9006ms | accepted | 開局階段：調整雷達掃描至敵方關鍵中繼點 F4 獲取視野。R2 機器狗前往佔領己方陽眼中繼點 K7，R1 重裝與 R3 工蜂進駐南砲台 J9 固守防線，R4、R5 無人機分別向 F4 及 H4 進行雙路開圖探查敵情。 | R1→J9/hold/heavy；R2→K7/advance/low_hp；R3→J9/evade/support；R4→F4/skirmish/nearest；R5→H4/skirmish/nearest｜HQ radar_pulse@F4 |
| 15.3 | [frame-00307.jpg](frames-red/frame-00307.jpg) | 8955ms | accepted | 藍方已佔領陰眼中繼點 F4 並在北橋部署主力；陽眼中繼點 K7 仍為中立。應立即調動 R1 重裝兵壓前至 I7/K7，R2 機器狗與 R3 工蜂前往 K7 搶佔中繼點並進行戰地維修，無人機群持續壓制與偵察。 | R1→I7/advance/heavy；R2→K7/advance/support；R3→K7/evade/support；R4→K7/skirmish/nearest；R5→F4/skirmish/low_hp｜HQ radar_pulse@F4 |
| 30.6 | [frame-00611.jpg](frames-red/frame-00611.jpg) | 11175ms | accepted | 靜電風暴涵蓋中路I7區，重裝護甲歸零需固守；R2機器狗HP76極殘血於K7佔點，工蜂R3加速前往救援補血；R5無人機殘血回撤 | R1→I7/hold/low_hp；R2→K7/evade/support；R3→K7/evade/support；R4→K7/skirmish/low_hp；R5→L9/evade/nearest｜HQ radar_pulse@H5 |
| 47.5 | [frame-00951.jpg](frames-red/frame-00951.jpg) | 10593ms | accepted | 靜電風暴剩餘 2 秒，R1 重裝血量偏低且遭敵方集中集火。將 R1 稍微後撤至 K7 陽眼中繼點與 R3 會合接受維修，R3 前進至 K7 進行急救補血，R2 與 R4 於 I7/K7 交界游擊牽制敵軍殘血單位，主營切換為 focus_fire 加速清敵。 | R1→K7/hold/low_hp；R2→I7/skirmish/low_hp；R3→K7/evade/support；R4→I7/skirmish/low_hp；R5→K7/evade/nearest｜HQ focus_fire@I6 |
| 64.1 | [frame-01282.jpg](frames-red/frame-01282.jpg) | 7109ms | accepted | 全圖沙塵暴中敵軍視野與射程受限。己方 R1 重裝與 R2 機器狗血量偏低，指令工蜂 R3 在 K7 陽眼進行維修補血；R1 於 K7 掩體固守反擊，R2 與無人機群於 I7/K7 周邊游擊收割敵方殘血。 | R1→K7/hold/low_hp；R2→I7/skirmish/low_hp；R3→K7/evade/support；R4→I7/skirmish/low_hp；R5→K7/skirmish/support｜HQ focus_fire@I7 |
| 77.8 | [frame-01557.jpg](frames-red/frame-01557.jpg) | 10450ms | accepted | 判讀天候為沙塵暴且敵軍於K7集結壓制。我方R1、R2及雙無人機皆處於極低殘血狀態，在L8/L9交戰極易被全殲。決策全軍向後撤退至J9/K9防線與主營氣場範圍內，主營切換為repair_aura進行群體急救恢復戰力。 | R1→K9/hold/low_hp；R2→J9/skirmish/low_hp；R3→K9/evade/support；R4→L9/evade/nearest；R5→L9/evade/nearest｜HQ repair_aura@K7 |
| 94.3 | [frame-01886.jpg](frames-red/frame-01886.jpg) | 10951ms | accepted | 區域性暴雨涵蓋L8區且我方主力殘血，全軍立即撤回O9主營 repair_aura 氣場內快速補血，避開暴雨腐蝕與敵軍集火 | R1→O9/evade/nearest；R2→O9/evade/nearest；R3→O9/evade/support；R4→O9/evade/nearest；R5→O9/evade/nearest｜HQ repair_aura@K7 |
| 111.2 | [frame-02223.jpg](frames-red/frame-02223.jpg) | 9190ms | accepted | 敵軍主力壓境且雙中繼點持續轟炸紅方主營，己方多數單位極度殘血並處於暴雨區。主營維持 repair_aura 光環，全軍縮回主營 O9 範圍內快速補血保命，避免被敵軍團滅。 | R1→O9/evade/nearest；R2→O9/evade/nearest；R3→O9/evade/support；R4→O9/evade/nearest；R5→O9/evade/nearest｜HQ repair_aura@O9 |
| 126.5 | [frame-02531.jpg](frames-red/frame-02531.jpg) | 11456ms | accepted | 紅方主營僅剩720HP且遭受陽眼中繼點(K7)敵軍逼近，己方R1、R2、R4、R5皆處於殘血極危狀態。天候暴雨限制移動，首要任務是全軍退守主營O9，利用主營repair_aura與滿血工蜂R3快速拉回主力血條，防止主營被破。 | R1→O9/hold/nearest；R2→O9/hold/low_hp；R3→O9/evade/support；R4→O9/skirmish/nearest；R5→O9/skirmish/nearest｜HQ repair_aura@K7 |
| 143.8 | [frame-02876.jpg](frames-red/frame-02876.jpg) | 9585ms | accepted | 敵軍主力已逼近我方主營O9門口且主營血量僅剩360HP，情況極度危急。將主營模式切換為 focus_fire 以發揮防禦砲台最大輸出，全軍撤退血線設為0%進行生死決戰；R3工蜂留在O9持續為單位與主營補血，R1/R2/R4/R5全力集火殘血敵軍（low_hp）優先減員。 | R1→L8/hold/low_hp；R2→L8/advance/low_hp；R3→O9/evade/support；R4→O9/skirmish/low_hp；R5→L8/skirmish/low_hp｜HQ focus_fire@K7 |
