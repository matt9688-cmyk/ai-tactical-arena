【戰報】第 40 秒（剩 200 秒）｜你是藍方｜開圖 50%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2100/2400（近 10 秒 -120）模式 focus_fire 雷達 F2
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 4.6 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→F3｜交戰｜未受攻擊｜輸出 126｜advance/low_hp/撤25%
- B2 機器狗 HP 166/480（34%，近期 -185）@E3→F2｜交戰｜受 3 單位攻擊（R2機器狗@F3、R4無人機@F2、R5無人機@D2）承傷 185｜輸出 137｜advance/low_hp/撤20%
- B3 機器狗 HP 384/480（80%，近期 -75）@G3→F2｜交戰｜受 1 單位攻擊（R1重裝兵@I4）承傷 75｜輸出 88｜advance/low_hp/撤20%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 960/960 @I4｜交戰中
- R2 機器狗 HP 324/480 @F3｜交戰中
- R3 維修工蜂 HP 300/300 @G2
- R4 無人機 HP 26/260 @F2｜交戰中
- R5 無人機 HP 109/260 @D2｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":800,"seconds":40,"secondsLeft":200,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":50,"hq":{"own":{"id":"B0","grid":"B2","hp":2100,"maxHp":2400,"hpChangeLast10s":-120,"mode":"focus_fire","radarGrid":"F2"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F3","stance":"advance","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":126,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":166,"maxHp":480,"hpPct":34,"grid":"E3","targetGrid":"F2","stance":"advance","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R2","type":"dog","grid":"F3"},{"id":"R4","type":"drone","grid":"F2"},{"id":"R5","type":"drone","grid":"D2"}],"attackersHidden":0,"dmgTakenLast10s":185,"dmgDealtLast10s":137,"killsLast10s":0,"hpChangeLast10s":-185},{"id":"B3","type":"dog","alive":true,"hp":384,"maxHp":480,"hpPct":80,"grid":"G3","targetGrid":"F2","stance":"advance","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"I4"}],"attackersHidden":0,"dmgTakenLast10s":75,"dmgDealtLast10s":88,"killsLast10s":0,"hpChangeLast10s":-75},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"E3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"I4","engaged":true},{"id":"R2","type":"dog","hp":324,"maxHp":480,"grid":"F3","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"G2","engaged":false},{"id":"R4","type":"drone","hp":26,"maxHp":260,"grid":"F2","engaged":true},{"id":"R5","type":"drone","hp":109,"maxHp":260,"grid":"D2","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4.6},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-004.cmd.json
