# 第 2 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | 3UZ4FG |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini:gemini-3.5-flash |
| 紅方 | PC2 |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | red（紅方摧毀藍方主營） |
| 遊戲時間 / 實際耗時 | 195.1s / 252.3s |
| 藍方評分 | 35分 [C] 營12/殲1/控14/存3/賞0/勝5 |
| 紅方評分 | 79分 [S] 營25/殲12/控13/存4/賞0/勝25 |
| 回放檔 | `replays/match-2026-11-29T18-32-49-3UZ4FG-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、3901 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 114.2s | 3 |
| 紅方 | 2400 → 1260 | 1140 | 19 次 / 1140 | 100% | 0 | 0 | 235.7s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 2 | 紅方 |
| 陽眼中繼點（K7） | 紅方 @ 26.5s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 195 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2340 | 2040 | 1740 | 1440 | 900 | 300 | 0 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1260 | 1260 | 1260 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| blue | 12 | 12 | 12 | 0 | 0 | 0 | 0 | 否 | 9740ms | 13122ms | 87237/5150 |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 10617ms | 開局 | 1. 中繼點狀態：陰眼中繼點 F4 目前為中立狀態，開局必須第一時間派高機動單位佔領止血/輸出。 2. 敵軍動向：迷霧尚未解開，需無人機迅速探索中路與河道。 3. 主營血量：藍方與紅方均為 2400 滿血。 4. 本輪戰術目標：預算 100 點配置【1重裝(35)+1機器狗(20)+1工蜂(15)+2無人機(30)=100點】。機器狗直奔 P3(F4) 佔領中繼點，重裝進駐 P1(G2) 砲台提供 | heavy→P1/hold/heavy；dog→P3/advance/support；repair→P1/evade/support；drone→P4/skirmish/nearest；drone→P3/skirmish/nearest｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 6650ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為中立狀態，尚未被佔領。
2. 敵軍狀態：迷霧覆蓋大部分區域，尚未偵獲紅方單位。
3. 主營血量：雙方均為 2400/2400，未下降。
4. 本輪目標：集中主力（B1重裝與B2機器狗）搶佔中立中繼點 F4，B4/B5無人機前出至北橋與南半場進行開圖偵探。 | B1→F4/advance/heavy；B2→F4/hold/low_hp；B3→E4/evade/support；B4→H4/skirmish/nearest；B5→I7/evade/nearest｜HQ radar_pulse@F4 |
| 13.4 | [frame-00269.jpg](frames-blue/frame-00269.jpg) | 9398ms | accepted | 1. 陰眼中繼點 (F4) 處於中立爭奪中，己方 B2 (dog) 在 F4，敵方 R5 等單位在 F2/F3 交戰；陽眼中繼點 (K7) 敵方 R1 (heavy) 已接近。
2. F4 是己方首要搶佔中繼點，B1 (heavy) 需加速進入 F4 與 B2 (dog) 形成火力優勢並肅清周圍敵軍。
3. 己方主營 HP 2400 完好，持續保持雷達掃描 F4 或調配支援。
4. 本輪主要目標： | B1→F4/advance/low_hp；B2→F4/hold/low_hp；B3→F4/evade/support；B4→F4/skirmish/low_hp；B5→H7/evade/nearest｜HQ radar_pulse@F4 |
| 29.1 | [frame-00581.jpg](frames-blue/frame-00581.jpg) | 10804ms | accepted | 1. 中繼點 F4 目前為藍方持有，K7 為紅方持有。
2. 敵軍 R5重裝在 H2、R4無人機在 I4、R3工蜂在 I5 欲從北側犯境。
3. 己方主營 HP 2340，因紅方持有 K7 中繼點持續遭軌道打擊。
4. 主要目標：B2狗穩守 F4 中繼點；B1重裝移至 H4 北橋口封堵敵軍 R5；殘血無人機 B4/B5 拉回己方半場回血；B3工蜂隨隊治療。 | B1→H4/hold/heavy；B2→F4/hold/low_hp；B3→F4/evade/support；B4→E3/evade/nearest；B5→C2/evade/nearest｜HQ radar_pulse@H4 |
| 45.8 | [frame-00915.jpg](frames-blue/frame-00915.jpg) | 13122ms | accepted | 1. 中繼點狀態：藍方持有 F4（B2 固守中），紅方持有 K7 並持續對藍方主營進行軌道打擊（致主營 HP 降至 2160）。
2. 敵情判讀：紅方主力（R1/R3/R4/R5 等）正集結於 H4-I5 北橋頭對我方 B1 重裝進行壓制攻勢。
3. 主營狀態：HP 2160/2400，受到敵方 K7 中繼點軌道打擊。
4. 本輪戰術：B1 於 H4 橋頭堅持固守並優先集火殘血敵軍；B3 工蜂立即 | B1→H4/hold/low_hp；B2→F4/hold/low_hp；B3→H4/evade/support；B4→K7/skirmish/support｜HQ radar_pulse@H5 |
| 64.3 | [frame-01287.jpg](frames-blue/frame-01287.jpg) | 8092ms | accepted | 1. 中繼點狀況：陰眼中繼點(F4)藍方持有中，陽眼中繼點(K7)紅方持有。 2. 敵軍狀況：紅方單位在H4北橋與我方B1重裝交火。 3. 主營血量：藍方1980/2400，因對手持有K7持續受軌道打擊。 4. 本輪目標：B2穩守F4中繼點，B1在H4橋頭固守並調高撤退血線防暴斃，B3工蜂前往H4支援治療B1，B4無人機血量偏低撤回己方半場游擊。 | B1→H4/hold/heavy；B2→F4/hold/low_hp；B3→H4/evade/support；B4→G4/skirmish/support｜HQ focus_fire@H4 |
| 78.9 | [frame-01578.jpg](frames-blue/frame-01578.jpg) | 9091ms | accepted | 1. 陰眼中繼點(F4)目前由藍方持有，B2機器狗滿血守在F4；陽眼中繼點(K7)由紅方持有。
2. 北橋H4附近敵方有R2重裝、R5機器狗與R1重裝進行壓迫。B1重裝血量僅306/960，需要工蜂前往支援修復。
3. 藍方主營血量1860，紅方1740。A1-E4暴雨剩7秒，B3工蜂在E2扣血，必須盡快遠離暴雨區並支援前線。
4. 本輪主要目標：守住F4中繼點，命令B3工蜂前往F4/G3與B1匯 | B1→F4/hold/low_hp；B2→F4/hold/low_hp；B3→F4/evade/support｜HQ focus_fire@H4 |
| 94.3 | [frame-01885.jpg](frames-blue/frame-01885.jpg) | 10407ms | accepted | 1. 陰眼中繼點(F4)藍方持有但正遭紅方爭奪中，紅方持有陽眼(K7)持續打擊我主營；2. 敵軍R2、R5在F4/H4周圍集結；3. 藍方主營1680/2400(70%)，因敵持有K7持續扣血；4. 當前目標：全軍集中F4消滅爭奪敵軍，B1與B2設low_hp速清敵人恢復中繼點純淨，B3隨軍治療。 | B1→F4/hold/low_hp；B2→F4/advance/low_hp；B3→F4/evade/support｜HQ focus_fire@F4 |
| 110.7 | [frame-02213.jpg](frames-blue/frame-02213.jpg) | 9099ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前藍方持有但處於『爭奪中』；陽眼中繼點(K7)紅方持有。 2. 敵軍位置：F3 附近有敵方重裝侵入 F4 爭奪，J3 附近靜電風暴區內有敵方主力。 3. 主營狀況：己方主營 HP 1560，主營血量受過打擊，必須阻止敵軍完全奪取 F4。 4. 本輪目標：將處於靜電風暴區的 B2 機器狗拉回 F4 集中火力，B3 維修工蜂前往 F4 支援治療重裝 B1，確保守住 | B1→F4/hold/low_hp；B2→F4/advance/low_hp；B3→F4/evade/support｜HQ focus_fire@F4 |
| 126 | [frame-02520.jpg](frames-blue/frame-02520.jpg) | 10906ms | accepted | 1. 中繼點 F4 目前為藍方持有，但紅方重裝兵團(R1, R2, R5)正大舉攻入 G3/F4；陽眼 K7 為紅方持有。
2. 己方全體重傷：B1(286HP)、B2(28HP瀕死)、B3(150HP)，強留在 F4 將導致全滅被逆轉。
3. 主營 HP 1380，目前位於 B2，與 E3/E2 交戰區僅 2 格之遙。
4. 策略：主營切換為 repair_aura 提供 18 HP/s 高速回 | B1→C2/skirmish/low_hp；B2→B2/evade/low_hp；B3→C2/evade/support｜HQ repair_aura@F4 |
| 142.8 | [frame-02856.jpg](frames-blue/frame-02856.jpg) | 8903ms | accepted | 1. 中繼點 F4 與 K7 目前皆由紅方持有，持續對己方主營進行軌道打擊。 2. 敵軍重裝與工蜂集結於 F4，己方僅剩殘血重裝 B1(332HP) 與工蜂 B3。 3. 己方主營 HP 降至 1020，處於劣勢。 4. 目前最高優先為讓 B1 撤至主營 C2 處，配合主營 repair_aura 與 B3 工蜂全力將 B1 血量回滿，同時依託主營防衛防守敵軍追擊。 | B1→C2/hold/nearest；B3→C2/evade/support｜HQ repair_aura@F4 |
| 158 | [frame-03160.jpg](frames-blue/frame-03160.jpg) | 9142ms | accepted | 1. 中繼點狀況：紅方同時持有陰眼中繼點 (F4) 與陽眼中繼點 (K7)，雙打擊正迅速削弱己方主營。 2. 敵軍狀況：紅方重裝 R1 與工蜂 R3 聚集於 F4 附近。 3. 主營狀況：藍方主營血量剩 780/2400，極度危險，必須立刻搶回 F4 止血。 4. 本輪目標：指示僅存的 B1 重裝與 B3 工蜂共同強攻 F4 中繼點，中立化紅方的打擊，B3 全力為 B1 提供治療維持線推進。 | B1→F4/advance/heavy；B3→F4/evade/support｜HQ repair_aura@F4 |
| 173.3 | [frame-03467.jpg](frames-blue/frame-03467.jpg) | 11270ms | accepted | 1. 陰眼(F4)與陽眼(K7)中繼點均被紅方持有，藍方主營殘血420HP極度危急。2. 敵方R1重裝與R3工蜂位於F3/F4附近。3. 藍方僅存B1重裝(168HP)與B3工蜂(300HP)，B1急需治療。4. 策略：主營維持repair_aura；B3工蜂緊跟B1(E3)專職補血；B1改為skirmish游擊姿態在E3/F4拉扯，優先擊殺敵方殘血/重裝以爭奪F4中繼點止血。 | B1→E3/skirmish/low_hp；B3→E3/evade/support｜HQ repair_aura@F4 |
