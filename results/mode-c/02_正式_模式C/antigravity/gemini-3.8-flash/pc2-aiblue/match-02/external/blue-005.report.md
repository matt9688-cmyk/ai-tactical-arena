【戰報】第 50 秒（剩 190 秒）｜你是藍方｜開圖 50%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2040/2400（近 10 秒 -60）模式 focus_fire 雷達 F2
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 0.7 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 958/960（100%，近期 -2）@F4→F3｜交戰｜受 1 單位攻擊（R5無人機@F2）承傷 2｜輸出 126｜advance/low_hp/撤25%
- B2 機器狗 HP 46/480（10%，近期 -120）@C2→E3｜撤退回血｜受 3 單位攻擊（R5無人機@F2、R2機器狗@D3、迷霧中 1 個）承傷 146｜輸出 109 擊殺 1｜skirmish/low_hp/撤15%
- B3 機器狗 HP 288/480（60%，近期 -97）@F3→F3｜交戰｜受 2 單位攻擊（R1重裝兵@I4、R5無人機@F2）承傷 97｜輸出 99｜advance/low_hp/撤20%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 960/960 @I4｜交戰中
- R2 機器狗 HP 229/480 @D3｜交戰中
- R3 維修工蜂 HP 300/300 @G2
- R5 無人機 HP 61/260 @F2｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1000,"seconds":50,"secondsLeft":190,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":50,"hq":{"own":{"id":"B0","grid":"B2","hp":2040,"maxHp":2400,"hpChangeLast10s":-60,"mode":"focus_fire","radarGrid":"F2"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":958,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F3","stance":"advance","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R5","type":"drone","grid":"F2"}],"attackersHidden":0,"dmgTakenLast10s":2,"dmgDealtLast10s":126,"killsLast10s":0,"hpChangeLast10s":-2},{"id":"B2","type":"dog","alive":true,"hp":46,"maxHp":480,"hpPct":10,"grid":"C2","targetGrid":"E3","stance":"skirmish","focus":"low_hp","retreatHp":15,"status":"retreating","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R5","type":"drone","grid":"F2"},{"id":"R2","type":"dog","grid":"D3"}],"attackersHidden":1,"dmgTakenLast10s":146,"dmgDealtLast10s":109,"killsLast10s":1,"hpChangeLast10s":-120},{"id":"B3","type":"dog","alive":true,"hp":288,"maxHp":480,"hpPct":60,"grid":"F3","targetGrid":"F3","stance":"advance","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"I4"},{"id":"R5","type":"drone","grid":"F2"}],"attackersHidden":0,"dmgTakenLast10s":97,"dmgDealtLast10s":99,"killsLast10s":0,"hpChangeLast10s":-97},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"E3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"I4","engaged":true},{"id":"R2","type":"dog","hp":229,"maxHp":480,"grid":"D3","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"G2","engaged":false},{"id":"R5","type":"drone","hp":61,"maxHp":260,"grid":"F2","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":0.7},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-005.cmd.json
