# 第 3 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | 7JVJD8 |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini:gemini-3.5-flash |
| 紅方 | PC1 |
| 戰術提示詞 | 無（只有規則書） |
| 勝方 | red（紅方摧毀藍方主營） |
| 遊戲時間 / 實際耗時 | 167.8s / 215.7s |
| 藍方評分 | 22分 [D] 營6/殲1/控6/存4/賞0/勝5 |
| 紅方評分 | 75分 [A] 營25/殲9/控11/存5/賞0/勝25 |
| 回放檔 | `replays/match-2026-11-29T19-02-24-7JVJD8-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、3357 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 55.5s | 2 |
| 紅方 | 2400 → 1871 | 529 | 10 次 / 600 | 100% | 0 | 71 | 232.8s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 33.3s | 2 | 紅方 |
| 陽眼中繼點（K7） | 紅方 @ 14.3s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 168 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1560 | 960 | 360 | 0 |
| 紅方主營 | 2400 | 2400 | 2112 | 1871 | 1871 | 1871 | 1871 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 輸入/輸出 token |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|
| blue | 11 | 11 | 11 | 0 | 0 | 0 | 0 | 否 | 9300ms | 11552ms | 69036/4237 |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 7752ms | 開局 | 太極雙環地圖藍方開局配置：總預算100點。採用1重裝(35)+1機器狗(20)+1工蜂(15)+2無人機(30)=100點黃金組合。重裝兵佔據P1(G2)北砲台高地提供遠程火力，機器狗迅速搶佔P3(F4)陰眼中繼點，工蜂隨行維護，雙無人機快速開圖與探查北橋(H4)及敵軍動向。主營開啟雷達掃描中繼點。 | heavy→P1/hold/heavy；dog→P3/advance/support；repair→P1/evade/support；drone→P3/skirmish/nearest；drone→P4/skirmish/nearest｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 6067ms | accepted | 開局 0.1 秒，依照太極雙環預定戰術執行：機器狗 B2 與無人機 B4 快速搶佔陰眼中繼點 F4；重裝 B1 與工蜂 B3 佔領 G2 北砲台建立防線；無人機 B5 前往 H4 北橋開圖偵察敵軍動向。主營保持雷達脈衝掃描 F4。 | B1→G2/hold/heavy；B2→F4/advance/support；B3→G2/evade/support；B4→F4/skirmish/nearest；B5→H4/skirmish/nearest｜HQ radar_pulse@F4 |
| 13 | [frame-00260.jpg](frames-blue/frame-00260.jpg) | 11552ms | accepted | 判讀敵情：敵軍 R2、R3、R5 集中在 I4/I5（北太極橋東側）對我方 H4 區域發起進攻，致使 B2 機器狗與 B5 無人機受傷。B4 無人機雖在 F4 陰眼中繼點但無人機無法佔領。應指示 B2 機器狗迅速進入 F4 踩點佔領，B1 重裝兵從 G2 砲台推進至 H4 橋頭封堵敵軍過橋，B3 工蜂跟進至 G4 提供治療，B5 無人機拉回 F4 避開集火，雷達轉向掃描敵前線 I5。 | B1→H4/advance/heavy；B2→F4/advance/low_hp；B3→G4/evade/support；B4→I4/skirmish/low_hp；B5→F4/skirmish/nearest｜HQ radar_pulse@I5 |
| 30.3 | [frame-00606.jpg](frames-blue/frame-00606.jpg) | 7871ms | accepted | 北太極橋頭（H4-I4）發生正面交戰，敵方維修工蜂與重裝聚集於 I4/I5。B1 重裝兵往前推進至 H4 壓制 bridge，B2 殘血狗轉往 F4 搶佔中繼點並由 B3 工蜂進行治療，B4/B5 無人機游擊集火敵方輔助單位，主營雷達掃描 I4 掌握敵軍後續動向。 | B1→H4/advance/support；B2→F4/hold/low_hp；B3→F4/evade/support；B4→G4/skirmish/support；B5→F3/skirmish/low_hp｜HQ radar_pulse@I4 |
| 44.6 | [frame-00893.jpg](frames-blue/frame-00893.jpg) | 10261ms | accepted | 藍方已佔領 F4 陰眼中繼點，B2 殘血需 B3 工蜂緊跟治療；B1 在 H3/H4 鎖定北橋，針對敵方進攻單位；兩架殘血無人機拉至 F3/E3 後方游擊並接受工蜂擴散修復。 | B1→H4/skirmish/heavy；B2→F4/hold/low_hp；B3→F4/evade/support；B4→F3/skirmish/low_hp；B5→E3/skirmish/support｜HQ radar_pulse@I4 |
| 60.9 | [frame-01218.jpg](frames-blue/frame-01218.jpg) | 9288ms | accepted | B1在H4遭受敵方R1重裝與R2機器狗夾擊血量降至483，應調派F4的B2機器狗與B3工蜂前往H4協防與治癒；無人機群前移至H4/I4火力支援並優先集火敵方殘血單位，B1提高撤退血線至45%避免被擊毀。 | B1→H4/skirmish/low_hp；B2→H4/advance/low_hp；B3→H4/evade/support；B4→H4/skirmish/low_hp；B5→H4/skirmish/low_hp｜HQ radar_pulse@I4 |
| 76.4 | [frame-01528.jpg](frames-blue/frame-01528.jpg) | 10214ms | accepted | 靜電風暴涵蓋 A2-G6 尚餘 6 秒，己方重裝 B1 與機器狗 B2 處於破甲且殘血狀態，無人機 B4/B5 亦瀕死。全軍立即向 E2 高地掩體暫退重整，由 B3 工蜂緊急維修，避開 H4 敵軍主力鋒芒。 | B1→E2/hold/heavy；B2→E2/evade/low_hp；B3→E2/evade/support；B4→E3/skirmish/nearest；B5→F4/skirmish/nearest｜HQ radar_pulse@H4 |
| 92.7 | [frame-01853.jpg](frames-blue/frame-01853.jpg) | 9694ms | accepted | 己方主力單位全部殘血且陰眼中繼點被敵佔領。立即切換主營模式為修復光環（repair_aura），指示所有殘血單位撤回主營（B2）配合維修工蜂 B3 進行快速補血與重整。 | B1→B2/evade/heavy；B2→B2/evade/low_hp；B3→B2/evade/support；B4→B2/evade/nearest；B5→B2/evade/nearest｜HQ repair_aura@F4 |
| 108.5 | [frame-02169.jpg](frames-blue/frame-02169.jpg) | 10908ms | accepted | 己方 B1 重裝與 B2 機器狗血量極低（136 HP、118 HP），敵方多名單位正在 F3/F4 逼近。必須維持主營 repair_aura 模式，指揮所有殘血單位後撤至主營 B2 範圍內配合 B3 工蜂進行集中補血與防守。 | B1→B2/skirmish/nearest；B2→B2/evade/low_hp；B3→B2/evade/support；B5→B2/evade/nearest｜HQ repair_aura@F4 |
| 125.3 | [frame-02505.jpg](frames-blue/frame-02505.jpg) | 9818ms | accepted | 己方 B1 重裝與 B2 機器狗均已極度殘血，敵軍在 F4 佔據中繼點火力猛烈。立即指令全軍撤回 B2 主營防禦圈，配合 B3 工蜂與主營 repair_aura 緊急回血休整。 | B1→B2/evade/low_hp；B2→B2/evade/low_hp；B3→B2/evade/support｜HQ repair_aura@F4 |
| 141.2 | [frame-02824.jpg](frames-blue/frame-02824.jpg) | 8236ms | accepted | 己方重裝 B1(89HP) 與機器狗 B2(118HP) 極度殘血，敵方大軍已壓境至 E3/F4 區域。必須立即全軍撤回藍方主營 B2 進行緊急維修，主營保持 repair_aura 光環最大化回血速度，避免主力陣亡導致敗局。 | B1→B2/evade/nearest；B2→B2/evade/nearest；B3→B2/evade/support｜HQ repair_aura@F4 |
| 155.8 | [frame-03116.jpg](frames-blue/frame-03116.jpg) | 8392ms | accepted | 藍方主營僅剩 240 HP 瀕臨崩潰，B1與B2均屬極殘血狀態。必須全軍撤回 B2 主營防線進行堡壘防守，主營切換為 focus_fire 強化砲台輸出打擊逼近敵軍，B3 工蜂回防主營進行緊急修復。 | B1→B2/hold/low_hp；B2→B2/evade/nearest；B3→B2/evade/support｜HQ focus_fire@F4 |
