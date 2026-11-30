【戰報】第 10 秒（剩 230 秒）｜你是藍方｜開圖 52%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 radar_pulse 雷達 F4
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：中立持有｜藍方佔領中 6.2/10 秒
- RL2 陽眼中繼點 K7：中立持有｜（迷霧中，看不到進度）
己方單位：
- B1 機器狗 HP 473/480（98%，近期 -7）@H5→F4｜交戰｜受 3 單位攻擊（R4無人機@I6、R5無人機@I6、R2機器狗@I6）承傷 25｜輸出 24｜advance/nearest/撤25%
- B2 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜佔領中｜未受攻擊｜輸出 0｜hold/low_hp/撤30%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@F5→F4｜佔領中｜未受攻擊｜輸出 0｜evade/support/撤35%
- B4 無人機 HP 257/260（99%，近期 -3）@H5→H4｜交戰｜受 2 單位攻擊（R5無人機@I6、R4無人機@I6）承傷 21｜輸出 27｜skirmish/nearest/撤20%
- B5 無人機 HP 257/260（99%，近期 -3）@G6→I7｜交戰｜受 3 單位攻擊（R4無人機@I6、R5無人機@I6、R2機器狗@I6）承傷 22｜輸出 26｜skirmish/nearest/撤20%
視野內敵軍：
- R2 機器狗 HP 465/480 @I6｜交戰中
- R3 維修工蜂 HP 300/300 @J6
- R4 無人機 HP 255/260 @I6｜交戰中
- R5 無人機 HP 260/260 @I6｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":200,"seconds":10,"secondsLeft":230,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":52,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"radar_pulse","radarGrid":"F4"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"dog","alive":true,"hp":473,"maxHp":480,"hpPct":98,"grid":"H5","targetGrid":"F4","stance":"advance","focus":"nearest","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R4","type":"drone","grid":"I6"},{"id":"R5","type":"drone","grid":"I6"},{"id":"R2","type":"dog","grid":"I6"}],"attackersHidden":0,"dmgTakenLast10s":25,"dmgDealtLast10s":24,"killsLast10s":0,"hpChangeLast10s":-7},{"id":"B2","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"capturing","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F5","targetGrid":"F4","stance":"evade","focus":"support","retreatHp":35,"status":"capturing","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"drone","alive":true,"hp":257,"maxHp":260,"hpPct":99,"grid":"H5","targetGrid":"H4","stance":"skirmish","focus":"nearest","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R5","type":"drone","grid":"I6"},{"id":"R4","type":"drone","grid":"I6"}],"attackersHidden":0,"dmgTakenLast10s":21,"dmgDealtLast10s":27,"killsLast10s":0,"hpChangeLast10s":-3},{"id":"B5","type":"drone","alive":true,"hp":257,"maxHp":260,"hpPct":99,"grid":"G6","targetGrid":"I7","stance":"skirmish","focus":"nearest","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R4","type":"drone","grid":"I6"},{"id":"R5","type":"drone","grid":"I6"},{"id":"R2","type":"dog","grid":"I6"}],"attackersHidden":0,"dmgTakenLast10s":22,"dmgDealtLast10s":26,"killsLast10s":0,"hpChangeLast10s":-3}],"enemiesVisible":[{"id":"R2","type":"dog","hp":465,"maxHp":480,"grid":"I6","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"J6","engaged":false},{"id":"R4","type":"drone","hp":255,"maxHp":260,"grid":"I6","engaged":true},{"id":"R5","type":"drone","hp":260,"maxHp":260,"grid":"I6","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":null,"visible":true,"contested":false,"capturingTeam":"blue","captureProgressSec":6.2,"captureNeedSec":10,"nextStrikeInSec":null},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":null,"visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-001.cmd.json
