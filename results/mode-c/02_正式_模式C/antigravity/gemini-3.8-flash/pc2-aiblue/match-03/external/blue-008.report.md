【戰報】第 80 秒（剩 160 秒）｜你是藍方｜開圖 56%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1740/2400（近 10 秒 -60）模式 focus_fire 雷達 E3
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 1 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 1.3 秒後
己方單位：
- B1 重裝兵 HP 527/960（55%，近期 -126）@F3→F3｜交戰｜受 2 單位攻擊（R2機器狗@E3、R1重裝兵@H4）承傷 126｜輸出 107｜hold/low_hp/撤20%
- B2 機器狗 HP 303/480（63%，近期 +0）@D3→E3｜交戰｜未受攻擊｜輸出 86｜advance/low_hp/撤15%
- B3 機器狗 HP 442/480（92%，近期 +0）@D3→E3｜交戰｜未受攻擊｜輸出 102｜advance/low_hp/撤15%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 960/960 @H4｜交戰中
- R2 機器狗 HP 58/480 @E3｜交戰中
- R3 維修工蜂 HP 273/300 @F2
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1600,"seconds":80,"secondsLeft":160,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":56,"hq":{"own":{"id":"B0","grid":"B2","hp":1740,"maxHp":2400,"hpChangeLast10s":-60,"mode":"focus_fire","radarGrid":"E3"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":527,"maxHp":960,"hpPct":55,"grid":"F3","targetGrid":"F3","stance":"hold","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"E3"},{"id":"R1","type":"heavy","grid":"H4"}],"attackersHidden":0,"dmgTakenLast10s":126,"dmgDealtLast10s":107,"killsLast10s":0,"hpChangeLast10s":-126},{"id":"B2","type":"dog","alive":true,"hp":303,"maxHp":480,"hpPct":63,"grid":"D3","targetGrid":"E3","stance":"advance","focus":"low_hp","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":86,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"dog","alive":true,"hp":442,"maxHp":480,"hpPct":92,"grid":"D3","targetGrid":"E3","stance":"advance","focus":"low_hp","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":102,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"E3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"H4","engaged":true},{"id":"R2","type":"dog","hp":58,"maxHp":480,"grid":"E3","engaged":true},{"id":"R3","type":"repair","hp":273,"maxHp":300,"grid":"F2","engaged":false}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":1},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":1.3}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-008.cmd.json
