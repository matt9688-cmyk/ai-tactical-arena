# 第 3 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | PKFUGE |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | PC2 |
| 紅方 | gemini-3.8-flash |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | red（紅方摧毀藍方主營） |
| 遊戲時間 / 實際耗時 | 239.1s / 310.5s |
| 藍方評分 | 42分 [C] 營19/殲3/控12/存3/賞0/勝5 |
| 紅方評分 | 91分 [S+] 營25/殲20/控13/存5/賞3/勝25 |
| 回放檔 | `replays/match-2026-11-30T01-29-28-PKFUGE-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、4782 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 0 | 2400 | 40 次 / 2359 | 98% | 41 | 0 | 165.3s | 5 |
| 紅方 | 2400 → 554 | 1846 | 28 次 / 1680 | 91% | 166 | 0 | 231.6s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 67.3s | 2 | 紅方 |
| 陽眼中繼點（K7） | 紅方 @ 14.2s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 239 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 720 | 420 | 0 |
| 紅方主營 | 2400 | 2400 | 2234 | 1994 | 1694 | 1394 | 1094 | 794 | 554 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 思考強度 | 輸入 / 快取 / 輸出 / 思考 token | 估算費用 |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|---|---:|
| red | 12 | 12 | 12 | 0 | 0 | 0 | 0 | 否 | 15155ms | 20040ms | 預設 | 87719 / 4619 / 6266 / 11722 | - |

## 紅方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-red/prematch.jpg) | 14420ms | 開局 | 1. 中繼點狀態：陽眼中繼點(K7)與陰眼中繼點(F4)皆為中立，進度為零尚無人佔領。2. 敵軍情報：敵方全軍隱於迷霧中，尚未探明。3. 己方主營血量：滿血 2400/2400，尚未受損。4. 本輪主要目標：開局以總計100點配兵（1重裝+1狗+1工蜂+2無人機），由機器狗高速進佔K7、重裝與工蜂隨後進駐固守，雙無人機分別偵察北太極橋(H4)與南太極橋(I7)開圖防止被偷襲。 | heavy→P3/hold/heavy；dog→P3/advance/support；repair→P3/evade/support；drone→H4/skirmish/nearest；drone→I7/skirmish/nearest｜HQ radar_pulse@K7 |
| 0.1 | [frame-00002.jpg](frames-red/frame-00002.jpg) | 13206ms | accepted | 1. 陽眼中繼點 K7 與陰眼中繼點 F4 目前均為中立，無人佔領。2. 敵軍尚未出現在視野內，處於迷霧中。3. 己方主營 2400 滿血，開局未受損。4. 本輪主要目標為快速以機器狗與重裝搶佔己方側中繼點 K7 並建立防線，雙無人機分別飛向北太極橋 H4 與南太極橋 I7 開圖偵察。 | R1→K7/hold/heavy；R2→K7/hold/support；R3→L7/evade/support；R4→H4/skirmish/support；R5→I7/skirmish/support｜HQ radar_pulse@K7 |
| 18.8 | [frame-00375.jpg](frames-red/frame-00375.jpg) | 13620ms | accepted | 1. 陽眼中繼點(K7)已由紅方佔領，陰眼中繼點(F4)中立。2. 敵軍B1重裝在H5、B2機器狗在J5正撲向我方、B5無人機在I6、B3工蜂在I7、B4無人機在I9。3. 主營血量2400滿血，即將開始對敵方主營軌道打擊。4. 當前首要目標為固守K7中繼點，殲滅撲進的敵軍B2機器狗，工蜂與受損無人機撤至二線安全治療。 | R1→K7/hold/low_hp；R2→K7/advance/low_hp；R3→L7/evade/support；R4→L7/evade/support；R5→J7/skirmish/low_hp｜HQ radar_pulse@I6 |
| 37.8 | [frame-00755.jpg](frames-red/frame-00755.jpg) | 15968ms | accepted | 1. 陽眼中繼點(K7)由己方完全持有中，陰眼中繼點(F4)中立；2. 藍方B1重裝壓在I6、B4無人機在J8、B2機器狗奇襲至O8威脅主營；3. 己方主營HP 2391微損無礙；4. 主要目標為固守K7中繼點維持軌道轟炸，同時HQ與部隊合力殲滅突入主營周圍的B2。 | R1→K7/hold/nearest；R2→K7/hold/low_hp；R3→L8/evade/support；R4→P10/evade/low_hp；R5→K8/skirmish/support｜HQ focus_fire@I6 |
| 58.6 | [frame-01173.jpg](frames-red/frame-01173.jpg) | 20040ms | accepted | 1. 中繼點狀態：陽眼中繼點(K7)由紅方持有中，但敵軍B1重裝正在圈內爭奪；陰眼中繼點(F4)為中立但有藍方進度弧。2. 敵軍情報：B1重裝突入K7（受靜電風暴影響護甲歸零變脆），B2機器狗位於N6附近，B4無人機位於H9/I9河道附近。3. 己方主營血量：2234/2400，目前尚稱健康。4. 主要目標：趁靜電風暴破甲時機，R1與R2在K7集中火力殲滅突入中繼點的敵方B1重裝，確保中繼點持有權 | R1→K7/hold/low_hp；R2→K7/advance/low_hp；R3→O9/evade/support；R4→L8/skirmish/nearest；R5→J8/skirmish/low_hp｜HQ focus_fire@K7 |
| 82.8 | [frame-01656.jpg](frames-red/frame-01656.jpg) | 14966ms | accepted | 1. 中繼點狀態：紅方持有K7陽眼中繼點，藍方持有F4陰眼中繼點；藍方B1重裝已逼近K7爭奪。2. 敵軍情報：藍方重裝B1正在K7與我軍纏鬥。天候靜電風暴僅剩2秒即將解除。3. 己方主營HP 2054，藍方1800，主營失血主因是敵佔F4造成的軌道打擊。4. 本輪目標：R1重裝與R2機器狗全力圍剿入侵K7的藍方B1，鞏固陽眼中繼點；R4/R5無人機在邊緣協同輸出；R3工蜂回防O9主營回血，HQ切換 | R1→K7/hold/nearest；R2→K7/advance/nearest；R3→O9/evade/support；R4→L7/skirmish/low_hp；R5→L7/skirmish/low_hp｜HQ repair_aura@F4 |
| 102.8 | [frame-02057.jpg](frames-red/frame-02057.jpg) | 13862ms | accepted | 1. 中繼點狀態：陽眼(K7)己方持有並由R1駐守；陰眼(F4)藍方持有，持續軌道打擊己方主營。
2. 敵軍動向：敵方B2重裝正自I6向南太極橋(I7)逼近K7；敵方B1重裝在D3壓制己方R2狗；敵方無人機在F3。
3. 己方主營血量1874，受F4軌道轟炸持續失血中。
4. 主要目標：全力守住K7陽眼中繼點擊退B2；R2脫離接觸後撤保命；殘血無人機拉回己方腹地；R3工蜂就近支援修復。 | R1→K7/hold/heavy；R2→K7/evade/nearest；R3→K8/evade/support；R4→M8/evade/nearest；R5→M8/evade/nearest｜HQ repair_aura@I7 |
| 122 | [frame-02441.jpg](frames-red/frame-02441.jpg) | 16243ms | accepted | 1. 中繼點現狀：藍方持陰眼(F4)，紅方持陽眼(K7)，各受軌道打擊，但紅方主營血量1694領先藍方1320達374點，拖至時間結束即勝。2. 敵軍情報：B2重裝在主營B2防守，F4有B4活動，敵未大舉渡河壓迫K7。3. 己方主營受F4軌道轟炸中，但血量具顯著優勢；R2殘血撤退中，天候靜電風暴覆蓋H2-N6。4. 主要目標：穩守K7陽眼中繼點不失，護送R2回防回血，全軍嚴防冒進白給，保持血量優勢 | R1→K7/hold/heavy；R2→N8/evade/nearest；R3→K7/evade/support；R4→M7/skirmish/support；R5→L8/skirmish/support｜HQ repair_aura@F4 |
| 143.2 | [frame-02863.jpg](frames-red/frame-02863.jpg) | 15406ms | accepted | 1. 中繼點狀態：F4由藍方持有，K7由紅方持有；雙方持續承受中繼點打擊，但藍方主營僅剩1080，紅方1454，維持現狀紅方必勝。2. 敵軍動態：藍方主力B1在C3，B2在H5附近，未對K7形成直接威脅。3. 主營血量：紅方領先374血，首要之務是穩固防守K7並保全殘血單位。4. 本輪目標：R1固守K7確保軌道打擊不中斷，R4/R5殘血無人機迅速撤回後方防線，R2回防主營回血，R3工蜂進駐K7提供 | R1→K7/hold/nearest；R2→O9/evade/nearest；R3→K7/evade/support；R4→M7/evade/nearest；R5→M7/evade/nearest｜HQ repair_aura@I7 |
| 156.7 | [frame-03133.jpg](frames-red/frame-03133.jpg) | 10834ms | accepted | 1. 中繼點狀態：陰眼F4為藍方持有，陽眼K7為紅方持有並有R1重裝固守。2. 敵軍情報：B1重裝在F4、B2在D4高地、B4無人機在H6河道附近。3. 己方主營1334 HP領先敵方960 HP，雙方各持一處中繼點互相消耗。4. 主要目標：剩餘83秒且血量領先，首要任務是全員穩固防守K7陽眼中繼點，R2殘血機器狗撤回主營回血，R3工蜂持續維修R1重裝，無人機後撤協防，絕不冒進。 | R1→K7/hold/nearest；R2→O9/evade/nearest；R3→K7/evade/support；R4→L7/skirmish/support；R5→L7/skirmish/support｜HQ repair_aura@I7 |
| 173.4 | [frame-03468.jpg](frames-red/frame-03468.jpg) | 16590ms | accepted | 1. 陽眼中繼點(K7)為紅方持有，陰眼中繼點(F4)為藍方持有；雙方互相軌道轟炸，紅方主營1154領先藍方780。2. 敵方B1(重裝)與B4(無人機)正由J6突進K7企圖奪點，且天候濃霧再起覆蓋F5-K9。3. 主營血量因F4轟炸每6秒扣60，若K7失守將逆轉落敗。4. 本輪主要目標：全軍固守並集火擊潰進攻K7的敵軍，主營開雷達破除K7周邊濃霧。 | R1→K7/hold/heavy；R2→K7/advance/support；R3→K7/evade/support；R4→K7/skirmish/support；R5→K7/skirmish/support｜HQ radar_pulse@K7 |
| 194.8 | [frame-03896.jpg](frames-red/frame-03896.jpg) | 17367ms | accepted | 1. 陽眼中繼點 K7 由紅方持有，陰眼中繼點 F4 由藍方持有，雙方軌道打擊互換中。2. 圖上見藍方重裝 B1 位於 J6，正逼近 K7 企圖爭奪中繼點。3. 己方主營 HP 974 領先藍方 HP 600，但低於 70% 且持續承受 F4 軌道打擊。4. 本輪核心目標：全軍集火消滅進入 K7 警戒圈的藍方 B1 重裝，誓死守住 K7，主營切換 repair_aura 維持後方安全，確保時間終了 | R1→K7/hold/heavy；R2→J6/advance/heavy；R3→K7/evade/support；R4→K7/skirmish/heavy；R5→L7/skirmish/heavy｜HQ repair_aura@K7 |
| 216.8 | [frame-04337.jpg](frames-red/frame-04337.jpg) | 13762ms | accepted | 1. 中繼點狀態：陰眼F4為藍方持有，陽眼K7為己方持有，雙方皆穩定持有無爭奪干擾。2. 敵軍情報：視野內未見敵軍機動單位，敵方可能已全滅或退守北方。3. 己方主營血量：因敵方F4軌道打擊目前降至734 HP，但藍方主營僅剩360 HP。4. 主要目標：距終局僅剩23秒，血量領先374點，全軍穩固防守K7陽眼中繼點防止被偷點，工蜂持續治療重裝，拖至終局即可穩操勝券。 | R1→K7/hold/nearest；R2→K7/hold/nearest；R3→K7/evade/support；R4→K7/skirmish/nearest；R5→K7/skirmish/nearest｜HQ repair_aura@K7 |
