【戰報】第 120 秒（剩 120 秒）｜你是藍方｜開圖 72%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1701/2400（近 10 秒 +0）模式 repair_aura 雷達 K7
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 3.3 秒後
- RL2 陽眼中繼點 K7：藍方持有｜紅方佔領中 5.2/10 秒｜下次軌道打擊 3.6 秒後
己方單位：
- B1 重裝兵 HP 914/960（95%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 69｜hold/low_hp/撤35%
- B2 機器狗 HP 135/480（28%，近期 -62）@F4→K7｜撤退回血｜受 2 單位攻擊（R2機器狗@H6、R1重裝兵@F4）承傷 62｜輸出 6｜hold/low_hp/撤35%
- B3 維修工蜂 HP 300/300（100%，近期 +101）@C2→F4｜移動｜未受攻擊｜輸出 0｜hold/support/撤35%
- B4 維修工蜂：陣亡
- B5 無人機 HP 169/260（65%，近期 +130）@B2→B2｜交戰｜受 1 單位攻擊（R1重裝兵@F4）承傷 98｜輸出 0｜evade/support/撤45%
視野內敵軍：
- R1 重裝兵 HP 834/960 @F4｜交戰中
- R2 機器狗 HP 218/480 @H6
- R3 維修工蜂 HP 150/300 @K6
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 B7-F10 剩 9 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2400,"seconds":120,"secondsLeft":120,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":72,"hq":{"own":{"id":"B0","grid":"B2","hp":1701,"maxHp":2400,"hpChangeLast10s":0,"mode":"repair_aura","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":914,"maxHp":960,"hpPct":95,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":69,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":135,"maxHp":480,"hpPct":28,"grid":"F4","targetGrid":"K7","stance":"hold","focus":"low_hp","retreatHp":35,"status":"retreating","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"H6"},{"id":"R1","type":"heavy","grid":"F4"}],"attackersHidden":0,"dmgTakenLast10s":62,"dmgDealtLast10s":6,"killsLast10s":0,"hpChangeLast10s":-62},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"C2","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":101},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"F3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":45,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":true,"hp":169,"maxHp":260,"hpPct":65,"grid":"B2","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":45,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"F4"}],"attackersHidden":0,"dmgTakenLast10s":98,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":130}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":834,"maxHp":960,"grid":"F4","engaged":true},{"id":"R2","type":"dog","hp":218,"maxHp":480,"grid":"H6","engaged":false},{"id":"R3","type":"repair","hp":150,"maxHp":300,"grid":"K6","engaged":false}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.3},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"blue","visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":5.2,"captureNeedSec":10,"nextStrikeInSec":3.6}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"B7-F10","secondsLeft":9}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B5。

請把指令 JSON 存成：blue-012.cmd.json
