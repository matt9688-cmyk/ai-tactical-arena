【戰報】第 110 秒（剩 130 秒）｜你是藍方｜開圖 48%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 focus_fire 雷達 K7
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 0.4 秒後
- RL2 陽眼中繼點 K7：藍方持有｜紅方佔領中 2.9/10 秒｜下次軌道打擊 3.5 秒後
己方單位：
- B1 重裝兵 HP 549/960（57%，近期 -27）@F4→F4｜交戰｜受 1 單位攻擊（R1重裝兵@F4）承傷 27｜輸出 73｜hold/nearest/撤25%
- B2 機器狗 HP 349/480（73%，近期 -88）@G5→K7｜交戰｜受 1 單位攻擊（R2機器狗@H6）承傷 88｜輸出 57｜advance/low_hp/撤15%
- B3 機器狗 HP 156/480（32%，近期 -12）@C2→F4｜撤退回血｜受 1 單位攻擊（R1重裝兵@F4）承傷 58｜輸出 19｜skirmish/nearest/撤30%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 246/960 @F4｜交戰中
- R2 機器狗 HP 213/480 @H6｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 K5-O8 剩 7 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2200,"seconds":110,"secondsLeft":130,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":48,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"focus_fire","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":549,"maxHp":960,"hpPct":57,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"nearest","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"F4"}],"attackersHidden":0,"dmgTakenLast10s":27,"dmgDealtLast10s":73,"killsLast10s":0,"hpChangeLast10s":-27},{"id":"B2","type":"dog","alive":true,"hp":349,"maxHp":480,"hpPct":73,"grid":"G5","targetGrid":"K7","stance":"advance","focus":"low_hp","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R2","type":"dog","grid":"H6"}],"attackersHidden":0,"dmgTakenLast10s":88,"dmgDealtLast10s":57,"killsLast10s":0,"hpChangeLast10s":-88},{"id":"B3","type":"dog","alive":true,"hp":156,"maxHp":480,"hpPct":32,"grid":"C2","targetGrid":"F4","stance":"skirmish","focus":"nearest","retreatHp":30,"status":"retreating","engaged":false,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"F4"}],"attackersHidden":0,"dmgTakenLast10s":58,"dmgDealtLast10s":19,"killsLast10s":0,"hpChangeLast10s":-12},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"C3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":0,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":246,"maxHp":960,"grid":"F4","engaged":true},{"id":"R2","type":"dog","hp":213,"maxHp":480,"grid":"H6","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":0.4},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"blue","visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":2.9,"captureNeedSec":10,"nextStrikeInSec":3.5}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"K5-O8","secondsLeft":7}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-011.cmd.json
