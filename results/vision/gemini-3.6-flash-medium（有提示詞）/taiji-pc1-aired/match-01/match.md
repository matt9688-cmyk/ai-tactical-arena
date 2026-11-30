# 第 1 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | ZQWGKF |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | PC1 |
| 紅方 | gemini:gemini-3.5-flash |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | blue（時間到｜依主營剩餘血量判定 (714 vs 124)） |
| 遊戲時間 / 實際耗時 | 240s / 310.7s |
| 藍方評分 | 70分 [A] 營24/殲4/控12/存5/賞0/勝25 |
| 紅方評分 | 52分 [B] 營18/殲12/控13/存4/賞0/勝5 |
| 回放檔 | `replays/match-2026-11-29T18-17-10-ZQWGKF-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 714 | 1686 | 36 次 / 2160 | 100% | 0 | 474 | 226.2s | 3 |
| 紅方 | 2400 → 124 | 2276 | 38 次 / 2280 | 100% | 0 | 4 | 212.4s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 27.6s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2340 | 2040 | 1740 | 1440 | 1140 | 840 | 541 | 714 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 724 | 424 | 124 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| red | 15 | 15 | 15 | 0 | 0 | 0 | 0 | 否 | 10056ms | 13493ms | 107996/7890 |

## 紅方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-red/prematch.jpg) | 13209ms | 開局 | 1. 中繼點狀態：陽眼中繼點(K7)與陰眼中繼點(F4)皆為中立狀態，尚未有單位佔領。
2. 敵軍動態：處於開局戰前迷霧視角，敵軍動向尚未探明。
3. 主營血量：紅方主營 2400/2400 滿血，未受到任何傷害。
4. 本輪戰術目標：優先派機器狗與工蜂快速搶佔近端陽眼中繼點 K7(P3) 建立主營打擊優勢；重裝兵進駐 J9(P1) 砲台掩護；雙無人機分別探查陰眼中繼點 F4 與北橋中路，提供全圖 | heavy→P1/hold/heavy；dog→P3/advance/support；repair→P3/evade/support；drone→F4/skirmish/nearest；drone→H4/skirmish/nearest｜HQ radar_pulse@K7 |
| 0.1 | [frame-00002.jpg](frames-red/frame-00002.jpg) | 7125ms | accepted | 1. 中繼點現狀：陽眼中繼點 K7 與陰眼中繼點 F4 均為中立。2. 敵軍動向：未發現敵軍，迷霧尚未探開。3. 己方主營 HP 2400 (100%)。4. 本輪目標：R2 機器狗迅速搶佔 K7 中繼點，R3 工蜂隨行支援；R1 重裝兵前往 J9 砲台佔據地形優勢；R4、R5 無人機分別前往 F4 與 H4 展開迷霧與前線偵察，姿態設為 evade 避免單兵損耗。 | R1→J9/hold/heavy；R2→K7/advance/support；R3→K7/evade/support；R4→F4/evade/support；R5→H4/evade/support｜HQ radar_pulse@K7 |
| 13.9 | [frame-00278.jpg](frames-red/frame-00278.jpg) | 8930ms | accepted | 1. 中繼點狀態：藍方已佔領陰眼中繼點(F4)，陽眼中繼點(K7)目前中立。藍方持有F4會持續攻擊我方主營，需盡快佔領K7平衡劣勢並準備反擊。 2. 敵軍動態：藍方主力(重裝B1、機器狗群)集結於F4/E4周圍。 3. 主營血量目前滿血(2400)，但對方持有中繼點將開始扣血。 4. 本輪目標：R2與R3迅速進駐K7完成佔領，R1重裝自J9前移至K7護航，R4/R5無人機拉回防禦視野並回血，避免單 | R1→K7/advance/heavy；R2→K7/hold/nearest；R3→K7/evade/support；R4→J6/skirmish/nearest；R5→J6/evade/support｜HQ radar_pulse@F4 |
| 29.1 | [frame-00582.jpg](frames-red/frame-00582.jpg) | 10945ms | accepted | 1. 中繼點狀態：陰眼中繼點 (F4) 被藍方佔領，持續對己方主營造成軌道打擊（已扣 180 HP）；陽眼中繼點 (K7) 由己方 R2 機器狗佔領中。
2. 敵軍狀況：藍方主力集中於 F4 與 H4 橋頭。靜電風暴 [B5-H9] 還剩 20 秒。
3. 主營 HP：2220/2400，下降主因是敵方 F4 中繼點打擊。
4. 輪次目標：K7 已穩固，全滿血 R1 重裝兵立刻轉向推進攻打 F4  | R1→F4/advance/nearest；R2→K7/hold/nearest；R3→K7/evade/support；R4→I6/skirmish/support；R5→I6/evade/support｜HQ radar_pulse@F4 |
| 46 | [frame-00919.jpg](frames-red/frame-00919.jpg) | 8874ms | accepted | 1. 中繼點：藍方持有陰眼中繼點(F4)正對我方主營發射打擊(己方HP降至2040)；陽眼中繼點(K7)由我方紅方持有。2. 敵軍位置：藍方重裝B1位於F4周邊(受靜電風暴護甲歸零剩4s)。3. 我方主營HP 2040，持續失血原因為藍方持有F4。4. 主要目標：R1重裝全力攻佔F4中繼點切斷敵方軌道打擊；R2機器狗持續守護K7；R3工蜂協助回血；極殘血R4無人機拉回後方。 | R1→F4/advance/heavy；R2→K7/hold/nearest；R3→K7/evade/support；R4→O9/evade/support；R5→I6/skirmish/support｜HQ radar_pulse@F4 |
| 61.1 | [frame-01222.jpg](frames-red/frame-01222.jpg) | 10912ms | accepted | 1. 藍方持有陰眼中繼點 (F4)，導致我方主營血量降至 1920（已被軌道打擊 8 次）。
2. 藍方 B1 (Heavy) 與 B2 正在中路 I6/H6 攔截我方 R1 (Heavy)。藍方 B3 (Repair) 守在 E5 陰眼附近。
3. 我方主營持續失血，最高優先為突破中路並搶回 F4 中繼點。
4. R1 繼續推進 F4；R2 (Dog) 從 K7 前調至 I6 配合 R1 形成區 | R1→F4/advance/low_hp；R2→I6/advance/low_hp；R3→I7/evade/support；R4→H6/skirmish/nearest；R5→F4/skirmish/support｜HQ radar_pulse@F4 |
| 77.9 | [frame-01558.jpg](frames-red/frame-01558.jpg) | 10613ms | accepted | 1. 陰眼中繼點 (F4) 為藍方持有，持續對我方主營進行軌道打擊（我方主營剩 1740 HP）；陽眼中繼點 (K7) 為我方持有。
2. 敵軍主力 (B1, B2, B3) 集中在 I6-H5 前線交戰，試圖阻止我方反攻 F4。
3. 我方主營血量比藍方少 660，主因是 F4 被敵方佔領。必須全力推進奪回 F4 中繼點止血。
4. 指令調整：主力 R1 (heavy) 與 R2 (dog) 直 | R1→F4/advance/low_hp；R2→F4/advance/low_hp；R3→I7/evade/support；R4→F4/skirmish/nearest；R5→F4/skirmish/support｜HQ radar_pulse@F4 |
| 94.5 | [frame-01890.jpg](frames-red/frame-01890.jpg) | 10827ms | accepted | 1. 中繼點狀態：陰眼中繼點 (F4) 由藍方持有，導致紅方主營血量持續下降；陽眼中繼點 (K7) 由紅方持有。2. 敵軍與天候：區域 E4-K8 正在發生靜電風暴 (剩 23s)，區內護甲歸零！敵方 B1/B2/B5 正在 H5-I6 逼近我方。3. 主營血量：紅方主營降至 1560，主因藍方持有 F4 發射軌道打擊。4. 本輪目標：靜電風暴中重裝極度脆弱，暫緩盲目強衝 F4；先在 I7/J7  | R1→I7/hold/low_hp；R2→I6/advance/low_hp；R3→K7/evade/support；R4→I7/skirmish/low_hp；R5→I7/skirmish/support｜HQ focus_fire@H6 |
| 111.3 | [frame-02225.jpg](frames-red/frame-02225.jpg) | 10347ms | accepted | 1. 中繼點：藍方持有 F4 正在打擊我方主營（HP 降至 1380）；我方持有 K7 正在打擊藍方主營。敵軍 B1/B2/B3 正向 I6/I7 壓迫試圖奪取 K7。
2. 敵軍位置：敵方重裝與雙狗集中於 H5/H6/I5 區。
3. 我方主營血量 1380（受 F4 光束持續傷害中），此時必須守住 K7 並殲滅敵前排。
4. 戰術：R1與R2在 I7/K7 堅守點位（hold/skirmish | R1→K7/hold/low_hp；R2→I7/skirmish/low_hp；R3→L7/evade/support；R4→I7/skirmish/low_hp；R5→L7/evade/support｜HQ repair_aura@F4 |
| 127.6 | [frame-02552.jpg](frames-red/frame-02552.jpg) | 9404ms | accepted | 1. 藍方持有陰眼中繼點 (F4) 對我方主營持續打擊，主營血量剩 1260落後藍方 (1800)。目前我方持有陽眼中繼點 (K7)。
2. 藍方部隊在 H5/I6（南太極橋一帶）發動攻勢，正向我方 K7 中繼點逼近；且天候靜電風暴 (E4-K8) 使區內單位護甲歸零。
3. 我方主營血量偏低，持續需要關注，但當務之急是守住 K7 中繼點不被奪走，同時盡可能對入侵敵軍集中火力。
4. 本輪目標：R | R1→K7/hold/low_hp；R2→K7/skirmish/low_hp；R3→K7/evade/support；R4→J6/skirmish/low_hp；R5→K7/evade/support｜HQ repair_aura@F4 |
| 143.2 | [frame-02864.jpg](frames-red/frame-02864.jpg) | 9080ms | accepted | 1. 中繼點狀態：藍方持有 F4、紅方持有 K7，軌道打擊互相抵銷；K7 正面臨藍方打擊，必須堅守。 2. 敵軍動態：藍方主力推至 I6/J6 區域，逼近 K7。 3. 主營與天候：紅方主營 1080 HP 低於藍方 1200 HP；K7 處於區域性暴雨中（剩 19s），單位持續受到腐蝕。 4. 本輪作戰目標：R1 重裝繼續固守 K7 確保中繼點不失；R2 機器狗專職清理殘血敵軍；R3 工蜂 ra | R1→K7/hold/low_hp；R2→K7/advance/low_hp；R3→K7/evade/support；R4→J6/skirmish/low_hp；R5→K7/evade/support｜HQ repair_aura@K7 |
| 158.6 | [frame-03171.jpg](frames-red/frame-03171.jpg) | 12447ms | accepted | 1. 中繼點狀態：F4由藍方持有，K7由紅方持有；敵軍 B1(重裝)、B5(無人機) 正跨過 I7 橋攻擊 K7。2. 敵軍位置：藍方主力於 J6/I7 企圖壓入 K7。3. 主營血量：紅方 960 HP（低於 70%），受 F4 軌道光束影響持續扣血，需維持 repair_aura。4. 主要目標：R1與R2全力堅守 K7 迎擊 enemy heavy，R3在旁治療；R4殘血(43HP)撤回主營 | R1→K7/hold/heavy；R2→K7/advance/low_hp；R3→K7/evade/support；R4→O9/evade/nearest；R5→M7/skirmish/support｜HQ repair_aura@K7 |
| 176.6 | [frame-03532.jpg](frames-red/frame-03532.jpg) | 8388ms | accepted | 1. 陽眼中繼點(K7)正在遭受藍方主力(B1, B3)強攻，陰眼中繼點(F4)已被藍方持有並持續打擊我方主營。2. 敵軍 B1/B3 在 J6/I6 逼近 K7。3. 我方主營 HP 784，主因是敵方持有 F4 進行軌道打擊；目前首要任務是守住 K7 避免被雙中繼點壓垮，利用沙塵暴最後 11 秒近戰優勢殲滅進攻敵軍。4. 全軍集中 K7 防守集火敵方殘血單位，R3 維修工蜂全力支援 R1 重裝 | R1→K7/hold/low_hp；R2→K7/advance/low_hp；R3→K7/evade/support；R4→L7/skirmish/low_hp；R5→L7/skirmish/support｜HQ focus_fire@K7 |
| 191.3 | [frame-03827.jpg](frames-red/frame-03827.jpg) | 9447ms | accepted | 1. K7 陽眼中繼點由紅方持有，但藍方 B1、B5 正越過南太極橋強攻 K7。2. 比賽僅剩 49 秒，紅方主營 604 HP 落後藍方 1200 HP，必須死守 K7 保持軌道光束打擊。3. 全軍集中 K7 禦敵，工蜂持續搶修重裝與機器狗，調低撤退血線避免關鍵時刻離場丟失中繼點。 | R1→K7/hold/low_hp；R2→K7/advance/low_hp；R3→K7/evade/support；R4→K7/skirmish/low_hp；R5→K7/skirmish/low_hp｜HQ focus_fire@K7 |
| 206.9 | [frame-04138.jpg](frames-red/frame-04138.jpg) | 10008ms | accepted | 1. 陽眼中繼點 (K7) 為紅方持有，但藍方主力 (B1, B5) 正在 K7 附近交戰爭奪；陰眼 (F4) 為藍方持有。2. K7 區域有藍方重裝與無人機逼近。3. 剩餘 33 秒，紅方主營 484 HP 低於藍方 600 HP，必須堅守 K7 以維持軌道打擊輸出消滅藍方主營血量差距。4. 本輪目標：全軍死守 K7 陽眼中繼點，集火殘血與敵方重裝，絕不撤退。 | R1→K7/hold/heavy；R2→K7/advance/low_hp；R3→K7/evade/support；R4→K7/skirmish/low_hp；R5→K7/skirmish/low_hp｜HQ focus_fire@K7 |
| 222.9 | [frame-04459.jpg](frames-red/frame-04459.jpg) | 13493ms | accepted | 1. 中繼點狀況：陽眼中繼點(K7)由紅方持有，藍方重裝B1位於J6/J7侵襲K7圈邊；陰眼中繼點(F4)由藍方持有。2. 敵軍位置：藍方主力於J6/J7推進。3. 局勢分析：戰鬥僅剩17秒，紅方主營304 HP對藍方600 HP，必須誓死守護K7確保軌道打擊持續輸出並中斷敵方佔領。4. 本輪目標：全員目標鎖定K7，撤退血線設為0%決死固守，R1與R2在K7強攻/固守殘血敵軍，R3工蜂持續支援醫療 | R1→K7/hold/low_hp；R2→K7/advance/low_hp；R3→K7/evade/support；R4→K7/skirmish/low_hp；R5→K7/skirmish/low_hp｜HQ focus_fire@K7 |
