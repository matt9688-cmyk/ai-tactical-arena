【戰報】第 110 秒（剩 130 秒）｜你是藍方｜開圖 47%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1440/2400（近 10 秒 -60）模式 focus_fire 雷達 H4
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜紅方佔領中 3.4/10 秒｜下次軌道打擊 1.2 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 803/960（84%，近期 +0）@E4→E4｜交戰｜未受攻擊｜輸出 73｜hold/nearest/撤25%
- B2 機器狗 HP 229/480（48%，近期 +33）@E4→E4｜待命｜未受攻擊｜輸出 3｜hold/low_hp/撤30%
- B3 機器狗 HP 228/480（48%，近期 +31）@H5→E4｜撤退回血｜受 2 單位攻擊（R5無人機@I5、R1重裝兵@H4）承傷 156｜輸出 57｜hold/low_hp/撤35%
- B4 維修工蜂 HP 150/300（50%，近期 +0）@G4→B2｜移動｜未受攻擊｜輸出 0｜evade/support/撤0%
視野內敵軍：
- R1 重裝兵 HP 958/960 @H4｜交戰中
- R3 維修工蜂 HP 150/300 @J5
- R4 無人機 HP 75/260 @J5
- R5 無人機 HP 76/260 @I5｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2200,"seconds":110,"secondsLeft":130,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":47,"hq":{"own":{"id":"B0","grid":"B2","hp":1440,"maxHp":2400,"hpChangeLast10s":-60,"mode":"focus_fire","radarGrid":"H4"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":803,"maxHp":960,"hpPct":84,"grid":"E4","targetGrid":"E4","stance":"hold","focus":"nearest","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":73,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":229,"maxHp":480,"hpPct":48,"grid":"E4","targetGrid":"E4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":3,"killsLast10s":0,"hpChangeLast10s":33},{"id":"B3","type":"dog","alive":true,"hp":228,"maxHp":480,"hpPct":48,"grid":"H5","targetGrid":"E4","stance":"hold","focus":"low_hp","retreatHp":35,"status":"retreating","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R5","type":"drone","grid":"I5"},{"id":"R1","type":"heavy","grid":"H4"}],"attackersHidden":0,"dmgTakenLast10s":156,"dmgDealtLast10s":57,"killsLast10s":0,"hpChangeLast10s":31},{"id":"B4","type":"repair","alive":true,"hp":150,"maxHp":300,"hpPct":50,"grid":"G4","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":0,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":958,"maxHp":960,"grid":"H4","engaged":true},{"id":"R3","type":"repair","hp":150,"maxHp":300,"grid":"J5","engaged":false},{"id":"R4","type":"drone","hp":75,"maxHp":260,"grid":"J5","engaged":false},{"id":"R5","type":"drone","hp":76,"maxHp":260,"grid":"I5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":3.4,"captureNeedSec":10,"nextStrikeInSec":1.2},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-011.cmd.json
