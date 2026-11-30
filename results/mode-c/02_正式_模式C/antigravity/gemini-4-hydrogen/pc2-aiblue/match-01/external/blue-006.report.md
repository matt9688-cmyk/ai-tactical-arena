【戰報】第 60 秒（剩 180 秒）｜你是藍方｜開圖 69%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1920/2400（近 10 秒 -120）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 2.8 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 3.8 秒後
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→H4｜交戰｜未受攻擊｜輸出 88｜advance/low_hp/撤35%
- B2 機器狗 HP 469/480（98%，近期 +0）@E4→H5｜交戰｜未受攻擊｜輸出 68｜advance/low_hp/撤30%
- B3 維修工蜂 HP 33/300（11%，近期 -98）@C2→B2｜撤退回血｜受 2 單位攻擊（R1重裝兵@H5、R2機器狗@D3）承傷 142｜輸出 0｜evade/support/撤50%
- B4 維修工蜂 HP 41/300（14%，近期 -211）@G4→F4｜撤退回血｜受 3 單位攻擊（R4無人機@H4、R5無人機@H4、R1重裝兵@H5）承傷 211｜輸出 0｜hold/support/撤35%
- B5 無人機 HP 241/260（93%，近期 +0）@F3→H5｜交戰｜未受攻擊｜輸出 38｜skirmish/low_hp/撤30%
視野內敵軍：
- R1 重裝兵 HP 960/960 @H5｜交戰中
- R2 機器狗 HP 214/480 @D3｜交戰中
- R3 維修工蜂 HP 300/300 @F4
- R4 無人機 HP 235/260 @H4｜交戰中
- R5 無人機 HP 234/260 @H4｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1200,"seconds":60,"secondsLeft":180,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":69,"hq":{"own":{"id":"B0","grid":"B2","hp":1920,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"H4","stance":"advance","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":88,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":469,"maxHp":480,"hpPct":98,"grid":"E4","targetGrid":"H5","stance":"advance","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":68,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":33,"maxHp":300,"hpPct":11,"grid":"C2","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":50,"status":"retreating","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H5"},{"id":"R2","type":"dog","grid":"D3"}],"attackersHidden":0,"dmgTakenLast10s":142,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-98},{"id":"B4","type":"repair","alive":true,"hp":41,"maxHp":300,"hpPct":14,"grid":"G4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"retreating","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R4","type":"drone","grid":"H4"},{"id":"R5","type":"drone","grid":"H4"},{"id":"R1","type":"heavy","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":211,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-211},{"id":"B5","type":"drone","alive":true,"hp":241,"maxHp":260,"hpPct":93,"grid":"F3","targetGrid":"H5","stance":"skirmish","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":38,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"H5","engaged":true},{"id":"R2","type":"dog","hp":214,"maxHp":480,"grid":"D3","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"F4","engaged":false},{"id":"R4","type":"drone","hp":235,"maxHp":260,"grid":"H4","engaged":true},{"id":"R5","type":"drone","hp":234,"maxHp":260,"grid":"H4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.8},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.8}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-006.cmd.json
