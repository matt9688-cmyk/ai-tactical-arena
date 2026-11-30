【戰報】第 110 秒（剩 130 秒）｜你是藍方｜開圖 61%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2138/2400（近 10 秒 -120）模式 repair_aura 雷達 K7
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 1.2 秒後
- RL2 陽眼中繼點 K7：紅方持有｜藍方佔領中 7.2/10 秒｜下次軌道打擊 3.8 秒後
己方單位：
- B1 重裝兵 HP 877/960（91%，近期 -73）@F4→F4｜交戰｜受 1 單位攻擊（R1重裝兵@E4）承傷 73｜輸出 49｜hold/heavy/撤30%
- B2 機器狗 HP 435/480（91%，近期 +45）@I6→K7｜交戰｜受 1 單位攻擊（R2機器狗@H5）承傷 28｜輸出 92｜advance/low_hp/撤40%
- B3 維修工蜂 HP 276/300（92%，近期 +31）@J6→C1｜佔領中｜受 3 單位攻擊（R4無人機@H5、R5無人機@H5、R2機器狗@H5）承傷 34｜輸出 0｜evade/support/撤50%
- B4 維修工蜂 HP 268/300（89%，近期 +9）@I6→C1｜交戰｜受 3 單位攻擊（R5無人機@H5、R4無人機@H5、R2機器狗@H5）承傷 124｜輸出 0｜evade/support/撤50%
- B5 無人機 HP 260/260（100%，近期 +0）@D3→H4｜交戰｜未受攻擊｜輸出 23｜skirmish/nearest/撤40%
視野內敵軍：
- R1 重裝兵 HP 741/960 @E4｜交戰中
- R2 機器狗 HP 7/480 @H5｜交戰中
- R3 維修工蜂 HP 150/300 @G5
- R4 無人機 HP 131/260 @H5｜交戰中
- R5 無人機 HP 96/260 @H5｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 B7-F10 剩 19 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2200,"seconds":110,"secondsLeft":130,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":61,"hq":{"own":{"id":"B0","grid":"B2","hp":2138,"maxHp":2400,"hpChangeLast10s":-120,"mode":"repair_aura","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":877,"maxHp":960,"hpPct":91,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"heavy","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"E4"}],"attackersHidden":0,"dmgTakenLast10s":73,"dmgDealtLast10s":49,"killsLast10s":0,"hpChangeLast10s":-73},{"id":"B2","type":"dog","alive":true,"hp":435,"maxHp":480,"hpPct":91,"grid":"I6","targetGrid":"K7","stance":"advance","focus":"low_hp","retreatHp":40,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R2","type":"dog","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":28,"dmgDealtLast10s":92,"killsLast10s":0,"hpChangeLast10s":45},{"id":"B3","type":"repair","alive":true,"hp":276,"maxHp":300,"hpPct":92,"grid":"J6","targetGrid":"C1","stance":"evade","focus":"support","retreatHp":50,"status":"capturing","engaged":false,"attackersLast10s":3,"attackersVisible":[{"id":"R4","type":"drone","grid":"H5"},{"id":"R5","type":"drone","grid":"H5"},{"id":"R2","type":"dog","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":34,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":31},{"id":"B4","type":"repair","alive":true,"hp":268,"maxHp":300,"hpPct":89,"grid":"I6","targetGrid":"C1","stance":"evade","focus":"support","retreatHp":50,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R5","type":"drone","grid":"H5"},{"id":"R4","type":"drone","grid":"H5"},{"id":"R2","type":"dog","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":124,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":9},{"id":"B5","type":"drone","alive":true,"hp":260,"maxHp":260,"hpPct":100,"grid":"D3","targetGrid":"H4","stance":"skirmish","focus":"nearest","retreatHp":40,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":23,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":741,"maxHp":960,"grid":"E4","engaged":true},{"id":"R2","type":"dog","hp":7,"maxHp":480,"grid":"H5","engaged":true},{"id":"R3","type":"repair","hp":150,"maxHp":300,"grid":"G5","engaged":false},{"id":"R4","type":"drone","hp":131,"maxHp":260,"grid":"H5","engaged":true},{"id":"R5","type":"drone","hp":96,"maxHp":260,"grid":"H5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":1.2},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":"blue","captureProgressSec":7.2,"captureNeedSec":10,"nextStrikeInSec":3.8}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"B7-F10","secondsLeft":19}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-011.cmd.json
