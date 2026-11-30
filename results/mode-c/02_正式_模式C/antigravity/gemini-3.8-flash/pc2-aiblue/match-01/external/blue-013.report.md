【戰報】第 130 秒（剩 110 秒）｜你是藍方｜開圖 67%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1190/2400（近 10 秒 -120）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 1200/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 5.4 秒後
- RL2 陽眼中繼點 K7：紅方持有｜藍方佔領中 3.7/10 秒｜下次軌道打擊 5.8 秒後
己方單位：
- B1 重裝兵 HP 453/960（47%，近期 -35）@G4→G4｜交戰｜受 1 單位攻擊（R2機器狗@K6）承傷 35｜輸出 83｜hold/low_hp/撤20%
- B2 機器狗 HP 255/480（53%，近期 -106）@M7→K7｜交戰｜受 2 單位攻擊（R1重裝兵@N8、R0主營@O9）承傷 106｜輸出 50｜advance/low_hp/撤20%
- B3 機器狗 HP 480/480（100%，近期 +0）@M7→K7｜交戰｜未受攻擊｜輸出 50｜advance/low_hp/撤20%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 87/960 @N8｜交戰中
- R2 機器狗 HP 108/480 @K6｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2600,"seconds":130,"secondsLeft":110,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":67,"hq":{"own":{"id":"B0","grid":"B2","hp":1190,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":false}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":453,"maxHp":960,"hpPct":47,"grid":"G4","targetGrid":"G4","stance":"hold","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R2","type":"dog","grid":"K6"}],"attackersHidden":0,"dmgTakenLast10s":35,"dmgDealtLast10s":83,"killsLast10s":0,"hpChangeLast10s":-35},{"id":"B2","type":"dog","alive":true,"hp":255,"maxHp":480,"hpPct":53,"grid":"M7","targetGrid":"K7","stance":"advance","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"N8"},{"id":"R0","type":"hq","grid":"O9"}],"attackersHidden":0,"dmgTakenLast10s":106,"dmgDealtLast10s":50,"killsLast10s":0,"hpChangeLast10s":-106},{"id":"B3","type":"dog","alive":true,"hp":480,"maxHp":480,"hpPct":100,"grid":"M7","targetGrid":"K7","stance":"advance","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":50,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"C2","targetGrid":"E3","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":87,"maxHp":960,"grid":"N8","engaged":true},{"id":"R2","type":"dog","hp":108,"maxHp":480,"grid":"K6","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.4},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":"blue","captureProgressSec":3.7,"captureNeedSec":10,"nextStrikeInSec":5.8}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-013.cmd.json
