【戰報】第 100 秒（剩 140 秒）｜你是藍方｜開圖 71%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1800/2400（近 10 秒 +0）模式 repair_aura 雷達 K7
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 5.1 秒後
- RL2 陽眼中繼點 K7：藍方持有｜下次軌道打擊 1.2 秒後
己方單位：
- B1 重裝兵 HP 925/960（96%，近期 -30）@F4→F4｜交戰｜受 1 單位攻擊（R4無人機@E5）承傷 30｜輸出 113｜hold/low_hp/撤35%
- B2 機器狗 HP 85/480（18%，近期 -57）@G5→K7｜撤退回血｜受 1 單位攻擊（R2機器狗@I6）承傷 34｜輸出 41｜hold/low_hp/撤25%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@C2→F4｜移動｜未受攻擊｜輸出 0｜hold/support/撤35%
- B4 維修工蜂 HP 152/300（51%，近期 +60）@C3→B2｜交戰｜受 2 單位攻擊（R5無人機@D4、R1重裝兵@E4）承傷 120｜輸出 0｜evade/support/撤45%
- B5 無人機 HP 259/260（100%，近期 +7）@C3→F4｜交戰｜受 1 單位攻擊（R5無人機@D4）承傷 46｜輸出 46｜skirmish/low_hp/撤30%
視野內敵軍：
- R1 重裝兵 HP 960/960 @E4｜交戰中
- R2 機器狗 HP 182/480 @I6｜交戰中
- R3 維修工蜂 HP 290/300 @F5｜交戰中
- R4 無人機 HP 118/260 @E5｜交戰中
- R5 無人機 HP 98/260 @D4｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 K5-O8 剩 17 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2000,"seconds":100,"secondsLeft":140,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":71,"hq":{"own":{"id":"B0","grid":"B2","hp":1800,"maxHp":2400,"hpChangeLast10s":0,"mode":"repair_aura","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":925,"maxHp":960,"hpPct":96,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R4","type":"drone","grid":"E5"}],"attackersHidden":0,"dmgTakenLast10s":30,"dmgDealtLast10s":113,"killsLast10s":0,"hpChangeLast10s":-30},{"id":"B2","type":"dog","alive":true,"hp":85,"maxHp":480,"hpPct":18,"grid":"G5","targetGrid":"K7","stance":"hold","focus":"low_hp","retreatHp":25,"status":"retreating","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R2","type":"dog","grid":"I6"}],"attackersHidden":0,"dmgTakenLast10s":34,"dmgDealtLast10s":41,"killsLast10s":0,"hpChangeLast10s":-57},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"C2","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":152,"maxHp":300,"hpPct":51,"grid":"C3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":45,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R5","type":"drone","grid":"D4"},{"id":"R1","type":"heavy","grid":"E4"}],"attackersHidden":0,"dmgTakenLast10s":120,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":60},{"id":"B5","type":"drone","alive":true,"hp":259,"maxHp":260,"hpPct":100,"grid":"C3","targetGrid":"F4","stance":"skirmish","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R5","type":"drone","grid":"D4"}],"attackersHidden":0,"dmgTakenLast10s":46,"dmgDealtLast10s":46,"killsLast10s":0,"hpChangeLast10s":7}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"E4","engaged":true},{"id":"R2","type":"dog","hp":182,"maxHp":480,"grid":"I6","engaged":true},{"id":"R3","type":"repair","hp":290,"maxHp":300,"grid":"F5","engaged":true},{"id":"R4","type":"drone","hp":118,"maxHp":260,"grid":"E5","engaged":true},{"id":"R5","type":"drone","hp":98,"maxHp":260,"grid":"D4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.1},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":1.2}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"K5-O8","secondsLeft":17}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-010.cmd.json
