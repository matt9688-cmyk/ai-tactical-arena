【戰報】第 70 秒（剩 170 秒）｜你是藍方｜開圖 37%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 focus_fire 雷達 D3
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 4 秒後
- RL2 陽眼中繼點 K7：中立持有｜藍方佔領中 4.7/10 秒
己方單位：
- B1 重裝兵 HP 737/960（77%，近期 -89）@F4→F4｜交戰｜受 2 單位攻擊（R1重裝兵@F5、R2機器狗@H5）承傷 89｜輸出 76｜hold/nearest/撤25%
- B2 機器狗 HP 475/480（99%，近期 +0）@K7→K7｜佔領中｜未受攻擊｜輸出 13｜evade/support/撤15%
- B3 機器狗 HP 128/480（27%，近期 +32）@C2→B2｜撤退回血｜受 1 單位攻擊（R2機器狗@H5）承傷 48｜輸出 0｜hold/low_hp/撤20%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 672/960 @F5｜交戰中
- R2 機器狗 HP 103/480 @H5｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：全圖沙塵暴 全圖 A1-P10 剩 9 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1400,"seconds":70,"secondsLeft":170,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":37,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"focus_fire","radarGrid":"D3"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":737,"maxHp":960,"hpPct":77,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"nearest","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"F5"},{"id":"R2","type":"dog","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":89,"dmgDealtLast10s":76,"killsLast10s":0,"hpChangeLast10s":-89},{"id":"B2","type":"dog","alive":true,"hp":475,"maxHp":480,"hpPct":99,"grid":"K7","targetGrid":"K7","stance":"evade","focus":"support","retreatHp":15,"status":"capturing","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":13,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"dog","alive":true,"hp":128,"maxHp":480,"hpPct":27,"grid":"C2","targetGrid":"B2","stance":"hold","focus":"low_hp","retreatHp":20,"status":"retreating","engaged":false,"attackersLast10s":1,"attackersVisible":[{"id":"R2","type":"dog","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":48,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":32},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"C3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":0,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":672,"maxHp":960,"grid":"F5","engaged":true},{"id":"R2","type":"dog","hp":103,"maxHp":480,"grid":"H5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":null,"visible":true,"contested":false,"capturingTeam":"blue","captureProgressSec":4.7,"captureNeedSec":10,"nextStrikeInSec":null}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"sandstorm","name":"全圖沙塵暴","zone":"全圖 A1-P10","secondsLeft":9}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-007.cmd.json
