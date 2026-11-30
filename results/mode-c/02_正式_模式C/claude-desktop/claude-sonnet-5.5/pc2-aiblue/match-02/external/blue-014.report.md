【戰報】第 140 秒（剩 100 秒）｜你是藍方｜開圖 62%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1140/2400（近 10 秒 -60）模式 focus_fire 雷達 K7
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜紅方佔領中 3.4/10 秒｜下次軌道打擊 1.5 秒後
- RL2 陽眼中繼點 K7：紅方持有｜藍方佔領中 2/10 秒｜下次軌道打擊 1.8 秒後
己方單位：
- B1 重裝兵 HP 781/960（81%，近期 -22）@E4→E4｜交戰｜受 1 單位攻擊（R1重裝兵@H4）承傷 22｜輸出 69｜hold/heavy/撤20%
- B2 機器狗 HP 155/480（32%，近期 -92）@L7→K7｜交戰｜受 2 單位攻擊（R4無人機@M8、R1重裝兵@H4）承傷 92｜輸出 111｜advance/support/撤15%
- B3 機器狗 HP 235/480（49%，近期 -17）@L7→K7｜交戰｜受 1 單位攻擊（R4無人機@M8）承傷 17｜輸出 111｜advance/support/撤15%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 906/960 @H4｜交戰中
- R3 維修工蜂 HP 70/300 @N9
- R4 無人機 HP 9/260 @M8｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：靜電風暴 B5-H9 剩 16 秒
本期事件：
- 131s 靜電風暴 (B5-H9): 區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2800,"seconds":140,"secondsLeft":100,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":62,"hq":{"own":{"id":"B0","grid":"B2","hp":1140,"maxHp":2400,"hpChangeLast10s":-60,"mode":"focus_fire","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":781,"maxHp":960,"hpPct":81,"grid":"E4","targetGrid":"E4","stance":"hold","focus":"heavy","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H4"}],"attackersHidden":0,"dmgTakenLast10s":22,"dmgDealtLast10s":69,"killsLast10s":0,"hpChangeLast10s":-22},{"id":"B2","type":"dog","alive":true,"hp":155,"maxHp":480,"hpPct":32,"grid":"L7","targetGrid":"K7","stance":"advance","focus":"support","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"M8"},{"id":"R1","type":"heavy","grid":"H4"}],"attackersHidden":0,"dmgTakenLast10s":92,"dmgDealtLast10s":111,"killsLast10s":0,"hpChangeLast10s":-92},{"id":"B3","type":"dog","alive":true,"hp":235,"maxHp":480,"hpPct":49,"grid":"L7","targetGrid":"K7","stance":"advance","focus":"support","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R4","type":"drone","grid":"M8"}],"attackersHidden":0,"dmgTakenLast10s":17,"dmgDealtLast10s":111,"killsLast10s":0,"hpChangeLast10s":-17},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"F4","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":0,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":906,"maxHp":960,"grid":"H4","engaged":true},{"id":"R3","type":"repair","hp":70,"maxHp":300,"grid":"N9","engaged":false},{"id":"R4","type":"drone","hp":9,"maxHp":260,"grid":"M8","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":3.4,"captureNeedSec":10,"nextStrikeInSec":1.5},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":"blue","captureProgressSec":2,"captureNeedSec":10,"nextStrikeInSec":1.8}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"static","name":"靜電風暴","zone":"B5-H9","secondsLeft":16}],"events":[{"sec":131,"text":"靜電風暴 (B5-H9): 區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-014.cmd.json
