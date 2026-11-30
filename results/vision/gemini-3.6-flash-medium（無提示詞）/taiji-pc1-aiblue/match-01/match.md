# 第 1 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | TJ7ZLJ |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini:gemini-3.5-flash |
| 紅方 | PC1 |
| 戰術提示詞 | 無（只有規則書） |
| 勝方 | red（紅方摧毀藍方主營） |
| 遊戲時間 / 實際耗時 | 160s / 204.5s |
| 藍方評分 | 26分 [D] 營4/殲6/控7/存4/賞0/勝5 |
| 紅方評分 | 70分 [A] 營25/殲4/控12/存4/賞0/勝25 |
| 回放檔 | `replays/match-2026-11-29T18-55-19-TJ7ZLJ-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、3200 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 36.4s | 0 |
| 紅方 | 2400 → 2040 | 360 | 6 次 / 360 | 100% | 0 | 0 | 231.3s | 1 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 紅方 @ 38.2s | 3 | 紅方 |
| 陽眼中繼點（K7） | 紅方 @ 14.3s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 160 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1740 | 1440 | 840 | 240 | 0 |
| 紅方主營 | 2400 | 2400 | 2340 | 2040 | 2040 | 2040 | 2040 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| blue | 9 | 9 | 9 | 0 | 0 | 0 | 0 | 否 | 11872ms | 16232ms | 57656/4032 |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 6015ms | 開局 | 太極雙環地圖藍方開局配置：總造價100點。派遣1隻重裝兵駐守北砲台P1(G2)提供高地壓制；1隻機器狗快速搶佔陰眼中繼點P3(F4)；1隻維修工蜂跟隨重裝維修；雙無人機分別進行中路F4與北橋H4視角開圖偵察。主營開啟雷達脈衝掃描陰眼中繼點區域。 | heavy→P1/hold/heavy；dog→P3/advance/support；repair→P1/evade/support；drone→P3/skirmish/support；drone→P4/skirmish/support｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 5672ms | accepted | 開局展開隊形，維持機器狗與無人機推進佔領 F4 陰眼中繼點，重裝與工蜂前往 G2 北砲台建立前線陣地，雙無人機持續探查北橋與中路敵情。 | B1→G2/hold/heavy；B2→F4/advance/support；B3→G2/evade/support；B4→F4/skirmish/support；B5→H4/skirmish/nearest｜HQ radar_pulse@F4 |
| 12.7 | [frame-00254.jpg](frames-blue/frame-00254.jpg) | 11734ms | accepted | 判讀北太極橋 H4 敵軍（R2、R5、R3）正試圖跨橋推進。B2 機器狗殘血需佔領 F4 陰眼中繼點，B1 重裝壓至 H4 橋頭阻截，B3 工蜂跟進至 F4 補血，主營雷達掃描敵軍後方 J4。 | B1→H4/advance/low_hp；B2→F4/advance/support；B3→F4/evade/support；B4→F4/skirmish/low_hp；B5→H4/skirmish/nearest｜HQ radar_pulse@J4 |
| 30.1 | [frame-00603.jpg](frames-blue/frame-00603.jpg) | 12747ms | accepted | 判讀敵軍重裝兵與無人機聚集於 I4/J4 北太極橋頭。B5 與 B2 受創，調整 B5 撤退血線至 40% 觸發回撤補血；B2 繼續前往 F4 佔領陰眼中繼點並由 B3 工蜂進行治療；B1 重裝兵推進至 H4 橋頭卡位；B4 無人機前往 I4 騷擾並提供 Bridge 區域視野。 | B1→H4/hold/heavy；B2→F4/advance/support；B3→F4/evade/support；B4→I4/skirmish/low_hp；B5→E3/evade/nearest｜HQ radar_pulse@I4 |
| 48.5 | [frame-00969.jpg](frames-blue/frame-00969.jpg) | 15133ms | accepted | 敵軍已佔領陰眼中繼點 (F4) 且正在北橋 (H4/I4) 附近與我方主力交火。B1 與 B2 血量受損，滿血維修工蜂 B3 在 E2 距離過遠，應立即調往 G4 為前線治療。前線 B1、B2、B4 戰術調整為集火殘血 (low_hp)，壓制敵方前鋒；殘血無人機 B5 撤回後方 C2 安全區防守。 | B1→H4/hold/low_hp；B2→H4/skirmish/low_hp；B3→G4/evade/support；B4→I4/skirmish/low_hp；B5→C2/evade/nearest｜HQ radar_pulse@I4 |
| 68.7 | [frame-01373.jpg](frames-blue/frame-01373.jpg) | 15762ms | accepted | 判讀北橋 H4 敵方重裝與機器狗壓境，B1 重裝殘血需要防線挺住；命令 B3 工蜂盡快抵達 H4 進行修復；B4 殘血無人機脫離暴雨區撤回中路防禦；B5 無人機調往北橋提供視野支援。 | B1→H4/hold/low_hp；B2→I4/skirmish/low_hp；B3→H4/evade/support；B4→H6/evade/nearest；B5→I4/skirmish/nearest｜HQ focus_fire@I4 |
| 89.4 | [frame-01788.jpg](frames-blue/frame-01788.jpg) | 16232ms | accepted | 己方重裝 B1、機器狗 B2 與無人機 B4 血量均已低至 25% 左右危急狀態，敵軍正在強攻 F4 中繼點。決定將主營模式切換為 repair_aura 治療光環，提高全軍撤退血線並拉回 B2 主營周邊，配合維修工蜂 B3 快速補滿血量後再重整旗鼓，由 B5 無人機保留於前線游擊騷擾。 | B1→B2/hold/low_hp；B2→B2/evade/low_hp；B3→C2/evade/support；B4→B2/evade/nearest；B5→F4/skirmish/low_hp｜HQ repair_aura@F4 |
| 110.5 | [frame-02210.jpg](frames-blue/frame-02210.jpg) | 10121ms | accepted | 靜電風暴(E2-K6)導致重裝兵護甲歸零且全隊血量偏低。敵軍正控制F4中繼點。全軍應暫退至主營(B2/C2)範圍利用repair_aura與B3工蜂快速補血，避開風暴正面硬碰。 | B1→C2/hold/nearest；B2→B2/evade/low_hp；B3→C2/evade/support；B4→B2/evade/nearest；B5→C2/skirmish/low_hp｜HQ repair_aura@F4 |
| 126.7 | [frame-02533.jpg](frames-blue/frame-02533.jpg) | 9322ms | accepted | 靜電風暴覆蓋E2-K6，全軍殘血且受雙中繼點壓制。主營保持修復光環(repair_aura)，全軍撤回B2主營範圍快速補滿血量後再反攻中繼點。 | B1→B2/hold/nearest；B2→B2/evade/low_hp；B3→B2/evade/support；B4→B2/evade/nearest；B5→B2/evade/low_hp｜HQ repair_aura@F4 |
| 142.2 | [frame-02843.jpg](frames-blue/frame-02843.jpg) | 10125ms | accepted | 藍方主營血量僅剩 360 HP 且敵方佔領雙中繼點，沙塵暴期間全員退守主營 B2 依靠 repair_aura 與工蜂快速回血，並設為 low_hp 優先殲滅逼近的敵軍殘血單位。 | B1→B2/hold/low_hp；B2→B2/hold/low_hp；B3→B2/evade/support；B4→B2/evade/nearest；B5→B2/evade/nearest｜HQ repair_aura@F4 |
