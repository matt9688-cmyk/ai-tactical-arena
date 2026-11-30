【戰報】第 10 秒（剩 230 秒）｜你是藍方｜開圖 48%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：中立持有｜藍方佔領中 6/10 秒
- RL2 陽眼中繼點 K7：中立持有｜紅方佔領中 5.7/10 秒
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜佔領中｜未受攻擊｜輸出 0｜hold/low_hp/撤30%
- B2 機器狗 HP 443/480（92%，近期 -37）@I6→F4｜交戰｜受 3 單位攻擊（R4無人機@J7、R5無人機@J6、R2機器狗@I6）承傷 50｜輸出 50｜advance/support/撤25%
- B3 機器狗 HP 480/480（100%，近期 +0）@H5→F4｜交戰｜未受攻擊｜輸出 5｜advance/low_hp/撤25%
- B4 維修工蜂 HP 300/300（100%，近期 +0）@G5→F4｜佔領中｜未受攻擊｜輸出 0｜evade/support/撤35%
視野內敵軍：
- R1 重裝兵 HP 960/960 @L7
- R2 機器狗 HP 475/480 @I6｜交戰中
- R3 維修工蜂 HP 300/300 @J6
- R4 無人機 HP 256/260 @J7｜交戰中
- R5 無人機 HP 255/260 @J6｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":200,"seconds":10,"secondsLeft":230,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":48,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"capturing","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":443,"maxHp":480,"hpPct":92,"grid":"I6","targetGrid":"F4","stance":"advance","focus":"support","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R4","type":"drone","grid":"J7"},{"id":"R5","type":"drone","grid":"J6"},{"id":"R2","type":"dog","grid":"I6"}],"attackersHidden":0,"dmgTakenLast10s":50,"dmgDealtLast10s":50,"killsLast10s":0,"hpChangeLast10s":-37},{"id":"B3","type":"dog","alive":true,"hp":480,"maxHp":480,"hpPct":100,"grid":"H5","targetGrid":"F4","stance":"advance","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":5,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"G5","targetGrid":"F4","stance":"evade","focus":"support","retreatHp":35,"status":"capturing","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"L7","engaged":false},{"id":"R2","type":"dog","hp":475,"maxHp":480,"grid":"I6","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"J6","engaged":false},{"id":"R4","type":"drone","hp":256,"maxHp":260,"grid":"J7","engaged":true},{"id":"R5","type":"drone","hp":255,"maxHp":260,"grid":"J6","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":null,"visible":true,"contested":false,"capturingTeam":"blue","captureProgressSec":6,"captureNeedSec":10,"nextStrikeInSec":null},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":null,"visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":5.7,"captureNeedSec":10,"nextStrikeInSec":null}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-001.cmd.json
