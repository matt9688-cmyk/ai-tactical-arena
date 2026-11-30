# 第 1 場｜V3.3.2_BOT-r1｜模式 C 同步回合（文字戰報）

| 項目 | 內容 |
|---|---|
| 地圖 / 種子 | taiji / 20261201 |
| 預算 | 藍 100 vs 紅 100 |
| 藍方 | PC1（pc） |
| 紅方 | gemini-3.8-flash-antigravity（external） |
| 規則書 | BOT_RULES.md（sha 3e72272dfb8c） |
| 戰術提示詞 | BOT_STRATEGY_PROMPT.md（sha d7cea35ba983） |
| 戰報 | 每 10 秒，共 23 回合（bot-report-1，只含迷霧內資訊） |
| 結果 | **紅方**｜時間到｜依主營剩餘血量判定 (431 vs 2160) |
| 時長 | 240 秒（實際花費 442.4 秒） |
| 主營剩餘 | 藍 431 / 紅 2160 |
| 回放重算一致 | 是 |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 431 | 1969 | 38 次 / 2280 | 100% | 0 | 311 | 23.3s | 3 |
| 紅方 | 2400 → 2160 | 240 | 4 次 / 240 | 100% | 0 | 0 | 226.1s | 0 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 216.8s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 14s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 720 | 420 | 431 |
| 紅方主營 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2400 | 2160 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。


## AI 統計

| 方 | 名稱 | 思考強度 | 決策 | 有效 | 格式錯 | 呼叫錯誤 | 解鎖後才生效 | 被下一回合取代 | 截斷 | 開局用預設 | 平均延遲 | 輸入/快取/輸出/思考 tokens | 估算費用 |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|
| 紅方 | gemini-3.8-flash-antigravity | 預設 | 23 | 23 | 0 | 0 | 0 | 0 | 0 | 否 | 17074ms | 0 / 0 / 0 / 0 | - |

## 紅方：戰報 → 指令

| 秒 | 己方主營 | 中繼點 | 視野內敵軍 | 受攻擊單位 | AI 想法 | 指令 | 結果 |
|---:|---:|---|---:|---|---|---|---|
| 10 | 2400 | F4:中 K7:中 | 5 | R2←3 R5←3 | 1. RL1藍方佔領中6.1s，RL2紅方佔領中6.0s，雙方即將各自佔領。2. 敵方5單位全現：B1重裝@F4、B3工蜂@G4、B2狗@I5、B4/B5無人機 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→K7 evade；R4→K7 evade；R5→K7 skirmish | accepted |
| 20 | 2400 | F4:中 K7:紅 | 5 | R2←4 R3←3 R4←3 R5←3 | 1. RL1藍方佔領8.6s即將完成；RL2紅方已於14s成功佔領，即將發動軌道打擊。2. 敵軍全軍壓至I5-K5，B2狗及B4/B5無人機在前，B1重裝與B3 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 30 | 2400 | F4:中 K7:紅 | 5 | R2←4 R3←3 R4←3 | 1. RL1藍軍全軍南下已無人佔領(停在8.6s中立)；RL2我方牢牢持有，2.6s後發動軌道打擊。2. 敵方全體在I5-K6衝擊K7，B1重裝身處靜電風暴區( | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 40 | 2400 | F4:中 K7:紅 | 5 | R2←4 | 1. RL1仍為中立無人佔領；RL2我方持續持有，軌道打擊穩定輸出敵方主營。2. 敵軍聚集I5-K6但無法突破我方陣地；B2狗HP續降至405；我方R2雖承受2 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 50 | 2400 | F4:中 K7:紅 | 5 | R2←4 | 1. RL1維持中立停頓；RL2我方持續佔有，0.8s後再次進行軌道打擊。2. 敵軍僵持於I5-K6無法推進，B2機器狗血量降至384；我方承受287傷害被雙工 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 60 | 2400 | F4:中 K7:紅 | 5 | R2←4 | 1. RL1維持中立停滯；RL2我方持續持有，軌道打擊穩定削弱敵主營。2. 敵軍陣線無法越雷池一步，B2狗血量續降至358；我方全員在雙工蜂守護下血量保持100 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 70 | 2400 | F4:中 K7:紅 | 5 | R2←4 | 1. RL1維持中立停擺；RL2我方持續持有，軌道打擊成效顯著。2. 敵方主營估算已降至1800以下；敵軍B2狗HP續降至337；我方K7守軍全體滿血。3. 己 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 80 | 2400 | F4:中 K7:紅 | 5 | R2←4 | 1. RL1依舊停留在8.6s未被佔領；RL2我方穩固持有，1秒後再度實施軌道打擊。2. 敵軍B2機器狗血量降至316；我方R2雖承受293傷害但持續被雙工蜂治 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 90 | 2400 | F4:中 K7:紅 | 5 | R2←4 | 1. RL1依舊停留在8.6s未被佔領；RL2我方持續佔有，3.1s後再次打擊敵方主營。2. 敵軍B2機器狗血量降至292，敗相已現；我方承受傷害持續被雙工蜂治 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 100 | 2400 | F4:中 K7:紅 | 5 | R2←4 | 1. RL1仍停在8.6s中立；RL2我方持續持有，穩定實施軌道打擊。2. 敵軍B2機器狗血量降至265；天候暴雨在B7-F10不影響我方K7；我方全員滿血防禦 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 110 | 2400 | F4:中 K7:紅 | 5 | R2←4 | 1. RL1維持8.6s未佔領；RL2我方牢固控制，1.3s後再次發射軌道打擊。2. 敵軍B2機器狗血量降至244，已逼近撤退線；我方承受傷害持續被雙工蜂治癒， | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 120 | 2400 | F4:中 K7:紅 | 5 | R2←4 | 1. RL1仍處於8.6s中立；RL2我方持續佔領，3.4s後發動軌道打擊。2. 敵軍B2機器狗血量降至219，即將觸發撤退或被擊毀；我方防線固若金湯，全員滿血 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 130 | 2400 | F4:中 K7:紅 | 5 | R2←4 | 1. RL1維持中立停滯；RL2我方持續持有，敵方主營血量已降至1200以下。2. 敵軍B2機器狗血量降至198；我方承受287傷害依然被雙工蜂完美補滿。3.  | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 140 | 2400 | F4:中 K7:紅 | 5 | R2←4 R5←2 | 1. RL1在迷霧中保持中立；RL2我方持續佔領，1.5s後再次進行軌道打擊。2. 敵軍B2機器狗血量降至176(殘血)；我方K7守軍全體健康滿血。3. 己方主 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 150 | 2400 | F4:中 K7:紅 | 5 | R2←4 R5←2 | 1. RL1在迷霧中；RL2我方持續佔領，3.6s後發動軌道打擊。2. 敵軍B2機器狗血量降至146，敗局已定；我方承受241傷害依然維持滿血。3. 己方主營2 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 160 | 2400 | F4:中 K7:紅 | 5 | R2←4 R5←2 | 1. RL1在迷霧中保持中立；RL2我方持續佔領，軌道打擊持續削弱敵主營。2. 敵軍B2機器狗血量降至125(26%)，即將觸發撤退或陣亡；我方全員100%滿血 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 170 | 2400 | F4:中 K7:紅 | 5 | R2←4 R5←2 | 1. RL1在迷霧中保持中立；RL2我方持續佔領，1.8s後再次打擊敵方主營。2. 敵軍B2機器狗血量降至99(已低於25%撤退線)，即將潰敗或被消滅；我方防線 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 180 | 2400 | F4:中 K7:紅 | 5 | R2←4 | 1. RL1在迷霧中保持中立；RL2我方持續佔領，剩餘60秒主營優勢巨大。2. 敵軍B2機器狗血量降至78瀕臨陣亡；我方防禦陣地穩如泰山全員滿血。3. 己方主營 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 190 | 2400 | F4:中 K7:紅 | 5 | R2←4 | 1. RL1在迷霧中保持中立；RL2我方持續佔領，敵方主營血量已跌破600。2. 敵軍B2狗僅剩57血；我方全軍滿血無損，防線無懈可擊。3. 己方主營2400滿 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 200 | 2400 | F4:中 K7:紅 | 5 | R2←4 | 1. RL1在迷霧中保持中立；RL2我方持續佔領，軌道打擊穩定輸出。2. 敵軍B2機器狗僅剩34血，即將陣亡；我方全員滿血防禦無損。3. 己方主營2400滿血。 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 210 | 2400 | F4:中 K7:紅 | 5 | R2←4 R5←3 | 1. RL1在迷霧中保持中立；RL2我方牢固控制，持續軌道轟炸。2. 敵軍B2機器狗僅剩7血，下一秒即將陣亡；我方全員滿血，勝局已定。3. 己方主營2400滿血 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 220 | 2340 | F4:藍 K7:紅 | 3 | R2←3 R5←1 | 1. RL1被藍方佔領發動1次打擊；RL2我方持續佔領，剩餘20秒比數2340:≤600勝券在握。2. 我方擊殺敵B2機器狗！敵B4無人機亦被打殘至37血；我方 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |
| 230 | 2220 | F4:藍 K7:紅 | 1 | R2←3 | 1. RL1藍方持有；RL2紅方持有，最後10秒我方主營領先超過1600血量。2. 敵方無人機群全數覆滅，僅剩B1孤軍；我方全員存活。3. 己方主營2220。4 | HQ radar_pulse；R1→K7 hold；R2→K7 hold；R3→L7 evade；R4→L7 evade；R5→L6 skirmish | accepted |

檔案：`replay.json`（可用 GameEngineV31 重算）、`decisions-<方>.jsonl`（每回合完整戰報、提示詞、模型原始回覆、token）。
