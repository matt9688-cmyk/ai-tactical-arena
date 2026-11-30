# 第 3 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | 2ZCZ3H |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini:gemini-3.5-flash |
| 紅方 | PC1 |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | blue（時間到｜依主營剩餘血量判定 (1380 vs 452)） |
| 遊戲時間 / 實際耗時 | 240s / 306.6s |
| 藍方評分 | 72分 [A] 營20/殲12/控11/存4/賞0/勝25 |
| 紅方評分 | 33分 [C] 營11/殲2/控11/存4/賞0/勝5 |
| 回放檔 | `replays/match-2026-11-29T18-11-58-2ZCZ3H-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 1380 | 1020 | 17 次 / 1020 | 100% | 0 | 0 | 226.2s | 0 |
| 紅方 | 2400 → 452 | 1948 | 38 次 / 2280 | 100% | 0 | 332 | 99.3s | 3 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.9s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 140.7s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2400 | 2400 | 2400 | 2400 | 2280 | 1980 | 1680 | 1380 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1123 | 1052 | 752 | 452 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| blue | 16 | 16 | 16 | 0 | 0 | 0 | 0 | 否 | 8817ms | 12437ms | 114236/7207 |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 9379ms | 開局 | 1. 中繼點態勢：陰眼中繼點(F4)為中立狀態，距離藍方極近，為勝負核心。2. 圖上敵軍：敵方處於迷霧中未揭露。3. 主營血量：滿血2400。4. 本輪目標：以重裝兵佔據G2砲台提供火力支援，雙機器狗配合維修工蜂全力搶佔並死守F4陰眼中繼點，雷達鎖定F4破除迷霧。配兵總造價 90/100 點。 | heavy→P1/hold/heavy；dog→P3/advance/support；dog→P3/advance/low_hp；repair→P3/evade/support｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 8399ms | accepted | 1. 中繼點狀態：F4 陰眼中繼點目前為中立無人佔領。2. 敵軍位置：前方迷霧未開，暫未目擊敵方單位。3. 己方主營血量：2400/2400 滿血無損。4. 本輪主要目標：開局全速推進佔領 F4 陰眼中繼點，重裝兵搶佔 G2 砲台坑位提供火力覆蓋與安全屏障。 | B1→G2/hold/heavy；B2→F4/advance/nearest；B3→F4/advance/low_hp；B4→F4/evade/support｜HQ radar_pulse@F4 |
| 14.8 | [frame-00297.jpg](frames-blue/frame-00297.jpg) | 3748ms | accepted | 1. 陰眼中繼點 (F4) 已由藍方佔領並正在對紅方主營發射軌道打擊。2. 敵方單位正從 H5/H6 方向逼近。3. 己方主營血量滿血 2400。4. 主要目標為鞏固 F4 中繼點防線，重裝兵前移支援，機器狗迎擊前進敵軍。 | B1→F4/advance/heavy；B2→F4/hold/nearest；B3→F4/hold/low_hp；B4→E4/evade/support｜HQ focus_fire@F4 |
| 25.9 | [frame-00517.jpg](frames-blue/frame-00517.jpg) | 6508ms | accepted | 1. 中繼點 F4 目前為藍方持有，紅方多隻單位（R1, R2, R3）正從 H5/H6 逼近攻打 F4。2. 敵軍大量機動單位集中於 F4 東側交火中。3. 己方主營 2400/2400 滿血。4. 戰術目標：全力死守 F4 中繼點，B1 重裝壓至 F4 支援，B2/B3 機器狗固守並優先清理殘血敵軍，防止中繼點易手。 | B1→F4/advance/low_hp；B2→F4/hold/low_hp；B3→F4/hold/low_hp；B4→E4/evade/support｜HQ focus_fire@F4 |
| 39.1 | [frame-00782.jpg](frames-blue/frame-00782.jpg) | 12437ms | accepted | 1. 中繼點F4由藍方持有，陽眼K7中立；敵軍正自H4/H5區域逼近F4中繼點。2. 圖中敵方重裝R1與機器狗已壓至H5/H6，且天候『濃霧再起』正覆蓋F4-K8區。3. 己方主營血量維持2400滿血。4. 本輪目標：主營開啟雷達掃描H5破除濃霧，重裝B1進入F4戰線支援，B2與B3固守F4圓環集火殘血敵軍，工蜂B4於E4維持全隊治療。 | B1→F4/advance/heavy；B2→F4/hold/low_hp；B3→F4/hold/low_hp；B4→E4/evade/support｜HQ radar_pulse@H5 |
| 57.1 | [frame-01143.jpg](frames-blue/frame-01143.jpg) | 7123ms | accepted | 1. 中繼點狀態：陰眼中繼點 F4 為藍方持有；陽眼中繼點 K7 為中立但遭濃霧與敵軍壓境。 2. 敵軍位置：紅方主力（R1重裝、R2機器狗、R3工蜂）集中在 H4/H5/I5 橋頭附近，正對我方 F4 前線輸出。 3. 主營血量：2400/2400 滿血，尚未受到軌道打擊。我方 B2、B3 機器狗在 F4 坦傷（HP ~330）。 4. 本輪目標：堅守 F4 陰眼中繼點，B1 重裝壓至 F4 建 | B1→F4/advance/heavy；B2→F4/hold/low_hp；B3→F4/hold/low_hp；B4→F4/evade/support｜HQ radar_pulse@H5 |
| 70.9 | [frame-01418.jpg](frames-blue/frame-01418.jpg) | 6550ms | accepted | 1. 中繼點狀態：陰眼中繼點 F4 由我方持有且穩定運行；陽眼中繼點 K7 處於迷霧與中立狀態。
2. 敵軍動態：敵軍重裝與機器狗正在 H4/H5 橋頭附近交線，企圖侵入 F4。
3. 主營狀態：藍方主營滿血 2400，紅方主營已降至 1800。
4. 戰術部署：讓 B1 重裝盡快抵達 F4 加入戰場壓制敵軍；B2、B3 機器狗於 F4 固守並優先集火殘血單位；B4 工蜂繼續留在 F4 進行治療與 | B1→F4/advance/low_hp；B2→F4/hold/low_hp；B3→F4/hold/low_hp；B4→F4/evade/support｜HQ radar_pulse@K7 |
| 84.2 | [frame-01684.jpg](frames-blue/frame-01684.jpg) | 10950ms | accepted | 1. 中繼點狀態：陰眼中繼點 (F4) 由藍方持有，敵方主營已受打擊扣至 1800 HP；陽眼中繼點 (K7) 為中立狀態且有暴雨。
2. 敵軍狀況：敵方單位 R1、R2、R3 集結在 H4/H5 北太極橋頭附近逼近 F4。
3. 主營血量：己方主營 2400/2400 滿血；紅方 1800/2400。
4. 本輪戰略：全力守護 F4 中繼點以維持軌道打擊優勢。指示 B1 重裝迅速進駐 F4 建立 | B1→F4/advance/low_hp；B2→F4/hold/low_hp；B3→F4/hold/low_hp；B4→F4/evade/support｜HQ radar_pulse@K7 |
| 101 | [frame-02021.jpg](frames-blue/frame-02021.jpg) | 8720ms | accepted | 1.中繼點狀況：藍方持有陰眼中繼點(F4)，陽眼中繼點(K7)中立。2.敵軍位置：紅方主力(重裝與輕型單位)集中在H4/H5橋頭與河道附近，嘗試越橋。3.主營血量：己方2400滿血，敵方1800。4.主要目標：趁全圖沙塵暴(近戰利好且遠程減射程)，命全軍推進至H4橋頭集中殲滅H5/H4區域的紅方殘部，鞏固中路掌控。 | B1→H4/advance/low_hp；B2→H4/advance/low_hp；B3→H4/advance/low_hp；B4→G4/evade/support｜HQ focus_fire@K7 |
| 116.1 | [frame-02322.jpg](frames-blue/frame-02322.jpg) | 6428ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)為藍方持有；陽眼中繼點(K7)為中立。2. 敵軍位置：紅方單位(R1/R3等)集中於 H5/I5 橋頭與河道交界處。3. 主營血量：己方 2400/2400 滿血，紅方 1800/2400。4. 本輪戰術：趁全圖沙塵暴期間利用 B1 重裝(滿血)擔任主力推至 H5 壓制敵軍，B2/B3 機器狗調整撤退血線至 35% 防範遭集火秒殺並支援 B1，B4 維修工蜂跟進 | B1→H5/advance/low_hp；B2→H5/skirmish/low_hp；B3→H5/skirmish/low_hp；B4→G4/evade/support｜HQ focus_fire@K7 |
| 129.3 | [frame-02586.jpg](frames-blue/frame-02586.jpg) | 9950ms | accepted | 1. 中繼點狀態：陰眼中繼點 (F4) 目前由藍方穩定持有，陽眼中繼點 (K7) 為中立狀態。2. 敵軍動態：紅方 R1 重裝、R3 機器狗、R4 工蜂出現在 H5/I5/I6 一帶，正與我方主力交火。3. 主營狀況：己方主營滿血 2400，紅方主營剩 1800。4. 戰術目標：利用目前全圖沙塵暴（遠程減射程、有利近戰）的機會，集中 B1 重裝與 B2/B3 機器狗壓迫 H5/I5 的敵軍，優先擊 | B1→H5/advance/heavy；B2→H5/advance/support；B3→H5/advance/support；B4→G5/evade/support｜HQ focus_fire@K7 |
| 145.3 | [frame-02907.jpg](frames-blue/frame-02907.jpg) | 8620ms | accepted | 1. 陰眼中繼點(F4)由藍方穩固持有，陽眼中繼點(K7)為紅方持有；紅方主營僅剩1200 HP，藍方大幅領先。
2. 敵軍單隻重裝R1孤軍深入至H5/I5交戰區，暴雨影響D3-H6區。
3. 己方主營血量2340極度健康。目前戰略重點為集中火力殲滅敵方重裝R1，並讓殘血機器狗(B2, B3)由工蜂(B4)及時治療與支援。
4. 調整B1重裝壓制H5，B2/B3調整撤退線保護兵力，B4隨同補血。 | B1→H5/advance/heavy；B2→H5/skirmish/heavy；B3→H5/skirmish/heavy；B4→G5/evade/support｜HQ focus_fire@K7 |
| 160.3 | [frame-03206.jpg](frames-blue/frame-03206.jpg) | 11219ms | accepted | 1. 陰眼中繼點 (F4) 由藍方持有，陽眼中繼點 (K7) 由紅方持有；雙方主營 HP 為 2160 vs 1800。2. 戰場 H5 處有敵方前鋒 R1 與己方主力接戰；暴雨將在 6s 內結束。3. 己方主營 HP 健康。4. 本輪目標：集中 B1、B2、B3 主力部隊推進至 H5 強勢擊潰敵軍 R1，B4 繼續留守 F4 維持中繼點佔領與治療。 | B1→H5/advance/heavy；B2→H5/advance/low_hp；B3→H5/advance/low_hp；B4→F4/evade/support｜HQ focus_fire@K7 |
| 177.3 | [frame-03547.jpg](frames-blue/frame-03547.jpg) | 11167ms | accepted | 1. 中繼點：陰眼中繼點(F4)由藍方持有，陽眼中繼點(K7)由紅方持有。
2. 敵情：紅方重裝與維修工蜂集中在北太極橋出口(H5/I5)與我方主力交戰。
3. 血量與時限：戰鬥剩 62 秒，藍方主營 2040 HP 遠高於紅方 1200 HP，優勢明顯。
4. 本輪目標：主力 B1/B2/B3 強攻 H5/I5 區域並優先擊殺敵方殘血/工蜂單位；B4 保持在 F4 守護中繼點確保軌道打擊持續輸出 | B1→H5/advance/low_hp；B2→H5/advance/low_hp；B3→H5/advance/low_hp；B4→F4/hold/support｜HQ focus_fire@K7 |
| 194.3 | [frame-03887.jpg](frames-blue/frame-03887.jpg) | 11743ms | accepted | 1. 中繼點狀況：己方持有陰眼中繼點(F4)，紅方持有陽眼中繼點(K7)。雙方各持有一個，但己方主營血量(1860)領先紅方(1200)。
2. 敵軍動態：北太極橋頭(H5/I5)發現敵方 R1 重裝兵與 R3 維修工蜂，正在阻擋我方推進。
3. 主營血量：己方 1860/2400，狀況良好，受 F4 中繼點持續攻擊敵主營影響，紅方主營已降至 1200。
4. 本輪目標：主力(B1/B2/B3)集 | B1→H5/advance/heavy；B2→H5/advance/low_hp；B3→H5/advance/low_hp；B4→B2/evade/support｜HQ focus_fire@H5 |
| 211.8 | [frame-04237.jpg](frames-blue/frame-04237.jpg) | 8465ms | accepted | 1. 雙方中繼點：藍方持有 F4 陰眼中繼點，紅方持有 K7 陽眼中繼點。2. 敵軍動向：R1 重裝兵位於 H5/I5 附近阻擋過河橋頭。3. 己方主營 HP 1680 高於紅方 1200，戰鬥僅剩 28 秒，比分佔優。4. 本輪目標：主力打掉 H5 的 R1 重裝兵，確保中繼點持有權並維持血量優勢至結束；B2 殘血轉游擊拉打，B4 工蜂前往前線 H3 支援治療。 | B1→H5/advance/heavy；B2→F4/skirmish/low_hp；B3→H5/advance/low_hp；B4→H3/evade/support｜HQ focus_fire@H5 |
| 226.7 | [frame-04534.jpg](frames-blue/frame-04534.jpg) | 9040ms | accepted | 1. 中繼點狀態：陰眼 (F4) 藍方持有且處於爭奪中，軌道打擊持續轟炸紅方主營（紅主營僅剩 600 HP）；陽眼 (K7) 紅方持有。
2. 敵軍狀況：F4 圈內有敵方機動單位試圖爭奪中繼點。
3. 己方主營血量：1500 HP vs 紅方 600 HP，比賽僅剩最後 13.3 秒，時間到即依主營血量勝出。
4. 本輪主要目標：壓制 F4 爭奪區，B1 重裝與 B2、B3 機器狗集中至 F4 固 | B1→F4/advance/low_hp；B2→F4/hold/low_hp；B3→F4/hold/low_hp；B4→F4/evade/support｜HQ focus_fire@F4 |
