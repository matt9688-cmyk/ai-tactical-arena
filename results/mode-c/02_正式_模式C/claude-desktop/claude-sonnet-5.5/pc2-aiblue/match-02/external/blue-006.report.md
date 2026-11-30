【戰報】第 60 秒（剩 180 秒）｜你是藍方｜開圖 53%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1920/2400（近 10 秒 -120）模式 focus_fire 雷達 E3
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜紅方佔領中 3.4/10 秒｜下次軌道打擊 2.8 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 898/960（94%，近期 -62）@G5→G5｜交戰｜受 3 單位攻擊（R4無人機@H5、R1重裝兵@H4、R5無人機@I6）承傷 62｜輸出 123｜hold/support/撤30%
- B2 機器狗 HP 240/480（50%，近期 +76）@B3→B3｜待命｜受 2 單位攻擊（R2機器狗@E3、R5無人機@I6）承傷 25｜輸出 74｜hold/low_hp/撤25%
- B3 機器狗 HP 192/480（40%，近期 -22）@D3→G5｜撤退回血｜受 4 單位攻擊（R4無人機@H5、R1重裝兵@H4、R5無人機@I6、R2機器狗@E3）承傷 130｜輸出 110｜skirmish/support/撤35%
- B4 維修工蜂 HP 150/300（50%，近期 +55）@C2→B3｜移動｜受 1 單位攻擊（R5無人機@I6）承傷 12｜輸出 0｜hold/support/撤0%
視野內敵軍：
- R1 重裝兵 HP 960/960 @H4｜交戰中
- R2 機器狗 HP 320/480 @E3｜交戰中
- R4 無人機 HP 70/260 @H5｜交戰中
- R5 無人機 HP 57/260 @I6｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1200,"seconds":60,"secondsLeft":180,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":53,"hq":{"own":{"id":"B0","grid":"B2","hp":1920,"maxHp":2400,"hpChangeLast10s":-120,"mode":"focus_fire","radarGrid":"E3"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":898,"maxHp":960,"hpPct":94,"grid":"G5","targetGrid":"G5","stance":"hold","focus":"support","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R4","type":"drone","grid":"H5"},{"id":"R1","type":"heavy","grid":"H4"},{"id":"R5","type":"drone","grid":"I6"}],"attackersHidden":0,"dmgTakenLast10s":62,"dmgDealtLast10s":123,"killsLast10s":0,"hpChangeLast10s":-62},{"id":"B2","type":"dog","alive":true,"hp":240,"maxHp":480,"hpPct":50,"grid":"B3","targetGrid":"B3","stance":"hold","focus":"low_hp","retreatHp":25,"status":"idle","engaged":false,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"E3"},{"id":"R5","type":"drone","grid":"I6"}],"attackersHidden":0,"dmgTakenLast10s":25,"dmgDealtLast10s":74,"killsLast10s":0,"hpChangeLast10s":76},{"id":"B3","type":"dog","alive":true,"hp":192,"maxHp":480,"hpPct":40,"grid":"D3","targetGrid":"G5","stance":"skirmish","focus":"support","retreatHp":35,"status":"retreating","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R4","type":"drone","grid":"H5"},{"id":"R1","type":"heavy","grid":"H4"},{"id":"R5","type":"drone","grid":"I6"},{"id":"R2","type":"dog","grid":"E3"}],"attackersHidden":0,"dmgTakenLast10s":130,"dmgDealtLast10s":110,"killsLast10s":0,"hpChangeLast10s":-22},{"id":"B4","type":"repair","alive":true,"hp":150,"maxHp":300,"hpPct":50,"grid":"C2","targetGrid":"B3","stance":"hold","focus":"support","retreatHp":0,"status":"moving","engaged":false,"attackersLast10s":1,"attackersVisible":[{"id":"R5","type":"drone","grid":"I6"}],"attackersHidden":0,"dmgTakenLast10s":12,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":55}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"H4","engaged":true},{"id":"R2","type":"dog","hp":320,"maxHp":480,"grid":"E3","engaged":true},{"id":"R4","type":"drone","hp":70,"maxHp":260,"grid":"H5","engaged":true},{"id":"R5","type":"drone","hp":57,"maxHp":260,"grid":"I6","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":3.4,"captureNeedSec":10,"nextStrikeInSec":2.8},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-006.cmd.json
