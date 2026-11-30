【戰報】第 160 秒（剩 80 秒）｜你是藍方｜開圖 46%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 focus_fire 雷達 K7
敵方主營 O9 HP 約 ≤600（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜紅方佔領中 1.7/10 秒｜下次軌道打擊 4.8 秒後
- RL2 陽眼中繼點 K7：藍方持有｜紅方佔領中 4.2/10 秒｜下次軌道打擊 1.9 秒後
己方單位：
- B1 重裝兵 HP 339/960（35%，近期 -76）@K7→K7｜交戰｜受 1 單位攻擊（R1重裝兵@M8）承傷 76｜輸出 50｜hold/low_hp/撤15%
- B2 機器狗 HP 240/480（50%，近期 +56）@B2→B2｜待命｜未受攻擊｜輸出 0｜hold/nearest/撤15%
- B3 機器狗 HP 37/480（8%，近期 -10）@C3→B2｜撤退回血｜受 1 單位攻擊（R2機器狗@D4）承傷 58｜輸出 20｜evade/nearest/撤20%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 292/960 @M8｜交戰中
- R2 機器狗 HP 19/480 @D4｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：濃霧再起 F5-K9 剩 5 秒
本期事件：
- 159s 濃霧再起 (F5-K9): 目標區域重新覆蓋迷霧，須重新偵察開圖
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":3200,"seconds":160,"secondsLeft":80,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":46,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"focus_fire","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":600,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":339,"maxHp":960,"hpPct":35,"grid":"K7","targetGrid":"K7","stance":"hold","focus":"low_hp","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"M8"}],"attackersHidden":0,"dmgTakenLast10s":76,"dmgDealtLast10s":50,"killsLast10s":0,"hpChangeLast10s":-76},{"id":"B2","type":"dog","alive":true,"hp":240,"maxHp":480,"hpPct":50,"grid":"B2","targetGrid":"B2","stance":"hold","focus":"nearest","retreatHp":15,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":56},{"id":"B3","type":"dog","alive":true,"hp":37,"maxHp":480,"hpPct":8,"grid":"C3","targetGrid":"B2","stance":"evade","focus":"nearest","retreatHp":20,"status":"retreating","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R2","type":"dog","grid":"D4"}],"attackersHidden":0,"dmgTakenLast10s":58,"dmgDealtLast10s":20,"killsLast10s":0,"hpChangeLast10s":-10},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"C3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":0,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":292,"maxHp":960,"grid":"M8","engaged":true},{"id":"R2","type":"dog","hp":19,"maxHp":480,"grid":"D4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":1.7,"captureNeedSec":10,"nextStrikeInSec":4.8},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"blue","visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":4.2,"captureNeedSec":10,"nextStrikeInSec":1.9}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"refog","name":"濃霧再起","zone":"F5-K9","secondsLeft":5}],"events":[{"sec":159,"text":"濃霧再起 (F5-K9): 目標區域重新覆蓋迷霧，須重新偵察開圖"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-016.cmd.json
