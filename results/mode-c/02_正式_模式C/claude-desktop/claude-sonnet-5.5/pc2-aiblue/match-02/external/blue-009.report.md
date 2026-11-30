【戰報】第 90 秒（剩 150 秒）｜你是藍方｜開圖 57%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1620/2400（近 10 秒 -120）模式 focus_fire 雷達 H4
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜紅方佔領中 3.4/10 秒｜下次軌道打擊 3.1 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 3.4 秒後
己方單位：
- B1 重裝兵 HP 803/960（84%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 69｜hold/nearest/撤25%
- B2 機器狗 HP 193/480（40%，近期 -2）@G4→G4｜交戰｜受 1 單位攻擊（R1重裝兵@H4）承傷 65｜輸出 57｜skirmish/low_hp/撤25%
- B3 機器狗 HP 133/480（28%，近期 -130）@H5→G4｜撤退回血｜受 4 單位攻擊（R5無人機@I5、R4無人機@J5、R1重裝兵@H4、迷霧中 1 個）承傷 160｜輸出 103 擊殺 1｜skirmish/low_hp/撤30%
- B4 維修工蜂 HP 150/300（50%，近期 +0）@G4→D4｜移動｜未受攻擊｜輸出 0｜advance/support/撤0%
視野內敵軍：
- R1 重裝兵 HP 868/960 @H4｜交戰中
- R3 維修工蜂 HP 150/300 @J5
- R4 無人機 HP 51/260 @J5｜交戰中
- R5 無人機 HP 71/260 @I5｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 B7-F10 剩 3 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1800,"seconds":90,"secondsLeft":150,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":57,"hq":{"own":{"id":"B0","grid":"B2","hp":1620,"maxHp":2400,"hpChangeLast10s":-120,"mode":"focus_fire","radarGrid":"H4"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":803,"maxHp":960,"hpPct":84,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"nearest","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":69,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":193,"maxHp":480,"hpPct":40,"grid":"G4","targetGrid":"G4","stance":"skirmish","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H4"}],"attackersHidden":0,"dmgTakenLast10s":65,"dmgDealtLast10s":57,"killsLast10s":0,"hpChangeLast10s":-2},{"id":"B3","type":"dog","alive":true,"hp":133,"maxHp":480,"hpPct":28,"grid":"H5","targetGrid":"G4","stance":"skirmish","focus":"low_hp","retreatHp":30,"status":"retreating","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R5","type":"drone","grid":"I5"},{"id":"R4","type":"drone","grid":"J5"},{"id":"R1","type":"heavy","grid":"H4"}],"attackersHidden":1,"dmgTakenLast10s":160,"dmgDealtLast10s":103,"killsLast10s":1,"hpChangeLast10s":-130},{"id":"B4","type":"repair","alive":true,"hp":150,"maxHp":300,"hpPct":50,"grid":"G4","targetGrid":"D4","stance":"advance","focus":"support","retreatHp":0,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":868,"maxHp":960,"grid":"H4","engaged":true},{"id":"R3","type":"repair","hp":150,"maxHp":300,"grid":"J5","engaged":false},{"id":"R4","type":"drone","hp":51,"maxHp":260,"grid":"J5","engaged":true},{"id":"R5","type":"drone","hp":71,"maxHp":260,"grid":"I5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":3.4,"captureNeedSec":10,"nextStrikeInSec":3.1},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.4}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"B7-F10","secondsLeft":3}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-009.cmd.json
