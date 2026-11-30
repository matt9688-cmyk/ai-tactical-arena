# 第 1 場紀錄

| 項目 | 內容 |
|---|---|
| 房間 | 5WAWBM |
| 模式 | 純視覺（只看圖） |
| 地圖 | taiji |
| 藍方 | gemini-3.8-flash |
| 紅方 | PC1 |
| 戰術提示詞 | AI_STRATEGY_PROMPT.md |
| 勝方 | red（時間到｜依主營剩餘血量判定 (441 vs 660)） |
| 遊戲時間 / 實際耗時 | 240s / 314.1s |
| 藍方評分 | 43分 [C] 營18/殲4/控11/存5/賞0/勝5 |
| 紅方評分 | 66分 [A] 營20/殲3/控12/存6/賞0/勝25 |
| 回放檔 | `replays/match-2026-11-30T00-34-27-5WAWBM-taiji.replay.json` |

## 主營傷害來源（回放重算）

重算結果與紀錄一致（勝方 red、4800 ticks），以下數字可信。

| 方 | 主營血量 | 淨損失 | 被中繼點打擊 | 打擊佔傷害比 | 其他傷害（約） | 回血（約） | 己方持有中繼點 | 機動單位陣亡 |
|---|---|---:|---|---:|---:|---:|---:|---:|
| 藍方 | 2400 → 441 | 1959 | 47 次 / 2820 | 100% | 0 | 861 | 171.5s | 0 |
| 紅方 | 2400 → 660 | 1740 | 29 次 / 1740 | 100% | 0 | 0 | 280.4s | 1 |

| 中繼點 | 首次佔領 | 易手次數 | 最後持有 |
|---|---|---:|---|
| 陰眼中繼點（F4） | 藍方 @ 13.8s | 2 | 紅方 |
| 陽眼中繼點（K7） | 紅方 @ 14.3s | 1 | 紅方 |

| 秒 | 0 | 30 | 60 | 90 | 120 | 150 | 180 | 210 | 240 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 藍方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 772 | 630 | 441 |
| 紅方主營 | 2400 | 2220 | 1920 | 1620 | 1320 | 1020 | 720 | 660 | 660 |

「其他傷害」與「回血」在同一 tick 同時發生時只看得到淨值，因此標示為約略值；中繼點打擊次數與傷害為精確值。

## AI 統計

| 方 | 決策次數 | 已送出 | 被接受 | 鎖定拒收 | 格式不合法 | 錯誤 | 違規收到 JSON | 開局用預設 | 平均延遲 | 最長延遲 | 思考強度 | 輸入 / 快取 / 輸出 / 思考 token | 估算費用 |
|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---|---|---:|
| blue | 12 | 12 | 12 | 0 | 0 | 0 | 0 | 否 | 14862ms | 21262ms | 預設 | 87746 / 4737 / 6527 / 13567 | - |

## 藍方 AI 決策紀錄（看到的圖 → 下的參數）

| 秒 | 看到的圖 | 延遲 | 結果 | thought | 下達參數 |
|---:|---|---:|---|---|---|
| 0 | [prematch.jpg](frames-blue/prematch.jpg) | 16618ms | 開局 | 1. 中繼點狀態：陰眼(F4)與陽眼(K7)目前皆為中立，無人佔領。2. 敵軍情報：開局迷霧尚未探開，暫無敵軍視野。3. 主營血量：己方主營 2400/2400 滿血。4. 本輪主要目標：優先以高機動機器狗搶佔陰眼中繼點 F4，重裝進駐 D4 高地掩護射擊，工蜂隨行續航，雙無人機分別偵察北太極橋(H4)與陽眼中繼點(K7)，主營雷達鎖定 F4 提供戰場視野。 | heavy→P5/hold/heavy；dog→P3/advance/support；repair→P6/evade/support；drone→P4/skirmish/support；drone→K7/skirmish/nearest｜HQ radar_pulse@F4 |
| 0.1 | [frame-00002.jpg](frames-blue/frame-00002.jpg) | 9692ms | accepted | 1. 中繼點F4與K7均為中立，無人佔領。2. 敵軍全在迷霧中尚未現身，天候穩定。3. 己方主營滿血2400無損。4. 本輪主要目標為讓機器狗B2快速直撲F4展開佔領，雙無人機分頭開圖偵察北橋H4與敵方陽眼中繼點K7，重裝與工蜂壓至D4/E4高地與掩體建立防禦陣容。 | B1→D4/hold/heavy；B2→F4/advance/support；B3→E4/evade/support；B4→H4/skirmish/support；B5→K7/skirmish/nearest｜HQ radar_pulse@F4 |
| 15.9 | [frame-00318.jpg](frames-blue/frame-00318.jpg) | 21262ms | accepted | 1. 中繼點狀態：陰眼中繼點(F4)由己方穩固持有；陽眼中繼點(K7)已被紅方佔領，已遭一次軌道打擊扣除60血。2. 敵軍態勢：J5發現紅方重裝R1，I6/J6有紅軍接戰部隊及工蜂，K7有敵軍駐防。3. 己方主營血量降至2340，確認100%來自K7軌道打擊。4. 本輪主要目標：主營雷達轉向K7照亮敵方中繼點；B1重裝從後方D4向前推進至F4前沿集結；前線B2機器狗與無人機切換游擊/規避姿態避免在 | B1→F4/advance/heavy；B2→H5/skirmish/support；B3→F4/hold/support；B4→H4/skirmish/support；B5→H5/evade/low_hp｜HQ radar_pulse@K7 |
| 41 | [frame-00821.jpg](frames-blue/frame-00821.jpg) | 15282ms | accepted | 1. 陰眼 F4 為藍方持有；陽眼 K7 為紅方持有且正對我方主營發射軌道打擊。
2. I6 發現敵方突前狗 R5，K5 有敵方重裝 R1，K6 有維修工蜂 R3。
3. 己方主營血量降至 2100，100% 來自紅方持有 K7 的軌道打擊傷害。
4. 主要目標：B1 滿血重裝推進至 H5 集火清掉殘血突前的 R5；B2 機器狗與受損無人機 B4 暫時回縮接受 B3 工蜂治療，重整陣型準備奪取 K | B1→H5/advance/low_hp；B2→G5/skirmish/low_hp；B3→G5/evade/support；B4→G4/evade/support；B5→H4/skirmish/support｜HQ radar_pulse@K7 |
| 61.4 | [frame-01227.jpg](frames-blue/frame-01227.jpg) | 15151ms | accepted | 1. 中繼點狀態：陰眼中繼點 (F4) 藍方持有；陽眼中繼點 (K7) 紅方持有且持續對我方主營進行軌道打擊。2. 敵軍情報：H6/I6 有紅方部隊 (R4/R5) 沿河側逼近，K5 有紅方重裝 (R1)，K7 內有敵工蜂 (R3)。3. 主營血量：己方主營降至 1920，損失 480 血量全因紅方佔領 K7 軌道打擊所致。4. 本輪目標：滿血 B1 重裝前推至 H5 扼守橋頭阻截，B2 狗與受損 | B1→H5/hold/nearest；B2→G5/skirmish/low_hp；B3→G4/evade/support；B4→F4/evade/support；B5→G4/skirmish/support｜HQ radar_pulse@K7 |
| 81.6 | [frame-01632.jpg](frames-blue/frame-01632.jpg) | 15679ms | accepted | 1. 中繼點狀態：藍方持有陰眼(F4)，紅方持有陽眼(K7)且正向我方主營發射軌道光束；2. 敵軍情報：H5/H6隘口有紅方機器狗(R2)交戰中，後方I5有重裝(R1)、I6有工蜂(R3)；3. 己方主營血量降至1680(70%)，完全因紅方K7中繼點軌道打擊所致；4. 戰術目標：B1重裝卡死H5扼口轉火集火殘血狗(R2)，B2殘血狗後撤至G4接受B3工蜂治療，B4/B5無人機殘血後撤F4規避以防 | B1→H5/hold/low_hp；B2→G4/skirmish/low_hp；B3→G5/evade/support；B4→F4/evade/support；B5→F4/evade/support｜HQ radar_pulse@K7 |
| 102.3 | [frame-02045.jpg](frames-blue/frame-02045.jpg) | 10452ms | accepted | 1. 中繼點狀態：F4由藍方持有；K7由紅方持有且持續對我方主營軌道打擊。
2. 敵軍狀況：H6有敵殘血狗(R2)交戰中，J5有敵重裝(R1)，J6有敵維修工蜂(R3)。
3. 主營血量：降至1500（紅方1800），主因是K7被紅方控制持續扣血。
4. 主要目標：B1重裝與B2狗集中火力擊殺H6殘血敵軍並壓制J6工蜂，工蜂B3推進至G5跟隨補血，為奪取K7清除前線障礙。 | B1→H6/advance/low_hp；B2→H6/skirmish/low_hp；B3→G5/evade/support；B4→F4/skirmish/support；B5→G4/skirmish/support｜HQ radar_pulse@K7 |
| 118.7 | [frame-02374.jpg](frames-blue/frame-02374.jpg) | 15717ms | accepted | 1. 中繼點狀態：陰眼 (F4) 由藍方持有；陽眼 (K7) 由紅方持有，紅方正持續對我方主營發動軌道打擊。2. 敵軍動向：在 H5/H6 交界處有敵軍 R2 機器狗與 R5 交戰，I5/J5 有敵軍 R1 重裝，J6 有 R3 維修工蜂。3. 己方主營血量降至 1320 HP（< 70%），主因是紅方持續佔據陽眼 (K7) 實施軌道打擊。4. 本輪主要目標：穩住 H6 接觸線，集火清剿殘血敵軍  | B1→H6/advance/low_hp；B2→H6/skirmish/low_hp；B3→G5/evade/support；B4→F4/skirmish/support；B5→G5/evade/low_hp｜HQ radar_pulse@K7 |
| 139.4 | [frame-02788.jpg](frames-blue/frame-02788.jpg) | 20724ms | accepted | 1. 中繼點狀態：陰眼(F4)藍方持有，陽眼(K7)紅方持有，雙方互扣，藍方血量1140落後紅方1200。
2. 敵軍情報：敵R2殘血狗在H6，敵R4在H6橋頭，敵R1重裝在J5，敵R3工蜂在J6掩護。
3. 主營血量：主營1140落後，主因陽眼中繼點每6秒軌道轟擊60傷，必須設法逆轉中繼點或殲敵。
4. 主要目標：注意靜電風暴(B6-H10剩20s)使護甲歸零，B1重裝不可貿然踏入H6深處；B1 | B1→H5/hold/low_hp；B2→G5/evade/low_hp；B3→H5/evade/support；B4→F4/skirmish/support；B5→G5/skirmish/low_hp｜HQ radar_pulse@K7 |
| 164.2 | [frame-03283.jpg](frames-blue/frame-03283.jpg) | 14668ms | accepted | 1. 中繼點狀態：己方持有陰眼(F4)，敵方持有陽眼(K7)，雙方軌道打擊互相扣血；2. 敵軍動向：I5有殘血R4機器狗，I6有R2重裝守南橋，K5有R1重裝，K6有R3工蜂；3. 己方主營血量900低於紅方1200且<70%，時間到將比血量落敗，需止血並保持續航；4. 本輪目標：hq切換repair_aura，B1重裝在橋頭就地消滅突前殘血R4狗並固守H5，殘血B2狗與B5無人機後拉修整，工蜂B | B1→H5/hold/low_hp；B2→F4/evade/low_hp；B3→H5/evade/support；B4→F4/skirmish/low_hp；B5→E4/evade/low_hp｜HQ repair_aura@K7 |
| 184 | [frame-03680.jpg](frames-blue/frame-03680.jpg) | 15171ms | accepted | 1. 中繼點狀態：F4（陰眼）為藍方持有但正被紅軍突入爭奪（圓環有紅弧），K7為紅方持有持續對我主營轟擊；2. 敵軍情況：紅方重裝與機甲聚集在E4-F4嘗試翻點；3. 主營血量：主營剩805血，時間僅剩56秒，若失去F4必敗；4. 核心目標：全軍撲向F4驅逐殲滅圈內敵軍，B1重裝進入F4爭奪防線，B3工蜂緊跟奶血，B2狗降撤退線協同收割殘血敵軍保住中繼點。 | B1→F4/advance/low_hp；B2→F4/advance/low_hp；B3→E4/evade/support；B4→F4/skirmish/low_hp；B5→E3/evade/low_hp｜HQ repair_aura@F4 |
| 204.3 | [frame-04085.jpg](frames-blue/frame-04085.jpg) | 12053ms | accepted | 1. 中繼點狀態：陰眼F4為紅方持有且正在向己方主營發射軌道打擊，陽眼K7亦為紅方持有。2. 敵軍情報：F4中繼點周圍有殘血紅方重裝及地面單位據守，H4附近有紅方R3。3. 主營血量：己方僅剩612且持續遭軌道轟擊，剩餘35秒若不奪回F4主營將被摧毀或判負。4. 本輪目標：決死突擊F4！全軍撤退血線設為0%禁止回撤，B1重裝與B2機器狗全力衝進F4強殺殘血敵軍並踩圈中立化，B3工蜂跟進治療，B4與 | B1→F4/advance/low_hp；B2→F4/advance/low_hp；B3→F4/advance/support；B4→F4/skirmish/low_hp；B5→E4/skirmish/low_hp｜HQ repair_aura@F4 |
| 221.9 | [frame-04439.jpg](frames-blue/frame-04439.jpg) | 12494ms | accepted | 1. 中繼點狀態：F4 陰眼中繼點與 K7 均為紅方持有，F4 圈內有紅方 R3 工蜂及地面部隊把守。2. 敵軍情報：E4-F5 聚集紅方機器狗、重裝及工蜂。3. 主營血量：己方主營降至 554，持續遭受紅方中繼點軌道打擊。4. 主要目標：比賽僅剩 18 秒且主營血量大幅落後，全軍不撤退決死突擊 F4 中繼點，優先集火殘血敵軍與輔助工蜂，力求清空圈內敵軍中立化中繼點止血。 | B1→F4/advance/low_hp；B2→F4/advance/low_hp；B3→E4/advance/support；B4→F4/skirmish/low_hp；B5→F4/skirmish/low_hp｜HQ repair_aura@F4 |
