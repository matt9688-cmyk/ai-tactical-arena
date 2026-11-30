【戰報】第 40 秒（剩 200 秒）｜你是藍方｜開圖 54%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2100/2400（近 10 秒 -120）模式 radar_pulse 雷達 H4
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 4.5 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 5 秒後
己方單位：
- B1 機器狗 HP 363/480（76%，近期 -79）@F4→F4｜交戰｜受 3 單位攻擊（R1重裝兵@I5、R4無人機@H5、R5無人機@H5）承傷 156｜輸出 69｜hold/low_hp/撤25%
- B2 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 118｜hold/low_hp/撤30%
- B3 維修工蜂 HP 160/300（53%，近期 -140）@F4→F4｜交戰｜受 4 單位攻擊（R2機器狗@G5、R4無人機@H5、R5無人機@H5、R1重裝兵@I5）承傷 140｜輸出 0｜evade/support/撤35%
- B4 無人機 HP 204/260（79%，近期 +46）@D4→D4｜待命｜受 3 單位攻擊（R1重裝兵@I5、R4無人機@H5、R5無人機@H5）承傷 31｜輸出 15｜evade/support/撤25%
- B5 無人機 HP 203/260（78%，近期 +35）@D4→D4｜待命｜受 1 單位攻擊（R2機器狗@G5）承傷 22｜輸出 9｜evade/support/撤25%
視野內敵軍：
- R1 重裝兵 HP 960/960 @I5｜交戰中
- R2 機器狗 HP 397/480 @G5｜交戰中
- R3 維修工蜂 HP 300/300 @I6
- R4 無人機 HP 232/260 @H5｜交戰中
- R5 無人機 HP 254/260 @H5｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：靜電風暴 C1-I5 剩 9 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":800,"seconds":40,"secondsLeft":200,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":54,"hq":{"own":{"id":"B0","grid":"B2","hp":2100,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"H4"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"dog","alive":true,"hp":363,"maxHp":480,"hpPct":76,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R1","type":"heavy","grid":"I5"},{"id":"R4","type":"drone","grid":"H5"},{"id":"R5","type":"drone","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":156,"dmgDealtLast10s":69,"killsLast10s":0,"hpChangeLast10s":-79},{"id":"B2","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":118,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":160,"maxHp":300,"hpPct":53,"grid":"F4","targetGrid":"F4","stance":"evade","focus":"support","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R2","type":"dog","grid":"G5"},{"id":"R4","type":"drone","grid":"H5"},{"id":"R5","type":"drone","grid":"H5"},{"id":"R1","type":"heavy","grid":"I5"}],"attackersHidden":0,"dmgTakenLast10s":140,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-140},{"id":"B4","type":"drone","alive":true,"hp":204,"maxHp":260,"hpPct":79,"grid":"D4","targetGrid":"D4","stance":"evade","focus":"support","retreatHp":25,"status":"idle","engaged":false,"attackersLast10s":3,"attackersVisible":[{"id":"R1","type":"heavy","grid":"I5"},{"id":"R4","type":"drone","grid":"H5"},{"id":"R5","type":"drone","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":31,"dmgDealtLast10s":15,"killsLast10s":0,"hpChangeLast10s":46},{"id":"B5","type":"drone","alive":true,"hp":203,"maxHp":260,"hpPct":78,"grid":"D4","targetGrid":"D4","stance":"evade","focus":"support","retreatHp":25,"status":"idle","engaged":false,"attackersLast10s":1,"attackersVisible":[{"id":"R2","type":"dog","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":22,"dmgDealtLast10s":9,"killsLast10s":0,"hpChangeLast10s":35}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"I5","engaged":true},{"id":"R2","type":"dog","hp":397,"maxHp":480,"grid":"G5","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"I6","engaged":false},{"id":"R4","type":"drone","hp":232,"maxHp":260,"grid":"H5","engaged":true},{"id":"R5","type":"drone","hp":254,"maxHp":260,"grid":"H5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4.5},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"static","name":"靜電風暴","zone":"C1-I5","secondsLeft":9}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-004.cmd.json
