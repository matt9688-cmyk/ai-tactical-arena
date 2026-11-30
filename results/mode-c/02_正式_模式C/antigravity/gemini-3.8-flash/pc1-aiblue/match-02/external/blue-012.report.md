【戰報】第 120 秒（剩 120 秒）｜你是藍方｜開圖 46%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1338/2400（近 10 秒 -120）模式 radar_pulse 雷達 G5
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 3.2 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 機器狗 HP 262/480（55%，近期 -27）@G4→G5｜交戰｜受 4 單位攻擊（R2機器狗@H5、R4無人機@G5、R5無人機@G5、R1重裝兵@H5）承傷 198｜輸出 88｜advance/low_hp/撤25%
- B2 重裝兵 HP 565/960（59%，近期 -12）@F4→F4｜交戰｜受 1 單位攻擊（R1重裝兵@H5）承傷 19｜輸出 107｜hold/low_hp/撤30%
- B3 維修工蜂 HP 213/300（71%，近期 +0）@E4→F4｜移動｜未受攻擊｜輸出 0｜evade/support/撤35%
- B4 無人機 HP 155/260（59%，近期 -72）@F5→E4｜交戰｜受 2 單位攻擊（R4無人機@G5、R5無人機@G5）承傷 72｜輸出 46｜skirmish/low_hp/撤20%
- B5 無人機 HP 224/260（86%，近期 -3）@F5→E4｜交戰｜受 1 單位攻擊（R5無人機@G5）承傷 3｜輸出 46｜skirmish/low_hp/撤20%
視野內敵軍：
- R1 重裝兵 HP 960/960 @H5｜交戰中
- R2 機器狗 HP 26/480 @H5｜交戰中
- R3 維修工蜂 HP 300/300 @H5
- R4 無人機 HP 234/260 @G5｜交戰中
- R5 無人機 HP 248/260 @G5｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2400,"seconds":120,"secondsLeft":120,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":46,"hq":{"own":{"id":"B0","grid":"B2","hp":1338,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"G5"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"dog","alive":true,"hp":262,"maxHp":480,"hpPct":55,"grid":"G4","targetGrid":"G5","stance":"advance","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R2","type":"dog","grid":"H5"},{"id":"R4","type":"drone","grid":"G5"},{"id":"R5","type":"drone","grid":"G5"},{"id":"R1","type":"heavy","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":198,"dmgDealtLast10s":88,"killsLast10s":0,"hpChangeLast10s":-27},{"id":"B2","type":"heavy","alive":true,"hp":565,"maxHp":960,"hpPct":59,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":19,"dmgDealtLast10s":107,"killsLast10s":0,"hpChangeLast10s":-12},{"id":"B3","type":"repair","alive":true,"hp":213,"maxHp":300,"hpPct":71,"grid":"E4","targetGrid":"F4","stance":"evade","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"drone","alive":true,"hp":155,"maxHp":260,"hpPct":59,"grid":"F5","targetGrid":"E4","stance":"skirmish","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"G5"},{"id":"R5","type":"drone","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":72,"dmgDealtLast10s":46,"killsLast10s":0,"hpChangeLast10s":-72},{"id":"B5","type":"drone","alive":true,"hp":224,"maxHp":260,"hpPct":86,"grid":"F5","targetGrid":"E4","stance":"skirmish","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R5","type":"drone","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":3,"dmgDealtLast10s":46,"killsLast10s":0,"hpChangeLast10s":-3}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"H5","engaged":true},{"id":"R2","type":"dog","hp":26,"maxHp":480,"grid":"H5","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"H5","engaged":false},{"id":"R4","type":"drone","hp":234,"maxHp":260,"grid":"G5","engaged":true},{"id":"R5","type":"drone","hp":248,"maxHp":260,"grid":"G5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.2},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-012.cmd.json
