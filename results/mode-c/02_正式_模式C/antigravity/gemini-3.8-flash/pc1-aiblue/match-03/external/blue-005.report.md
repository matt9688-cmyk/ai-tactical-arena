【戰報】第 50 秒（剩 190 秒）｜你是藍方｜開圖 54%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2040/2400（近 10 秒 -60）模式 radar_pulse 雷達 G5
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 0.6 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 1.1 秒後
己方單位：
- B1 機器狗 HP 278/480（58%，近期 -112）@F4→F4｜交戰｜受 4 單位攻擊（R1重裝兵@I5、R4無人機@H5、R5無人機@H5、R2機器狗@G5）承傷 233｜輸出 93｜hold/low_hp/撤25%
- B2 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 107｜hold/low_hp/撤30%
- B3 維修工蜂 HP 110/300（37%，近期 -64）@D2→E4｜撤退回血｜受 1 單位攻擊（R2機器狗@G5）承傷 75｜輸出 0｜evade/support/撤35%
- B4 無人機 HP 216/260（83%，近期 +3）@E4→E4｜待命｜未受攻擊｜輸出 0｜skirmish/low_hp/撤20%
- B5 無人機 HP 216/260（83%，近期 +2）@F5→E4｜交戰｜未受攻擊｜輸出 43｜skirmish/low_hp/撤20%
視野內敵軍：
- R1 重裝兵 HP 960/960 @I5｜交戰中
- R2 機器狗 HP 385/480 @G5｜交戰中
- R3 維修工蜂 HP 300/300 @I5
- R4 無人機 HP 230/260 @H5｜交戰中
- R5 無人機 HP 260/260 @H5｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 L3-P6 剩 4 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1000,"seconds":50,"secondsLeft":190,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":54,"hq":{"own":{"id":"B0","grid":"B2","hp":2040,"maxHp":2400,"hpChangeLast10s":-60,"mode":"radar_pulse","radarGrid":"G5"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"dog","alive":true,"hp":278,"maxHp":480,"hpPct":58,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R1","type":"heavy","grid":"I5"},{"id":"R4","type":"drone","grid":"H5"},{"id":"R5","type":"drone","grid":"H5"},{"id":"R2","type":"dog","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":233,"dmgDealtLast10s":93,"killsLast10s":0,"hpChangeLast10s":-112},{"id":"B2","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":107,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":110,"maxHp":300,"hpPct":37,"grid":"D2","targetGrid":"E4","stance":"evade","focus":"support","retreatHp":35,"status":"retreating","engaged":false,"attackersLast10s":1,"attackersVisible":[{"id":"R2","type":"dog","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":75,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-64},{"id":"B4","type":"drone","alive":true,"hp":216,"maxHp":260,"hpPct":83,"grid":"E4","targetGrid":"E4","stance":"skirmish","focus":"low_hp","retreatHp":20,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":3},{"id":"B5","type":"drone","alive":true,"hp":216,"maxHp":260,"hpPct":83,"grid":"F5","targetGrid":"E4","stance":"skirmish","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":43,"killsLast10s":0,"hpChangeLast10s":2}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"I5","engaged":true},{"id":"R2","type":"dog","hp":385,"maxHp":480,"grid":"G5","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"I5","engaged":false},{"id":"R4","type":"drone","hp":230,"maxHp":260,"grid":"H5","engaged":true},{"id":"R5","type":"drone","hp":260,"maxHp":260,"grid":"H5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":0.6},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":1.1}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"L3-P6","secondsLeft":4}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-005.cmd.json
