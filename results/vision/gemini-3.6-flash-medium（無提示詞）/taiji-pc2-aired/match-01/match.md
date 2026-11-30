# 第 1 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | KVBCL2 |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | PC2 |
| 紅方 | gemini:gemini-3.5-flash |
| 戰術提示詞 | 無（只有規則書） |
| 勝方 | blue（藍方摧毀紅方主營） |
| 遊戲時間 / 實際耗時 | 169.2s / 214.9s |
| 藍方評分 | 74分 [A] 營25/殲6/控13/存5/賞0/勝25 |
| 紅方評分 | 23分 [D] 營3/殲6/控5/存4/賞0/勝5 |
| 回放檔 | `replays/match-2026-11-29T19-32-06-KVBCL2-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、3383 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 2160 | 240 | 4 次 / 240 | 100% | 0 | 0 | 231.4s | 1 |
| 紅方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 19.4s | 1 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 59.8s | 1 | 藍方 |
| 陽眼中繼點（K7） | 藍方 @ 27.8s | 2 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 169 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2160 |
| 紅方主營 | 2400 | 2340 | 2040 | 1440 | 840 | 240 | 0 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| red | 12 | 12 | 12 | 0 | 0 | 0 | 0 | 否 | 8948ms | 11778ms | 74712/4710 |

## 紅方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-red/prematch.jpg) | 5132ms | 開局 | 紅方太極地圖開局：配置 1 重裝 1 狗 1 工蜂 2 無人機（總花費 100 點）。重裝守南砲台 P1，機器狗快速佔領陽眼中繼點 P3，工蜂隨後提供持續修復，雙無人機前往前線 F4 展開全圖偵察與視野揭露。 | heavy→P1/hold/heavy；dog→P3/advance/support；repair→P1/evade/support；drone→F4/skirmish/support；drone→F4/skirmish/support｜HQ radar_pulse@K7 |
| 0.1 | [frame-00002.jpg](frames-red/frame-00002.jpg) | 9919ms | accepted | 開局開圖偵察與佔點佈署：雙無人機分頭開圖（R4前往陰眼中繼點F4、R5前往南橋I7監視敵軍進逼），機器狗R2急速前往陽眼中繼點K7進行首波搶佔，重裝R1進駐砲台坑位J9建立火力據點，工蜂R3跟隨重裝提供後勤維修；主營雷達網格調整掃描南橋I7以掌握中路隘口動態。 | R1→J9/hold/heavy；R2→K7/advance/support；R3→J9/evade/support；R4→F4/skirmish/nearest；R5→I7/skirmish/support｜HQ radar_pulse@I7 |
| 16.1 | [frame-00322.jpg](frames-red/frame-00322.jpg) | 11778ms | accepted | 敵方 B1 重裝與 B3 工蜂正越過北橋 H4 逼近中路，己方 R5 無人機極度殘血（54 HP）需立即徹回後方維修；R1 重裝兵從 J9 前移至南橋頭 I7 建立防線並優先點殺敵方 B3 輔助；R2 機器狗繼續鎖定陽眼中繼點 K7 完成佔領；R3 工蜂跟進至 I8 為前線提供持續治療。 | R1→I7/advance/support；R2→K7/advance/support；R3→I8/evade/support；R4→H4/skirmish/support；R5→O9/evade/nearest｜HQ radar_pulse@H4 |
| 33.6 | [frame-00672.jpg](frames-red/frame-00672.jpg) | 8671ms | accepted | 全圖沙塵暴剩餘16秒利於近戰。R2機器狗嚴重殘血需提高撤退血線拉回主營；R1滿血重裝向前推進至J6協助壓制敵方B2；R3維修工蜂跟進至J7為重裝補血；R4無人機拉至高地後方進行游擊與撿漏。 | R1→J6/advance/nearest；R2→O9/evade/nearest；R3→J7/evade/support；R4→L8/skirmish/low_hp｜HQ radar_pulse@K7 |
| 48.6 | [frame-00972.jpg](frames-red/frame-00972.jpg) | 8909ms | accepted | 沙塵暴即將結束，藍方正佔領陽眼中繼點(K7)。R1重裝狀態良好應立即直撲K7奪回中繼點；R3工蜂跟進為R1持續治療；R2與R4殘血單位撤回O9主營接受補血。 | R1→K7/advance/low_hp；R2→O9/evade/nearest；R3→K7/evade/support；R4→O9/evade/support｜HQ focus_fire@K7 |
| 63.8 | [frame-01275.jpg](frames-red/frame-01275.jpg) | 5405ms | accepted | 靜電風暴涵蓋F5-L9，敵方重裝B1護甲歸零。指令R1重裝推進至K7陽眼中繼點集火敵方重裝；R3工蜂隨行支援維修；R2殘血機器狗回撤主營補血；R4無人機前往H4偵察北太極橋。 | R1→K7/advance/heavy；R2→O9/evade/nearest；R3→K7/evade/support；R4→H4/skirmish/nearest｜HQ focus_fire@K7 |
| 76.1 | [frame-01522.jpg](frames-red/frame-01522.jpg) | 11308ms | accepted | 靜電風暴影響下護甲歸零，且藍方佔領陽眼中繼點(K7)造成主營持續受創。命令重裝R1與機器狗R2全力強攻K7奪回控制權，工蜂R3隨行修復R1，殘血無人機R4往陰眼F4進行游擊偵察。 | R1→K7/advance/low_hp；R2→K7/advance/low_hp；R3→K7/evade/support；R4→F4/skirmish/nearest｜HQ focus_fire@K7 |
| 93.2 | [frame-01864.jpg](frames-red/frame-01864.jpg) | 6155ms | accepted | 藍方目前雙佔中繼點致己方主營失血至 1380。陽眼中繼點 (K7) 正處於激烈爭奪中，敵方 B1/B2 壓迫中路。R1 與 R2 需配合前來的工蜂 R3 奪回 K7，集火敵方殘血；殘血無人機 R4 應撤回後方避免陣亡。 | R1→K7/advance/low_hp；R2→K7/skirmish/low_hp；R3→K7/evade/support；R4→L9/evade/nearest｜HQ focus_fire@K7 |
| 106.2 | [frame-02123.jpg](frames-red/frame-02123.jpg) | 8711ms | accepted | 己方主營血量落後，必須儘速奪回陽眼中繼點 K7。R1 重裝兵與 R2 機器狗全力壓入 K7 配合集火藍方 B1 重裝兵，R3 工蜂跟進持續為交戰前線補血，R4 無人機支援 K7 戰場視野並提供輔助火力。 | R1→K7/advance/heavy；R2→K7/advance/low_hp；R3→K7/evade/support；R4→K7/skirmish/nearest｜HQ focus_fire@K7 |
| 121.2 | [frame-02424.jpg](frames-red/frame-02424.jpg) | 7973ms | accepted | 藍方控制雙中繼點且軌道打擊正對己方主營打擊，紅方主營剩 780 HP 情況危急。R1 與 R2 必須全力搶奪陽眼中繼點 K7；R3 工蜂前移至 K7 支援血線；R4 殘血無人機拉高撤退血線並切換規避姿態避免送命；主營保持 focus_fire 強力防禦。 | R1→K7/advance/low_hp；R2→K7/advance/low_hp；R3→K7/evade/support；R4→K7/evade/nearest｜HQ focus_fire@K7 |
| 135.7 | [frame-02713.jpg](frames-red/frame-02713.jpg) | 10258ms | accepted | 紅方主營 HP 僅剩 540 且藍方佔據 K7 中繼點持續軌道打擊，靜電風暴正涵蓋 H6。急需全軍收攏保衛主營並爭奪 K7。HQ 切換至 repair_aura 協同 R3 工蜂急救主營；R1 重裝撤出靜電風暴區轉往 K7 奪回中繼點；殘血 R2 狗與 R4 無人機回撤主營補血。 | R1→K7/hold/nearest；R2→O9/evade/nearest；R3→O9/evade/support；R4→O9/evade/nearest｜HQ repair_aura@K7 |
| 151.9 | [frame-03039.jpg](frames-red/frame-03039.jpg) | 9002ms | accepted | 己方主營極度殘血(180)，維持repair_aura模式。R3工蜂與殘血單位R2、R4迅速回撤主營O9接受治療並修復主營，R1重裝繼續固守陽眼中繼點K7。 | R1→K7/hold/nearest；R2→O9/evade/support；R3→O9/evade/support；R4→O9/evade/nearest｜HQ repair_aura@K7 |
| 160.3 | [frame-03205.jpg](frames-red/frame-03205.jpg) | 9282ms | accepted | 紅方主營血量僅剩 120 極度危急，HQ 保持 repair_aura 模式，R3 工蜂與殘血 R2、R4 全速撤回 O9 主營區進行補血救急；R1 重裝兵繼續固守 K7 陽眼中繼點提供火力屏障與維持打擊。 | R1→K7/hold/nearest；R2→O9/evade/nearest；R3→O9/evade/support；R4→O9/evade/nearest｜HQ repair_aura@K7 |
