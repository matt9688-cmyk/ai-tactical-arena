【戰報】第 160 秒（剩 80 秒）｜你是藍方｜開圖 65%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1130/2400（近 10 秒 +0）模式 radar_pulse 雷達 O9
敵方主營 O9 HP 660/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜（迷霧中，看不到進度）｜下次軌道打擊 5.7 秒後
- RL2 陽眼中繼點 K7：藍方持有｜下次軌道打擊 2.3 秒後
己方單位：
- B1 重裝兵 HP 453/960（47%，近期 +0）@K7→K7｜交戰｜未受攻擊｜輸出 67｜hold/low_hp/撤20%
- B2 機器狗 HP 102/480（21%，近期 -115）@K7→K7｜交戰｜受 2 單位攻擊（R2機器狗@M7、R1重裝兵@M8）承傷 115｜輸出 0｜hold/low_hp/撤15%
- B3 機器狗 HP 469/480（98%，近期 -11）@K7→K7｜交戰｜受 2 單位攻擊（R2機器狗@M7、R1重裝兵@M8）承傷 11｜輸出 43｜hold/low_hp/撤15%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 320/960 @M8｜交戰中
- R2 機器狗 HP 124/480 @M7｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":3200,"seconds":160,"secondsLeft":80,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":65,"hq":{"own":{"id":"B0","grid":"B2","hp":1130,"maxHp":2400,"hpChangeLast10s":0,"mode":"radar_pulse","radarGrid":"O9"},"enemy":{"id":"R0","grid":"O9","hp":660,"maxHp":2400,"hpQuantized":false}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":453,"maxHp":960,"hpPct":47,"grid":"K7","targetGrid":"K7","stance":"hold","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":67,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":102,"maxHp":480,"hpPct":21,"grid":"K7","targetGrid":"K7","stance":"hold","focus":"low_hp","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"M7"},{"id":"R1","type":"heavy","grid":"M8"}],"attackersHidden":0,"dmgTakenLast10s":115,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-115},{"id":"B3","type":"dog","alive":true,"hp":469,"maxHp":480,"hpPct":98,"grid":"K7","targetGrid":"K7","stance":"hold","focus":"low_hp","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"M7"},{"id":"R1","type":"heavy","grid":"M8"}],"attackersHidden":0,"dmgTakenLast10s":11,"dmgDealtLast10s":43,"killsLast10s":0,"hpChangeLast10s":-11},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"C2","targetGrid":"E3","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":320,"maxHp":960,"grid":"M8","engaged":true},{"id":"R2","type":"dog","hp":124,"maxHp":480,"grid":"M7","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":false,"nextStrikeInSec":5.7},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.3}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-016.cmd.json
