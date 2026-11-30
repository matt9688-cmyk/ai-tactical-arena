【戰報】第 30 秒（剩 210 秒）｜你是藍方｜開圖 65%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2220/2400（近 10 秒 -120）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 2.5 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 3.6 秒後
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 100｜hold/low_hp/撤30%
- B2 機器狗 HP 469/480（98%，近期 +12）@F4→F4｜待命｜受 2 單位攻擊（R1重裝兵@J6、R2機器狗@I4）承傷 16｜輸出 19｜hold/low_hp/撤30%
- B3 維修工蜂 HP 294/300（98%，近期 +0）@H4→F4｜移動｜未受攻擊｜輸出 0｜evade/support/撤35%
- B4 維修工蜂 HP 294/300（98%，近期 +1）@H4→F4｜移動｜受 2 單位攻擊（R4無人機@K4、R5無人機@K4）承傷 6｜輸出 0｜evade/support/撤35%
- B5 無人機 HP 201/260（77%，近期 -59）@J3→F4｜交戰｜受 4 單位攻擊（R4無人機@K4、R5無人機@K4、R1重裝兵@J6、R2機器狗@I4）承傷 297｜輸出 47｜skirmish/low_hp/撤30%
視野內敵軍：
- R1 重裝兵 HP 960/960 @J6｜交戰中
- R2 機器狗 HP 406/480 @I4｜交戰中
- R3 維修工蜂 HP 300/300 @I5
- R4 無人機 HP 220/260 @K4｜交戰中
- R5 無人機 HP 220/260 @K4｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：靜電風暴 C1-I5 剩 19 秒
本期事件：
- 24s 靜電風暴 (C1-I5): 區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":600,"seconds":30,"secondsLeft":210,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":65,"hq":{"own":{"id":"B0","grid":"B2","hp":2220,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":100,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":469,"maxHp":480,"hpPct":98,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"J6"},{"id":"R2","type":"dog","grid":"I4"}],"attackersHidden":0,"dmgTakenLast10s":16,"dmgDealtLast10s":19,"killsLast10s":0,"hpChangeLast10s":12},{"id":"B3","type":"repair","alive":true,"hp":294,"maxHp":300,"hpPct":98,"grid":"H4","targetGrid":"F4","stance":"evade","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":294,"maxHp":300,"hpPct":98,"grid":"H4","targetGrid":"F4","stance":"evade","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"K4"},{"id":"R5","type":"drone","grid":"K4"}],"attackersHidden":0,"dmgTakenLast10s":6,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":1},{"id":"B5","type":"drone","alive":true,"hp":201,"maxHp":260,"hpPct":77,"grid":"J3","targetGrid":"F4","stance":"skirmish","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R4","type":"drone","grid":"K4"},{"id":"R5","type":"drone","grid":"K4"},{"id":"R1","type":"heavy","grid":"J6"},{"id":"R2","type":"dog","grid":"I4"}],"attackersHidden":0,"dmgTakenLast10s":297,"dmgDealtLast10s":47,"killsLast10s":0,"hpChangeLast10s":-59}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"J6","engaged":true},{"id":"R2","type":"dog","hp":406,"maxHp":480,"grid":"I4","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"I5","engaged":false},{"id":"R4","type":"drone","hp":220,"maxHp":260,"grid":"K4","engaged":true},{"id":"R5","type":"drone","hp":220,"maxHp":260,"grid":"K4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.5},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.6}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"static","name":"靜電風暴","zone":"C1-I5","secondsLeft":19}],"events":[{"sec":24,"text":"靜電風暴 (C1-I5): 區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-003.cmd.json
