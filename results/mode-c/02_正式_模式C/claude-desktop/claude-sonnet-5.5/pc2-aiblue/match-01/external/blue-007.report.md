【戰報】第 70 秒（剩 170 秒）｜你是藍方｜開圖 57%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1714/2400（近 10 秒 -240）模式 focus_fire 雷達 E5
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：紅方持有｜下次軌道打擊 4.9 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 5.3 秒後
己方單位：
- B1 重裝兵 HP 819/960（85%，近期 -36）@D5→D5｜交戰｜受 2 單位攻擊（R5無人機@E5、迷霧中 1 個）承傷 36｜輸出 124 擊殺 1｜hold/low_hp/撤25%
- B2 機器狗：陣亡
- B3 機器狗 HP 137/480（29%，近期 -142）@C5→D5｜撤退回血｜受 2 單位攻擊（R2機器狗@D6、R1重裝兵@F5）承傷 212｜輸出 129｜skirmish/low_hp/撤30%
- B4 維修工蜂 HP 150/300（50%，近期 +41）@C4→B2｜交戰｜受 1 單位攻擊（R5無人機@E5）承傷 17｜輸出 0｜evade/support/撤40%
視野內敵軍：
- R1 重裝兵 HP 960/960 @F5｜交戰中
- R2 機器狗 HP 379/480 @D6｜交戰中
- R3 維修工蜂 HP 293/300 @F5
- R5 無人機 HP 55/260 @E5｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：靜電風暴 B6-H10 剩 17 秒
本期事件：
- 62s 靜電風暴 (B6-H10): 區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%
- 62s 紅方 佔領了 陰眼中繼點 (F4)！
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1400,"seconds":70,"secondsLeft":170,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":57,"hq":{"own":{"id":"B0","grid":"B2","hp":1714,"maxHp":2400,"hpChangeLast10s":-240,"mode":"focus_fire","radarGrid":"E5"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":819,"maxHp":960,"hpPct":85,"grid":"D5","targetGrid":"D5","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R5","type":"drone","grid":"E5"}],"attackersHidden":1,"dmgTakenLast10s":36,"dmgDealtLast10s":124,"killsLast10s":1,"hpChangeLast10s":-36},{"id":"B2","type":"dog","alive":false,"hp":0,"maxHp":480,"hpPct":0,"grid":"H5","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":40,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"dog","alive":true,"hp":137,"maxHp":480,"hpPct":29,"grid":"C5","targetGrid":"D5","stance":"skirmish","focus":"low_hp","retreatHp":30,"status":"retreating","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"D6"},{"id":"R1","type":"heavy","grid":"F5"}],"attackersHidden":0,"dmgTakenLast10s":212,"dmgDealtLast10s":129,"killsLast10s":0,"hpChangeLast10s":-142},{"id":"B4","type":"repair","alive":true,"hp":150,"maxHp":300,"hpPct":50,"grid":"C4","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":40,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R5","type":"drone","grid":"E5"}],"attackersHidden":0,"dmgTakenLast10s":17,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":41}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"F5","engaged":true},{"id":"R2","type":"dog","hp":379,"maxHp":480,"grid":"D6","engaged":true},{"id":"R3","type":"repair","hp":293,"maxHp":300,"grid":"F5","engaged":false},{"id":"R5","type":"drone","hp":55,"maxHp":260,"grid":"E5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4.9},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.3}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"static","name":"靜電風暴","zone":"B6-H10","secondsLeft":17}],"events":[{"sec":62,"text":"靜電風暴 (B6-H10): 區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%"},{"sec":62,"text":"紅方 佔領了 陰眼中繼點 (F4)！"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B3、B4。

請把指令 JSON 存成：blue-007.cmd.json
