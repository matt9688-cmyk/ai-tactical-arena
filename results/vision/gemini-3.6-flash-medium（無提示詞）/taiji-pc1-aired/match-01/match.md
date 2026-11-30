# 第 1 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | C3GCHC |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | PC1 |
| 紅方 | gemini:gemini-3.5-flash |
| 戰術提示詞 | 無（只有規則書） |
| 勝方 | blue（藍方摧毀紅方主營） |
| 遊戲時間 / 實際耗時 | 177.7s / 227.4s |
| 藍方評分 | 71分 [A] 營25/殲4/控13/存4/賞0/勝25 |
| 紅方評分 | 34分 [C] 營9/殲5/控11/存4/賞0/勝5 |
| 回放檔 | `replays/match-2026-11-29T19-06-12-C3GCHC-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、3554 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 1500 | 900 | 15 次 / 900 | 100% | 0 | 0 | 233.3s | 1 |
| 紅方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 85.5s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 22.9s | 2 | 藍方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 178 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2280 | 1980 | 1680 | 1500 | 1500 | 1500 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1200 | 600 | 0 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| red | 12 | 12 | 12 | 0 | 0 | 0 | 0 | 否 | 9766ms | 11926ms | 74988/5233 |

## 紅方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-red/prematch.jpg) | 6991ms | 開局 | 太極地圖紅方視角，預算100點。配置1重裝兵(35)+1機器狗(20)+1維修工蜂(15)+2無人機(30)=100點。重裝與工蜂駐守J9南砲台Guard，機器狗迅速推進佔領K7陽眼中繼點，雙無人機開圖並前往F4與H4偵察敵情。 | heavy→P1/hold/heavy；dog→P3/advance/support；repair→P1/evade/support；drone→F4/skirmish/support；drone→H4/skirmish/nearest｜HQ radar_pulse@K7 |
| 0.1 | [frame-00002.jpg](frames-red/frame-00002.jpg) | 6081ms | accepted | 開局0.1秒，天候穩定。紅方單位剛從O9出發。維持開局戰術：R2機器狗迅速搶佔K7陽眼中繼點，R1重裝兵與R3工蜂推進至J9南砲台構築防線，R4與R5雙無人機分頭前往F4與H4進行全圖情報偵察。主營雷達維持掃描K7中繼點區域。 | R1→J9/hold/heavy；R2→K7/advance/support；R3→J9/evade/support；R4→F4/skirmish/support；R5→H4/skirmish/nearest｜HQ radar_pulse@K7 |
| 6 | [frame-00121.jpg](frames-red/frame-00121.jpg) | 10594ms | accepted | R2機器狗持續固守佔領K7陽眼中繼點；R1重裝配合R3工蜂推進至J9南砲台佔據戰術高地地形；R4與R5無人機在中路F4與H4一帶保持游擊拉打監視藍方主力動向；主營雷達轉向F4探查陰眼敵情。 | R1→J9/hold/heavy；R2→K7/hold/support；R3→J9/evade/support；R4→F4/skirmish/low_hp；R5→H4/skirmish/nearest｜HQ radar_pulse@F4 |
| 22.6 | [frame-00452.jpg](frames-red/frame-00452.jpg) | 10493ms | accepted | 己方 R2 機器狗在陽眼中繼點 K7 遭敵方火力壓制，重裝兵 R1 滿血停留於後方 J9 需立即前推進佇 K7 支援防線。殘血無人機 R4 (57 HP) 撤回主營 O9 補血，R3 維修工蜂跟進至 K7 持續治療前線。 | R1→K7/advance/heavy；R2→K7/hold/nearest；R3→K7/evade/support；R4→O9/evade/nearest；R5→H4/skirmish/support｜HQ radar_pulse@F4 |
| 39 | [frame-00781.jpg](frames-red/frame-00781.jpg) | 11926ms | accepted | 全圖沙塵暴剩10秒不利遠程，敵軍在K7陽眼與我方交戰，且藍方F4中繼點持續打擊我方主營。R2、R4、R5皆屬殘血狀態，將主營切換為修復光環治療周邊與後撤單位；重裝R1與機器狗R2集中火力收割K7敵軍殘血，工蜂R3持續維修前線，殘血無人機R4、R5拉回主營O9補血整隊。 | R1→K7/advance/low_hp；R2→K7/skirmish/low_hp；R3→K7/evade/support；R4→O9/evade/nearest；R5→O9/evade/support｜HQ repair_aura@F4 |
| 56.6 | [frame-01133.jpg](frames-red/frame-01133.jpg) | 11450ms | accepted | 沙塵暴期間視野與遠程射程降低，利於機器狗近戰突襲。陽眼中繼點 K7 正在爭奪中，敵方 B1/B2/B3 在 J6-K6 一帶。指揮 R1 重裝與 R2 機器狗強攻 K7 優先消滅敵方工蜂與殘血單位，R3 提供後勤，派遣 R4/R5 無人機前往前線補足沙塵暴下的視野短板。 | R1→K7/advance/support；R2→K7/advance/low_hp；R3→K7/evade/support；R4→K7/skirmish/nearest；R5→I7/skirmish/nearest｜HQ repair_aura@K7 |
| 73.9 | [frame-01478.jpg](frames-red/frame-01478.jpg) | 9960ms | accepted | 沙塵暴期間全圖視野及遠程射程降低，利用機器狗與重裝在 K7 陽眼中繼點進行近距離攔截。R1 重裝固守 J7/K7 遏止藍方 B1 推進；R2 機器狗強攻突入優先擊殺藍方 B3 工蜂；R3 工蜂跟進維修 R1；HQ 開啟雷達掃描 J7 確保視距。 | R1→K7/hold/heavy；R2→J7/advance/support；R3→J8/evade/support；R4→K7/skirmish/support；R5→K7/skirmish/nearest｜HQ radar_pulse@J7 |
| 90 | [frame-01799.jpg](frames-red/frame-01799.jpg) | 8140ms | accepted | 全圖沙塵暴期間遠程減幅，敵軍在 K7 陽眼中繼點周圍密集交戰。R1重裝與R2機器狗血量偏低，指令R3工蜂推進至 K7 補血，R1與R2轉為優先集火殘血敵軍，HQ切換為集火防衛模式保護中繼點防線。 | R1→K7/hold/low_hp；R2→J7/skirmish/low_hp；R3→K7/evade/support；R4→K7/skirmish/low_hp；R5→J7/skirmish/low_hp｜HQ focus_fire@J7 |
| 104.5 | [frame-02090.jpg](frames-red/frame-02090.jpg) | 10574ms | accepted | 敵軍主力 (B1, B3, B5) 正在 K5-L6 區域集結推進，且區域處於靜電風暴中（護甲歸零）。將主營砲台與無人機/機器狗集火目標鎖定敵方前線與後勤 (K6)，R3 工蜂持續在 K7 幫 R1 重裝與 R2 機器狗補血守護陽眼中繼點。 | R1→K7/hold/heavy；R2→K6/skirmish/low_hp；R3→K7/evade/support；R4→K6/skirmish/support；R5→K6/skirmish/low_hp｜HQ focus_fire@K6 |
| 121 | [frame-02420.jpg](frames-red/frame-02420.jpg) | 8768ms | accepted | 藍方已佔領陽眼中繼點(K7)並持續遠程打擊我方主營。我方全軍位於L7-L9，R3工蜂狀態完好。全軍集中推向K7爭奪中繼點，優先擊殺敵方B3工蜂與殘血單位以中斷佔領並奪回控制權。 | R1→K7/hold/support；R2→K7/advance/support；R3→K7/evade/support；R4→K7/skirmish/low_hp；R5→K7/skirmish/low_hp｜HQ focus_fire@K7 |
| 136.1 | [frame-02721.jpg](frames-red/frame-02721.jpg) | 9672ms | accepted | 藍方控制雙中繼點且我方主營血量偏低。K7 陽眼中繼點正爆發激烈交戰，敵方 B1 重裝與 B3 工蜂在場。我方 R4、R5 無人機與 R2 機器狗皆已殘血。調整 R1 重裝推進 K7 並優先清理殘血單位，R2 機器狗轉為游擊尋求殘血收割，R4/R5 提高撤退血線避免無謂損失，R3 工蜂於 L8 後方持續進行維修支援。 | R1→K7/advance/low_hp；R2→K7/skirmish/low_hp；R3→L8/evade/support；R4→K7/skirmish/low_hp；R5→K7/skirmish/low_hp｜HQ focus_fire@K7 |
| 151.8 | [frame-03037.jpg](frames-red/frame-03037.jpg) | 8971ms | accepted | 紅方主營血量危急(540)，敵方佔領陽眼中繼點K7壓迫。全軍集中兵力強攻K7中繼點，R3工蜂於L8後方持續治療主力重裝與機器狗，殘血無人機與機器狗優先收割殘血敵軍。 | R1→K7/advance/heavy；R2→K7/advance/low_hp；R3→L8/evade/support；R4→K7/skirmish/low_hp；R5→K7/skirmish/low_hp｜HQ focus_fire@K7 |
| 167.1 | [frame-03342.jpg](frames-red/frame-03342.jpg) | 10557ms | accepted | 己方主營僅剩240血量瀕臨陣亡，且R1重裝兵與R4/R5無人機皆處於殘血狀態。急需將主營切換為修復光環拯救主營與後撤單位，R1拉回主營附近接受R3工蜂治療，R2機器狗與無人機保持游擊騷擾K7中繼點敵軍殘血單位。 | R1→O9/evade/low_hp；R2→K7/advance/low_hp；R3→L8/evade/support；R4→K7/skirmish/low_hp；R5→K7/skirmish/low_hp｜HQ repair_aura@K7 |
