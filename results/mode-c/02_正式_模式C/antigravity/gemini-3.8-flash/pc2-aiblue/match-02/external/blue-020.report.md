【戰報】第 200 秒（剩 40 秒）｜你是藍方｜開圖 42%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 300/2400（近 10 秒 -240）模式 focus_fire 雷達 E3
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：紅方持有｜藍方佔領中 1.5/10 秒｜下次軌道打擊 3.5 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 309/960（32%，近期 +11）@C2→C2｜撤退回血｜受 1 單位攻擊（R1重裝兵@E3）承傷 69｜輸出 69｜hold/heavy/撤10%
- B2 機器狗 HP 427/480（89%，近期 +0）@G4→F4｜佔領中｜未受攻擊｜輸出 130｜advance/support/撤15%
- B3 機器狗 HP 480/480（100%，近期 +0）@D3→F4｜交戰｜未受攻擊｜輸出 63｜advance/support/撤15%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 927/960 @E3｜交戰中
- R3 維修工蜂 HP 54/300 @H5｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":4000,"seconds":200,"secondsLeft":40,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":42,"hq":{"own":{"id":"B0","grid":"B2","hp":300,"maxHp":2400,"hpChangeLast10s":-240,"mode":"focus_fire","radarGrid":"E3"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":309,"maxHp":960,"hpPct":32,"grid":"C2","targetGrid":"C2","stance":"hold","focus":"heavy","retreatHp":10,"status":"retreating","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"E3"}],"attackersHidden":0,"dmgTakenLast10s":69,"dmgDealtLast10s":69,"killsLast10s":0,"hpChangeLast10s":11},{"id":"B2","type":"dog","alive":true,"hp":427,"maxHp":480,"hpPct":89,"grid":"G4","targetGrid":"F4","stance":"advance","focus":"support","retreatHp":15,"status":"capturing","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":130,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"dog","alive":true,"hp":480,"maxHp":480,"hpPct":100,"grid":"D3","targetGrid":"F4","stance":"advance","focus":"support","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":63,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"E3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":927,"maxHp":960,"grid":"E3","engaged":true},{"id":"R3","type":"repair","hp":54,"maxHp":300,"grid":"H5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"red","visible":true,"contested":false,"capturingTeam":"blue","captureProgressSec":1.5,"captureNeedSec":10,"nextStrikeInSec":3.5},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-020.cmd.json
