【戰報】第 170 秒（剩 70 秒）｜你是藍方｜開圖 64%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 859/2400（近 10 秒 -101）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 1.7 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 3.3 秒後
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→F5｜交戰｜未受攻擊｜輸出 126｜advance/low_hp/撤35%
- B2 機器狗 HP 146/480（30%，近期 -46）@D7→D7｜交戰｜受 3 單位攻擊（R1重裝兵@F5、R4無人機@D5、R5無人機@E5）承傷 58｜輸出 125｜hold/low_hp/撤25%
- B3 維修工蜂 HP 146/300（49%，近期 +26）@C2→F4｜撤退回血｜受 2 單位攻擊（R5無人機@E5、R1重裝兵@F5）承傷 33｜輸出 0｜hold/support/撤35%
- B4 維修工蜂 HP 274/300（91%，近期 -26）@F4→F4｜交戰｜受 2 單位攻擊（R5無人機@E5、R4無人機@D5）承傷 26｜輸出 0｜hold/support/撤35%
- B5 無人機 HP 109/260（42%，近期 +4）@D3→D4｜撤退回血｜受 3 單位攻擊（R4無人機@D5、R5無人機@E5、R1重裝兵@F5）承傷 69｜輸出 53｜skirmish/low_hp/撤35%
視野內敵軍：
- R1 重裝兵 HP 960/960 @F5｜交戰中
- R3 維修工蜂 HP 215/300 @E6｜交戰中
- R4 無人機 HP 73/260 @D5｜交戰中
- R5 無人機 HP 149/260 @E5｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":3400,"seconds":170,"secondsLeft":70,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":64,"hq":{"own":{"id":"B0","grid":"B2","hp":859,"maxHp":2400,"hpChangeLast10s":-101,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F5","stance":"advance","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":126,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":146,"maxHp":480,"hpPct":30,"grid":"D7","targetGrid":"D7","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R1","type":"heavy","grid":"F5"},{"id":"R4","type":"drone","grid":"D5"},{"id":"R5","type":"drone","grid":"E5"}],"attackersHidden":0,"dmgTakenLast10s":58,"dmgDealtLast10s":125,"killsLast10s":0,"hpChangeLast10s":-46},{"id":"B3","type":"repair","alive":true,"hp":146,"maxHp":300,"hpPct":49,"grid":"C2","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"retreating","engaged":false,"attackersLast10s":2,"attackersVisible":[{"id":"R5","type":"drone","grid":"E5"},{"id":"R1","type":"heavy","grid":"F5"}],"attackersHidden":0,"dmgTakenLast10s":33,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":26},{"id":"B4","type":"repair","alive":true,"hp":274,"maxHp":300,"hpPct":91,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R5","type":"drone","grid":"E5"},{"id":"R4","type":"drone","grid":"D5"}],"attackersHidden":0,"dmgTakenLast10s":26,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-26},{"id":"B5","type":"drone","alive":true,"hp":109,"maxHp":260,"hpPct":42,"grid":"D3","targetGrid":"D4","stance":"skirmish","focus":"low_hp","retreatHp":35,"status":"retreating","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R4","type":"drone","grid":"D5"},{"id":"R5","type":"drone","grid":"E5"},{"id":"R1","type":"heavy","grid":"F5"}],"attackersHidden":0,"dmgTakenLast10s":69,"dmgDealtLast10s":53,"killsLast10s":0,"hpChangeLast10s":4}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"F5","engaged":true},{"id":"R3","type":"repair","hp":215,"maxHp":300,"grid":"E6","engaged":true},{"id":"R4","type":"drone","hp":73,"maxHp":260,"grid":"D5","engaged":true},{"id":"R5","type":"drone","hp":149,"maxHp":260,"grid":"E5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":1.7},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.3}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-017.cmd.json
