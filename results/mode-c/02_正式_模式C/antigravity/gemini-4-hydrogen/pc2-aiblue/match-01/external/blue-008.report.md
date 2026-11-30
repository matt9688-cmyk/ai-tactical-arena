【戰報】第 80 秒（剩 160 秒）｜你是藍方｜開圖 69%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1861/2400（近 10 秒 +29）模式 repair_aura 雷達 K7
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 0.9 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 2 秒後
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 83｜hold/low_hp/撤35%
- B2 機器狗 HP 387/480（81%，近期 -82）@E4→D3｜交戰｜受 2 單位攻擊（R1重裝兵@G4、R2機器狗@E4）承傷 82｜輸出 63｜advance/low_hp/撤30%
- B3 維修工蜂 HP 153/300（51%，近期 +60）@C2→B2｜交戰｜受 3 單位攻擊（R4無人機@D3、R5無人機@D3、R2機器狗@E4）承傷 120｜輸出 0｜evade/support/撤50%
- B4 維修工蜂：陣亡
- B5 無人機 HP 260/260（100%，近期 +213）@B2→B2｜待命｜受 3 單位攻擊（R4無人機@D3、R5無人機@D3、R2機器狗@E4）承傷 87｜輸出 28｜evade/support/撤40%
視野內敵軍：
- R1 重裝兵 HP 960/960 @G4｜交戰中
- R2 機器狗 HP 104/480 @E4｜交戰中
- R4 無人機 HP 221/260 @D3｜交戰中
- R5 無人機 HP 184/260 @D3｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：靜電風暴 B6-H10 剩 7 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1600,"seconds":80,"secondsLeft":160,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":69,"hq":{"own":{"id":"B0","grid":"B2","hp":1861,"maxHp":2400,"hpChangeLast10s":29,"mode":"repair_aura","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":83,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":387,"maxHp":480,"hpPct":81,"grid":"E4","targetGrid":"D3","stance":"advance","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"G4"},{"id":"R2","type":"dog","grid":"E4"}],"attackersHidden":0,"dmgTakenLast10s":82,"dmgDealtLast10s":63,"killsLast10s":0,"hpChangeLast10s":-82},{"id":"B3","type":"repair","alive":true,"hp":153,"maxHp":300,"hpPct":51,"grid":"C2","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":50,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R4","type":"drone","grid":"D3"},{"id":"R5","type":"drone","grid":"D3"},{"id":"R2","type":"dog","grid":"E4"}],"attackersHidden":0,"dmgTakenLast10s":120,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":60},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"F3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":45,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":true,"hp":260,"maxHp":260,"hpPct":100,"grid":"B2","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":40,"status":"idle","engaged":false,"attackersLast10s":3,"attackersVisible":[{"id":"R4","type":"drone","grid":"D3"},{"id":"R5","type":"drone","grid":"D3"},{"id":"R2","type":"dog","grid":"E4"}],"attackersHidden":0,"dmgTakenLast10s":87,"dmgDealtLast10s":28,"killsLast10s":0,"hpChangeLast10s":213}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"G4","engaged":true},{"id":"R2","type":"dog","hp":104,"maxHp":480,"grid":"E4","engaged":true},{"id":"R4","type":"drone","hp":221,"maxHp":260,"grid":"D3","engaged":true},{"id":"R5","type":"drone","hp":184,"maxHp":260,"grid":"D3","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":0.9},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"static","name":"靜電風暴","zone":"B6-H10","secondsLeft":7}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B5。

請把指令 JSON 存成：blue-008.cmd.json
