【戰報】第 60 秒（剩 180 秒）｜你是藍方｜開圖 57%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1954/2400（近 10 秒 -120）模式 focus_fire 雷達 D5
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜紅方佔領中 7.6/10 秒｜下次軌道打擊 2.8 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 3.2 秒後
己方單位：
- B1 重裝兵 HP 856/960（89%，近期 -69）@D5→D5｜交戰｜受 3 單位攻擊（R1重裝兵@F5、R4無人機@E5、R5無人機@E5）承傷 69｜輸出 130｜hold/low_hp/撤30%
- B2 機器狗：陣亡
- B3 機器狗 HP 279/480（58%，近期 -132）@E6→D5｜交戰｜受 3 單位攻擊（R2機器狗@D6、R4無人機@E5、R1重裝兵@F5）承傷 132｜輸出 129｜skirmish/low_hp/撤35%
- B4 維修工蜂 HP 109/300（36%，近期 +29）@C3→B2｜撤退回血｜受 2 單位攻擊（R4無人機@E5、R5無人機@E5）承傷 51｜輸出 0｜evade/support/撤40%
視野內敵軍：
- R1 重裝兵 HP 960/960 @F5｜交戰中
- R2 機器狗 HP 379/480 @D6｜交戰中
- R3 維修工蜂 HP 293/300 @F5
- R4 無人機 HP 22/260 @E5｜交戰中
- R5 無人機 HP 68/260 @E5｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1200,"seconds":60,"secondsLeft":180,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":57,"hq":{"own":{"id":"B0","grid":"B2","hp":1954,"maxHp":2400,"hpChangeLast10s":-120,"mode":"focus_fire","radarGrid":"D5"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":856,"maxHp":960,"hpPct":89,"grid":"D5","targetGrid":"D5","stance":"hold","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R1","type":"heavy","grid":"F5"},{"id":"R4","type":"drone","grid":"E5"},{"id":"R5","type":"drone","grid":"E5"}],"attackersHidden":0,"dmgTakenLast10s":69,"dmgDealtLast10s":130,"killsLast10s":0,"hpChangeLast10s":-69},{"id":"B2","type":"dog","alive":false,"hp":0,"maxHp":480,"hpPct":0,"grid":"H5","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":40,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"dog","alive":true,"hp":279,"maxHp":480,"hpPct":58,"grid":"E6","targetGrid":"D5","stance":"skirmish","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R2","type":"dog","grid":"D6"},{"id":"R4","type":"drone","grid":"E5"},{"id":"R1","type":"heavy","grid":"F5"}],"attackersHidden":0,"dmgTakenLast10s":132,"dmgDealtLast10s":129,"killsLast10s":0,"hpChangeLast10s":-132},{"id":"B4","type":"repair","alive":true,"hp":109,"maxHp":300,"hpPct":36,"grid":"C3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":40,"status":"retreating","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"E5"},{"id":"R5","type":"drone","grid":"E5"}],"attackersHidden":0,"dmgTakenLast10s":51,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":29}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"F5","engaged":true},{"id":"R2","type":"dog","hp":379,"maxHp":480,"grid":"D6","engaged":true},{"id":"R3","type":"repair","hp":293,"maxHp":300,"grid":"F5","engaged":false},{"id":"R4","type":"drone","hp":22,"maxHp":260,"grid":"E5","engaged":true},{"id":"R5","type":"drone","hp":68,"maxHp":260,"grid":"E5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":7.6,"captureNeedSec":10,"nextStrikeInSec":2.8},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.2}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B3、B4。

請把指令 JSON 存成：blue-006.cmd.json
