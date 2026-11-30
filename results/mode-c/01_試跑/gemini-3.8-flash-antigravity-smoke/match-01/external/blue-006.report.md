【戰報】第 60 秒（剩 180 秒）｜你是藍方｜開圖 68%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1920/2400（近 10 秒 -120）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 2.7 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 4.4 秒後
己方單位：
- B1 重裝兵 HP 801/960（83%，近期 +0）@G5→G5｜交戰｜未受攻擊｜輸出 104｜hold/low_hp/撤25%
- B2 機器狗 HP 132/480（27%，近期 -13）@F4→F4｜撤退回血｜受 4 單位攻擊（R2機器狗@H4、R4無人機@I4、R5無人機@I4、R1重裝兵@I5）承傷 245｜輸出 120｜evade/low_hp/撤40%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤30%
- B4 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤30%
- B5 無人機：陣亡
視野內敵軍：
- R1 重裝兵 HP 960/960 @I5｜交戰中
- R2 機器狗 HP 354/480 @H4｜交戰中
- R3 維修工蜂 HP 300/300 @J4
- R4 無人機 HP 91/260 @I4｜交戰中
- R5 無人機 HP 87/260 @I4｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1200,"seconds":60,"secondsLeft":180,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":68,"hq":{"own":{"id":"B0","grid":"B2","hp":1920,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":801,"maxHp":960,"hpPct":83,"grid":"G5","targetGrid":"G5","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":104,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":132,"maxHp":480,"hpPct":27,"grid":"F4","targetGrid":"F4","stance":"evade","focus":"low_hp","retreatHp":40,"status":"retreating","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R2","type":"dog","grid":"H4"},{"id":"R4","type":"drone","grid":"I4"},{"id":"R5","type":"drone","grid":"I4"},{"id":"R1","type":"heavy","grid":"I5"}],"attackersHidden":0,"dmgTakenLast10s":245,"dmgDealtLast10s":120,"killsLast10s":0,"hpChangeLast10s":-13},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":false,"hp":0,"maxHp":260,"hpPct":0,"grid":"I4","targetGrid":"F4","stance":"evade","focus":"low_hp","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"I5","engaged":true},{"id":"R2","type":"dog","hp":354,"maxHp":480,"grid":"H4","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"J4","engaged":false},{"id":"R4","type":"drone","hp":91,"maxHp":260,"grid":"I4","engaged":true},{"id":"R5","type":"drone","hp":87,"maxHp":260,"grid":"I4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.7},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4.4}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-006.cmd.json
