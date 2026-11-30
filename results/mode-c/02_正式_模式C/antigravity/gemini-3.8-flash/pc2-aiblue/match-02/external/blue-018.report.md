【戰報】第 180 秒（剩 60 秒）｜你是藍方｜開圖 39%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 660/2400（近 10 秒 -180）模式 repair_aura 雷達 F4
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：紅方持有｜下次軌道打擊 5.4 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 191/960（20%，近期 +88）@C2→B2｜撤退回血｜受 2 單位攻擊（R1重裝兵@E3、迷霧中 1 個）承傷 84｜輸出 85｜evade/low_hp/撤10%
- B2 機器狗 HP 427/480（89%，近期 +0）@E3→F4｜交戰｜未受攻擊｜輸出 68｜advance/low_hp/撤15%
- B3 機器狗 HP 420/480（87%，近期 +180）@D3→F4｜交戰｜未受攻擊｜輸出 74 擊殺 1｜advance/low_hp/撤15%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 960/960 @E3｜交戰中
- R3 維修工蜂 HP 300/300 @F3
橋樑：北太極橋H4、南太極橋I7
本期事件：
- 171s 濃霧再起 (G5-L9): 目標區域重新覆蓋迷霧，須重新偵察開圖
- 179s 紅方 佔領了 陰眼中繼點 (F4)！
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":3600,"seconds":180,"secondsLeft":60,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":39,"hq":{"own":{"id":"B0","grid":"B2","hp":660,"maxHp":2400,"hpChangeLast10s":-180,"mode":"repair_aura","radarGrid":"F4"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":191,"maxHp":960,"hpPct":20,"grid":"C2","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":10,"status":"retreating","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"E3"}],"attackersHidden":1,"dmgTakenLast10s":84,"dmgDealtLast10s":85,"killsLast10s":0,"hpChangeLast10s":88},{"id":"B2","type":"dog","alive":true,"hp":427,"maxHp":480,"hpPct":89,"grid":"E3","targetGrid":"F4","stance":"advance","focus":"low_hp","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":68,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"dog","alive":true,"hp":420,"maxHp":480,"hpPct":87,"grid":"D3","targetGrid":"F4","stance":"advance","focus":"low_hp","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":74,"killsLast10s":1,"hpChangeLast10s":180},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"E3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"E3","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"F3","engaged":false}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.4},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[{"sec":171,"text":"濃霧再起 (G5-L9): 目標區域重新覆蓋迷霧，須重新偵察開圖"},{"sec":179,"text":"紅方 佔領了 陰眼中繼點 (F4)！"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-018.cmd.json
