【戰報】第 90 秒（剩 150 秒）｜你是藍方｜開圖 67%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1620/2400（近 10 秒 -120）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 3 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 4.6 秒後
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→G5｜交戰｜未受攻擊｜輸出 107｜advance/low_hp/撤35%
- B2 機器狗 HP 324/480（67%，近期 -20）@F4→E6｜交戰｜受 2 單位攻擊（R1重裝兵@H6、R2機器狗@G5）承傷 195｜輸出 88｜advance/support/撤30%
- B3 維修工蜂 HP 297/300（99%，近期 +0）@F4→G5｜移動｜未受攻擊｜輸出 0｜hold/support/撤35%
- B4 維修工蜂 HP 300/300（100%，近期 +0）@F4→G5｜移動｜未受攻擊｜輸出 0｜hold/support/撤35%
- B5 無人機 HP 173/260（67%，近期 -16）@E3→D5｜交戰｜受 2 單位攻擊（R4無人機@D5、R5無人機@D5）承傷 94｜輸出 60｜skirmish/low_hp/撤35%
視野內敵軍：
- R1 重裝兵 HP 960/960 @H6｜交戰中
- R2 機器狗 HP 160/480 @G5｜交戰中
- R3 維修工蜂 HP 297/300 @E6
- R4 無人機 HP 87/260 @D5｜交戰中
- R5 無人機 HP 163/260 @D5｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 B7-F10 剩 3 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1800,"seconds":90,"secondsLeft":150,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":67,"hq":{"own":{"id":"B0","grid":"B2","hp":1620,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"G5","stance":"advance","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":107,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":324,"maxHp":480,"hpPct":67,"grid":"F4","targetGrid":"E6","stance":"advance","focus":"support","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H6"},{"id":"R2","type":"dog","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":195,"dmgDealtLast10s":88,"killsLast10s":0,"hpChangeLast10s":-20},{"id":"B3","type":"repair","alive":true,"hp":297,"maxHp":300,"hpPct":99,"grid":"F4","targetGrid":"G5","stance":"hold","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"G5","stance":"hold","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":true,"hp":173,"maxHp":260,"hpPct":67,"grid":"E3","targetGrid":"D5","stance":"skirmish","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"D5"},{"id":"R5","type":"drone","grid":"D5"}],"attackersHidden":0,"dmgTakenLast10s":94,"dmgDealtLast10s":60,"killsLast10s":0,"hpChangeLast10s":-16}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"H6","engaged":true},{"id":"R2","type":"dog","hp":160,"maxHp":480,"grid":"G5","engaged":true},{"id":"R3","type":"repair","hp":297,"maxHp":300,"grid":"E6","engaged":false},{"id":"R4","type":"drone","hp":87,"maxHp":260,"grid":"D5","engaged":true},{"id":"R5","type":"drone","hp":163,"maxHp":260,"grid":"D5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4.6}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"B7-F10","secondsLeft":3}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-009.cmd.json
