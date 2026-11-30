【戰報】第 40 秒（剩 200 秒）｜你是藍方｜開圖 54%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 4.6 秒後
- RL2 陽眼中繼點 K7：中立持有｜紅方佔領中 9.3/10 秒
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 126｜hold/heavy/撤30%
- B2 機器狗 HP 480/480（100%，近期 +0）@E4→F4｜交戰｜未受攻擊｜輸出 118｜evade/nearest/撤40%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@E4→E4｜交戰｜受 2 單位攻擊（R4無人機@G4、R5無人機@G4）承傷 76｜輸出 0｜evade/support/撤50%
- B4 維修工蜂 HP 237/300（79%，近期 +41）@E4→E4｜交戰｜受 2 單位攻擊（R1重裝兵@G5、R2機器狗@F5）承傷 179｜輸出 0｜evade/support/撤50%
- B5 無人機 HP 260/260（100%，近期 +0）@E4→E4｜交戰｜未受攻擊｜輸出 57｜evade/support/撤40%
視野內敵軍：
- R1 重裝兵 HP 960/960 @G5｜交戰中
- R2 機器狗 HP 329/480 @F5｜交戰中
- R3 維修工蜂 HP 300/300 @H4
- R4 無人機 HP 141/260 @G4｜交戰中
- R5 無人機 HP 169/260 @G4｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：靜電風暴 C1-I5 剩 9 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":800,"seconds":40,"secondsLeft":200,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":54,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"heavy","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":126,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":480,"maxHp":480,"hpPct":100,"grid":"E4","targetGrid":"F4","stance":"evade","focus":"nearest","retreatHp":40,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":118,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"E4","targetGrid":"E4","stance":"evade","focus":"support","retreatHp":50,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"G4"},{"id":"R5","type":"drone","grid":"G4"}],"attackersHidden":0,"dmgTakenLast10s":76,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":237,"maxHp":300,"hpPct":79,"grid":"E4","targetGrid":"E4","stance":"evade","focus":"support","retreatHp":50,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"G5"},{"id":"R2","type":"dog","grid":"F5"}],"attackersHidden":0,"dmgTakenLast10s":179,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":41},{"id":"B5","type":"drone","alive":true,"hp":260,"maxHp":260,"hpPct":100,"grid":"E4","targetGrid":"E4","stance":"evade","focus":"support","retreatHp":40,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":57,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"G5","engaged":true},{"id":"R2","type":"dog","hp":329,"maxHp":480,"grid":"F5","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"H4","engaged":false},{"id":"R4","type":"drone","hp":141,"maxHp":260,"grid":"G4","engaged":true},{"id":"R5","type":"drone","hp":169,"maxHp":260,"grid":"G4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4.6},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":null,"visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":9.3,"captureNeedSec":10,"nextStrikeInSec":null}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"static","name":"靜電風暴","zone":"C1-I5","secondsLeft":9}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-004.cmd.json
