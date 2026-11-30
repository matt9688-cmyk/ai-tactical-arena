# 第 3 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | HV39SE |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | PC2 |
| 紅方 | gemini:gemini-3.5-flash |
| 戰術提示詞 | 無（只有規則書） |
| 勝方 | blue（藍方摧毀紅方主營） |
| 遊戲時間 / 實際耗時 | 142.8s / 184.1s |
| 藍方評分 | 75分 [A] 營25/殲6/控13/存6/賞0/勝25 |
| 紅方評分 | 17分 [D] 營0/殲2/控6/存4/賞0/勝5 |
| 回放檔 | `replays/match-2026-11-29T19-38-18-HV39SE-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、2855 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 2400 | 0 | 0 次 / 0 | 0% | 0 | 0 | 231.2s | 0 |
| 紅方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 0s | 1 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 33.1s | 1 | 藍方 |
| 陽眼中繼點（K7） | 藍方 @ 21.3s | 1 | 藍方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 143 |
|---|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 |
| 紅方主營 | 2400 | 2280 | 1680 | 1080 | 480 | 0 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| red | 9 | 9 | 9 | 0 | 0 | 0 | 0 | 否 | 9080ms | 12074ms | 57537/3742 |

## 紅方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-red/prematch.jpg) | 7369ms | 開局 | 太極地圖紅方開局策略：配置1重裝於P1南砲台穩固陣地，1機器狗快速搶佔P3陽眼中繼點，1維修工蜂跟隨重裝提供持續治療，2架無人機分別前往陰眼中繼點(F4)與北橋(H4)進行高空偵察開圖。總造價100點完全符合預算。 | heavy→P1/hold/heavy；dog→P3/advance/support；repair→P1/evade/support；drone→F4/skirmish/nearest；drone→H4/skirmish/nearest｜HQ radar_pulse@K7 |
| 0.1 | [frame-00002.jpg](frames-red/frame-00002.jpg) | 5989ms | accepted | 開局展開行動：機器狗 R2 搶佔陽眼中繼點 K7，重裝 R1 配合工蜂 R3 前往南砲台 J9 固守，無人機 R4 與 R5 前往前線 F4/H4 開圖偵察敵情。 | R1→J9/hold/heavy；R2→K7/advance/low_hp；R3→J9/evade/support；R4→F4/skirmish/nearest；R5→H4/skirmish/nearest｜HQ radar_pulse@K7 |
| 12.9 | [frame-00259.jpg](frames-red/frame-00259.jpg) | 10070ms | accepted | 藍方主力集中於陽眼中繼點 (K7) 附近，R2 正在與敵軍交戰。集中 R1、R2、R4、R5 兵力集火 K7 區域的藍軍單位，R3 工蜂跟進補血，搶下陽眼中繼點掌控權。 | R1→J8/advance/low_hp；R2→K7/advance/low_hp；R3→K7/evade/support；R4→K7/skirmish/low_hp；R5→K7/skirmish/low_hp｜HQ radar_pulse@K7 |
| 29.1 | [frame-00582.jpg](frames-red/frame-00582.jpg) | 8125ms | accepted | 敵軍正佔據陽眼中繼點(K7)，藍方重裝B1與機器狗B2在I5-K6區域壓境。己方R1重裝滿血推進至J7/K7進行火力清場；R2機器狗血量偏低轉為遊擊並提高撤退血線；R3工蜂跟進補血；R4與R5無人機集火敵方殘血單位與後排工蜂；主營維持雷達掃描K7區域。 | R1→K7/advance/heavy；R2→J7/skirmish/low_hp；R3→J7/evade/support；R4→J6/skirmish/support；R5→K7/skirmish/low_hp｜HQ radar_pulse@K7 |
| 43.6 | [frame-00873.jpg](frames-red/frame-00873.jpg) | 12074ms | accepted | 藍方目前同時佔領陰眼(F4)與陽眼(K7)中繼點，正持續對我方主營造成打擊。我方主力集結於南部，重裝 R1 逼近 K7，應集中火力清除 K7 附近的藍方重裝，並由機器狗 R2 配合無人機 R5 補刀殘血敵軍奪回 K7 中繼點。維修工蜂 R3 前進 K7 提供即時治療；遠端無人機 R4 轉往 F4 騷擾並提供北方視野。 | R1→K7/advance/heavy；R2→K7/skirmish/low_hp；R3→K7/evade/support；R4→F4/skirmish/support；R5→K7/skirmish/low_hp｜HQ radar_pulse@F4 |
| 61.4 | [frame-01228.jpg](frames-red/frame-01228.jpg) | 8726ms | accepted | 藍方正佔領陽眼中繼點(K7)，R2殘血需及時回撤保命。R1重裝配合R3工蜂持續推進爭奪K7中繼點，集中火力打擊K7敵方弱點單位。 | R1→K7/advance/low_hp；R2→O9/evade/nearest；R3→K7/evade/support；R5→K7/skirmish/low_hp｜HQ radar_pulse@K7 |
| 76.5 | [frame-01529.jpg](frames-red/frame-01529.jpg) | 8650ms | accepted | 藍方正利用陽眼中繼點K7持續攻擊我方主營，靜電風暴即將結束。全軍集中攻打K7中繼點敵軍，爭奪控制權並保護主營。 | R1→K7/advance/low_hp；R2→K7/advance/low_hp；R3→K7/evade/support；R5→K7/skirmish/support｜HQ focus_fire@K7 |
| 91.5 | [frame-01829.jpg](frames-red/frame-01829.jpg) | 10057ms | accepted | 藍方正佔據 K7 陽眼中繼點並有工蜂 B3 支援，我方主營血量偏低。指示 R1 與 R2 強攻 K7 並優先擊殺敵方輔助/殘血單位，R3 在 J8 為 R1 重裝持續治療，R5 游擊騷擾。 | R1→K7/advance/low_hp；R2→K7/advance/support；R3→J8/evade/support；R5→K7/skirmish/low_hp｜HQ focus_fire@K7 |
| 107.5 | [frame-02151.jpg](frames-red/frame-02151.jpg) | 8218ms | accepted | 紅方主營血量危急（720 HP），且藍方佔據陽眼中繼點 K7。靜電風暴涵蓋 I2-O6 區域剩餘 10 秒。指令 R1 與 R2 強攻奪回 K7 中繼點，R1 專注收割殘血；R3 移至 K8 支援主力治療；R5 殘血轉為規避撤退防禦；主營維持 focus_fire 強化火力。 | R1→K7/advance/low_hp；R2→K7/advance/support；R3→K8/evade/support；R5→N8/evade/nearest｜HQ focus_fire@K7 |
| 122.2 | [frame-02444.jpg](frames-red/frame-02444.jpg) | 9812ms | accepted | 紅方主營僅剩480HP，且藍方掌控K7與F4中繼點。靜電風暴覆蓋I2-O6，敵方護甲歸零。必須集中R1重裝與R2機器狗搶回K7中繼點止血，R3工蜂跟進治療R1，R5無人機拉回後方避險與維持視野。 | R1→K7/advance/low_hp；R2→K7/advance/low_hp；R3→K8/evade/support；R5→O9/evade/nearest｜HQ focus_fire@K7 |
