【戰報】第 30 秒（剩 210 秒）｜你是藍方｜開圖 50%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2220/2400（近 10 秒 -120）模式 radar_pulse 雷達 I4
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 2.6 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→G3｜交戰｜未受攻擊｜輸出 113｜advance/low_hp/撤30%
- B2 機器狗 HP 350/480（73%，近期 -103）@E3→F3｜交戰｜受 4 單位攻擊（R1重裝兵@I4、R2機器狗@F3、R4無人機@F2、R5無人機@E2）承傷 119｜輸出 107｜skirmish/low_hp/撤25%
- B3 機器狗 HP 459/480（96%，近期 -21）@G3→G3｜交戰｜受 1 單位攻擊（R1重裝兵@I4）承傷 21｜輸出 85｜advance/low_hp/撤25%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 960/960 @I4｜交戰中
- R2 機器狗 HP 412/480 @F3｜交戰中
- R3 維修工蜂 HP 300/300 @G2
- R4 無人機 HP 68/260 @F2｜交戰中
- R5 無人機 HP 260/260 @E2｜交戰中
橋樑：北太極橋H4、南太極橋I7
本期事件：
- 24s 濃霧再起 (G3-L7): 目標區域重新覆蓋迷霧，須重新偵察開圖
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":600,"seconds":30,"secondsLeft":210,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":50,"hq":{"own":{"id":"B0","grid":"B2","hp":2220,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"I4"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"G3","stance":"advance","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":113,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":350,"maxHp":480,"hpPct":73,"grid":"E3","targetGrid":"F3","stance":"skirmish","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R1","type":"heavy","grid":"I4"},{"id":"R2","type":"dog","grid":"F3"},{"id":"R4","type":"drone","grid":"F2"},{"id":"R5","type":"drone","grid":"E2"}],"attackersHidden":0,"dmgTakenLast10s":119,"dmgDealtLast10s":107,"killsLast10s":0,"hpChangeLast10s":-103},{"id":"B3","type":"dog","alive":true,"hp":459,"maxHp":480,"hpPct":96,"grid":"G3","targetGrid":"G3","stance":"advance","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"I4"}],"attackersHidden":0,"dmgTakenLast10s":21,"dmgDealtLast10s":85,"killsLast10s":0,"hpChangeLast10s":-21},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"E3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":4,"attackersVisible":[{"id":"R5","type":"drone","grid":"E2"},{"id":"R2","type":"dog","grid":"F3"},{"id":"R4","type":"drone","grid":"F2"},{"id":"R1","type":"heavy","grid":"I4"}],"attackersHidden":0,"dmgTakenLast10s":143,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-143}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"I4","engaged":true},{"id":"R2","type":"dog","hp":412,"maxHp":480,"grid":"F3","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"G2","engaged":false},{"id":"R4","type":"drone","hp":68,"maxHp":260,"grid":"F2","engaged":true},{"id":"R5","type":"drone","hp":260,"maxHp":260,"grid":"E2","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.6},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[{"sec":24,"text":"濃霧再起 (G3-L7): 目標區域重新覆蓋迷霧，須重新偵察開圖"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-003.cmd.json
