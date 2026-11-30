# 第 3 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | ED99CT |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini:gemini-3.5-flash |
| 紅方 | PC2 |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | blue（時間到｜依主營剩餘血量判定 (1258 vs 540)） |
| 遊戲時間 / 實際耗時 | 240s / 307s |
| 藍方評分 | 74分 [A] 營19/殲14/控13/存3/賞0/勝25 |
| 紅方評分 | 38分 [C] 營12/殲4/控14/存3/賞0/勝5 |
| 回放檔 | `replays/match-2026-11-29T18-37-57-ED99CT-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 1258 | 1142 | 19 次 / 1140 | 100% | 2 | 0 | 183.8s | 0 |
| 紅方 | 2400 → 540 | 1860 | 31 次 / 1860 | 100% | 0 | 0 | 113.2s | 4 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 56.2s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 126.8s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2400 | 2398 | 2398 | 2398 | 2158 | 1858 | 1558 | 1258 |
| 紅方主營 | 2400 | 2400 | 2340 | 2040 | 1740 | 1440 | 1140 | 840 | 540 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| blue | 16 | 16 | 16 | 0 | 0 | 0 | 0 | 否 | 9730ms | 15779ms | 114759/8331 |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 9870ms | 開局 | 1. 中繼點 F4 與 K7 目前皆為中立。
2. 開局階段敵軍位於迷霧中，尚未暴露。
3. 己方主營血量 2400/2400 完好。
4. 開局目標：配置 1 重裝(35) + 1 機器狗(20) + 1 工蜂(15) + 2 無人機(30) = 總造價 100 點。以機器狗速搶 F4 陰眼中繼點，重裝據守 P1 砲台坑位，雙無人機開圖偵察。 | heavy→P1/hold/heavy；dog→P3/advance/low_hp；repair→P1/evade/support；drone→F4/skirmish/nearest；drone→H4/skirmish/support｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 13697ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為中立狀態，是首要爭奪目標；2. 敵軍動向：迷霧尚未開圖，尚未目擊敵軍；3. 己方主營：HP 2400全滿；4. 本輪戰術：機器狗B2全力推進至F4搶佔中繼點，重裝B1與工蜂B3進駐G2砲台建立前線支點，無人機B4、B5分散至北橋H4與南區I7擴大開圖視野。 | B1→G2/hold/heavy；B2→F4/advance/support；B3→G2/evade/support；B4→H4/skirmish/nearest；B5→I7/skirmish/nearest｜HQ radar_pulse@F4 |
| 19.1 | [frame-00383.jpg](frames-blue/frame-00383.jpg) | 10063ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為中立，無人佔領；陽眼中繼點(K7)亦為中立。
2. 敵軍動態：紅方單位(R1重裝、R2機甲、R3工蜂)正於 H4/I5 區域與我方交勢，試圖截擊前往 F4 的 B2 機器狗。
3. 我方狀態：主營滿血(2400)；B1重裝(960滿血)停於G2砲台；B5無人機殘血(49HP)需拉回避險；B2機器狗(426HP)正在I4抗敵。
4. 本輪目標：集中 B1、B | B1→F4/advance/low_hp；B2→F4/advance/low_hp；B3→F4/evade/support；B4→E4/evade/support；B5→C3/evade/support｜HQ radar_pulse@F4 |
| 35.3 | [frame-00706.jpg](frames-blue/frame-00706.jpg) | 15779ms | accepted | 1. 陰眼中繼點(F4)目前為中立狀態，雙方尚未完全佔領。2. 中路視線內發現敵軍R1重裝(H5)與R2(H4)，己方主營(B2)左上A1格有敵方R5近距離騷擾。3. 己方主營目前2400滿血，尚無直接重大損傷。4. 本輪目標：B1重裝與B3工蜂全力推進至F4搶占中繼點，B2殘血機器狗(121HP)撤回主營B2治療，B4/B5無人機拉回主營周圍防守騷擾。 | B1→F4/advance/heavy；B2→B2/evade/nearest；B3→F4/evade/support；B4→B2/evade/nearest；B5→B2/evade/nearest｜HQ radar_pulse@F4 |
| 56 | [frame-01120.jpg](frames-blue/frame-01120.jpg) | 10323ms | accepted | 1. 陰眼中繼點(F4)目前處於中立狀態，為最高優先佔領目標。2. 敵軍機器狗 R2 已突入 D3 近逼己方主營 B2，紅方重裝 R1 在 H5 橋頭。3. 己方主營 HP 2398 良好，但需要集火防禦 D3 的威脅。4. 戰術：B1 進入 F4 佔領並以 hold 姿態堅守，B3 赴 F4 支援 B1 治療；主營開啟 focus_fire 配合後方殘血單位與被動砲台消滅 D3 敵狗。 | B1→F4/hold/heavy；B2→B2/evade/nearest；B3→F4/evade/support；B4→B2/evade/nearest；B5→B2/evade/nearest｜HQ focus_fire@F4 |
| 72.3 | [frame-01446.jpg](frames-blue/frame-01446.jpg) | 9133ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為藍方持有，陽眼中繼點(K7)為中立。 2. 敵軍位置：敵方R1單位位於H5/I5橋頭附近，正嘗試干擾F4。 3. 己方主營血量：2398/2400 非常健全。 4. 主要目標：B1繼續固守F4中繼點；B3維修工蜂前往F4協助B1持續補血；B2機器狗血量已達50%解除撤退，立即前進F4協防協助清除R1；B4與B5無人機拉至D4高地周邊提供視野支援與預警。 | B1→F4/hold/nearest；B2→F4/advance/low_hp；B3→F4/evade/support；B4→D4/skirmish/nearest；B5→D4/skirmish/nearest｜HQ focus_fire@F4 |
| 87.7 | [frame-01753.jpg](frames-blue/frame-01753.jpg) | 8103ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前由藍方持有，陽眼中繼點(K7)為中立。2. 敵軍動態：敵軍R1、R2正於H5/I5橋頭附近與我方交火，試圖壓迫F4中繼點。3. 己方狀態：主營HP 2398非常健康；B1(heavy)於F4固守；B2(dog)殘血201；B3(repair)位於E2正在前來支援。4. 本輪目標：鞏固F4中繼點，指揮B3前往F4為B1/B2補血，B1與B2集火殘血敵軍，B4/ | B1→F4/hold/low_hp；B2→F4/skirmish/low_hp；B3→F4/evade/support；B4→H4/skirmish/low_hp；B5→H4/skirmish/low_hp｜HQ focus_fire@H5 |
| 102.2 | [frame-02044.jpg](frames-blue/frame-02044.jpg) | 8232ms | accepted | 1. 陰眼中繼點(F4)為藍方持有但正與紅方R1重裝爭奪中；陽眼中繼點(K7)中立。2. 敵軍R1重裝在F5/F4交界，R4無人機在H5。區域性暴雨[F3-J6]尚餘23秒。3. 己方主營HP 2398非常安全。4. 戰術：B1重裝堅守F4陰眼中繼點，專心擊退紅方R1；殘血無人機B4、B5拉回後方規避保命；B2機器狗與B3工蜂保持後勤支援與防守。 | B1→F4/hold/heavy；B2→E3/skirmish/low_hp；B3→F4/evade/support；B4→C2/evade/nearest；B5→C3/evade/nearest｜HQ focus_fire@F4 |
| 116.8 | [frame-02337.jpg](frames-blue/frame-02337.jpg) | 8913ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前由藍方持有，但敵方重裝(R1)正在 F4 區域強攻爭奪中；陽眼中繼點(K7)為中立狀態。
2. 敵軍情報：敵方重裝(R1)位於 F4，正與己方 B1 機動對決；目前 F3-J6 處於區域性暴雨中。
3. 己方主營：HP 2398/2400 極度健康，敵方主營已降至 1800。
4. 核心決策：集中力量在 F4 擊滅敵方重裝 R1，確保陰眼中繼點控制權不被奪走 | B1→F4/hold/heavy；B2→F4/advance/heavy；B3→F4/evade/support；B4→C3/evade/nearest；B5→H6/skirmish/nearest｜HQ focus_fire@F4 |
| 132.1 | [frame-02641.jpg](frames-blue/frame-02641.jpg) | 8672ms | accepted | 1. 陰眼中繼點 F4 由藍方持有但處於『爭奪中』狀態，紅方 R1 重裝兵與 R4 機器狗正在進攻 F4。陽眼中繼點 K7 為紅方持有。
2. 敵軍 R1(heavy) 與 R4(dog) 位於 F4/F5 附近；E4-I7 正面臨區域性暴雨（剩餘 27 秒），重裝在雨區受減速與持續扣血。
3. 己方主營 HP 2338 高於紅方 1800；但 B1(HP 416)、B2(HP 249) 血量中等 | B1→F4/hold/low_hp；B2→F4/advance/low_hp；B3→F4/evade/support；B4→F2/evade/nearest；B5→H4/skirmish/nearest｜HQ focus_fire@F4 |
| 147.1 | [frame-02941.jpg](frames-blue/frame-02941.jpg) | 10467ms | accepted | 1. 中繼點狀態：陰眼中繼點 (F4) 由藍方持有，陽眼中繼點 (K7) 由紅方持有。2. 敵軍狀況：紅方 R2 機器狗在 H4、R1 重裝在 I5 壓迫中路太極橋。3. 己方血量與天候：藍方主營 2158 HP 保持優勢；戰場中央 [E4-I7] 遭區域性暴雨覆蓋剩 12s。4. 戰術調整：B1 重裝 (325 HP) 與 B2 機器狗 (146 HP) 殘血且受暴雨腐蝕，調高撤退血線至 35- | B1→F4/hold/heavy；B2→F4/skirmish/low_hp；B3→F4/evade/support；B4→H4/skirmish/support；B5→F4/evade/nearest｜HQ focus_fire@H4 |
| 156.6 | [frame-03131.jpg](frames-blue/frame-03131.jpg) | 9977ms | accepted | 1. 中繼點狀態：陰眼 (F4) 為藍方持有，陽眼 (K7) 為紅方持有，雙方持續受到對方中繼點打擊。2. 敵情判讀：G3/G4 區域有敵方機動單位與我方前鋒交戰，暴雨天候剩 3 秒即將結束。3. 主營血量 2098/2400，情況相對穩健。4. 戰法決策：我方 B1 重裝 (383 HP) 與 B2 機器狗 (192 HP) 殘血，調低撤退血線避免無謂潰退離場；命 B3 工蜂緊跟 F4 進行持續 | B1→F4/hold/low_hp；B2→F4/advance/low_hp；B3→F4/evade/support；B4→H4/skirmish/support；B5→F4/skirmish/nearest｜HQ focus_fire@F4 |
| 172.6 | [frame-03452.jpg](frames-blue/frame-03452.jpg) | 9052ms | accepted | 1. 中繼點 F4 已由藍方持有，K7 由紅方持有。2. 敵方重裝在右下角 O8，暫無壓迫 F4 的跡象。3. 藍方主營血量 1918 大幅領先紅方 1200。4. 主要目標：讓 B1、B2、B3 全面佔據並固守 F4 中繼點進行休養與補血，確保軌道打擊持續輸出，無人機拉回防守防範送頭。 | B1→F4/hold/nearest；B2→F4/hold/nearest；B3→F4/evade/support；B4→B2/evade/support；B5→F4/skirmish/nearest｜HQ focus_fire@H4 |
| 180.9 | [frame-03619.jpg](frames-blue/frame-03619.jpg) | 8537ms | accepted | 1. F4陰眼中繼點由藍方持有，F5有紅方單位接近交戰中；紅方主營剩1200血，持續守護F4即可靠軌道打擊奠定勝局。
2. 全圖沙塵暴尚有9秒，敵我距離極近。B1重裝與B2機器狗繼續固守F4並改為優先集火殘血敵軍（low_hp）。
3. B3工蜂趕赴F4為B1、B2補血；殘血無人機B4、B5拉回後方E2、E3規避傷害，確保不被零星消滅。
4. 藍方主營血量1858安全，保持focus_fire模式 | B1→F4/hold/low_hp；B2→F4/advance/low_hp；B3→F4/evade/support；B4→E2/evade/support；B5→E3/evade/nearest｜HQ focus_fire@F4 |
| 195.8 | [frame-03916.jpg](frames-blue/frame-03916.jpg) | 8946ms | accepted | 1. 陰眼中繼點(F4)目前藍方持有，但紅方正在試圖強攻；陽眼中繼點(K7)紅方持有。2. 敵軍主力集中於 F4 與 K7 附近。3. 藍方主營 HP 1678 vs 紅方 1200，在剩餘 44 秒的情況下優勢明顯，核心戰術為全力鞏固 F4 中繼點並維持血量領先。4. 主要目標：讓 B3 維修工蜂前往 F4 支援 B1 重裝，殘血機器狗 B2 拉回 F4 防守，確保 F4 穩固至比賽結束。 | B1→F4/hold/low_hp；B2→F4/skirmish/low_hp；B3→F4/evade/support；B4→F4/skirmish/support；B5→F4/skirmish/nearest｜HQ focus_fire@F4 |
| 211 | [frame-04220.jpg](frames-blue/frame-04220.jpg) | 8370ms | accepted | 1. 中繼點狀況：陰眼中繼點(F4)由藍方持有，陽眼中繼點(K7)由紅方持有。
2. 敵軍動態：紅方主力(R1重裝、R2機器狗)集中於 K7 陽眼中繼點，未直接突襲 F4。
3. 主營血量比較：藍方主營 1558 HP，紅方主營 840 HP，藍方領先 718 HP。比賽僅剩 29 秒，按血量與中繼點持續打擊已奠定勝局。
4. 本輪戰術目標：全軍固守 F4 陰眼中繼點，防止紅方在最後關頭突襲搶點， | B1→F4/hold/nearest；B2→F4/hold/low_hp；B3→F4/evade/support；B4→F4/skirmish/support；B5→F4/skirmish/support｜HQ focus_fire@F4 |
| 225.8 | [frame-04515.jpg](frames-blue/frame-04515.jpg) | 7419ms | accepted | 1. 戰鬥僅剩 14 秒（T-00:15），藍方主營 HP 1378 遠高於紅方主營 HP 720。
2. 陰眼中繼點 F4 目前顯示爭奪中，敵方 R1/R2 企圖佔領。
3. 主營血量領先幅度極大，時間到比血量藍方必勝；關鍵在於死守 F4 或殲滅 F4 區敵軍阻止其獲得打擊。
4. 決定：最後 14 秒全軍不撤退（retreat_hp 0），B1/B2 強攻集火敵軍，堅守 F4 確保勝局。 | B1→F4/advance/low_hp；B2→F4/advance/low_hp；B3→F4/hold/support；B4→F4/skirmish/low_hp；B5→F4/skirmish/low_hp｜HQ focus_fire@F4 |
