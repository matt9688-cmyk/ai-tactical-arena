【戰報】第 70 秒（剩 170 秒）｜你是藍方｜開圖 50%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1800/2400（近 10 秒 -120）模式 repair_aura 雷達 F3
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 4.9 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 863/960（90%，近期 -92）@F3→F3｜交戰｜受 3 單位攻擊（R2機器狗@F3、R1重裝兵@H4、迷霧中 1 個）承傷 92｜輸出 115｜hold/low_hp/撤20%
- B2 機器狗 HP 247/480（51%，近期 +180）@B2→B2｜待命｜未受攻擊｜輸出 0｜evade/low_hp/撤10%
- B3 機器狗 HP 146/480（30%，近期 +41）@C2→B2｜撤退回血｜受 3 單位攻擊（R1重裝兵@H4、R2機器狗@F3、迷霧中 1 個）承傷 73｜輸出 59 擊殺 1｜evade/low_hp/撤10%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 960/960 @H4｜交戰中
- R2 機器狗 HP 204/480 @F3｜交戰中
- R3 維修工蜂 HP 300/300 @G2
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 B7-F10 剩 23 秒
本期事件：
- 63s 區域性暴雨 (B7-F10): 重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1400,"seconds":70,"secondsLeft":170,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":50,"hq":{"own":{"id":"B0","grid":"B2","hp":1800,"maxHp":2400,"hpChangeLast10s":-120,"mode":"repair_aura","radarGrid":"F3"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":863,"maxHp":960,"hpPct":90,"grid":"F3","targetGrid":"F3","stance":"hold","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R2","type":"dog","grid":"F3"},{"id":"R1","type":"heavy","grid":"H4"}],"attackersHidden":1,"dmgTakenLast10s":92,"dmgDealtLast10s":115,"killsLast10s":0,"hpChangeLast10s":-92},{"id":"B2","type":"dog","alive":true,"hp":247,"maxHp":480,"hpPct":51,"grid":"B2","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":10,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":180},{"id":"B3","type":"dog","alive":true,"hp":146,"maxHp":480,"hpPct":30,"grid":"C2","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":10,"status":"retreating","engaged":false,"attackersLast10s":3,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H4"},{"id":"R2","type":"dog","grid":"F3"}],"attackersHidden":1,"dmgTakenLast10s":73,"dmgDealtLast10s":59,"killsLast10s":1,"hpChangeLast10s":41},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"E3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"H4","engaged":true},{"id":"R2","type":"dog","hp":204,"maxHp":480,"grid":"F3","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"G2","engaged":false}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4.9},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"B7-F10","secondsLeft":23}],"events":[{"sec":63,"text":"區域性暴雨 (B7-F10): 重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-007.cmd.json
