# 第 2 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | YEMSHH |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | PC2 |
| 紅方 | gemini:gemini-3.5-flash |
| 戰術提示詞 | 無（只有規則書） |
| 勝方 | blue（藍方摧毀紅方主營） |
| 遊戲時間 / 實際耗時 | 147.4s / 187.9s |
| 藍方評分 | 72分 [A] 營25/殲3/控13/存6/賞0/勝25 |
| 紅方評分 | 15分 [D] 營0/殲2/控4/存4/賞0/勝5 |
| 回放檔 | `replays/match-2026-11-29T19-35-14-YEMSHH-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、2949 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 2400 | 0 | 0 次 / 0 | 0% | 0 | 0 | 233.9s | 0 |
| 紅方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 0s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 1 | 藍方 |
| 陽眼中繼點（K7） | 藍方 @ 47.3s | 1 | 藍方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 147 |
|---|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 |
| 紅方主營 | 2400 | 2220 | 1740 | 1200 | 600 | 0 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| red | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 否 | 8716ms | 11050ms | 63433/4389 |

## 紅方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-red/prematch.jpg) | 5274ms | 開局 | 紅方太極雙環開局：配置重裝兵駐守 P1 南砲台，機器狗搶佔 P3 陽眼中繼點，工蜂隨行維修，雙無人機分頭前往 F4 陰眼中繼點與北橋開圖偵察。總造價 100 點。 | heavy→P1/hold/heavy；dog→P3/advance/support；repair→P1/evade/support；drone→F4/skirmish/support；drone→H4/skirmish/nearest｜HQ radar_pulse@K7 |
| 0.1 | [frame-00002.jpg](frames-red/frame-00002.jpg) | 7513ms | accepted | 開局開圖階段，R2機器狗迅速前往K7陽眼中繼點進行佔領，HQ維持掃描K7，R4與R5無人機向前線F4與H4推進偵察迷霧，R1重裝兵配同R3工蜂推進至J9砲台坑位建立南方防線。 | R1→J9/hold/heavy；R2→K7/advance/support；R3→J9/evade/support；R4→F4/skirmish/support；R5→H4/skirmish/nearest｜HQ radar_pulse@K7 |
| 14.2 | [frame-00283.jpg](frames-red/frame-00283.jpg) | 7509ms | accepted | 判讀圖中R4無人機血量剩4極度危險需拉回L9避戰維修；R1重裝兵從J9砲台坑位向前推進至I7南太極橋頭建立防火牆；R2機器狗繼續前往K7搶佔陽眼中繼點並轉火殘血目標；R3工蜂跟進R1提供持續治療；主營切換為防禦火力模式。 | R1→I7/advance/heavy；R2→K7/advance/low_hp；R3→I7/evade/support；R4→O9/evade/nearest；R5→H4/skirmish/low_hp｜HQ focus_fire@F4 |
| 28.2 | [frame-00564.jpg](frames-red/frame-00564.jpg) | 8214ms | accepted | 全圖沙塵暴剩餘 21 秒利於近戰搶點。R1 重裝滿血推進 K7 佔領陽眼中繼點；R3 工蜂跟隨 R1 補血；R2 殘血狗轉游擊配合踩點；R5 殘血無人機拉回後方避險。 | R1→K7/advance/nearest；R2→K7/skirmish/low_hp；R3→K7/evade/support；R4→F4/skirmish/nearest；R5→L9/evade/support｜HQ focus_fire@K7 |
| 42.9 | [frame-00857.jpg](frames-red/frame-00857.jpg) | 8331ms | accepted | 全圖沙塵暴尚餘 7 秒，敵方遠程射程受限。藍方 B1 重裝與 B5 無人機逼近南太極橋 I7。R1 重裝血量充足，繼續推進佔領 K7 陽眼中繼點並壓制敵軍；殘血的 R2 機器狗與 R4/R5 無人機撤至 L8/L9 區域由 R3 工蜂治療搶修。 | R1→K7/advance/nearest；R2→L8/evade/low_hp；R3→L8/evade/support；R4→L9/evade/nearest；R5→L9/evade/support｜HQ focus_fire@K7 |
| 57.6 | [frame-01152.jpg](frames-red/frame-01152.jpg) | 6830ms | accepted | 藍方控制雙中繼點導致己方主營持續受創。全軍集中力量反攻陽眼中繼點（K7），R1與R2推進搶點，R3工蜂跟進為重裝補血，R4/R5無人機切換游擊輸出並優先清掃殘血目標。 | R1→K7/advance/low_hp；R2→K7/advance/low_hp；R3→J8/hold/support；R4→K7/skirmish/low_hp；R5→K7/skirmish/support｜HQ focus_fire@K7 |
| 71.1 | [frame-01422.jpg](frames-red/frame-01422.jpg) | 8545ms | accepted | 全圖沙塵暴剩餘14秒利於近戰，K7陽眼中繼點遭藍方B1/B2/B3佔據。R4無人機血量剩65須拉回後方，R1與R2全力強攻K7中繼點並優先集火敵方殘血及支援單位，R3工蜂跟進補血。 | R1→K7/advance/low_hp；R2→K7/advance/support；R3→K7/evade/support；R4→L8/evade/low_hp；R5→K7/skirmish/low_hp｜HQ focus_fire@K7 |
| 86 | [frame-01720.jpg](frames-red/frame-01720.jpg) | 7696ms | accepted | 沙塵暴期間遠程射程受限，集中 R1 重裝與 R2 機器狗強攻 K7 陽眼中繼點切斷藍方打擊，R3 工蜂跟進持續治療殘血單位，R4/R5 無人機游擊集火敵方殘血。 | R1→K7/advance/low_hp；R2→K7/skirmish/low_hp；R3→K7/evade/support；R4→K7/skirmish/low_hp；R5→K7/skirmish/low_hp｜HQ focus_fire@K7 |
| 100.2 | [frame-02004.jpg](frames-red/frame-02004.jpg) | 10636ms | accepted | 天候靜電風暴影響西側D2-J6，東側K7陽眼中繼點戰況緊急。藍方持有K7且紅方主營僅剩960HP，必須全力奪回K7中繼點以阻止藍方軌道打擊。指示R1重裝強攻K7並優先集火藍方重裝；R3工蜂隨行支援；殘血R2機器狗與R4/R5無人機協助游擊收割並提高撤退血線保全單位。 | R1→K7/advance/heavy；R2→K7/skirmish/low_hp；R3→K7/evade/support；R4→K7/skirmish/low_hp；R5→K7/evade/low_hp｜HQ focus_fire@K7 |
| 116.8 | [frame-02335.jpg](frames-red/frame-02335.jpg) | 11050ms | accepted | 藍方 B1 佔領陽眼中繼點 K7 對我方 HP660 殘血主營持續軌道打擊，全軍必須集中火力奪回 K7 並殲滅藍方重裝 B1 | R1→K7/advance/heavy；R2→K7/advance/low_hp；R3→K7/evade/support；R4→K7/skirmish/heavy；R5→K7/skirmish/heavy｜HQ focus_fire@K7 |
| 133.7 | [frame-02673.jpg](frames-red/frame-02673.jpg) | 10833ms | accepted | 紅方主營殘血300，藍方佔領陽眼中繼點(K7)並以B1重裝與B2機器狗逼近。全軍必須奪回K7中繼點止血。R2殘血機器狗提高撤退線回主營修復，R1重裝配合R3工蜂持續推進K7，無人機R4/R5抓敵方工蜂與殘血單位。 | R1→K7/advance/low_hp；R2→O9/evade/low_hp；R3→K7/evade/support；R4→K7/skirmish/support；R5→K7/skirmish/low_hp｜HQ focus_fire@K7 |
