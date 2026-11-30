【戰報】第 50 秒（剩 190 秒）｜你是藍方｜開圖 54%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 0.7 秒後
- RL2 陽眼中繼點 K7：中立持有｜紅方佔領中 9.3/10 秒
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 120｜hold/heavy/撤30%
- B2 機器狗 HP 480/480（100%，近期 +0）@E3→F4｜交戰｜未受攻擊｜輸出 102｜skirmish/nearest/撤40%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@E4→D4｜交戰｜受 2 單位攻擊（R4無人機@G4、R5無人機@G4）承傷 75｜輸出 0｜evade/support/撤50%
- B4 維修工蜂 HP 279/300（93%，近期 +42）@D4→D4｜交戰｜受 2 單位攻擊（R1重裝兵@G5、R2機器狗@F4）承傷 178｜輸出 0｜evade/support/撤50%
- B5 無人機 HP 260/260（100%，近期 +0）@E3→E4｜交戰｜未受攻擊｜輸出 53｜skirmish/nearest/撤40%
視野內敵軍：
- R1 重裝兵 HP 960/960 @G5｜交戰中
- R2 機器狗 HP 219/480 @F4｜交戰中
- R3 維修工蜂 HP 300/300 @G4
- R4 無人機 HP 158/260 @G4｜交戰中
- R5 無人機 HP 169/260 @G4｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1000,"seconds":50,"secondsLeft":190,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":54,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"heavy","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":120,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":480,"maxHp":480,"hpPct":100,"grid":"E3","targetGrid":"F4","stance":"skirmish","focus":"nearest","retreatHp":40,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":102,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"E4","targetGrid":"D4","stance":"evade","focus":"support","retreatHp":50,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"G4"},{"id":"R5","type":"drone","grid":"G4"}],"attackersHidden":0,"dmgTakenLast10s":75,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":279,"maxHp":300,"hpPct":93,"grid":"D4","targetGrid":"D4","stance":"evade","focus":"support","retreatHp":50,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"G5"},{"id":"R2","type":"dog","grid":"F4"}],"attackersHidden":0,"dmgTakenLast10s":178,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":42},{"id":"B5","type":"drone","alive":true,"hp":260,"maxHp":260,"hpPct":100,"grid":"E3","targetGrid":"E4","stance":"skirmish","focus":"nearest","retreatHp":40,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":53,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"G5","engaged":true},{"id":"R2","type":"dog","hp":219,"maxHp":480,"grid":"F4","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"G4","engaged":false},{"id":"R4","type":"drone","hp":158,"maxHp":260,"grid":"G4","engaged":true},{"id":"R5","type":"drone","hp":169,"maxHp":260,"grid":"G4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":0.7},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":null,"visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":9.3,"captureNeedSec":10,"nextStrikeInSec":null}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-005.cmd.json
