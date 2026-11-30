【戰報】第 50 秒（剩 190 秒）｜你是藍方｜開圖 53%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2040/2400（近 10 秒 -60）模式 focus_fire 雷達 I4
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 0.7 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@G6→G5｜交戰｜未受攻擊｜輸出 133｜advance/support/撤30%
- B2 機器狗 HP 164/480（34%，近期 +19）@D3→F6｜撤退回血｜受 2 單位攻擊（R1重裝兵@I4、R2機器狗@E3）承傷 108｜輸出 123｜evade/low_hp/撤40%
- B3 機器狗 HP 214/480（45%，近期 -107）@H5→G5｜交戰｜受 2 單位攻擊（R4無人機@I5、R1重裝兵@I4）承傷 107｜輸出 133｜advance/support/撤35%
- B4 維修工蜂 HP 95/300（32%，近期 -17）@C2→F6｜撤退回血｜受 2 單位攻擊（R4無人機@I5、R5無人機@E3）承傷 61｜輸出 0｜hold/support/撤35%
視野內敵軍：
- R1 重裝兵 HP 960/960 @I4｜交戰中
- R2 機器狗 HP 405/480 @E3｜交戰中
- R3 維修工蜂 HP 161/300 @H4｜交戰中
- R4 無人機 HP 106/260 @I5｜交戰中
- R5 無人機 HP 98/260 @E3｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1000,"seconds":50,"secondsLeft":190,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":53,"hq":{"own":{"id":"B0","grid":"B2","hp":2040,"maxHp":2400,"hpChangeLast10s":-60,"mode":"focus_fire","radarGrid":"I4"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"G6","targetGrid":"G5","stance":"advance","focus":"support","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":133,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":164,"maxHp":480,"hpPct":34,"grid":"D3","targetGrid":"F6","stance":"evade","focus":"low_hp","retreatHp":40,"status":"retreating","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"I4"},{"id":"R2","type":"dog","grid":"E3"}],"attackersHidden":0,"dmgTakenLast10s":108,"dmgDealtLast10s":123,"killsLast10s":0,"hpChangeLast10s":19},{"id":"B3","type":"dog","alive":true,"hp":214,"maxHp":480,"hpPct":45,"grid":"H5","targetGrid":"G5","stance":"advance","focus":"support","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"I5"},{"id":"R1","type":"heavy","grid":"I4"}],"attackersHidden":0,"dmgTakenLast10s":107,"dmgDealtLast10s":133,"killsLast10s":0,"hpChangeLast10s":-107},{"id":"B4","type":"repair","alive":true,"hp":95,"maxHp":300,"hpPct":32,"grid":"C2","targetGrid":"F6","stance":"hold","focus":"support","retreatHp":35,"status":"retreating","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"I5"},{"id":"R5","type":"drone","grid":"E3"}],"attackersHidden":0,"dmgTakenLast10s":61,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-17}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"I4","engaged":true},{"id":"R2","type":"dog","hp":405,"maxHp":480,"grid":"E3","engaged":true},{"id":"R3","type":"repair","hp":161,"maxHp":300,"grid":"H4","engaged":true},{"id":"R4","type":"drone","hp":106,"maxHp":260,"grid":"I5","engaged":true},{"id":"R5","type":"drone","hp":98,"maxHp":260,"grid":"E3","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":0.7},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-005.cmd.json
