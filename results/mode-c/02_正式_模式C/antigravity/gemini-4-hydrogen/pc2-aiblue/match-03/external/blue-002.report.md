【戰報】第 20 秒（剩 220 秒）｜你是藍方｜開圖 70%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2340/2400（近 10 秒 -60）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 0.4 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 2 秒後
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 119｜hold/low_hp/撤35%
- B2 機器狗 HP 451/480（94%，近期 -29）@F4→F4｜交戰｜受 1 單位攻擊（R2機器狗@G5）承傷 29｜輸出 85｜hold/low_hp/撤30%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤35%
- B4 維修工蜂 HP 300/300（100%，近期 +7）@F4→F4｜待命｜受 1 單位攻擊（R4無人機@D8）承傷 3｜輸出 0｜hold/support/撤35%
- B5 無人機 HP 130/260（50%，近期 -119）@E7→F4｜交戰｜受 3 單位攻擊（R5無人機@F6、R4無人機@D8、R2機器狗@G5）承傷 145｜輸出 48｜skirmish/low_hp/撤30%
視野內敵軍：
- R1 重裝兵 HP 960/960 @J6
- R2 機器狗 HP 441/480 @G5｜交戰中
- R3 維修工蜂 HP 300/300 @F7
- R4 無人機 HP 147/260 @D8｜交戰中
- R5 無人機 HP 145/260 @F6｜交戰中
橋樑：北太極橋H4、南太極橋I7
本期事件：
- 14s 藍方 佔領了 陰眼中繼點 (F4)！
- 16s 紅方 佔領了 陽眼中繼點 (K7)！
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":400,"seconds":20,"secondsLeft":220,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":70,"hq":{"own":{"id":"B0","grid":"B2","hp":2340,"maxHp":2400,"hpChangeLast10s":-60,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":119,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":451,"maxHp":480,"hpPct":94,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R2","type":"dog","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":29,"dmgDealtLast10s":85,"killsLast10s":0,"hpChangeLast10s":-29},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"idle","engaged":false,"attackersLast10s":1,"attackersVisible":[{"id":"R4","type":"drone","grid":"D8"}],"attackersHidden":0,"dmgTakenLast10s":3,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":7},{"id":"B5","type":"drone","alive":true,"hp":130,"maxHp":260,"hpPct":50,"grid":"E7","targetGrid":"F4","stance":"skirmish","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R5","type":"drone","grid":"F6"},{"id":"R4","type":"drone","grid":"D8"},{"id":"R2","type":"dog","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":145,"dmgDealtLast10s":48,"killsLast10s":0,"hpChangeLast10s":-119}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"J6","engaged":false},{"id":"R2","type":"dog","hp":441,"maxHp":480,"grid":"G5","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"F7","engaged":false},{"id":"R4","type":"drone","hp":147,"maxHp":260,"grid":"D8","engaged":true},{"id":"R5","type":"drone","hp":145,"maxHp":260,"grid":"F6","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":0.4},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[{"sec":14,"text":"藍方 佔領了 陰眼中繼點 (F4)！"},{"sec":16,"text":"紅方 佔領了 陽眼中繼點 (K7)！"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-002.cmd.json
