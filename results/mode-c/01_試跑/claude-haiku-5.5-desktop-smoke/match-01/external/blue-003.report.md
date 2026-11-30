【戰報】第 30 秒（剩 210 秒）｜你是藍方｜開圖 54%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 2.5 秒後
- RL2 陽眼中繼點 K7：中立持有｜紅方佔領中 9.3/10 秒
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜交戰｜受 1 單位攻擊（R1重裝兵@G5）承傷 4｜輸出 126｜hold/support/撤30%
- B2 機器狗 HP 480/480（100%，近期 +0）@F4→F4｜交戰｜受 2 單位攻擊（R2機器狗@F5、R1重裝兵@G5）承傷 48｜輸出 105｜evade/nearest/撤40%
- B3 維修工蜂 HP 300/300（100%，近期 +3）@E4→E4｜待命｜受 2 單位攻擊（R4無人機@G4、R5無人機@G4）承傷 17｜輸出 0｜evade/support/撤50%
- B4 維修工蜂 HP 196/300（65%，近期 -104）@F4→F4｜交戰｜受 4 單位攻擊（R4無人機@G4、R5無人機@G4、R2機器狗@F5、R1重裝兵@G5）承傷 271｜輸出 0｜evade/support/撤35%
- B5 無人機 HP 260/260（100%，近期 +0）@E4→E4｜交戰｜未受攻擊｜輸出 51｜evade/support/撤40%
視野內敵軍：
- R1 重裝兵 HP 960/960 @G5｜交戰中
- R2 機器狗 HP 404/480 @F5｜交戰中
- R3 維修工蜂 HP 300/300 @H4
- R4 無人機 HP 164/260 @G4｜交戰中
- R5 無人機 HP 169/260 @G4｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：靜電風暴 C1-I5 剩 19 秒
本期事件：
- 24s 靜電風暴 (C1-I5): 區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":600,"seconds":30,"secondsLeft":210,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":54,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":4,"dmgDealtLast10s":126,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":480,"maxHp":480,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"evade","focus":"nearest","retreatHp":40,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"F5"},{"id":"R1","type":"heavy","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":48,"dmgDealtLast10s":105,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"E4","targetGrid":"E4","stance":"evade","focus":"support","retreatHp":50,"status":"idle","engaged":false,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"G4"},{"id":"R5","type":"drone","grid":"G4"}],"attackersHidden":0,"dmgTakenLast10s":17,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":3},{"id":"B4","type":"repair","alive":true,"hp":196,"maxHp":300,"hpPct":65,"grid":"F4","targetGrid":"F4","stance":"evade","focus":"support","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R4","type":"drone","grid":"G4"},{"id":"R5","type":"drone","grid":"G4"},{"id":"R2","type":"dog","grid":"F5"},{"id":"R1","type":"heavy","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":271,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-104},{"id":"B5","type":"drone","alive":true,"hp":260,"maxHp":260,"hpPct":100,"grid":"E4","targetGrid":"E4","stance":"evade","focus":"support","retreatHp":40,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":51,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"G5","engaged":true},{"id":"R2","type":"dog","hp":404,"maxHp":480,"grid":"F5","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"H4","engaged":false},{"id":"R4","type":"drone","hp":164,"maxHp":260,"grid":"G4","engaged":true},{"id":"R5","type":"drone","hp":169,"maxHp":260,"grid":"G4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.5},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":null,"visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":9.3,"captureNeedSec":10,"nextStrikeInSec":null}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"static","name":"靜電風暴","zone":"C1-I5","secondsLeft":19}],"events":[{"sec":24,"text":"靜電風暴 (C1-I5): 區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-003.cmd.json
