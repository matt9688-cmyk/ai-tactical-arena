【戰報】第 50 秒（剩 190 秒）｜你是藍方｜開圖 68%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2040/2400（近 10 秒 -120）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 0.6 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 2.3 秒後
己方單位：
- B1 重裝兵 HP 801/960（83%，近期 +15）@G5→G5｜交戰｜受 4 單位攻擊（R1重裝兵@I5、R2機器狗@J4、R4無人機@K5、R5無人機@L3）承傷 40｜輸出 113｜hold/low_hp/撤25%
- B2 機器狗 HP 145/480（30%，近期 -251）@K4→G5｜交戰｜受 4 單位攻擊（R5無人機@L3、R1重裝兵@I5、R4無人機@K5、R2機器狗@J4）承傷 269｜輸出 118｜advance/low_hp/撤25%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤30%
- B4 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤30%
- B5 無人機：陣亡
視野內敵軍：
- R1 重裝兵 HP 960/960 @I5｜交戰中
- R2 機器狗 HP 364/480 @J4｜交戰中
- R3 維修工蜂 HP 300/300 @K4
- R4 無人機 HP 130/260 @K5｜交戰中
- R5 無人機 HP 89/260 @L3｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1000,"seconds":50,"secondsLeft":190,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":68,"hq":{"own":{"id":"B0","grid":"B2","hp":2040,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":801,"maxHp":960,"hpPct":83,"grid":"G5","targetGrid":"G5","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R1","type":"heavy","grid":"I5"},{"id":"R2","type":"dog","grid":"J4"},{"id":"R4","type":"drone","grid":"K5"},{"id":"R5","type":"drone","grid":"L3"}],"attackersHidden":0,"dmgTakenLast10s":40,"dmgDealtLast10s":113,"killsLast10s":0,"hpChangeLast10s":15},{"id":"B2","type":"dog","alive":true,"hp":145,"maxHp":480,"hpPct":30,"grid":"K4","targetGrid":"G5","stance":"advance","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R5","type":"drone","grid":"L3"},{"id":"R1","type":"heavy","grid":"I5"},{"id":"R4","type":"drone","grid":"K5"},{"id":"R2","type":"dog","grid":"J4"}],"attackersHidden":0,"dmgTakenLast10s":269,"dmgDealtLast10s":118,"killsLast10s":0,"hpChangeLast10s":-251},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":false,"hp":0,"maxHp":260,"hpPct":0,"grid":"I4","targetGrid":"F4","stance":"evade","focus":"low_hp","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"I5","engaged":true},{"id":"R2","type":"dog","hp":364,"maxHp":480,"grid":"J4","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"K4","engaged":false},{"id":"R4","type":"drone","hp":130,"maxHp":260,"grid":"K5","engaged":true},{"id":"R5","type":"drone","hp":89,"maxHp":260,"grid":"L3","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":0.6},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.3}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-005.cmd.json
