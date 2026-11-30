【戰報】第 50 秒（剩 190 秒）｜你是藍方｜開圖 57%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2074/2400（近 10 秒 -26）模式 focus_fire 雷達 H5
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 0.7 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 1.1 秒後
己方單位：
- B1 重裝兵 HP 925/960（96%，近期 -35）@F6→F6｜交戰｜受 1 單位攻擊（R1重裝兵@H5）承傷 35｜輸出 116｜hold/support/撤30%
- B2 機器狗：陣亡
- B3 機器狗 HP 411/480（86%，近期 -69）@C5→F6｜交戰｜受 2 單位攻擊（R1重裝兵@H5、R2機器狗@D6）承傷 69｜輸出 116｜skirmish/support/撤35%
- B4 維修工蜂 HP 81/300（27%，近期 -133）@B3→E6｜撤退回血｜受 4 單位攻擊（R4無人機@C4、R2機器狗@D6、R1重裝兵@H5、R5無人機@C4）承傷 161｜輸出 0｜evade/support/撤35%
視野內敵軍：
- R1 重裝兵 HP 960/960 @H5｜交戰中
- R2 機器狗 HP 397/480 @D6｜交戰中
- R3 維修工蜂 HP 293/300 @H6｜交戰中
- R4 無人機 HP 130/260 @C4｜交戰中
- R5 無人機 HP 162/260 @C4｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1000,"seconds":50,"secondsLeft":190,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":57,"hq":{"own":{"id":"B0","grid":"B2","hp":2074,"maxHp":2400,"hpChangeLast10s":-26,"mode":"focus_fire","radarGrid":"H5"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":925,"maxHp":960,"hpPct":96,"grid":"F6","targetGrid":"F6","stance":"hold","focus":"support","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":35,"dmgDealtLast10s":116,"killsLast10s":0,"hpChangeLast10s":-35},{"id":"B2","type":"dog","alive":false,"hp":0,"maxHp":480,"hpPct":0,"grid":"H5","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":40,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"dog","alive":true,"hp":411,"maxHp":480,"hpPct":86,"grid":"C5","targetGrid":"F6","stance":"skirmish","focus":"support","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H5"},{"id":"R2","type":"dog","grid":"D6"}],"attackersHidden":0,"dmgTakenLast10s":69,"dmgDealtLast10s":116,"killsLast10s":0,"hpChangeLast10s":-69},{"id":"B4","type":"repair","alive":true,"hp":81,"maxHp":300,"hpPct":27,"grid":"B3","targetGrid":"E6","stance":"evade","focus":"support","retreatHp":35,"status":"retreating","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R4","type":"drone","grid":"C4"},{"id":"R2","type":"dog","grid":"D6"},{"id":"R1","type":"heavy","grid":"H5"},{"id":"R5","type":"drone","grid":"C4"}],"attackersHidden":0,"dmgTakenLast10s":161,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-133}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"H5","engaged":true},{"id":"R2","type":"dog","hp":397,"maxHp":480,"grid":"D6","engaged":true},{"id":"R3","type":"repair","hp":293,"maxHp":300,"grid":"H6","engaged":true},{"id":"R4","type":"drone","hp":130,"maxHp":260,"grid":"C4","engaged":true},{"id":"R5","type":"drone","hp":162,"maxHp":260,"grid":"C4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":0.7},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":1.1}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B3、B4。

請把指令 JSON 存成：blue-005.cmd.json
