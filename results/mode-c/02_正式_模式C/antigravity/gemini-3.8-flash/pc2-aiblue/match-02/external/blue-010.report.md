【戰報】第 100 秒（剩 140 秒）｜你是藍方｜開圖 40%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1500/2400（近 10 秒 -120）模式 focus_fire 雷達 F3
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 5.1 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 672/960（70%，近期 -19）@F3→F3｜交戰｜受 1 單位攻擊（R1重裝兵@G4）承傷 19｜輸出 101｜hold/low_hp/撤20%
- B2 機器狗 HP 427/480（89%，近期 +0）@E3→F3｜交戰｜未受攻擊｜輸出 83｜advance/low_hp/撤20%
- B3 機器狗 HP 53/480（11%，近期 -143）@C2→F3｜撤退回血｜受 2 單位攻擊（R2機器狗@D3、R1重裝兵@G4）承傷 167｜輸出 74｜skirmish/low_hp/撤15%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 960/960 @G4｜交戰中
- R2 機器狗 HP 202/480 @D3｜交戰中
- R3 維修工蜂 HP 300/300 @F3
橋樑：北太極橋H4、南太極橋I7
天候：濃霧再起 G5-L9 剩 5 秒
本期事件：
- 99s 濃霧再起 (G5-L9): 目標區域重新覆蓋迷霧，須重新偵察開圖
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2000,"seconds":100,"secondsLeft":140,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":40,"hq":{"own":{"id":"B0","grid":"B2","hp":1500,"maxHp":2400,"hpChangeLast10s":-120,"mode":"focus_fire","radarGrid":"F3"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":672,"maxHp":960,"hpPct":70,"grid":"F3","targetGrid":"F3","stance":"hold","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"G4"}],"attackersHidden":0,"dmgTakenLast10s":19,"dmgDealtLast10s":101,"killsLast10s":0,"hpChangeLast10s":-19},{"id":"B2","type":"dog","alive":true,"hp":427,"maxHp":480,"hpPct":89,"grid":"E3","targetGrid":"F3","stance":"advance","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":83,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"dog","alive":true,"hp":53,"maxHp":480,"hpPct":11,"grid":"C2","targetGrid":"F3","stance":"skirmish","focus":"low_hp","retreatHp":15,"status":"retreating","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"D3"},{"id":"R1","type":"heavy","grid":"G4"}],"attackersHidden":0,"dmgTakenLast10s":167,"dmgDealtLast10s":74,"killsLast10s":0,"hpChangeLast10s":-143},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"E3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"G4","engaged":true},{"id":"R2","type":"dog","hp":202,"maxHp":480,"grid":"D3","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"F3","engaged":false}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.1},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"refog","name":"濃霧再起","zone":"G5-L9","secondsLeft":5}],"events":[{"sec":99,"text":"濃霧再起 (G5-L9): 目標區域重新覆蓋迷霧，須重新偵察開圖"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-010.cmd.json
