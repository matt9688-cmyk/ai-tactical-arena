【戰報】第 40 秒（剩 200 秒）｜你是藍方｜開圖 69%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2100/2400（近 10 秒 -120）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 4.6 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 5.7 秒後
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/low_hp/撤35%
- B2 機器狗 HP 469/480（98%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/low_hp/撤30%
- B3 維修工蜂 HP 154/300（51%，近期 -140）@G6→F4｜交戰｜受 4 單位攻擊（R1重裝兵@J5、R2機器狗@H5、R4無人機@J4、R5無人機@J4）承傷 261｜輸出 0｜evade/support/撤35%
- B4 維修工蜂 HP 263/300（88%，近期 -31）@I5→F4｜交戰｜受 2 單位攻擊（R4無人機@J4、R5無人機@J4）承傷 72｜輸出 0｜evade/support/撤35%
- B5 無人機 HP 241/260（93%，近期 +40）@D4→D4｜待命｜受 4 單位攻擊（R4無人機@J4、R5無人機@J4、R1重裝兵@J5、R2機器狗@H5）承傷 35｜輸出 13｜evade/support/撤30%
視野內敵軍：
- R1 重裝兵 HP 960/960 @J5｜交戰中
- R2 機器狗 HP 433/480 @H5｜交戰中
- R3 維修工蜂 HP 300/300 @M8
- R4 無人機 HP 235/260 @J4｜交戰中
- R5 無人機 HP 234/260 @J4｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：靜電風暴 C1-I5 剩 9 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":800,"seconds":40,"secondsLeft":200,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":69,"hq":{"own":{"id":"B0","grid":"B2","hp":2100,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":35,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":469,"maxHp":480,"hpPct":98,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":154,"maxHp":300,"hpPct":51,"grid":"G6","targetGrid":"F4","stance":"evade","focus":"support","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R1","type":"heavy","grid":"J5"},{"id":"R2","type":"dog","grid":"H5"},{"id":"R4","type":"drone","grid":"J4"},{"id":"R5","type":"drone","grid":"J4"}],"attackersHidden":0,"dmgTakenLast10s":261,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-140},{"id":"B4","type":"repair","alive":true,"hp":263,"maxHp":300,"hpPct":88,"grid":"I5","targetGrid":"F4","stance":"evade","focus":"support","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"J4"},{"id":"R5","type":"drone","grid":"J4"}],"attackersHidden":0,"dmgTakenLast10s":72,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-31},{"id":"B5","type":"drone","alive":true,"hp":241,"maxHp":260,"hpPct":93,"grid":"D4","targetGrid":"D4","stance":"evade","focus":"support","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":4,"attackersVisible":[{"id":"R4","type":"drone","grid":"J4"},{"id":"R5","type":"drone","grid":"J4"},{"id":"R1","type":"heavy","grid":"J5"},{"id":"R2","type":"dog","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":35,"dmgDealtLast10s":13,"killsLast10s":0,"hpChangeLast10s":40}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"J5","engaged":true},{"id":"R2","type":"dog","hp":433,"maxHp":480,"grid":"H5","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"M8","engaged":false},{"id":"R4","type":"drone","hp":235,"maxHp":260,"grid":"J4","engaged":true},{"id":"R5","type":"drone","hp":234,"maxHp":260,"grid":"J4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4.6},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.7}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"static","name":"靜電風暴","zone":"C1-I5","secondsLeft":9}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-004.cmd.json
