【戰報】第 160 秒（剩 80 秒）｜你是藍方｜開圖 66%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 960/2400（近 10 秒 -60）模式 radar_pulse 雷達 I5
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 5.6 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 383/960（40%，近期 -46）@G5→G5｜交戰｜受 1 單位攻擊（R1重裝兵@H5）承傷 73｜輸出 82｜hold/low_hp/撤25%
- B2 機器狗 HP 229/480（48%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜skirmish/low_hp/撤25%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤30%
- B4 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤30%
- B5 無人機：陣亡
視野內敵軍：
- R1 重裝兵 HP 958/960 @H5｜交戰中
- R2 機器狗 HP 205/480 @J6
- R3 維修工蜂 HP 97/300 @J6
- R4 無人機 HP 112/260 @J6
- R5 無人機 HP 111/260 @J6
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":3200,"seconds":160,"secondsLeft":80,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":66,"hq":{"own":{"id":"B0","grid":"B2","hp":960,"maxHp":2400,"hpChangeLast10s":-60,"mode":"radar_pulse","radarGrid":"I5"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":383,"maxHp":960,"hpPct":40,"grid":"G5","targetGrid":"G5","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":73,"dmgDealtLast10s":82,"killsLast10s":0,"hpChangeLast10s":-46},{"id":"B2","type":"dog","alive":true,"hp":229,"maxHp":480,"hpPct":48,"grid":"F4","targetGrid":"F4","stance":"skirmish","focus":"low_hp","retreatHp":25,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":false,"hp":0,"maxHp":260,"hpPct":0,"grid":"I4","targetGrid":"F4","stance":"evade","focus":"low_hp","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":958,"maxHp":960,"grid":"H5","engaged":true},{"id":"R2","type":"dog","hp":205,"maxHp":480,"grid":"J6","engaged":false},{"id":"R3","type":"repair","hp":97,"maxHp":300,"grid":"J6","engaged":false},{"id":"R4","type":"drone","hp":112,"maxHp":260,"grid":"J6","engaged":false},{"id":"R5","type":"drone","hp":111,"maxHp":260,"grid":"J6","engaged":false}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.6},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-016.cmd.json
