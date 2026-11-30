【戰報】第 160 秒（剩 80 秒）｜你是藍方｜開圖 56%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 900/2400（近 10 秒 -120）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 5.7 秒後
- RL2 陽眼中繼點 K7：紅方持有｜藍方佔領中 2.1/10 秒｜下次軌道打擊 6 秒後
己方單位：
- B1 重裝兵 HP 480/960（50%，近期 +0）@H4→F4｜移動｜未受攻擊｜輸出 0｜advance/heavy/撤10%
- B2 機器狗 HP 148/480（31%，近期 -107）@L6→H4｜佔領中｜受 1 單位攻擊（R1重裝兵@M7）承傷 107｜輸出 54｜advance/heavy/撤15%
- B3 機器狗 HP 442/480（92%，近期 +0）@L6→H4｜佔領中｜未受攻擊｜輸出 57｜advance/heavy/撤15%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 21/960 @M7｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：濃霧再起 F5-K9 剩 5 秒
本期事件：
- 159s 濃霧再起 (F5-K9): 目標區域重新覆蓋迷霧，須重新偵察開圖
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":3200,"seconds":160,"secondsLeft":80,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":56,"hq":{"own":{"id":"B0","grid":"B2","hp":900,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":480,"maxHp":960,"hpPct":50,"grid":"H4","targetGrid":"F4","stance":"advance","focus":"heavy","retreatHp":10,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":148,"maxHp":480,"hpPct":31,"grid":"L6","targetGrid":"H4","stance":"advance","focus":"heavy","retreatHp":15,"status":"capturing","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"M7"}],"attackersHidden":0,"dmgTakenLast10s":107,"dmgDealtLast10s":54,"killsLast10s":0,"hpChangeLast10s":-107},{"id":"B3","type":"dog","alive":true,"hp":442,"maxHp":480,"hpPct":92,"grid":"L6","targetGrid":"H4","stance":"advance","focus":"heavy","retreatHp":15,"status":"capturing","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":57,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"E3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":21,"maxHp":960,"grid":"M7","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.7},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":"blue","captureProgressSec":2.1,"captureNeedSec":10,"nextStrikeInSec":6}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"refog","name":"濃霧再起","zone":"F5-K9","secondsLeft":5}],"events":[{"sec":159,"text":"濃霧再起 (F5-K9): 目標區域重新覆蓋迷霧，須重新偵察開圖"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-016.cmd.json
