【戰報】第 60 秒（剩 180 秒）｜你是藍方｜開圖 55%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1910/2400（近 10 秒 -120）模式 focus_fire 雷達 E3
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 2.8 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 3.2 秒後
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 107｜hold/low_hp/撤20%
- B2 機器狗 HP 75/480（16%，近期 -75）@G3→E4｜交戰｜受 1 單位攻擊（R1重裝兵@H4）承傷 75｜輸出 57｜advance/low_hp/撤15%
- B3 機器狗 HP 86/480（18%，近期 -60）@D3→E3｜交戰｜受 1 單位攻擊（R2機器狗@E3）承傷 60｜輸出 102｜advance/low_hp/撤15%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 805/960 @H4｜交戰中
- R2 機器狗 HP 121/480 @E3｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1200,"seconds":60,"secondsLeft":180,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":55,"hq":{"own":{"id":"B0","grid":"B2","hp":1910,"maxHp":2400,"hpChangeLast10s":-120,"mode":"focus_fire","radarGrid":"E3"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":107,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":75,"maxHp":480,"hpPct":16,"grid":"G3","targetGrid":"E4","stance":"advance","focus":"low_hp","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H4"}],"attackersHidden":0,"dmgTakenLast10s":75,"dmgDealtLast10s":57,"killsLast10s":0,"hpChangeLast10s":-75},{"id":"B3","type":"dog","alive":true,"hp":86,"maxHp":480,"hpPct":18,"grid":"D3","targetGrid":"E3","stance":"advance","focus":"low_hp","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R2","type":"dog","grid":"E3"}],"attackersHidden":0,"dmgTakenLast10s":60,"dmgDealtLast10s":102,"killsLast10s":0,"hpChangeLast10s":-60},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"C2","targetGrid":"E3","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":805,"maxHp":960,"grid":"H4","engaged":true},{"id":"R2","type":"dog","hp":121,"maxHp":480,"grid":"E3","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.8},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.2}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-006.cmd.json
