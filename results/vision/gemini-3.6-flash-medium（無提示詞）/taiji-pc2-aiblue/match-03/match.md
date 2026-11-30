# 第 3 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | D5D2DC |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini:gemini-3.5-flash |
| 紅方 | PC2 |
| 戰術提示詞 | 無（只有規則書） |
| 勝方 | red（時間到｜依主營剩餘血量判定 (1140 vs 1200)） |
| 遊戲時間 / 實際耗時 | 240s / 306.4s |
| 藍方評分 | 60分 [A] 營13/殲20/控13/存4/賞5/勝5 |
| 紅方評分 | 58分 [B] 營13/殲5/控13/存2/賞0/勝25 |
| 回放檔 | `replays/match-2026-11-29T19-28-30-D5D2DC-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 1140 | 1260 | 21 次 / 1260 | 100% | 0 | 0 | 120s | 1 |
| 紅方 | 2400 → 1200 | 1200 | 20 次 / 1200 | 100% | 0 | 0 | 125.5s | 5 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 紅方 @ 30.3s | 2 | 藍方 |
| 陽眼中繼點（K7） | 藍方 @ 204.3s | 1 | 藍方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2400 | 2100 | 1800 | 1500 | 1200 | 1140 | 1140 | 1140 |
| 紅方主營 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2160 | 1800 | 1200 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| blue | 18 | 18 | 18 | 0 | 0 | 0 | 0 | 否 | 9033ms | 12425ms | 109324/6992 |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 9231ms | 開局 | 太極雙環地圖藍方開局，預算 100 點配置：1重裝(35)+1機器狗(20)+1維修工蜂(15)+2無人機(30)=100點。重裝駐守 P1 北砲台，機器狗推進搶佔 P3 陰眼中繼點(F4)，維修工蜂隨重裝支援，雙無人機開圖偵察北橋與戰場中央。 | heavy→P1/hold/heavy；dog→P3/advance/support；repair→P1/evade/support；drone→P4/skirmish/nearest；drone→P3/skirmish/nearest｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 7160ms | accepted | 開局階段敵軍未現身，持續推進搶佔陰眼中繼點 F4 與北砲台 G2，派 B5 無人機前往陽眼中繼點 K7 進行遠程探查。 | B1→G2/hold/heavy；B2→F4/advance/low_hp；B3→G2/evade/support；B4→H4/skirmish/support；B5→K7/skirmish/nearest｜HQ radar_pulse@F4 |
| 13.9 | [frame-00278.jpg](frames-blue/frame-00278.jpg) | 10518ms | accepted | 敵方主力出沒於 J4-L5 區域（包含重裝 R1、工蜂 R3 與機器狗 R5）。我方 B4 無人機殘血（120/260），需提高撤退血線並後撤至 F4；B2 機器狗繼續推進佔領 F4 陰眼中繼點；B5 無人機切入 J4 游擊敵方後排支援；B1 重裝於 G2 砲台持續固守；雷達掃描點移至 J5 鎖定敵軍動向。 | B1→G2/hold/heavy；B2→F4/advance/support；B3→G2/evade/support；B4→F4/evade/low_hp；B5→J4/skirmish/support｜HQ radar_pulse@J5 |
| 30.4 | [frame-00608.jpg](frames-blue/frame-00608.jpg) | 11648ms | accepted | 靜電風暴（D1-J5）生效中敵我皆歸零護甲，滿血重裝 B1 應把握破甲時機推進至 F4 爭奪中繼點並集火敵軍殘血單位；機器狗 B2 轉游擊收割；維修工蜂 B3 往前至 G4 貼身治療前線；殘血無人機 B4、B5 轉往後方要塞 B2 格避險並由工蜂修復。 | B1→F4/advance/low_hp；B2→F4/skirmish/low_hp；B3→G4/evade/support；B4→B2/evade/nearest；B5→B2/evade/nearest｜HQ radar_pulse@K7 |
| 47.8 | [frame-00956.jpg](frames-blue/frame-00956.jpg) | 9578ms | accepted | 靜電風暴即將結束，B2機器狗與B4/B5無人機血量偏低需後撤回主營治療，B1重裝兵持續推進F4爭奪陰眼中繼點，B3工蜂跟進為B1提供持續修復。 | B1→F4/advance/low_hp；B2→B2/evade/support；B3→F3/evade/support；B4→B2/evade/nearest；B5→B2/evade/nearest｜HQ radar_pulse@K7 |
| 63.5 | [frame-01271.jpg](frames-blue/frame-01271.jpg) | 10951ms | accepted | 判讀圖中戰局：F4陰眼中繼點正處於爭奪中，我方B1重裝血量良好(834)位於G3前線，B3工蜂隨行支援；B2狗與B4/B5無人機皆殘血退回B2主營周邊。天候靜電風暴位於東南區(I5-O9)，不影響西北戰局。主營切換為 repair_aura 加速後方單位補血歸隊，B1強攻F4中繼點壓制敵軍。 | B1→F4/advance/low_hp；B2→B2/evade/support；B3→F3/evade/support；B4→B2/evade/nearest；B5→B2/evade/nearest｜HQ repair_aura@K7 |
| 80.4 | [frame-01608.jpg](frames-blue/frame-01608.jpg) | 6312ms | accepted | F4陰眼點爭奪中，B1配合B3工蜂持續奪取F4；派B2機器狗前往K7搶佔中立陽眼中繼點，B5無人機飛往K7進行前瞻偵察；主營切換為集火模式增強防衛。 | B1→F4/hold/low_hp；B2→K7/advance/nearest；B3→F4/evade/support；B5→K7/skirmish/nearest｜HQ focus_fire@K7 |
| 93.5 | [frame-01870.jpg](frames-blue/frame-01870.jpg) | 10144ms | accepted | 判讀天候與戰場：I5-O9 正發生靜電風暴，南中繼點 K7 處於風暴區內；陰眼中繼點 F4 正處於爭奪狀態（紅方持有且敵方重裝 R1 在此）。藍方主營血量已降至 1740，必須優先拔除 F4 紅方中繼點以止血。將 B2 機器狗與 B1 重裝集中兵力對 F4 進行強攻與殘血集火，B3 工蜂持續前進 F4 治療，B5 無人機前往 K7 佔領並偵察。 | B1→F4/advance/low_hp；B2→F4/advance/low_hp；B3→F4/evade/support；B5→K7/skirmish/nearest｜HQ focus_fire@F4 |
| 109.7 | [frame-02193.jpg](frames-blue/frame-02193.jpg) | 8759ms | accepted | 全圖沙塵暴中，敵方占領陰眼中繼點 F4 並對我方主營造成軌道打擊。集中 B1 與 B2 強攻 F4 敵軍並優先打擊殘血單位，B3 工蜂跟進補血救援殘血機器狗，B5 無人機前往 K7 中立中繼點開圖偵察。 | B1→F4/advance/low_hp；B2→F4/advance/low_hp；B3→F4/evade/support；B5→K7/skirmish/nearest｜HQ focus_fire@F4 |
| 124.7 | [frame-02494.jpg](frames-blue/frame-02494.jpg) | 7947ms | accepted | 沙塵暴天候下遠程射程受限，F4陰眼中繼點正爆發交戰。B2機器狗極殘血(99HP)需調高撤退血線至30%並改游擊以防陣亡；B1重裝留在F4集中火力和佔領中繼點；B3工蜂跟進至F4支援治療；B5無人機繼續前往中立陽眼中繼點K7開圖探照。 | B1→F4/advance/low_hp；B2→E3/skirmish/low_hp；B3→F4/evade/support；B5→K7/skirmish/nearest｜HQ focus_fire@K7 |
| 139.1 | [frame-02782.jpg](frames-blue/frame-02782.jpg) | 8291ms | accepted | 天候「濃霧再起」覆蓋中東部區域，主營切換雷達脈衝掃描陽眼中繼點 K7 開圖；B1 固守 F4 陰眼中繼點，B2 狗進攻 F4 配合 B1 集火敵方殘血，B3 工蜂持續在 F4 支援治療重裝，B5 無人機開往 K7 偵察。 | B1→F4/hold/low_hp；B2→F4/advance/low_hp；B3→F4/evade/support；B5→K7/skirmish/nearest｜HQ radar_pulse@K7 |
| 153.8 | [frame-03076.jpg](frames-blue/frame-03076.jpg) | 9896ms | accepted | 紅方持有陰眼中繼點F4持續對我方主營造成打擊。B1重裝血量良好，目標設定F4強攻奪回中繼點；B2機器狗殘血129，調高撤退血線至35%並改為游擊姿態避免陣亡；B3維修工蜂加速前往F4支援B1修復；B5無人機繼續前往K7陽眼中繼點偵查敵情。 | B1→F4/advance/low_hp；B2→F4/skirmish/low_hp；B3→F4/evade/support；B5→K7/skirmish/nearest｜HQ radar_pulse@F4 |
| 169.8 | [frame-03396.jpg](frames-blue/frame-03396.jpg) | 8993ms | accepted | 靜電風暴覆蓋西側網格，陰眼F4已成功占領。B5無人機瀕死、B2機器狗殘血。指示B3維修工蜂隨B1重裝兵推進至陽眼中繼點K7爭奪控制權，主營雷達切換至K7掃描敵軍主力。 | B1→K7/advance/heavy；B2→F4/skirmish/low_hp；B3→K7/evade/support；B5→K7/evade/nearest｜HQ radar_pulse@K7 |
| 185.1 | [frame-03701.jpg](frames-blue/frame-03701.jpg) | 12425ms | accepted | 靜電風暴位於西半區(C1-I5)，東南側K7中繼點不受影響。敵方南方J9處有殘血單位(R4 55HP)，B1重裝配合B3工蜂全力推進搶佔K7陽眼中繼點，B1集火殘血迅速清場；B2繼續固守F4陰眼點；B5無人機於K7維持高空偵察。 | B1→K7/advance/low_hp；B2→F4/hold/nearest；B3→K7/evade/support；B5→K7/evade/low_hp｜HQ radar_pulse@K7 |
| 203.1 | [frame-04061.jpg](frames-blue/frame-04061.jpg) | 9169ms | accepted | 戰局僅剩37秒且藍方主營血量落後，全圖沙塵暴中需雙控中繼點。B1於K7繼續強佔陽眼中繼點；B3工蜂改前往F4為殘血B2機器狗補血保住陰眼中繼點；B5無人機於K7游擊偵察。全員下調撤退血線全力搶分。 | B1→K7/hold/low_hp；B2→F4/hold/nearest；B3→F4/evade/support；B5→K7/skirmish/low_hp｜HQ radar_pulse@K7 |
| 211.5 | [frame-04230.jpg](frames-blue/frame-04230.jpg) | 5542ms | accepted | 時間僅剩28.5秒，藍方同時持有陰陽雙中繼點(F4, K7)。沙塵暴持續中，戰術核心為堅守兩處中繼點至比賽結束。B2機器狗在F4殘血，B3工蜂推進至F4進行治療；B1重裝持續固守K7；HQ保持雷達脈衝確保視野。 | B1→K7/hold/low_hp；B2→F4/hold/nearest；B3→F4/evade/support；B5→K7/skirmish/low_hp｜HQ radar_pulse@F4 |
| 217 | [frame-04340.jpg](frames-blue/frame-04340.jpg) | 10593ms | accepted | 戰局剩餘最後 23 秒，藍方雖主營血量落後，但已成功佔領陰陽雙中繼點（F4、K7）。必須死守中繼點讓軌道打擊持續轟炸紅方主營。指令：B1 繼續固守 K7 陽眼中繼點；B2 固守 F4 陰眼中繼點；B3 工蜂持續前往 F4 為 B2 治療；B5 在 K7 提供空中視野警戒。降低撤退血線避免在中繼點失守。 | B1→K7/hold/nearest；B2→F4/hold/nearest；B3→F4/evade/support；B5→K7/skirmish/low_hp｜HQ radar_pulse@F4 |
| 226.6 | [frame-04532.jpg](frames-blue/frame-04532.jpg) | 7224ms | accepted | 遊戲僅剩 13.4 秒，藍方主營血量落後（1140 vs 1800）。目前雙控陰眼(F4)與陽眼(K7)中繼點，必須全力堅守兩個中繼點觸發軌道打擊並維持陣地。B1與B5固守K7，B2與前往支援的B3固守F4，主營轉為防禦火力防範敵軍最後突擊。 | B1→K7/hold/nearest；B2→F4/hold/nearest；B3→F4/evade/support；B5→K7/skirmish/nearest｜HQ focus_fire@K7 |
| 233.4 | [frame-04669.jpg](frames-blue/frame-04669.jpg) | 7438ms | accepted | 戰鬥僅剩6.6秒，藍方主營血量落後，必須堅守雙中繼點(F4、K7)持續輸出軌道打擊。B1與B5固守K7，B2固守F4，B3工蜂加速前往F4支援治療殘血機器狗。 | B1→K7/hold/nearest；B2→F4/hold/nearest；B3→F4/evade/support；B5→K7/evade/nearest｜HQ focus_fire@K7 |
