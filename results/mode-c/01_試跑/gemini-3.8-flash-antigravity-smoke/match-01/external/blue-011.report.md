【戰報】第 110 秒（剩 130 秒）｜你是藍方｜開圖 69%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1440/2400（近 10 秒 -120）模式 focus_fire 雷達 F4
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 1.1 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 2.8 秒後
己方單位：
- B1 重裝兵 HP 393/960（41%，近期 -9）@F4→F4｜交戰｜受 3 單位攻擊（R5無人機@G4、R4無人機@H4、R1重裝兵@H5）承傷 129｜輸出 86｜hold/low_hp/撤25%
- B2 機器狗 HP 194/480（40%，近期 -9）@C3→F4｜交戰｜受 1 單位攻擊（R2機器狗@D4）承傷 89｜輸出 65｜skirmish/low_hp/撤20%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤30%
- B4 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤30%
- B5 無人機：陣亡
視野內敵軍：
- R1 重裝兵 HP 960/960 @H5｜交戰中
- R2 機器狗 HP 182/480 @D4｜交戰中
- R4 無人機 HP 176/260 @H4｜交戰中
- R5 無人機 HP 176/260 @G4｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 B7-F10 剩 19 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2200,"seconds":110,"secondsLeft":130,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":69,"hq":{"own":{"id":"B0","grid":"B2","hp":1440,"maxHp":2400,"hpChangeLast10s":-120,"mode":"focus_fire","radarGrid":"F4"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":393,"maxHp":960,"hpPct":41,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R5","type":"drone","grid":"G4"},{"id":"R4","type":"drone","grid":"H4"},{"id":"R1","type":"heavy","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":129,"dmgDealtLast10s":86,"killsLast10s":0,"hpChangeLast10s":-9},{"id":"B2","type":"dog","alive":true,"hp":194,"maxHp":480,"hpPct":40,"grid":"C3","targetGrid":"F4","stance":"skirmish","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R2","type":"dog","grid":"D4"}],"attackersHidden":0,"dmgTakenLast10s":89,"dmgDealtLast10s":65,"killsLast10s":0,"hpChangeLast10s":-9},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":false,"hp":0,"maxHp":260,"hpPct":0,"grid":"I4","targetGrid":"F4","stance":"evade","focus":"low_hp","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"H5","engaged":true},{"id":"R2","type":"dog","hp":182,"maxHp":480,"grid":"D4","engaged":true},{"id":"R4","type":"drone","hp":176,"maxHp":260,"grid":"H4","engaged":true},{"id":"R5","type":"drone","hp":176,"maxHp":260,"grid":"G4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":1.1},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.8}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"B7-F10","secondsLeft":19}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-011.cmd.json
