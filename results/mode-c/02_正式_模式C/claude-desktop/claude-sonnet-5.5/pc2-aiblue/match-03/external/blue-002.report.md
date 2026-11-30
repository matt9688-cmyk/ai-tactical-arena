【戰報】第 20 秒（剩 220 秒）｜你是藍方｜開圖 27%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 focus_fire 雷達 I6
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：中立持有｜爭奪中（佔領暫停）｜藍方佔領中 1.3/10 秒
- RL2 陽眼中繼點 K7：中立持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜佔領中｜未受攻擊｜輸出 126｜hold/support/撤30%
- B2 機器狗 HP 480/480（100%，近期 +0）@F4→F4｜佔領中｜未受攻擊｜輸出 137｜advance/support/撤35%
- B3 機器狗 HP 467/480（97%，近期 -13）@F4→F4｜佔領中｜受 2 單位攻擊（R2機器狗@F4、R1重裝兵@H5）承傷 23｜輸出 137｜advance/support/撤35%
- B4 維修工蜂 HP 87/300（29%，近期 -197）@E4→F4｜撤退回血｜受 3 單位攻擊（R4無人機@F4、R5無人機@F4、R2機器狗@F4）承傷 197｜輸出 0｜hold/support/撤35%
視野內敵軍：
- R1 重裝兵 HP 960/960 @H5｜交戰中
- R2 機器狗 HP 480/480 @F4｜交戰中
- R3 維修工蜂 HP 300/300 @H5
- R4 無人機 HP 102/260 @F4｜交戰中
- R5 無人機 HP 78/260 @F4｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":400,"seconds":20,"secondsLeft":220,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":27,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"focus_fire","radarGrid":"I6"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"capturing","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":126,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":480,"maxHp":480,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"advance","focus":"support","retreatHp":35,"status":"capturing","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":137,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"dog","alive":true,"hp":467,"maxHp":480,"hpPct":97,"grid":"F4","targetGrid":"F4","stance":"advance","focus":"support","retreatHp":35,"status":"capturing","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"F4"},{"id":"R1","type":"heavy","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":23,"dmgDealtLast10s":137,"killsLast10s":0,"hpChangeLast10s":-13},{"id":"B4","type":"repair","alive":true,"hp":87,"maxHp":300,"hpPct":29,"grid":"E4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"retreating","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R4","type":"drone","grid":"F4"},{"id":"R5","type":"drone","grid":"F4"},{"id":"R2","type":"dog","grid":"F4"}],"attackersHidden":0,"dmgTakenLast10s":197,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-197}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"H5","engaged":true},{"id":"R2","type":"dog","hp":480,"maxHp":480,"grid":"F4","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"H5","engaged":false},{"id":"R4","type":"drone","hp":102,"maxHp":260,"grid":"F4","engaged":true},{"id":"R5","type":"drone","hp":78,"maxHp":260,"grid":"F4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":null,"visible":true,"contested":true,"capturingTeam":"blue","captureProgressSec":1.3,"captureNeedSec":10,"nextStrikeInSec":null},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":null,"visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-002.cmd.json
