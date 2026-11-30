【戰報】第 140 秒（剩 100 秒）｜你是藍方｜開圖 65%
指令鎖定剩 0 秒；未交戰（送出後鎖 3 秒）
己方主營 B2 HP 1130/2400（近 10 秒 -60）模式 radar_pulse 雷達 O9
敵方主營 O9 HP 1080/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜（迷霧中，看不到進度）｜下次軌道打擊 1.5 秒後
- RL2 陽眼中繼點 K7：藍方持有｜下次軌道打擊 4.1 秒後
己方單位：
- B1 重裝兵 HP 453/960（47%，近期 +0）@K6→H4｜移動｜未受攻擊｜輸出 0｜advance/low_hp/撤20%
- B2 機器狗 HP 217/480（45%，近期 -37）@K7→K7｜待命｜受 3 單位攻擊（R0主營@O9、R1重裝兵@N8、R2機器狗@N9）承傷 37｜輸出 20｜hold/low_hp/撤15%
- B3 機器狗 HP 480/480（100%，近期 +0）@K7→K7｜待命｜未受攻擊｜輸出 20｜hold/low_hp/撤15%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 160/960 @N8
- R2 機器狗 HP 132/480 @N9
橋樑：北太極橋H4、南太極橋I7
天候：濃霧再起 F4-K8 剩 2 秒
本期事件：
- 136s 濃霧再起 (F4-K8): 目標區域重新覆蓋迷霧，須重新偵察開圖
- 138s 藍方 佔領了 陽眼中繼點 (K7)！
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2800,"seconds":140,"secondsLeft":100,"windowSec":10,"lockRemaining":0,"inCombat":false,"exploredPct":65,"hq":{"own":{"id":"B0","grid":"B2","hp":1130,"maxHp":2400,"hpChangeLast10s":-60,"mode":"radar_pulse","radarGrid":"O9"},"enemy":{"id":"R0","grid":"O9","hp":1080,"maxHp":2400,"hpQuantized":false}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":453,"maxHp":960,"hpPct":47,"grid":"K6","targetGrid":"H4","stance":"advance","focus":"low_hp","retreatHp":20,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":217,"maxHp":480,"hpPct":45,"grid":"K7","targetGrid":"K7","stance":"hold","focus":"low_hp","retreatHp":15,"status":"idle","engaged":false,"attackersLast10s":3,"attackersVisible":[{"id":"R0","type":"hq","grid":"O9"},{"id":"R1","type":"heavy","grid":"N8"},{"id":"R2","type":"dog","grid":"N9"}],"attackersHidden":0,"dmgTakenLast10s":37,"dmgDealtLast10s":20,"killsLast10s":0,"hpChangeLast10s":-37},{"id":"B3","type":"dog","alive":true,"hp":480,"maxHp":480,"hpPct":100,"grid":"K7","targetGrid":"K7","stance":"hold","focus":"low_hp","retreatHp":15,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":20,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"C2","targetGrid":"E3","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":160,"maxHp":960,"grid":"N8","engaged":false},{"id":"R2","type":"dog","hp":132,"maxHp":480,"grid":"N9","engaged":false}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":false,"nextStrikeInSec":1.5},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4.1}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"refog","name":"濃霧再起","zone":"F4-K8","secondsLeft":2}],"events":[{"sec":136,"text":"濃霧再起 (F4-K8): 目標區域重新覆蓋迷霧，須重新偵察開圖"},{"sec":138,"text":"藍方 佔領了 陽眼中繼點 (K7)！"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-014.cmd.json
