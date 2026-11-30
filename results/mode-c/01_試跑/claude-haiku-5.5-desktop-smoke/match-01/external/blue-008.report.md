【戰報】第 80 秒（剩 160 秒）｜你是藍方｜開圖 55%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 repair_aura 雷達 K7
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 0.9 秒後
- RL2 陽眼中繼點 K7：中立持有｜紅方佔領中 9.3/10 秒
己方單位：
- B1 重裝兵 HP 956/960（100%，近期 -4）@F4→F4｜交戰｜受 1 單位攻擊（R1重裝兵@D4）承傷 13｜輸出 47｜hold/heavy/撤30%
- B2 機器狗 HP 480/480（100%，近期 +11）@F4→F4｜交戰｜未受攻擊｜輸出 85｜hold/nearest/撤40%
- B3 維修工蜂 HP 300/300（100%，近期 +1）@C2→B1｜交戰｜受 4 單位攻擊（R5無人機@D3、R2機器狗@C3、R1重裝兵@D4、R4無人機@D2）承傷 209｜輸出 0｜evade/support/撤50%
- B4 維修工蜂 HP 292/300（97%，近期 -8）@C2→B1｜交戰｜受 4 單位攻擊（R1重裝兵@D4、R4無人機@D2、R5無人機@D3、R2機器狗@C3）承傷 88｜輸出 0｜evade/support/撤50%
- B5 無人機 HP 260/260（100%，近期 +0）@C2→D2｜交戰｜受 1 單位攻擊（R4無人機@D2）承傷 21｜輸出 50｜skirmish/nearest/撤40%
視野內敵軍：
- R1 重裝兵 HP 929/960 @D4｜交戰中
- R2 機器狗 HP 164/480 @C3｜交戰中
- R3 維修工蜂 HP 57/300 @H5
- R4 無人機 HP 131/260 @D2｜交戰中
- R5 無人機 HP 117/260 @D3｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：靜電風暴 B6-H10 剩 7 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1600,"seconds":80,"secondsLeft":160,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":55,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"repair_aura","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":956,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"heavy","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"D4"}],"attackersHidden":0,"dmgTakenLast10s":13,"dmgDealtLast10s":47,"killsLast10s":0,"hpChangeLast10s":-4},{"id":"B2","type":"dog","alive":true,"hp":480,"maxHp":480,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"nearest","retreatHp":40,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":85,"killsLast10s":0,"hpChangeLast10s":11},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"C2","targetGrid":"B1","stance":"evade","focus":"support","retreatHp":50,"status":"engaged","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R5","type":"drone","grid":"D3"},{"id":"R2","type":"dog","grid":"C3"},{"id":"R1","type":"heavy","grid":"D4"},{"id":"R4","type":"drone","grid":"D2"}],"attackersHidden":0,"dmgTakenLast10s":209,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":1},{"id":"B4","type":"repair","alive":true,"hp":292,"maxHp":300,"hpPct":97,"grid":"C2","targetGrid":"B1","stance":"evade","focus":"support","retreatHp":50,"status":"engaged","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R1","type":"heavy","grid":"D4"},{"id":"R4","type":"drone","grid":"D2"},{"id":"R5","type":"drone","grid":"D3"},{"id":"R2","type":"dog","grid":"C3"}],"attackersHidden":0,"dmgTakenLast10s":88,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-8},{"id":"B5","type":"drone","alive":true,"hp":260,"maxHp":260,"hpPct":100,"grid":"C2","targetGrid":"D2","stance":"skirmish","focus":"nearest","retreatHp":40,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R4","type":"drone","grid":"D2"}],"attackersHidden":0,"dmgTakenLast10s":21,"dmgDealtLast10s":50,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":929,"maxHp":960,"grid":"D4","engaged":true},{"id":"R2","type":"dog","hp":164,"maxHp":480,"grid":"C3","engaged":true},{"id":"R3","type":"repair","hp":57,"maxHp":300,"grid":"H5","engaged":false},{"id":"R4","type":"drone","hp":131,"maxHp":260,"grid":"D2","engaged":true},{"id":"R5","type":"drone","hp":117,"maxHp":260,"grid":"D3","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":0.9},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":null,"visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":9.3,"captureNeedSec":10,"nextStrikeInSec":null}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"static","name":"靜電風暴","zone":"B6-H10","secondsLeft":7}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-008.cmd.json
