【戰報】第 40 秒（剩 200 秒）｜你是藍方｜開圖 56%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2100/2400（近 10 秒 -120）模式 focus_fire 雷達 D2
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 4.6 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 5 秒後
己方單位：
- B1 重裝兵 HP 887/960（92%，近期 -69）@G4→G4｜交戰｜受 1 單位攻擊（R1重裝兵@I4）承傷 69｜輸出 118｜hold/low_hp/撤25%
- B2 機器狗 HP 289/480（60%，近期 -109）@D3→D2｜交戰｜受 3 單位攻擊（R2機器狗@F3、迷霧中 2 個）承傷 109｜輸出 138 擊殺 2｜advance/low_hp/撤20%
- B3 機器狗 HP 449/480（94%，近期 -18）@D3→D2｜交戰｜受 1 單位攻擊（迷霧中 1 個）承傷 18｜輸出 135｜advance/low_hp/撤20%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 960/960 @I4｜交戰中
- R2 機器狗 HP 351/480 @F3｜交戰中
- R3 維修工蜂 HP 300/300 @F2
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 L3-P6 剩 14 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":800,"seconds":40,"secondsLeft":200,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":56,"hq":{"own":{"id":"B0","grid":"B2","hp":2100,"maxHp":2400,"hpChangeLast10s":-120,"mode":"focus_fire","radarGrid":"D2"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":887,"maxHp":960,"hpPct":92,"grid":"G4","targetGrid":"G4","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"I4"}],"attackersHidden":0,"dmgTakenLast10s":69,"dmgDealtLast10s":118,"killsLast10s":0,"hpChangeLast10s":-69},{"id":"B2","type":"dog","alive":true,"hp":289,"maxHp":480,"hpPct":60,"grid":"D3","targetGrid":"D2","stance":"advance","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R2","type":"dog","grid":"F3"}],"attackersHidden":2,"dmgTakenLast10s":109,"dmgDealtLast10s":138,"killsLast10s":2,"hpChangeLast10s":-109},{"id":"B3","type":"dog","alive":true,"hp":449,"maxHp":480,"hpPct":94,"grid":"D3","targetGrid":"D2","stance":"advance","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[],"attackersHidden":1,"dmgTakenLast10s":18,"dmgDealtLast10s":135,"killsLast10s":0,"hpChangeLast10s":-18},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"E3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"I4","engaged":true},{"id":"R2","type":"dog","hp":351,"maxHp":480,"grid":"F3","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"F2","engaged":false}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4.6},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"L3-P6","secondsLeft":14}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-004.cmd.json
