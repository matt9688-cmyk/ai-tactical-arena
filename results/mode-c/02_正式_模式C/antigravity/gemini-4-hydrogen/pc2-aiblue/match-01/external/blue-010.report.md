【戰報】第 100 秒（剩 140 秒）｜你是藍方｜開圖 70%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1701/2400（近 10 秒 -60）模式 repair_aura 雷達 K7
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 5.1 秒後
- RL2 陽眼中繼點 K7：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 5.4 秒後
己方單位：
- B1 重裝兵 HP 941/960（98%，近期 -19）@F4→F4｜交戰｜受 1 單位攻擊（R1重裝兵@F4）承傷 19｜輸出 120｜hold/low_hp/撤35%
- B2 機器狗 HP 296/480（62%，近期 -15）@K7→K7｜交戰｜受 1 單位攻擊（R2機器狗@M7）承傷 15｜輸出 58 擊殺 1｜hold/low_hp/撤25%
- B3 維修工蜂 HP 199/300（66%，近期 +159）@C2→B2｜移動｜受 1 單位攻擊（R1重裝兵@F4）承傷 20｜輸出 0｜hold/support/撤45%
- B4 維修工蜂：陣亡
- B5 無人機 HP 129/260（49%，近期 -122）@G2→F4｜交戰｜受 3 單位攻擊（R4無人機@F2、R1重裝兵@F4、迷霧中 1 個）承傷 122｜輸出 52｜skirmish/low_hp/撤30%
視野內敵軍：
- R1 重裝兵 HP 960/960 @F4｜交戰中
- R2 機器狗 HP 218/480 @M7｜交戰中
- R3 維修工蜂 HP 103/300 @L7｜交戰中
- R4 無人機 HP 90/260 @F2｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 B7-F10 剩 29 秒
本期事件：
- 99s 藍方 佔領了 陽眼中繼點 (K7)！
- 99s 區域性暴雨 (B7-F10): 重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2000,"seconds":100,"secondsLeft":140,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":70,"hq":{"own":{"id":"B0","grid":"B2","hp":1701,"maxHp":2400,"hpChangeLast10s":-60,"mode":"repair_aura","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":941,"maxHp":960,"hpPct":98,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"F4"}],"attackersHidden":0,"dmgTakenLast10s":19,"dmgDealtLast10s":120,"killsLast10s":0,"hpChangeLast10s":-19},{"id":"B2","type":"dog","alive":true,"hp":296,"maxHp":480,"hpPct":62,"grid":"K7","targetGrid":"K7","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R2","type":"dog","grid":"M7"}],"attackersHidden":0,"dmgTakenLast10s":15,"dmgDealtLast10s":58,"killsLast10s":1,"hpChangeLast10s":-15},{"id":"B3","type":"repair","alive":true,"hp":199,"maxHp":300,"hpPct":66,"grid":"C2","targetGrid":"B2","stance":"hold","focus":"support","retreatHp":45,"status":"moving","engaged":false,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"F4"}],"attackersHidden":0,"dmgTakenLast10s":20,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":159},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"F3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":45,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":true,"hp":129,"maxHp":260,"hpPct":49,"grid":"G2","targetGrid":"F4","stance":"skirmish","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R4","type":"drone","grid":"F2"},{"id":"R1","type":"heavy","grid":"F4"}],"attackersHidden":1,"dmgTakenLast10s":122,"dmgDealtLast10s":52,"killsLast10s":0,"hpChangeLast10s":-122}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"F4","engaged":true},{"id":"R2","type":"dog","hp":218,"maxHp":480,"grid":"M7","engaged":true},{"id":"R3","type":"repair","hp":103,"maxHp":300,"grid":"L7","engaged":true},{"id":"R4","type":"drone","hp":90,"maxHp":260,"grid":"F2","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.1},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.4}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"B7-F10","secondsLeft":29}],"events":[{"sec":99,"text":"藍方 佔領了 陽眼中繼點 (K7)！"},{"sec":99,"text":"區域性暴雨 (B7-F10): 重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B5。

請把指令 JSON 存成：blue-010.cmd.json
