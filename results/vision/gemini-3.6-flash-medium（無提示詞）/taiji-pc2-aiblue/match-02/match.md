# 第 2 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | QUJCAA |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini:gemini-3.5-flash |
| 紅方 | PC2 |
| 戰術提示詞 | 無（只有規則書） |
| 勝方 | red（時間到｜依主營剩餘血量判定 (360 vs 2400)） |
| 遊戲時間 / 實際耗時 | 240s / 303.6s |
| 藍方評分 | 21分 [D] 營0/殲6/控5/存5/賞0/勝5 |
| 紅方評分 | 73分 [A] 營21/殲7/控14/存6/賞0/勝25 |
| 回放檔 | `replays/match-2026-11-29T19-23-23-QUJCAA-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 360 | 2040 | 34 次 / 2040 | 100% | 0 | 0 | 0s | 2 |
| 紅方 | 2400 → 2400 | 0 | 0 次 / 0 | 0% | 0 | 0 | 204.9s | 2 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 紅方 @ 35.1s | 1 | 紅方 |
| 陽眼中繼點（K7） | 無 | 0 | 中立 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2400 | 2100 | 1860 | 1560 | 1260 | 960 | 660 | 360 |
| 紅方主營 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| blue | 17 | 17 | 16 | 1 | 0 | 0 | 0 | 否 | 9002ms | 12759ms | 103307/5991 |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 6421ms | 開局 | 太極雙環地圖預算100點：配置1重裝(35)、1機器狗(20)、1工蜂(15)、2無人機(30)共100點。雙無人機開圖偵察陰眼中繼點(F4)與北橋(H4)，機器狗快速搶佔F4中繼點，重裝兵駐守G2北砲台並由工蜂提供續航。 | heavy→P1/hold/heavy；dog→P3/advance/support；repair→P1/evade/support；drone→F4/skirmish/nearest；drone→H4/skirmish/nearest｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 7049ms | accepted | 開局初始化推進：雷達鎖定中路 F4 陰眼中繼點；B1 重裝與 B3 工蜂前往 G2 北砲台佔據高地；B2 機器狗與 B4 無人機前往 F4 搶佔中繼點；B5 無人機飛越 H4 北橋至 I4 深入探查紅方動向。 | B1→G2/hold/heavy；B2→F4/advance/support；B3→G2/evade/support；B4→F4/skirmish/nearest；B5→I4/skirmish/nearest｜HQ radar_pulse@F4 |
| 13.8 | [frame-00276.jpg](frames-blue/frame-00276.jpg) | 8311ms | accepted | 敵軍無人機與主力在 H4/I4 區域交戰，己方 B5 受傷。指示 B1 重裝下山推進至 H4 壓制前線，B2 繼續佔領 F4 陰眼中繼點，B3 工蜂前移至 F4 為中路單位補血，B4/B5 轉火殘血敵機，雷達轉向掃描 K7 陽眼中繼點。 | B1→H4/advance/low_hp；B2→F4/advance/low_hp；B3→F4/evade/support；B4→I4/skirmish/low_hp；B5→H4/skirmish/low_hp｜HQ radar_pulse@K7 |
| 28.5 | [frame-00570.jpg](frames-blue/frame-00570.jpg) | 9803ms | accepted | 靜電風暴覆蓋西側B1-H5區域，敵我於陰眼中繼點(F4)與北橋(H4)激戰。命令B1重裝與B2機器狗協同包夾F4殘血敵軍，B3工蜂隨後提供治療支援，B4與B5無人機於F4/H4周圍游擊拉壓，雷達轉向敵方主營O9探查敵情。 | B1→H4/advance/low_hp；B2→F4/advance/low_hp；B3→F4/evade/support；B4→F4/skirmish/low_hp；B5→H4/skirmish/low_hp｜HQ radar_pulse@O9 |
| 44.4 | [frame-00888.jpg](frames-blue/frame-00888.jpg) | 9000ms | accepted | 靜電風暴剩餘5秒，B2與B4單位殘血，拉高撤退血線退回後方由工蜂維修；滿血重裝B1推進奪取陰眼中繼點F4；無人機B5轉往南側探查K7。 | B1→F4/advance/low_hp；B2→C2/evade/nearest；B3→D2/evade/support；B4→B2/evade/nearest；B5→K7/skirmish/low_hp｜HQ focus_fire@F4 |
| 59.6 | [frame-01193.jpg](frames-blue/frame-01193.jpg) | 7602ms | accepted | B1重裝持續推進至F4陰眼中繼點施壓並優先清理殘血敵軍；殘血單位B2機器狗與B4無人機繼續撤回B2主營區域，由B3維修工蜂就近進行補血維修。 | B1→F4/advance/low_hp；B2→B2/evade/nearest；B3→C2/evade/support；B4→B2/evade/nearest｜HQ focus_fire@K7 |
| 73.8 | [frame-01476.jpg](frames-blue/frame-01476.jpg) | 8441ms | accepted | 靜電風暴正覆蓋中路 F4，重裝護甲歸零，B1 需退守 G2 高地拉打避開正面交火；B2 與 B4 殘血退回 B2 主營區由 B3 工蜂維修補血。 | B1→G2/skirmish/low_hp；B2→B2/evade/nearest；B3→C2/evade/support；B4→B2/evade/nearest｜HQ focus_fire@F4 |
| 88.6 | [frame-01772.jpg](frames-blue/frame-01772.jpg) | 8513ms | accepted | 紅方佔據陰眼中繼點(F4)且靜電風暴影響C4-I8。藍重裝B1於G2砲台坑位堅守並對F4集火；B3工蜂跟隨治療B1；B2機器狗與B4無人機向南前往中立陽眼中繼點(K7)搶佔與探查。 | B1→G2/hold/low_hp；B2→K7/advance/nearest；B3→G2/evade/support；B4→K7/skirmish/nearest｜HQ focus_fire@F4 |
| 103.5 | [frame-02069.jpg](frames-blue/frame-02069.jpg) | 12759ms | accepted | 紅方重裝在 H4 處於靜電風暴範圍（護甲歸零），B1 重裝據守 G2 砲台高地應優先集火敵方重裝（heavy）；B2 機器狗與 B4 無人機轉向推進 F4 陰眼中繼點，優先擊殺敵方支援/殘血單位並爭奪中繼點控制權。 | B1→G2/hold/heavy；B2→F4/advance/support；B4→F4/skirmish/low_hp｜HQ focus_fire@F4 |
| 121.8 | [frame-02435.jpg](frames-blue/frame-02435.jpg) | 6099ms | accepted | 紅方目前控制陰眼中繼點(F4)持續威脅我方主營。B1重裝據守G2砲台提供遠程火力，B2機器狗突襲F4搶奪中繼點並優先剪除敵方輔助單位，B4無人機保持游擊收割殘血。 | B1→G2/hold/low_hp；B2→F4/advance/support；B4→F4/skirmish/low_hp｜HQ focus_fire@F4 |
| 134.7 | [frame-02693.jpg](frames-blue/frame-02693.jpg) | 11244ms | accepted | 紅方佔據 F4 陰眼中繼點且集結兵力，B2 與 B4 保持向 F4 推進並將集火目標調整為敵方殘血單位（low_hp）以儘快清場奪點；B1 於 G2 砲台保持固守射擊；主營維持防禦集火模式。 | B1→G2/hold/low_hp；B2→F4/advance/low_hp；B4→F4/skirmish/low_hp｜HQ focus_fire@F4 |
| 151.7 | [frame-03034.jpg](frames-blue/frame-03034.jpg) | 7671ms | accepted | 紅方正佔領 F4 陰眼中繼點，需全力阻止軌道打擊。B1 留在 G2 砲台發揮減傷與射程優勢並下修撤退線至 15%；B2 與 B4 持續壓迫 F4 中繼點打擊敵方殘血單位；主營維持防禦集火模式。 | B1→G2/hold/low_hp；B2→F4/advance/low_hp；B4→F4/skirmish/support｜HQ focus_fire@F4 |
| 165.9 | [frame-03318.jpg](frames-blue/frame-03318.jpg) | 6148ms | accepted | 己方重裝 B1 血量危急（228/960），且敵軍集中於 F4 中繼點。主營切換為 repair_aura 提供 B1 回血，B1 後撤至 B2 主營防護圈修復；B2 機器狗與 B4 無人機維持游擊拉打牽制 F4 敵軍。 | B1→B2/hold/nearest；B2→F4/skirmish/low_hp；B4→F4/skirmish/support｜HQ repair_aura@F4 |
| 178.8 | [frame-03577.jpg](frames-blue/frame-03577.jpg) | 10216ms | accepted | 敵軍已逼近 E3/D3 威脅藍方主營，且藍方無維修工蜂。讓 B1 重裝固守主營旁 C2 配合 repair_aura 回血並火力的打擊逼近敵軍；B2 機器狗與 B4 無人機壓向 D3/E3 集火敵方殘血與支援單位，阻止敵軍推進。 | B1→C2/hold/nearest；B2→D3/advance/low_hp；B4→E3/skirmish/support｜HQ repair_aura@F4 |
| 187.1 | [frame-03742.jpg](frames-blue/frame-03742.jpg) | 9892ms | locked | 敵方混編小隊（包含工蜂 R5 與進攻單位）已突破至 E3/F4 逼近我方主營（HP僅剩840）。靜電風暴於東南區域不影響本區。主營立即切換為 focus_fire 提升防禦砲台 35% 輸出，B1 重裝退回 D3 守備防線，B2 機器狗與 B4 無人機壓制 E3 優先擊殺敵方支援/殘血單位，守護主營。 | B1→D3/hold/nearest；B2→E3/advance/support；B4→E3/skirmish/low_hp｜HQ focus_fire@F4 |
| 195.1 | [frame-03902.jpg](frames-blue/frame-03902.jpg) | 11539ms | accepted | 敵軍主力已壓至 E3/F3 逼近家門且持有陰眼中繼點，藍方主營殘血。命令 B1 於 D3 陣地固守，B2 狗突入 E3 優先清理殘血敵軍，B4 無人機於 D4 游擊提供視野與牽制；主營開啟 focus_fire 強化防禦砲台傷害以擊退敵軍。 | B1→D3/hold/low_hp；B2→E3/advance/low_hp；B4→D4/skirmish/support｜HQ focus_fire@F4 |
| 212.4 | [frame-04248.jpg](frames-blue/frame-04248.jpg) | 9711ms | accepted | 時間僅剩 27 秒，敵軍兵臨主營門口（D3/E3）。靜電風暴破甲中，主營維持 focus_fire 配合全軍集中火力清理 D3 敵方前鋒殘血單位，守護主營至比賽結束。 | B1→D3/hold/low_hp；B2→D3/advance/low_hp；B4→D3/skirmish/low_hp｜HQ focus_fire@D3 |
| 228.3 | [frame-04565.jpg](frames-blue/frame-04565.jpg) | 9041ms | accepted | 戰鬥僅剩 11.7 秒，藍方主營剩 480 HP 臨危。敵方 R1/R2/R3 已逼近 B2 主營門口（D3/E3 格）。靜電風暴下護甲歸零，機動單位須全員將撤退血線調為 0% 進行決死防衛，集中火力消滅殘血敵軍以保住主營存活。 | B1→D3/hold/low_hp；B2→E3/advance/low_hp；B4→E3/skirmish/low_hp｜HQ focus_fire@D3 |
