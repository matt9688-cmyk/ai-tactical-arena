【戰報】第 150 秒（剩 90 秒）｜你是藍方｜開圖 54%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 focus_fire 雷達 K7
敵方主營 O9 HP 約 ≤600（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 2.7 秒後
- RL2 陽眼中繼點 K7：藍方持有｜紅方佔領中 4.2/10 秒｜下次軌道打擊 5.9 秒後
己方單位：
- B1 重裝兵 HP 415/960（43%，近期 -68）@K7→K7｜交戰｜受 2 單位攻擊（R2機器狗@I6、R1重裝兵@M8）承傷 29｜輸出 44｜hold/heavy/撤15%
- B2 機器狗 HP 184/480（38%，近期 +80）@C3→B2｜撤退回血｜未受攻擊｜輸出 0｜hold/nearest/撤15%
- B3 機器狗 HP 47/480（10%，近期 -159）@G5→K7｜撤退回血｜受 2 單位攻擊（R1重裝兵@M8、R2機器狗@I6）承傷 136｜輸出 57｜hold/low_hp/撤20%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 256/960 @M8｜交戰中
- R2 機器狗 HP 89/480 @I6｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":3000,"seconds":150,"secondsLeft":90,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":54,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"focus_fire","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":600,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":415,"maxHp":960,"hpPct":43,"grid":"K7","targetGrid":"K7","stance":"hold","focus":"heavy","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"I6"},{"id":"R1","type":"heavy","grid":"M8"}],"attackersHidden":0,"dmgTakenLast10s":29,"dmgDealtLast10s":44,"killsLast10s":0,"hpChangeLast10s":-68},{"id":"B2","type":"dog","alive":true,"hp":184,"maxHp":480,"hpPct":38,"grid":"C3","targetGrid":"B2","stance":"hold","focus":"nearest","retreatHp":15,"status":"retreating","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":80},{"id":"B3","type":"dog","alive":true,"hp":47,"maxHp":480,"hpPct":10,"grid":"G5","targetGrid":"K7","stance":"hold","focus":"low_hp","retreatHp":20,"status":"retreating","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"M8"},{"id":"R2","type":"dog","grid":"I6"}],"attackersHidden":0,"dmgTakenLast10s":136,"dmgDealtLast10s":57,"killsLast10s":0,"hpChangeLast10s":-159},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"C3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":0,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":256,"maxHp":960,"grid":"M8","engaged":true},{"id":"R2","type":"dog","hp":89,"maxHp":480,"grid":"I6","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.7},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"blue","visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":4.2,"captureNeedSec":10,"nextStrikeInSec":5.9}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-015.cmd.json
