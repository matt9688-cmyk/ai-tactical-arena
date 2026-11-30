【戰報】第 130 秒（剩 110 秒）｜你是藍方｜開圖 69%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1260/2400（近 10 秒 -60）模式 focus_fire 雷達 F4
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 5.3 秒後
- RL2 陽眼中繼點 K7：紅方持有｜藍方佔領中 0.5/10 秒｜下次軌道打擊 0.9 秒後
己方單位：
- B1 重裝兵 HP 445/960（46%，近期 -31）@F4→F4｜交戰｜受 1 單位攻擊（R1重裝兵@H5）承傷 31｜輸出 73｜hold/low_hp/撤25%
- B2 機器狗 HP 31/480（6%，近期 -165）@H5→F4｜撤退回血｜受 4 單位攻擊（R4無人機@J5、R1重裝兵@H5、R5無人機@J5、R2機器狗@J6）承傷 165｜輸出 110｜skirmish/low_hp/撤20%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤30%
- B4 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤30%
- B5 無人機：陣亡
視野內敵軍：
- R1 重裝兵 HP 879/960 @H5｜交戰中
- R2 機器狗 HP 66/480 @J6
- R3 維修工蜂 HP 97/300 @J6｜交戰中
- R4 無人機 HP 139/260 @J5｜交戰中
- R5 無人機 HP 100/260 @J5｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2600,"seconds":130,"secondsLeft":110,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":69,"hq":{"own":{"id":"B0","grid":"B2","hp":1260,"maxHp":2400,"hpChangeLast10s":-60,"mode":"focus_fire","radarGrid":"F4"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":445,"maxHp":960,"hpPct":46,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":31,"dmgDealtLast10s":73,"killsLast10s":0,"hpChangeLast10s":-31},{"id":"B2","type":"dog","alive":true,"hp":31,"maxHp":480,"hpPct":6,"grid":"H5","targetGrid":"F4","stance":"skirmish","focus":"low_hp","retreatHp":20,"status":"retreating","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R4","type":"drone","grid":"J5"},{"id":"R1","type":"heavy","grid":"H5"},{"id":"R5","type":"drone","grid":"J5"},{"id":"R2","type":"dog","grid":"J6"}],"attackersHidden":0,"dmgTakenLast10s":165,"dmgDealtLast10s":110,"killsLast10s":0,"hpChangeLast10s":-165},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":false,"hp":0,"maxHp":260,"hpPct":0,"grid":"I4","targetGrid":"F4","stance":"evade","focus":"low_hp","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":879,"maxHp":960,"grid":"H5","engaged":true},{"id":"R2","type":"dog","hp":66,"maxHp":480,"grid":"J6","engaged":false},{"id":"R3","type":"repair","hp":97,"maxHp":300,"grid":"J6","engaged":true},{"id":"R4","type":"drone","hp":139,"maxHp":260,"grid":"J5","engaged":true},{"id":"R5","type":"drone","hp":100,"maxHp":260,"grid":"J5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.3},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":"blue","captureProgressSec":0.5,"captureNeedSec":10,"nextStrikeInSec":0.9}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-013.cmd.json
