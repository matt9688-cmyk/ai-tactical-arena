【戰報】第 220 秒（剩 20 秒）｜你是藍方｜開圖 66%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 360/2400（近 10 秒 -60）模式 radar_pulse 雷達 G5
敵方主營 O9 HP 約 ≤600（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 0 秒後
- RL2 陽眼中繼點 K7：紅方持有｜藍方佔領中 0.5/10 秒｜下次軌道打擊 1.7 秒後
己方單位：
- B1 重裝兵 HP 288/960（30%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 107｜hold/low_hp/撤25%
- B2 機器狗 HP 70/480（15%，近期 -12）@F4→E3｜撤退回血｜受 3 單位攻擊（R2機器狗@G5、R4無人機@G5、R1重裝兵@H5）承傷 241｜輸出 93｜evade/low_hp/撤50%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤30%
- B4 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤30%
- B5 無人機：陣亡
視野內敵軍：
- R1 重裝兵 HP 960/960 @H5｜交戰中
- R2 機器狗 HP 68/480 @G5｜交戰中
- R3 維修工蜂 HP 97/300 @I5
- R4 無人機 HP 112/260 @G5｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：全圖沙塵暴 全圖 A1-P10 剩 9 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":4400,"seconds":220,"secondsLeft":20,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":66,"hq":{"own":{"id":"B0","grid":"B2","hp":360,"maxHp":2400,"hpChangeLast10s":-60,"mode":"radar_pulse","radarGrid":"G5"},"enemy":{"id":"R0","grid":"O9","hp":600,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":288,"maxHp":960,"hpPct":30,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":107,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":70,"maxHp":480,"hpPct":15,"grid":"F4","targetGrid":"E3","stance":"evade","focus":"low_hp","retreatHp":50,"status":"retreating","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R2","type":"dog","grid":"G5"},{"id":"R4","type":"drone","grid":"G5"},{"id":"R1","type":"heavy","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":241,"dmgDealtLast10s":93,"killsLast10s":0,"hpChangeLast10s":-12},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":false,"hp":0,"maxHp":260,"hpPct":0,"grid":"I4","targetGrid":"F4","stance":"evade","focus":"low_hp","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"H5","engaged":true},{"id":"R2","type":"dog","hp":68,"maxHp":480,"grid":"G5","engaged":true},{"id":"R3","type":"repair","hp":97,"maxHp":300,"grid":"I5","engaged":false},{"id":"R4","type":"drone","hp":112,"maxHp":260,"grid":"G5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":0},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":"blue","captureProgressSec":0.5,"captureNeedSec":10,"nextStrikeInSec":1.7}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"sandstorm","name":"全圖沙塵暴","zone":"全圖 A1-P10","secondsLeft":9}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-022.cmd.json
