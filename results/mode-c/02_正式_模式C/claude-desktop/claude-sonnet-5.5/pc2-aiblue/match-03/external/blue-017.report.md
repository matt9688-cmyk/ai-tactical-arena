【戰報】第 170 秒（剩 70 秒）｜你是藍方｜開圖 48%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 focus_fire 雷達 K7
敵方主營 O9 HP 約 ≤600（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜紅方佔領中 1.7/10 秒｜下次軌道打擊 0.9 秒後
- RL2 陽眼中繼點 K7：藍方持有｜紅方佔領中 4.2/10 秒｜下次軌道打擊 4 秒後
己方單位：
- B1 重裝兵 HP 258/960（27%，近期 -80）@K7→K7｜交戰｜受 1 單位攻擊（R1重裝兵@M8）承傷 80｜輸出 47｜hold/nearest/撤15%
- B2 機器狗 HP 240/480（50%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 7｜skirmish/low_hp/撤15%
- B3 機器狗 HP 101/480（21%，近期 +64）@C3→B2｜撤退回血｜受 1 單位攻擊（迷霧中 1 個）承傷 16｜輸出 0｜evade/nearest/撤20%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 325/960 @M8｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":3400,"seconds":170,"secondsLeft":70,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":48,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"focus_fire","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":600,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":258,"maxHp":960,"hpPct":27,"grid":"K7","targetGrid":"K7","stance":"hold","focus":"nearest","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"M8"}],"attackersHidden":0,"dmgTakenLast10s":80,"dmgDealtLast10s":47,"killsLast10s":0,"hpChangeLast10s":-80},{"id":"B2","type":"dog","alive":true,"hp":240,"maxHp":480,"hpPct":50,"grid":"F4","targetGrid":"F4","stance":"skirmish","focus":"low_hp","retreatHp":15,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":7,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"dog","alive":true,"hp":101,"maxHp":480,"hpPct":21,"grid":"C3","targetGrid":"B2","stance":"evade","focus":"nearest","retreatHp":20,"status":"retreating","engaged":false,"attackersLast10s":1,"attackersVisible":[],"attackersHidden":1,"dmgTakenLast10s":16,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":64},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"C3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":0,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":325,"maxHp":960,"grid":"M8","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":1.7,"captureNeedSec":10,"nextStrikeInSec":0.9},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"blue","visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":4.2,"captureNeedSec":10,"nextStrikeInSec":4}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-017.cmd.json
