【戰報】第 40 秒（剩 200 秒）｜你是藍方｜開圖 52%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2100/2400（近 10 秒 -120）模式 focus_fire 雷達 I5
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 4.6 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F6→F5｜交戰｜未受攻擊｜輸出 119｜advance/support/撤30%
- B2 機器狗 HP 146/480（30%，近期 -72）@H4→E6｜撤退回血｜受 2 單位攻擊（R2機器狗@H3、R1重裝兵@J4）承傷 211｜輸出 118｜evade/low_hp/撤40%
- B3 機器狗 HP 322/480（67%，近期 +0）@G6→G5｜交戰｜未受攻擊｜輸出 108｜advance/support/撤35%
- B4 維修工蜂 HP 112/300（37%，近期 -103）@G5→F5｜交戰｜受 2 單位攻擊（R4無人機@H5、R5無人機@H5）承傷 103｜輸出 0｜hold/support/撤35%
視野內敵軍：
- R1 重裝兵 HP 960/960 @J4｜交戰中
- R2 機器狗 HP 415/480 @H3｜交戰中
- R3 維修工蜂 HP 188/300 @J4
- R4 無人機 HP 121/260 @H5｜交戰中
- R5 無人機 HP 259/260 @H5｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":800,"seconds":40,"secondsLeft":200,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":52,"hq":{"own":{"id":"B0","grid":"B2","hp":2100,"maxHp":2400,"hpChangeLast10s":-120,"mode":"focus_fire","radarGrid":"I5"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F6","targetGrid":"F5","stance":"advance","focus":"support","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":119,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":146,"maxHp":480,"hpPct":30,"grid":"H4","targetGrid":"E6","stance":"evade","focus":"low_hp","retreatHp":40,"status":"retreating","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"H3"},{"id":"R1","type":"heavy","grid":"J4"}],"attackersHidden":0,"dmgTakenLast10s":211,"dmgDealtLast10s":118,"killsLast10s":0,"hpChangeLast10s":-72},{"id":"B3","type":"dog","alive":true,"hp":322,"maxHp":480,"hpPct":67,"grid":"G6","targetGrid":"G5","stance":"advance","focus":"support","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":108,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":112,"maxHp":300,"hpPct":37,"grid":"G5","targetGrid":"F5","stance":"hold","focus":"support","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"H5"},{"id":"R5","type":"drone","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":103,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-103}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"J4","engaged":true},{"id":"R2","type":"dog","hp":415,"maxHp":480,"grid":"H3","engaged":true},{"id":"R3","type":"repair","hp":188,"maxHp":300,"grid":"J4","engaged":false},{"id":"R4","type":"drone","hp":121,"maxHp":260,"grid":"H5","engaged":true},{"id":"R5","type":"drone","hp":259,"maxHp":260,"grid":"H5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4.6},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-004.cmd.json
