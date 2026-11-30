【戰報】第 130 秒（剩 110 秒）｜你是藍方｜開圖 72%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1735/2400（近 10 秒 +34）模式 repair_aura 雷達 K7
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 5.4 秒後
- RL2 陽眼中繼點 K7：藍方持有｜紅方佔領中 5.8/10 秒｜下次軌道打擊 5.7 秒後
己方單位：
- B1 重裝兵 HP 852/960（89%，近期 -61）@F4→F4｜交戰｜受 2 單位攻擊（R2機器狗@G5、R1重裝兵@E3）承傷 61｜輸出 113｜hold/low_hp/撤35%
- B2 機器狗 HP 368/480（77%，近期 +233）@B2→B2｜待命｜受 1 單位攻擊（R1重裝兵@E3）承傷 51｜輸出 16｜evade/low_hp/撤40%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@C2→F4｜移動｜未受攻擊｜輸出 0｜hold/support/撤35%
- B4 維修工蜂：陣亡
- B5 無人機 HP 250/260（96%，近期 +81）@D3→F4｜交戰｜受 1 單位攻擊（R1重裝兵@E3）承傷 19｜輸出 28｜skirmish/low_hp/撤30%
視野內敵軍：
- R1 重裝兵 HP 881/960 @E3｜交戰中
- R2 機器狗 HP 105/480 @G5｜交戰中
- R3 維修工蜂 HP 150/300 @G4
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2600,"seconds":130,"secondsLeft":110,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":72,"hq":{"own":{"id":"B0","grid":"B2","hp":1735,"maxHp":2400,"hpChangeLast10s":34,"mode":"repair_aura","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":852,"maxHp":960,"hpPct":89,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"G5"},{"id":"R1","type":"heavy","grid":"E3"}],"attackersHidden":0,"dmgTakenLast10s":61,"dmgDealtLast10s":113,"killsLast10s":0,"hpChangeLast10s":-61},{"id":"B2","type":"dog","alive":true,"hp":368,"maxHp":480,"hpPct":77,"grid":"B2","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":40,"status":"idle","engaged":false,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"E3"}],"attackersHidden":0,"dmgTakenLast10s":51,"dmgDealtLast10s":16,"killsLast10s":0,"hpChangeLast10s":233},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"C2","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"F3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":45,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":true,"hp":250,"maxHp":260,"hpPct":96,"grid":"D3","targetGrid":"F4","stance":"skirmish","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"E3"}],"attackersHidden":0,"dmgTakenLast10s":19,"dmgDealtLast10s":28,"killsLast10s":0,"hpChangeLast10s":81}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":881,"maxHp":960,"grid":"E3","engaged":true},{"id":"R2","type":"dog","hp":105,"maxHp":480,"grid":"G5","engaged":true},{"id":"R3","type":"repair","hp":150,"maxHp":300,"grid":"G4","engaged":false}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.4},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"blue","visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":5.8,"captureNeedSec":10,"nextStrikeInSec":5.7}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B5。

請把指令 JSON 存成：blue-013.cmd.json
