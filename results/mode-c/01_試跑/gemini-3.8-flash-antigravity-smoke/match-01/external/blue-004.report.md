【戰報】第 40 秒（剩 200 秒）｜你是藍方｜開圖 68%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2160/2400（近 10 秒 -60）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 4.5 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 0.2 秒後
己方單位：
- B1 重裝兵 HP 786/960（82%，近期 -174）@G5→G5｜交戰｜受 4 單位攻擊（R2機器狗@H6、R4無人機@H6、R5無人機@H5、R1重裝兵@I5）承傷 197｜輸出 126｜hold/low_hp/撤25%
- B2 機器狗 HP 396/480（82%，近期 +184）@F4→F4｜待命｜受 4 單位攻擊（R4無人機@H6、R5無人機@H5、R1重裝兵@I5、R2機器狗@H6）承傷 93｜輸出 58｜evade/low_hp/撤40%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@F4→G4｜移動｜未受攻擊｜輸出 0｜hold/support/撤30%
- B4 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤30%
- B5 無人機：陣亡
視野內敵軍：
- R1 重裝兵 HP 960/960 @I5｜交戰中
- R2 機器狗 HP 407/480 @H6｜交戰中
- R3 維修工蜂 HP 300/300 @I6
- R4 無人機 HP 130/260 @H6｜交戰中
- R5 無人機 HP 128/260 @H5｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：靜電風暴 C1-I5 剩 9 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":800,"seconds":40,"secondsLeft":200,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":68,"hq":{"own":{"id":"B0","grid":"B2","hp":2160,"maxHp":2400,"hpChangeLast10s":-60,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":786,"maxHp":960,"hpPct":82,"grid":"G5","targetGrid":"G5","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R2","type":"dog","grid":"H6"},{"id":"R4","type":"drone","grid":"H6"},{"id":"R5","type":"drone","grid":"H5"},{"id":"R1","type":"heavy","grid":"I5"}],"attackersHidden":0,"dmgTakenLast10s":197,"dmgDealtLast10s":126,"killsLast10s":0,"hpChangeLast10s":-174},{"id":"B2","type":"dog","alive":true,"hp":396,"maxHp":480,"hpPct":82,"grid":"F4","targetGrid":"F4","stance":"evade","focus":"low_hp","retreatHp":40,"status":"idle","engaged":false,"attackersLast10s":4,"attackersVisible":[{"id":"R4","type":"drone","grid":"H6"},{"id":"R5","type":"drone","grid":"H5"},{"id":"R1","type":"heavy","grid":"I5"},{"id":"R2","type":"dog","grid":"H6"}],"attackersHidden":0,"dmgTakenLast10s":93,"dmgDealtLast10s":58,"killsLast10s":0,"hpChangeLast10s":184},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"G4","stance":"hold","focus":"support","retreatHp":30,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":false,"hp":0,"maxHp":260,"hpPct":0,"grid":"I4","targetGrid":"F4","stance":"evade","focus":"low_hp","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"I5","engaged":true},{"id":"R2","type":"dog","hp":407,"maxHp":480,"grid":"H6","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"I6","engaged":false},{"id":"R4","type":"drone","hp":130,"maxHp":260,"grid":"H6","engaged":true},{"id":"R5","type":"drone","hp":128,"maxHp":260,"grid":"H5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4.5},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":0.2}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"static","name":"靜電風暴","zone":"C1-I5","secondsLeft":9}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-004.cmd.json
