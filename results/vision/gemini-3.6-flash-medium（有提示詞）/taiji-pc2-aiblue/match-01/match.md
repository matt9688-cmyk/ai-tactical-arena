# 第 1 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | D8E3YY |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini:gemini-3.5-flash |
| 紅方 | PC2 |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | red（紅方摧毀藍方主營） |
| 遊戲時間 / 實際耗時 | 175.1s / 227.5s |
| 藍方評分 | 34分 [C] 營9/殲7/控10/存3/賞0/勝5 |
| 紅方評分 | 80分 [S] 營25/殲12/控14/存4/賞0/勝25 |
| 回放檔 | `replays/match-2026-11-29T18-28-37-D8E3YY-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、3502 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 81.9s | 3 |
| 紅方 | 2400 → 1560 | 840 | 14 次 / 840 | 100% | 0 | 0 | 234.2s | 2 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 16.9s | 2 | 紅方 |
| 陽眼中繼點（K7） | 紅方 @ 17.3s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 175 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1980 | 1680 | 1140 | 540 | 0 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1560 | 1560 | 1560 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| blue | 12 | 12 | 12 | 0 | 0 | 0 | 0 | 否 | 8677ms | 10294ms | 87184/5116 |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 10326ms | 開局 | 1.中繼點目前為中立狀態，F4陰眼中繼點為藍方近端的核心戰略目標。2.敵軍動態尚在迷霧中未揭露，需無人機迅速前往H4與F4獲取情報。3.己方主營目前滿血2400/2400。4.本輪目標：配置100點兵力（1重裝+1機器狗+1工蜂+2無人機），機器狗直奔P3(F4)搶佔中繼點，重裝與工蜂進駐P1(G2)砲台建立防線，雙無人機開圖偵察。 | heavy→P1/hold/heavy；dog→P3/advance/nearest；repair→P1/evade/support；drone→P4/skirmish/support；drone→P3/skirmish/nearest｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 6192ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)目前為中立狀態。2. 敵軍位置：敵軍仍在迷霧中尚未露面。3. 主營狀態：己方主營滿血2400。4. 主要目標：快速佔領陰眼中繼點(F4)，由B2機器狗與B3工蜂前往F4，B1重裝佔領G2砲台提供火力和守備，B4/B5無人機開圖並監視北太極橋與F4周邊。 | B1→G2/hold/heavy；B2→F4/advance/nearest；B3→F4/evade/support；B4→H4/skirmish/support；B5→F4/skirmish/nearest｜HQ radar_pulse@F4 |
| 13.1 | [frame-00262.jpg](frames-blue/frame-00262.jpg) | 9347ms | accepted | 1. 陰眼中繼點(F4)目前為中立，己方B2正進入爭奪區域。 2. 敵軍R2狗、R3工蜂與R4無人機集結於H4-I5區域，左側C4/D4亦有敵無人機與機器狗活動。 3. 己方主營2400滿血，未受到打擊。 4. 本輪主要目標為指揮重裝兵B1由G2增援F4中繼點，配合B2機器狗與B3工蜂穩固佔領圈，阻止敵方爭奪。 | B1→F4/hold/heavy；B2→F4/advance/low_hp；B3→F4/evade/support；B4→H4/skirmish/support；B5→D4/skirmish/nearest｜HQ radar_pulse@F4 |
| 28.6 | [frame-00573.jpg](frames-blue/frame-00573.jpg) | 8210ms | accepted | 1. 陰眼中繼點(F4)為藍方持有，目前紅方主力(R2, R3, R4)逼近F4試圖奪取。2. 敵軍聚在H4-F4交界，我方B1滿血在F4固守、B2交戰中。3. 主營血量2280。4. 本輪目標：集中全力死守F4中繼點，B3前往F4為B1/B2持續治療，殘血無人機B5撤回後方避險。 | B1→F4/hold/low_hp；B2→F4/advance/low_hp；B3→F4/evade/support；B5→C3/evade/nearest｜HQ radar_pulse@F4 |
| 43.3 | [frame-00865.jpg](frames-blue/frame-00865.jpg) | 8675ms | accepted | 1. 中繼點狀態：陰眼中繼點 F4 為藍方持有，陽眼中繼點 K7 為紅方持有；雙方主營血量皆為 2100。2. 敵軍動向：紅方主力（R1、R2、R3、R4）正聚集於 J5-I6 橋頭及 K7 陽眼中繼點。3. 己方狀況：B2 機器狗殘血（40/480）位於 I6 敵陣邊緣，需極速撤回；B1 重裝兵滿血穩守 F4 中繼點；B3 工蜂需至 F4 提供支援與治療。4. 主要目標：防守 F4 中繼點，搶救 | B1→F4/hold/nearest；B2→F4/evade/low_hp；B3→F4/evade/support；B5→E4/skirmish/nearest｜HQ radar_pulse@I6 |
| 58.3 | [frame-01165.jpg](frames-blue/frame-01165.jpg) | 10294ms | accepted | 1. F4中繼點處於爭奪中，靜電風暴使F4區域護甲歸零，B1受到敵方R4機器狗與R3工蜂圍攻。2. 敵軍R1重裝據守H5橋頭，敵方同時持有K7中繼點。3. 己方主營1980 HP，敵方主營1980 HP。4. 當前首要目標為保持F4中繼點爭奪並消除敵方近戰干擾，B1設為集火殘血(low_hp)優先清理R4狗，B3工蜂推進至F4全力修復B1，B5無人機優先騷擾敵方R3工蜂(support)。 | B1→F4/hold/low_hp；B3→F4/evade/support；B5→E4/skirmish/support｜HQ focus_fire@H4 |
| 74.5 | [frame-01491.jpg](frames-blue/frame-01491.jpg) | 9370ms | accepted | 1. 中繼點：F4 為藍方持有但處於爭奪中，K7 為紅方持有。2. 敵軍：敵重裝 R1 位於 H5/H4 逼近 F4，敵工蜂 R3 位於後方 N8。3. 主營血量：雙方均為 1800，需全力保住 F4 避免落入敵手。4. 戰術目標：靜電風暴剩 8 秒，B1 護甲歸零且殘血，令其堅守 F4；B3 工蜂迅速前往 F4 進行治療續航；B5 無人機拉回 E4 游擊避開風暴並輔助輸出。 | B1→F4/hold/nearest；B3→F4/evade/support；B5→E4/skirmish/low_hp｜HQ focus_fire@F4 |
| 90.1 | [frame-01802.jpg](frames-blue/frame-01802.jpg) | 8857ms | accepted | 1.中繼點狀況：藍方持有陰眼中繼點F4但遭紅方R1重裝與R2機器狗強攻爭奪；紅方持有陽眼中繼點K7正對藍方主營轟炸。2.敵軍動向：F4處有紅方R1、R2，且該區處於靜電風暴護甲歸零；I5有敵方R3工蜂。3.主營血量：1680/2400（已降至70%），受K7軌道打擊持續扣血。B1重裝殘血199/960急需撤退治療。4.主要目標：主營切換為repair_aura，命令B1重裝撤回E2由B3工蜂補血保 | B1→E2/evade/nearest；B3→E2/evade/support；B5→E4/skirmish/low_hp｜HQ repair_aura@F4 |
| 105.3 | [frame-02105.jpg](frames-blue/frame-02105.jpg) | 9306ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)與陽眼中繼點(K7)均為紅方持有，我方主營每6秒遭受雙倍軌道打擊，血量已降至1440。2. 敵軍動向：敵方R1、R2重裝與R3工蜂盤踞於F4與H4橋頭區域，靜電風暴(C6-I10)導致該區護甲歸零。3. 主營與狀態：己方主營HP 1440，B1重裝僅剩288 HP，B5無人機極度殘血(66 HP)。4. 當前目標：保持主營repair_aura加速B1修復，B3 | B1→F4/advance/low_hp；B3→F4/evade/support；B5→B2/evade/nearest｜HQ repair_aura@F4 |
| 120.8 | [frame-02415.jpg](frames-blue/frame-02415.jpg) | 6776ms | accepted | 1. 中繼點狀態：紅方持有陰眼中繼點(F4)與陽眼中繼點(K7)，正發射軌道光束打擊藍方主營。2. 敵軍位置：F4 區有紅方 R1(dog), R2(heavy), R3(repair) 聚集。3. 主營與己方血量：己方主營剩 1080 HP，B1 heavy 殘血(288 HP)，若直衝 F4 將被集中殲滅。4. 戰術目標：B1 立即撤回 B2 主營區結合 B3 repair 工蜂與主營 rep | B1→B2/evade/nearest；B3→B2/evade/support；B5→B2/evade/nearest｜HQ repair_aura@F4 |
| 134.2 | [frame-02684.jpg](frames-blue/frame-02684.jpg) | 9269ms | accepted | 1. 中繼點狀態：陰眼 (F4) 與陽眼 (K7) 均由紅方持有，紅方雙中繼點軌道打擊正急遽摧毀藍方主營 (剩 840 HP)。2. 敵軍位置：F4 區有敵方 R2 重裝與 R1 機器狗駐守。3. 己方主營狀況：HP 僅剩 840，離戰場過遠無法被 repair_aura 救前線，必須立刻阻止敵方奪取中繼點。4. 本輪目標：集中僅存的 B1 重裝與 B3 工蜂反攻 F4 中繼點，工蜂隨行奶血，B1 | B1→F4/advance/low_hp；B3→F4/evade/support｜HQ focus_fire@F4 |
| 149.7 | [frame-02994.jpg](frames-blue/frame-02994.jpg) | 9093ms | accepted | 1. 中繼點 F4 與 K7 均為紅方持有，己方主營只剩 540 HP，持續受軌道打擊極度危難。
2. F4 附近有紅方重裝與機器狗駐守，己方 B1 重裝僅剩 217 HP，若直接強衝 F4 必死無疑。
3. 主營血量低落的主因是紅方雙中繼點軌道打擊，且 B1 血量危急。
4. 本輪目標：HQ 切換至 repair_aura 減緩主營血量流失；B1 暫退至 E2/E3 掩體並設高撤退線，由 B3  | B1→E2/skirmish/heavy；B3→E2/evade/support｜HQ repair_aura@F4 |
| 165.1 | [frame-03301.jpg](frames-blue/frame-03301.jpg) | 8736ms | accepted | 1. 中繼點 F4 與 K7 均被紅方持有，己方主營僅剩 240 HP 極度危急。
2. B1 重裝僅剩 92 HP 且處於靜電風暴區，續戰必死；B3 工蜂滿血。
3. 主營血量低落主因是敵方雙中繼點打擊與敵軍壓境。
4. 當前首要目標是將 B1 撤回 B2 主營防禦圈，結合 B3 工蜂與主營 repair_aura 全力搶修 B1 並保住主營。 | B1→B2/evade/nearest；B3→B2/evade/support｜HQ repair_aura@F4 |
