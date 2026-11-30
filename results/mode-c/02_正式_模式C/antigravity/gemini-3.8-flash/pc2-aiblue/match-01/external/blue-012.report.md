【戰報】第 120 秒（剩 120 秒）｜你是藍方｜開圖 55%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1310/2400（近 10 秒 -120）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 3.3 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 3.7 秒後
己方單位：
- B1 重裝兵 HP 488/960（51%，近期 -106）@G4→G4｜交戰｜受 2 單位攻擊（R2機器狗@G5、R1重裝兵@K6）承傷 106｜輸出 88｜hold/low_hp/撤20%
- B2 機器狗 HP 361/480（75%，近期 -36）@J6→G4｜交戰｜受 1 單位攻擊（R1重裝兵@K6）承傷 36｜輸出 57｜advance/low_hp/撤20%
- B3 機器狗 HP 480/480（100%，近期 +0）@J6→G4｜交戰｜未受攻擊｜輸出 57｜advance/low_hp/撤20%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 149/960 @K6｜交戰中
- R2 機器狗 HP 191/480 @G5｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 B7-F10 剩 9 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2400,"seconds":120,"secondsLeft":120,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":55,"hq":{"own":{"id":"B0","grid":"B2","hp":1310,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":488,"maxHp":960,"hpPct":51,"grid":"G4","targetGrid":"G4","stance":"hold","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"G5"},{"id":"R1","type":"heavy","grid":"K6"}],"attackersHidden":0,"dmgTakenLast10s":106,"dmgDealtLast10s":88,"killsLast10s":0,"hpChangeLast10s":-106},{"id":"B2","type":"dog","alive":true,"hp":361,"maxHp":480,"hpPct":75,"grid":"J6","targetGrid":"G4","stance":"advance","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"K6"}],"attackersHidden":0,"dmgTakenLast10s":36,"dmgDealtLast10s":57,"killsLast10s":0,"hpChangeLast10s":-36},{"id":"B3","type":"dog","alive":true,"hp":480,"maxHp":480,"hpPct":100,"grid":"J6","targetGrid":"G4","stance":"advance","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":57,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"C2","targetGrid":"E3","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":149,"maxHp":960,"grid":"K6","engaged":true},{"id":"R2","type":"dog","hp":191,"maxHp":480,"grid":"G5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.3},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.7}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"B7-F10","secondsLeft":9}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-012.cmd.json
