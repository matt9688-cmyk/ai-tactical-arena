# 第 1 場｜V3.3.2_BOT-r1｜模式 C 同步回合（文字戰報）

| 項目 | 內容 |
|---|---|
| 地圖 / 種子 | taiji / 20261201 |
| 預算 | 藍 100 vs 紅 100 |
| 藍方 | mock-text（ai） |
| 紅方 | PC2（pc） |
| 規則書 | BOT_RULES.md（sha 3e72272dfb8c） |
| 戰術提示詞 | BOT_STRATEGY_PROMPT.md（sha d7cea35ba983） |
| 戰報 | 每 10 秒，共 19 回合（bot-report-1，只含迷霧內資訊） |
| 結果 | **藍方**｜藍方摧毀紅方主營 |
| 時長 | 195.9 秒（實際花費 0.6 秒） |
| 主營剩餘 | 藍 600 / 紅 0 |
| 回放重算一致 | 是 |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 blue、3918 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 600 | 1800 | 30 次 / 1800 | 100% | 0 | 0 | 182.1s | 1 |
| 紅方 | 2400 → 0 | 2400 | 31 次 / 1852 | 77% | 548 | 0 | 180.3s | 4 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.9s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 15.7s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 196 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 720 | 600 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 983 | 344 | 0 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。


## AI 統計

| 方 | 名稱 | 思考強度 | 決策 | 有效 | 格式錯 | 呼叫錯誤 | 解鎖後才生效 | 被下一回合取代 | 截斷 | 開局用預設 | 平均延遲 | 輸入/快取/輸出/思考 tokens | 估算費用 |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|
| 藍方 | mock-text | 預設 | 19 | 19 | 0 | 0 | 0 | 0 | 0 | 否 | 7ms | 0 / 0 / 0 / 0 | - |

## 藍方：戰報 → 指令

| 秒 | 己方主營 | 中繼點 | 視野內敵軍 | 受攻擊單位 | AI 想法 | 指令 | 結果 |
|---:|---:|---|---:|---|---|---|---|
| 10 | 2400 | F4:中 K7:中 | 4 | B2←3 B3←2 | mock：目標 F4 | HQ focus_fire；B1→F4 advance；B2→F4 skirmish；B3→F4 skirmish；B4→F4 evade | accepted |
| 20 | 2340 | F4:藍 K7:紅⚔ | 5 | B2←4 B3←1 B4←2 | mock：目標 K7 | HQ focus_fire；B1→K7 advance；B2→K7 skirmish；B3→K7 advance；B4→K7 evade | accepted |
| 30 | 2220 | F4:藍 K7:紅⚔ | 5 | B2←2 B4←4 | mock：目標 K7 | HQ focus_fire；B1→K7 advance；B2→K7 skirmish；B3→K7 advance；B4→K7 evade | accepted |
| 40 | 2160 | F4:藍 K7:紅⚔ | 5 | B2←3 B3←1 | mock：目標 K7 | HQ focus_fire；B1→K7 advance；B2→K7 skirmish；B3→K7 advance | accepted |
| 50 | 2040 | F4:藍 K7:紅⚔ | 3 | B1←1 B2←3 B3←2 | mock：目標 K7 | HQ focus_fire；B1→K7 advance；B2→K7 skirmish；B3→K7 skirmish | accepted |
| 60 | 1920 | F4:藍 K7:紅 | 3 | B1←1 B3←2 | mock：目標 K7 | HQ focus_fire；B1→K7 advance；B2→K7 advance；B3→K7 skirmish | accepted |
| 70 | 1860 | F4:藍 K7:紅⚔ | 2 | B1←1 B3←2 | mock：目標 K7 | HQ focus_fire；B1→K7 advance；B2→K7 advance；B3→K7 skirmish | accepted |
| 80 | 1740 | F4:藍 K7:紅⚔ | 2 | B1←2 B3←2 | mock：目標 K7 | HQ focus_fire；B1→K7 skirmish；B2→K7 advance；B3→K7 skirmish | accepted |
| 90 | 1620 | F4:藍 K7:紅 | 2 | B1←1 B2←1 | mock：目標 K7 | HQ repair_aura；B1→K7 advance；B2→K7 advance；B3→K7 advance | accepted |
| 100 | 1560 | F4:藍 K7:紅 | 2 | B1←1 B2←1 | mock：目標 K7 | HQ repair_aura；B1→K7 advance；B2→K7 advance；B3→K7 advance | accepted |
| 110 | 1440 | F4:藍 K7:紅 | 2 | B1←2 B3←1 | mock：目標 K7 | HQ repair_aura；B1→K7 skirmish；B2→K7 advance；B3→K7 advance | accepted |
| 120 | 1320 | F4:藍 K7:紅 | 2 | B1←1 B2←1 B3←1 | mock：目標 K7 | HQ repair_aura；B1→K7 advance；B2→K7 advance；B3→K7 advance | accepted |
| 130 | 1260 | F4:藍 K7:紅 | 2 | B2←1 B3←1 | mock：目標 K7 | HQ repair_aura；B1→K7 advance；B2→K7 advance；B3→K7 advance | accepted |
| 140 | 1140 | F4:藍 K7:紅 | 2 | B3←1 | mock：目標 K7 | HQ repair_aura；B1→K7 advance；B2→K7 advance；B3→K7 advance | accepted |
| 150 | 1020 | F4:藍 K7:紅 | 1 | B2←1 B3←1 | mock：目標 K7 | HQ repair_aura；B1→K7 advance；B2→K7 advance；B3→K7 advance | accepted |
| 160 | 960 | F4:藍 K7:紅 | 1 | B2←1 B3←1 | mock：目標 K7 | HQ repair_aura；B1→K7 advance；B2→K7 advance；B3→K7 advance | accepted |
| 170 | 840 | F4:藍 K7:紅 | 1 | B2←1 B3←1 | mock：目標 K7 | HQ repair_aura；B1→K7 advance；B2→K7 advance；B3→K7 advance | accepted |
| 180 | 720 | F4:藍 K7:紅 | 1 | B2←1 | mock：目標 K7 | HQ repair_aura；B1→K7 advance；B2→K7 advance；B3→K7 advance | accepted |
| 190 | 660 | F4:藍 K7:紅 | 1 | B3←1 | mock：目標 K7 | HQ repair_aura；B1→K7 advance；B2→K7 advance；B3→K7 advance | accepted |

檔案：`replay.json`（可用 GameEngineV31 重算）、`decisions-<方>.jsonl`（每回合完整戰報、提示詞、模型原始回覆、token）。
