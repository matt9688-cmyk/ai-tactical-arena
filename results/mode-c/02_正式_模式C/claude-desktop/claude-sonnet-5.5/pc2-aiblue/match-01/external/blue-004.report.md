【戰報】第 40 秒（剩 200 秒）｜你是藍方｜開圖 52%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2100/2400（近 10 秒 -120）模式 focus_fire 雷達 I6
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 4.6 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 5 秒後
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@E6→E6｜待命｜未受攻擊｜輸出 0｜hold/nearest/撤30%
- B2 機器狗：陣亡
- B3 機器狗 HP 480/480（100%，近期 +0）@E6→E6｜待命｜未受攻擊｜輸出 0｜hold/support/撤35%
- B4 維修工蜂 HP 213/300（71%，近期 -87）@G5→E6｜交戰｜受 4 單位攻擊（R4無人機@H5、R5無人機@H5、R2機器狗@H6、R1重裝兵@I5）承傷 87｜輸出 0｜hold/support/撤35%
視野內敵軍：
- R1 重裝兵 HP 960/960 @I5｜交戰中
- R2 機器狗 HP 432/480 @H6｜交戰中
- R3 維修工蜂 HP 300/300 @L8
- R4 無人機 HP 260/260 @H5｜交戰中
- R5 無人機 HP 260/260 @H5｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：靜電風暴 C1-I5 剩 9 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":800,"seconds":40,"secondsLeft":200,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":52,"hq":{"own":{"id":"B0","grid":"B2","hp":2100,"maxHp":2400,"hpChangeLast10s":-120,"mode":"focus_fire","radarGrid":"I6"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"E6","targetGrid":"E6","stance":"hold","focus":"nearest","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":false,"hp":0,"maxHp":480,"hpPct":0,"grid":"H5","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":40,"status":"dead","engaged":false,"attackersLast10s":4,"attackersVisible":[{"id":"R2","type":"dog","grid":"H6"},{"id":"R1","type":"heavy","grid":"I5"},{"id":"R4","type":"drone","grid":"H5"},{"id":"R5","type":"drone","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":248,"dmgDealtLast10s":68,"killsLast10s":0,"hpChangeLast10s":-88},{"id":"B3","type":"dog","alive":true,"hp":480,"maxHp":480,"hpPct":100,"grid":"E6","targetGrid":"E6","stance":"hold","focus":"support","retreatHp":35,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":213,"maxHp":300,"hpPct":71,"grid":"G5","targetGrid":"E6","stance":"hold","focus":"support","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R4","type":"drone","grid":"H5"},{"id":"R5","type":"drone","grid":"H5"},{"id":"R2","type":"dog","grid":"H6"},{"id":"R1","type":"heavy","grid":"I5"}],"attackersHidden":0,"dmgTakenLast10s":87,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-87}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"I5","engaged":true},{"id":"R2","type":"dog","hp":432,"maxHp":480,"grid":"H6","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"L8","engaged":false},{"id":"R4","type":"drone","hp":260,"maxHp":260,"grid":"H5","engaged":true},{"id":"R5","type":"drone","hp":260,"maxHp":260,"grid":"H5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4.6},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"static","name":"靜電風暴","zone":"C1-I5","secondsLeft":9}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B3、B4。

請把指令 JSON 存成：blue-004.cmd.json
