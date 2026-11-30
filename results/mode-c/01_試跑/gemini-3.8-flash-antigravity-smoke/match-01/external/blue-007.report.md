【戰報】第 70 秒（剩 170 秒）｜你是藍方｜開圖 69%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1860/2400（近 10 秒 -60）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 4.8 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 0.4 秒後
己方單位：
- B1 重裝兵 HP 749/960（78%，近期 -52）@F4→F4｜交戰｜受 3 單位攻擊（R1重裝兵@H5、R5無人機@G4、R4無人機@H4）承傷 52｜輸出 133｜hold/low_hp/撤25%
- B2 機器狗 HP 322/480（67%，近期 +190）@C3→E3｜交戰｜受 2 單位攻擊（R1重裝兵@H5、R2機器狗@D4）承傷 140｜輸出 82｜evade/low_hp/撤40%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤30%
- B4 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤30%
- B5 無人機：陣亡
視野內敵軍：
- R1 重裝兵 HP 960/960 @H5｜交戰中
- R2 機器狗 HP 273/480 @D4｜交戰中
- R3 維修工蜂 HP 300/300 @I4
- R4 無人機 HP 132/260 @H4｜交戰中
- R5 無人機 HP 126/260 @G4｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：靜電風暴 B6-H10 剩 17 秒
本期事件：
- 62s 靜電風暴 (B6-H10): 區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1400,"seconds":70,"secondsLeft":170,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":69,"hq":{"own":{"id":"B0","grid":"B2","hp":1860,"maxHp":2400,"hpChangeLast10s":-60,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":749,"maxHp":960,"hpPct":78,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H5"},{"id":"R5","type":"drone","grid":"G4"},{"id":"R4","type":"drone","grid":"H4"}],"attackersHidden":0,"dmgTakenLast10s":52,"dmgDealtLast10s":133,"killsLast10s":0,"hpChangeLast10s":-52},{"id":"B2","type":"dog","alive":true,"hp":322,"maxHp":480,"hpPct":67,"grid":"C3","targetGrid":"E3","stance":"evade","focus":"low_hp","retreatHp":40,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H5"},{"id":"R2","type":"dog","grid":"D4"}],"attackersHidden":0,"dmgTakenLast10s":140,"dmgDealtLast10s":82,"killsLast10s":0,"hpChangeLast10s":190},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":false,"hp":0,"maxHp":260,"hpPct":0,"grid":"I4","targetGrid":"F4","stance":"evade","focus":"low_hp","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"H5","engaged":true},{"id":"R2","type":"dog","hp":273,"maxHp":480,"grid":"D4","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"I4","engaged":false},{"id":"R4","type":"drone","hp":132,"maxHp":260,"grid":"H4","engaged":true},{"id":"R5","type":"drone","hp":126,"maxHp":260,"grid":"G4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4.8},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":0.4}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"static","name":"靜電風暴","zone":"B6-H10","secondsLeft":17}],"events":[{"sec":62,"text":"靜電風暴 (B6-H10): 區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-007.cmd.json
