【戰報】第 60 秒（剩 180 秒）｜你是藍方｜開圖 54%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1920/2400（近 10 秒 -120）模式 repair_aura 雷達 G5
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 2.7 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 3.2 秒後
己方單位：
- B1 機器狗 HP 393/480（82%，近期 +228）@B2→B2｜待命｜受 4 單位攻擊（R2機器狗@G5、R1重裝兵@H5、R4無人機@G5、R5無人機@G5）承傷 21｜輸出 39｜evade/low_hp/撤40%
- B2 重裝兵 HP 785/960（82%，近期 -175）@F4→F4｜交戰｜受 4 單位攻擊（R1重裝兵@H5、R4無人機@G5、R5無人機@G5、R2機器狗@G5）承傷 175｜輸出 107｜hold/low_hp/撤30%
- B3 維修工蜂 HP 213/300（71%，近期 +25）@D3→B2｜移動｜未受攻擊｜輸出 0｜evade/support/撤35%
- B4 無人機 HP 227/260（87%，近期 +0）@E4→E4｜交戰｜未受攻擊｜輸出 46｜skirmish/low_hp/撤20%
- B5 無人機 HP 227/260（87%，近期 +0）@E5→E4｜交戰｜未受攻擊｜輸出 46｜skirmish/low_hp/撤20%
視野內敵軍：
- R1 重裝兵 HP 960/960 @H5｜交戰中
- R2 機器狗 HP 321/480 @G5｜交戰中
- R3 維修工蜂 HP 300/300 @H5
- R4 無人機 HP 234/260 @G5｜交戰中
- R5 無人機 HP 248/260 @G5｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1200,"seconds":60,"secondsLeft":180,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":54,"hq":{"own":{"id":"B0","grid":"B2","hp":1920,"maxHp":2400,"hpChangeLast10s":-120,"mode":"repair_aura","radarGrid":"G5"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"dog","alive":true,"hp":393,"maxHp":480,"hpPct":82,"grid":"B2","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":40,"status":"idle","engaged":false,"attackersLast10s":4,"attackersVisible":[{"id":"R2","type":"dog","grid":"G5"},{"id":"R1","type":"heavy","grid":"H5"},{"id":"R4","type":"drone","grid":"G5"},{"id":"R5","type":"drone","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":21,"dmgDealtLast10s":39,"killsLast10s":0,"hpChangeLast10s":228},{"id":"B2","type":"heavy","alive":true,"hp":785,"maxHp":960,"hpPct":82,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H5"},{"id":"R4","type":"drone","grid":"G5"},{"id":"R5","type":"drone","grid":"G5"},{"id":"R2","type":"dog","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":175,"dmgDealtLast10s":107,"killsLast10s":0,"hpChangeLast10s":-175},{"id":"B3","type":"repair","alive":true,"hp":213,"maxHp":300,"hpPct":71,"grid":"D3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":25},{"id":"B4","type":"drone","alive":true,"hp":227,"maxHp":260,"hpPct":87,"grid":"E4","targetGrid":"E4","stance":"skirmish","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":46,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":true,"hp":227,"maxHp":260,"hpPct":87,"grid":"E5","targetGrid":"E4","stance":"skirmish","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":46,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"H5","engaged":true},{"id":"R2","type":"dog","hp":321,"maxHp":480,"grid":"G5","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"H5","engaged":false},{"id":"R4","type":"drone","hp":234,"maxHp":260,"grid":"G5","engaged":true},{"id":"R5","type":"drone","hp":248,"maxHp":260,"grid":"G5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.7},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.2}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-006.cmd.json
