【戰報】第 80 秒（剩 160 秒）｜你是藍方｜開圖 71%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1800/2400（近 10 秒 -60）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 0.9 秒後
- RL2 陽眼中繼點 K7：藍方持有｜下次軌道打擊 3 秒後
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 101｜hold/low_hp/撤35%
- B2 機器狗 HP 155/480（32%，近期 -68）@K7→K7｜交戰｜受 1 單位攻擊（R2機器狗@G6）承傷 68｜輸出 68｜hold/low_hp/撤25%
- B3 維修工蜂 HP 150/300（50%，近期 +9）@C2→D4｜移動｜受 3 單位攻擊（R1重裝兵@F4、R5無人機@D5、R4無人機@E5）承傷 60｜輸出 0｜hold/support/撤40%
- B4 維修工蜂 HP 237/300（79%，近期 -63）@F4→F4｜交戰｜受 3 單位攻擊（R5無人機@D5、R1重裝兵@F4、R4無人機@E5）承傷 63｜輸出 0｜hold/support/撤35%
- B5 無人機 HP 103/260（39%，近期 -18）@D3→D4｜撤退回血｜受 3 單位攻擊（R4無人機@E5、R5無人機@D5、R1重裝兵@F4）承傷 83｜輸出 46｜evade/low_hp/撤40%
視野內敵軍：
- R1 重裝兵 HP 960/960 @F4｜交戰中
- R2 機器狗 HP 136/480 @G6｜交戰中
- R3 維修工蜂 HP 297/300 @F6
- R4 無人機 HP 70/260 @E5｜交戰中
- R5 無人機 HP 149/260 @D5｜交戰中
橋樑：北太極橋H4、南太極橋I7
本期事件：
- 77s 藍方 佔領了 陽眼中繼點 (K7)！
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1600,"seconds":80,"secondsLeft":160,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":71,"hq":{"own":{"id":"B0","grid":"B2","hp":1800,"maxHp":2400,"hpChangeLast10s":-60,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":101,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":155,"maxHp":480,"hpPct":32,"grid":"K7","targetGrid":"K7","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R2","type":"dog","grid":"G6"}],"attackersHidden":0,"dmgTakenLast10s":68,"dmgDealtLast10s":68,"killsLast10s":0,"hpChangeLast10s":-68},{"id":"B3","type":"repair","alive":true,"hp":150,"maxHp":300,"hpPct":50,"grid":"C2","targetGrid":"D4","stance":"hold","focus":"support","retreatHp":40,"status":"moving","engaged":false,"attackersLast10s":3,"attackersVisible":[{"id":"R1","type":"heavy","grid":"F4"},{"id":"R5","type":"drone","grid":"D5"},{"id":"R4","type":"drone","grid":"E5"}],"attackersHidden":0,"dmgTakenLast10s":60,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":9},{"id":"B4","type":"repair","alive":true,"hp":237,"maxHp":300,"hpPct":79,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R5","type":"drone","grid":"D5"},{"id":"R1","type":"heavy","grid":"F4"},{"id":"R4","type":"drone","grid":"E5"}],"attackersHidden":0,"dmgTakenLast10s":63,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-63},{"id":"B5","type":"drone","alive":true,"hp":103,"maxHp":260,"hpPct":39,"grid":"D3","targetGrid":"D4","stance":"evade","focus":"low_hp","retreatHp":40,"status":"retreating","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R4","type":"drone","grid":"E5"},{"id":"R5","type":"drone","grid":"D5"},{"id":"R1","type":"heavy","grid":"F4"}],"attackersHidden":0,"dmgTakenLast10s":83,"dmgDealtLast10s":46,"killsLast10s":0,"hpChangeLast10s":-18}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"F4","engaged":true},{"id":"R2","type":"dog","hp":136,"maxHp":480,"grid":"G6","engaged":true},{"id":"R3","type":"repair","hp":297,"maxHp":300,"grid":"F6","engaged":false},{"id":"R4","type":"drone","hp":70,"maxHp":260,"grid":"E5","engaged":true},{"id":"R5","type":"drone","hp":149,"maxHp":260,"grid":"D5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":0.9},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[{"sec":77,"text":"藍方 佔領了 陽眼中繼點 (K7)！"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-008.cmd.json
