# 第 1 場｜V3.3.2_BOT-r1｜模式 C 同步回合（文字戰報）

| 項目 | 內容 |
|---|---|
| 地圖 / 種子 | taiji / 20261201 |
| 預算 | 藍 100 vs 紅 100 |
| 藍方 | PC2（pc） |
| 紅方 | gemini-3.8-flash-antigravity（external） |
| 規則書 | BOT_RULES.md（sha 3e72272dfb8c） |
| 戰術提示詞 | BOT_STRATEGY_PROMPT.md（sha d7cea35ba983） |
| 戰報 | 每 10 秒，共 17 回合（bot-report-1，只含迷霧內資訊） |
| 結果 | **紅方**｜紅方摧毀藍方主營 |
| 時長 | 178.1 秒（實際花費 410.7 秒） |
| 主營剩餘 | 藍 0 / 紅 2040 |
| 回放重算一致 | 是 |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、3561 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 0 | 2400 | 40 次 / 2400 | 100% | 0 | 0 | 33s | 1 |
| 紅方 | 2400 → 2040 | 360 | 6 次 / 360 | 100% | 0 | 0 | 233.4s | 1 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 75.7s | 2 | 紅方 |
| 陽眼中繼點（K7） | 紅方 @ 14.2s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 178 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1620 | 1200 | 600 | 0 |
| 紅方主營 | 2400 | 2400 | 2400 | 2220 | 2040 | 2040 | 2040 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。


## AI 統計

| 方 | 名稱 | 思考強度 | 決策 | 有效 | 格式錯 | 呼叫錯誤 | 解鎖後才生效 | 被下一回合取代 | 截斷 | 開局用預設 | 平均延遲 | 輸入/快取/輸出/思考 tokens | 估算費用 |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|
| 紅方 | gemini-3.8-flash-antigravity | 預設 | 17 | 17 | 0 | 0 | 0 | 0 | 0 | 否 | 22392ms | 0 / 0 / 0 / 0 | - |

## 紅方：戰報 → 指令

| 秒 | 己方主營 | 中繼點 | 視野內敵軍 | 受攻擊單位 | AI 想法 | 指令 | 結果 |
|---:|---:|---|---:|---|---|---|---|
| 10 | 2400 | F4:中 K7:中 | 5 | R3←1 R4←3 | 1.中繼點RL1藍佔6.1s，RL2紅佔5.8s皆未交鋒爭奪。2.敵方B2狗與B4/B5雙無人機逼近J6/J5，R4無人機受圍攻承傷57。3.己方主營無損。4. | HQ radar_pulse；R1→K7 hold；R2→K7 advance；R3→K7 evade；R4→K7 skirmish；R5→K7 evade | accepted |
| 20 | 2400 | F4:中 K7:紅 | 5 | R2←1 R3←4 R4←4 R5←2 | 1.中繼點RL2由紅方於14s佔領成功，RL1藍方佔領中8.4s。2.敵軍主力集結I5/J5/K5，B2狗殘血407，己方R3工蜂遭集火。3.己方主營無損即將發 | HQ radar_pulse；R1→K7 hold；R2→K7 advance；R3→L7 evade；R4→K7 skirmish；R5→L7 evade | accepted |
| 30 | 2400 | F4:中 K7:紅⚔ | 5 | R3←3 R4←2 R5←2 | 1.中繼點RL2由紅方持有但因敵B2狗逼近K6呈爭奪中(下次軌道打擊2.8s後)，RL1停滯。2.敵B2狗(HP 377)突入K6，其餘敵軍在J5/I5靜電風暴 | HQ radar_pulse；R1→K7 hold；R2→K6 advance；R3→L7 evade；R4→K7 skirmish；R5→L7 evade | accepted |
| 40 | 2400 | F4:中 K7:紅⚔ | 5 | R3←2 R4←1 R5←1 | 1.RL2仍由紅方持有但因B2狗在K6持續爭奪，軌道打擊延後至4.9s。2.敵B2狗降至356HP，R3工蜂在L6仍被攻擊。3.己方主營無損。4.R1與R2全力 | HQ radar_pulse；R1→K6 advance；R2→K6 advance；R3→M7 evade；R4→K7 skirmish；R5→M7 evade | accepted |
| 50 | 2400 | F4:中 K7:紅⚔ | 5 | R3←2 R4←1 R5←1 | 1.RL2仍為紅方爭奪中，下次軌道打擊1s後。2.因殘血判定轉向無人機導致B2狗未被迅速擊殺，且B2持續咬傷R3工蜂。3.己方主營無損。4.調整R1重裝與R2狗 | HQ radar_pulse；R1→K6 advance；R2→K6 advance；R3→N8 evade；R4→K7 skirmish；R5→M7 evade | accepted |
| 60 | 2400 | F4:中 K7:紅⚔ | 5 | R3←2 R4←1 R5←2 | 1.RL2仍為紅方爭奪中，軌道打擊3.1s後。2.敵B2狗深入追擊至M7已深陷包圍，B1重裝在L6，B3工蜂殘血225在K6。3.己方主營無損。4.R1重裝向L | HQ radar_pulse；R1→L7 advance；R2→M7 advance；R3→O9 evade；R4→M7 skirmish；R5→N8 evade | accepted |
| 70 | 2400 | F4:中 K7:紅 | 5 | R3←2 R4←2 R5←3 | 1.RL2陽眼中繼點已解除爭奪，5.1s後再次打擊；敵主營降至≤1800。2.敵工蜂B3殘血35@J6，敵狗B2深入N7孤軍突進，B1重裝壓在L7。3.己方主營 | HQ radar_pulse；R1→L7 advance；R2→N7 advance；R3→O9 evade；R4→J6 skirmish；R5→N8 evade | accepted |
| 80 | 2340 | F4:藍 K7:紅 | 4 | R3←2 R4←2 R5←1 | 1.RL1被藍方佔領打擊主營一次(-60)，RL2紅方持有運作中。2.R2擊殺敵工蜂B3！敵B4無人機殘血129，B2狗孤立於N7。3.己方主營2340。4.R | HQ radar_pulse；R1→L7 advance；R2→N7 advance；R3→O9 evade；R4→L5 skirmish；R5→N8 evade | accepted |
| 90 | 2220 | F4:藍 K7:紅 | 4 | R3←4 R4←2 | 1.雙方各持一處中繼點互換打擊。2.敵雙無人機皆進入大殘血(B4剩75/B5剩93)，敵B2狗在N6。3.己方主營2220。4.R4無人機低血專注清剿敵雙無人機 | HQ radar_pulse；R1→L7 advance；R2→N6 advance；R3→O9 evade；R4→L5 skirmish；R5→N7 evade | accepted |
| 100 | 2160 | F4:藍 K7:紅 | 4 | R3←2 R4←3 R5←1 | 1.R2狗切入G4/F4開始搶佔RL1(1.4s)，RL2穩定持有，敵主營已降至1500。2.敵雙無人機殘血潰逃至敵家C2/D2，B1重裝在L6，B2在I5。3 | HQ radar_pulse；R1→L6 advance；R2→F4 hold；R3→O9 evade；R4→H4 skirmish；R5→K7 evade | accepted |
| 110 | 2040 | F4:紅 K7:紅⚔ | 4 | R1←2 R2←1 R4←3 | 1.109s紅方成功佔領F4陰眼，雙中繼點全歸紅方！敵主營降至1380。2.R3工蜂陣亡，敵B2狗(349HP)與B1重裝壓迫K7陽眼造成爭奪。3.己方主營20 | HQ radar_pulse；R1→K7 hold；R2→F4 hold；R4→O9 evade；R5→K7 evade | accepted |
| 120 | 2040 | F4:紅 K7:紅⚔ | 4 | R1←2 R2←2 R4←1 | 1.雙中繼點持續由紅方持有，打擊敵主營至1200(半血)，己方主營無損2040。2.敵B2狗殘血218@J7，敵B1重裝在L6，敵無人機騷擾F4。3.己方主營健 | HQ radar_pulse；R1→K7 hold；R2→F4 hold；R4→K7 skirmish；R5→K7 evade | accepted |
| 130 | 2040 | F4:紅 K7:紅⚔ | 4 | R1←2 R2←2 R4←2 | 1.雙中繼點持續打擊敵主營至960，己方主營2040穩固領先1080血。2.敵B2狗殘血89逃至G5，B1重裝在L6，B4/B5無人機在北線。3.己方主營無損。 | HQ radar_pulse；R1→K7 hold；R2→F4 hold；R4→G5 skirmish；R5→K7 evade | accepted |
| 140 | 2040 | F4:紅 K7:紅⚔ | 4 | R1←1 R2←2 R4←4 | 1.雙中繼點持續轟炸敵主營降至780，己方主營2040血量遙遙領先。2.敵主力殘存部隊(B2/B4/B5)龜縮於自家C3/D2，B1重裝孤立於L6。3.己方主營 | HQ radar_pulse；R1→K7 hold；R2→F4 hold；R4→F4 skirmish；R5→K7 evade | accepted |
| 150 | 2040 | F4:紅 K7:紅⚔ | 4 | R1←1 R4←3 | 1.雙中繼點持續轟炸敵主營降至600，己方主營2040健康。2.敵主力(B2/B4/B5)集結於D3試圖反撲F4，B1重裝在L6纏鬥。3.己方主營無損。4.R2 | HQ radar_pulse；R1→K7 hold；R2→F4 hold；R4→F4 skirmish；R5→F4 evade | accepted |
| 160 | 2040 | F4:紅 K7:紅⚔ | 4 | R1←1 R4←3 | 1.雙中繼點持續打擊敵主營降至360(剩6次打擊即直接獲勝)，己方主營2040穩如泰山。2.敵軍在D3徘徊，B1重裝在L6殘血503。3.己方主營無損。4.全軍 | HQ radar_pulse；R1→K7 hold；R2→F4 hold；R4→F4 skirmish；R5→F4 evade | accepted |
| 170 | 2040 | F4:紅 K7:紅⚔ | 4 | R1←1 R4←3 | 1.敵主營僅剩180HP，雙中繼點即將於2s與5.6s內發動致命打擊直接終結比賽！2.敵軍主力受困D3無力回天，B1重裝在L6殘存434。3.己方主營2040健 | HQ radar_pulse；R1→K7 hold；R2→F4 hold；R4→F4 skirmish；R5→F4 evade | accepted |

檔案：`replay.json`（可用 GameEngineV31 重算）、`decisions-<方>.jsonl`（每回合完整戰報、提示詞、模型原始回覆、token）。
