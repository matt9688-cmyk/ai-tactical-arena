# 第 2 場｜V3.3.2_BOT-r1｜模式 C 同步回合（文字戰報）

| 項目 | 內容 |
|---|---|
| 地圖 / 種子 | taiji / 20261202 |
| 預算 | 藍 100 vs 紅 100 |
| 藍方 | PC2（pc） |
| 紅方 | gemini-3.8-flash-antigravity（external） |
| 規則書 | BOT_RULES.md（sha 3e72272dfb8c） |
| 戰術提示詞 | BOT_STRATEGY_PROMPT.md（sha d7cea35ba983） |
| 戰報 | 每 10 秒，共 23 回合（bot-report-1，只含迷霧內資訊） |
| 結果 | **紅方**｜時間到｜依主營剩餘血量判定 (120 vs 680) |
| 時長 | 240 秒（實際花費 550.8 秒） |
| 主營剩餘 | 藍 120 / 紅 680 |
| 回放重算一致 | 是 |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 120 | 2280 | 38 次 / 2280 | 100% | 0 | 0 | 202.9s | 3 |
| 紅方 | 2400 → 680 | 1720 | 34 次 / 2040 | 100% | 0 | 320 | 225.8s | 1 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 37.1s | 1 | 藍方 |
| 陽眼中繼點（K7） | 紅方 @ 14.2s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 720 | 420 | 120 |
| 紅方主營 | 2400 | 2400 | 2160 | 1860 | 1668 | 1421 | 1171 | 916 | 680 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。


## AI 統計

| 方 | 名稱 | 思考強度 | 決策 | 有效 | 格式錯 | 呼叫錯誤 | 解鎖後才生效 | 被下一回合取代 | 截斷 | 開局用預設 | 平均延遲 | 輸入/快取/輸出/思考 tokens | 估算費用 |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---|---:|
| 紅方 | gemini-3.8-flash-antigravity | 預設 | 23 | 23 | 0 | 0 | 0 | 0 | 0 | 否 | 22771ms | 0 / 0 / 0 / 0 | - |

## 紅方：戰報 → 指令

| 秒 | 己方主營 | 中繼點 | 視野內敵軍 | 受攻擊單位 | AI 想法 | 指令 | 結果 |
|---:|---:|---|---:|---|---|---|---|
| 10 | 2400 | F4:中 K7:中 | 5 | R3←1 R4←3 | 1.RL1藍方佔領中6.1s，RL2紅方佔領中5.8s。2.敵B2狗與B4/B5推進至J6/J5，R4無人機受圍攻。3.己方主營完好。4.R1重裝與R2狗穩守K | HQ radar_pulse；R1→K7 hold；R2→K7 advance；R3→L7 evade；R4→K7 skirmish；R5→M7 evade | accepted |
| 20 | 2400 | F4:中 K7:紅 | 5 | R2←2 R3←2 R4←2 | 1.14s紅方成功佔領K7陽眼，下次軌道打擊0.7s後；RL1藍佔8.4s。2.己方全員維持100%滿血，敵B4無人機在K6降至143，B5降至183。3.己方 | HQ radar_pulse；R1→K7 hold；R2→K6 advance；R3→L7 evade；R4→K7 skirmish；R5→M7 evade | accepted |
| 30 | 2400 | F4:中 K7:紅 | 5 | R2←2 R3←2 R4←2 | 1.RL2陽眼中繼點紅方穩固持有(無爭奪)，2.8s後再次打擊；RL1停滯。2.己方全員幾近滿血，敵B4無人機降至92殘血，B5降至139。3.己方主營無損。4 | HQ radar_pulse；R1→K7 hold；R2→K6 advance；R3→L7 evade；R4→K6 skirmish；R5→M7 evade | accepted |
| 40 | 2340 | F4:藍 K7:紅 | 5 | R2←2 R3←1 R4←4 | 1.RL1由藍方於37s佔領，RL2由紅方持有；敵主營降至2100。2.敵B2狗降至285HP@J6，R4無人機受損撤退。3.己方主營2340。4.R1重裝向J | HQ radar_pulse；R1→J6 advance；R2→J6 advance；R3→F4 evade；R4→O9 evade；R5→K6 evade | accepted |
| 50 | 2220 | F4:藍 K7:紅 | 5 | R2←2 R3←2 R4←3 | 1.R3工蜂在F4陰眼佔領已達6.2s即將逆轉控制，RL2陽眼1s後打擊；敵主營降至2040。2.R2狗承傷降至179需維修，敵B2狗殘血162@J6。3.己方 | HQ radar_pulse；R1→J6 advance；R2→K7 evade；R3→F4 evade；R4→O9 evade；R5→K7 evade | accepted |
| 60 | 2160 | F4:藍 K7:紅 | 5 | R2←2 R3←2 R4←2 R5←2 | 1.RL2陽眼穩定持有打擊敵營降至1920，RL1陰眼仍屬藍方。2.敵主力(B1/B2/B4/B5)集結壓向I6/J6/I7，敵B2狗殘血143，己方R2與R4 | HQ repair_aura；R1→J6 advance；R2→O9 evade；R3→O9 evade；R4→O9 evade；R5→K7 evade | accepted |
| 70 | 2040 | F4:藍 K7:紅⚔ | 5 | R1←1 R2←2 R3←4 R5←2 | 1.RL2陽眼爭奪中，RL1陰眼藍持；敵主營降至1800。2.主營光環大顯神威：R4滿血(259)、R2回血至359；敵B1重裝突入K7、雙無人機殘血119@J | HQ repair_aura；R1→K7 hold；R2→K7 advance；R3→O9 evade；R4→K7 skirmish；R5→K7 evade | accepted |
| 80 | 1920 | F4:藍 K7:紅⚔ | 5 | R1←1 R3←4 R4←3 R5←4 | 1.RL2陽眼爭奪中，RL1陰眼藍方持有打擊即將至；敵主營1740。2.己方全軍高血量集結，敵B2狗深入L8殘血212，雙無人機滯留K8。3.己方主營1920。 | HQ repair_aura；R1→K7 hold；R2→L8 advance；R3→O9 evade；R4→K8 skirmish；R5→L7 evade | accepted |
| 90 | 1860 | F4:藍 K7:紅⚔ | 5 | R3←4 R4←2 | 1.RL2陽眼爭奪中，RL1陰眼藍方持有；敵主營1620。2.敵B5無人機僅剩11瀕死，B2狗殘血212@L8，B4無人機132@K8。3.己方主營1860。4 | HQ repair_aura；R1→K7 hold；R2→L8 advance；R3→O9 evade；R4→K8 skirmish；R5→L7 evade | accepted |
| 100 | 1740 | F4:藍 K7:紅⚔ | 4 | R3←3 R4←2 R5←1 | 1.RL2陽眼爭奪中，RL1陰眼藍方持有；敵主營1500。2.R2狗成功擊殺敵B5無人機！敵B4無人機(132)與B2狗(217)為剩餘殘血。3.己方主營174 | HQ repair_aura；R1→K7 hold；R2→L8 advance；R3→O9 evade；R4→K8 skirmish；R5→L7 evade | accepted |
| 110 | 1680 | F4:藍 K7:紅⚔ | 4 | R3←3 | 1.RL2陽眼爭奪中，RL1陰眼藍方持有；敵主營1440。2.己方主力(R1/R2/R4/R5)全線健康，敵B4無人機(132)與B2狗(224)在K8/L8近 | HQ repair_aura；R1→K7 hold；R2→L8 advance；R3→O9 evade；R4→K8 skirmish；R5→L8 evade | accepted |
| 120 | 1668 | F4:藍 K7:紅⚔ | 4 | R2←2 R4←1 | 1.RL2陽眼爭奪中，RL1藍持打擊即將至；敵主營1320。2.敵工蜂B3在J7持續維修B2與B4，必須切斷其後勤！3.己方主營1668。4.R2狗與R4無人機 | HQ repair_aura；R1→K7 hold；R2→J7 advance；R4→J7 skirmish；R5→K7 evade | accepted |
| 130 | 1569 | F4:藍 K7:紅⚔ | 4 | R2←2 R4←1 | 1.RL2陽眼爭奪中，RL1陰眼藍持；敵主營1200。2.敵B4無人機降至82大殘血，B2狗234@L8，敵工蜂在J7。3.己方主營1569。4.R2狗與滿血R | HQ repair_aura；R1→K7 hold；R2→K8 advance；R4→K8 skirmish；R5→L7 evade | accepted |
| 140 | 1520 | F4:藍 K7:紅⚔ | 3 | R2←2 R4←1 | 1.RL2陽眼爭奪中，RL1陰眼藍方持有；敵主營1140。2.R2狗成功擊殺敵B4無人機！敵雙無人機全滅，僅剩B2狗(217)、B1重裝與B3工蜂。3.己方主營 | HQ repair_aura；R1→K7 hold；R2→L8 advance；R4→L8 skirmish；R5→L7 evade | accepted |
| 150 | 1421 | F4:藍 K7:紅⚔ | 3 | R2←2 | 1.RL2陽眼爭奪中，RL1陰眼藍持；敵主營1020，己方1421領先401血。2.敵B2狗降至188血量持續探底，敵僅剩重裝與工蜂掩護。3.己方主營1421。 | HQ repair_aura；R1→K7 hold；R2→L8 advance；R4→L8 skirmish；R5→L7 evade | accepted |
| 160 | 1320 | F4:藍 K7:紅⚔ | 3 | R2←2 | 1.RL2陽眼爭奪中，RL1陰眼藍持；敵主營降至900，己方主營1320領先420血。2.敵B2狗降至167血，敵僅存重裝與工蜂護航。3.己方主營1320。4. | HQ repair_aura；R1→K7 hold；R2→L8 advance；R4→L8 skirmish；R5→L8 evade | accepted |
| 170 | 1271 | F4:藍 K7:紅⚔ | 3 | R2←2 | 1.RL2陽眼爭奪中，RL1陰眼藍持；敵主營降至840，己方主營1271穩定領先431血。2.敵B2狗降至146HP即將崩潰，敵無其他突擊戰力。3.己方主營12 | HQ repair_aura；R1→K7 hold；R2→L8 advance；R4→L8 skirmish；R5→L8 evade | accepted |
| 180 | 1171 | F4:藍 K7:紅⚔ | 3 | R2←2 | 1.剩餘60秒，RL2爭奪中，敵主營720，己方主營1171領先451血。2.敵B2狗降至118大殘血，我方全員戰力保持高檔。3.己方主營1171血量絕對優勢。 | HQ repair_aura；R1→K7 hold；R2→L8 advance；R4→L8 skirmish；R5→L8 evade | accepted |
| 190 | 1070 | F4:藍 K7:紅⚔ | 3 | R2←2 | 1.剩餘50秒，RL2打擊即刻生效(0.1s)，敵主營降至660，己方主營1070領先410血。2.敵B2狗降至97瀕死。3.己方主營1070血量大幅領先。4. | HQ repair_aura；R1→K7 hold；R2→L8 advance；R4→L8 skirmish；R5→L8 evade | accepted |
| 200 | 1019 | F4:藍 K7:紅⚔ | 3 | R2←2 | 1.剩餘40秒，RL2爭奪中，敵主營降至540，己方主營1019領先近500血。2.敵B2狗降至71大殘血，即將遭到擊殺。3.己方主營破千安全。4.全軍持續集火 | HQ repair_aura；R1→K7 hold；R2→L8 advance；R4→L8 skirmish；R5→L8 evade | accepted |
| 210 | 916 | F4:藍 K7:紅⚔ | 3 | R2←2 | 1.剩餘30秒全圖沙塵暴，RL2爭奪中，敵主營420，己方主營916領先近500血。2.敵B2狗僅剩48大殘血。3.己方主營安全。4.全軍乘沙塵暴近戰突襲消滅4 | HQ repair_aura；R1→K7 hold；R2→L8 advance；R4→L8 skirmish；R5→L8 evade | accepted |
| 220 | 815 | F4:藍 K7:紅⚔ | 3 | R2←2 | 1.剩餘20秒，RL2爭奪中，敵主營360，己方主營815穩定領先455血。2.敵B2狗僅剩27血垂死。3.己方主營815高於敵營一倍以上。4.R1、R2、R4 | HQ repair_aura；R1→K7 hold；R2→L8 advance；R4→L8 skirmish；R5→L8 evade | accepted |
| 230 | 764 | F4:藍 K7:紅⚔ | 3 | R2←2 | 1.剩餘最後10秒！RL2爭奪中，敵主營240，己方主營764領先524血。2.敵B2狗僅剩6HP隨時暴斃。3.己方主營764血量優勢鎖定勝利。4.全軍維持當前 | HQ repair_aura；R1→K7 hold；R2→L8 advance；R4→L8 skirmish；R5→L8 evade | accepted |

檔案：`replay.json`（可用 GameEngineV31 重算）、`decisions-<方>.jsonl`（每回合完整戰報、提示詞、模型原始回覆、token）。
