【戰報】第 30 秒（剩 210 秒）｜你是藍方｜開圖 55%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2220/2400（近 10 秒 -120）模式 radar_pulse 雷達 I4
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 2.6 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 2.9 秒後
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→G3｜交戰｜未受攻擊｜輸出 120｜advance/low_hp/撤30%
- B2 機器狗 HP 368/480（77%，近期 -101）@F3→F3｜交戰｜受 4 單位攻擊（R1重裝兵@H4、R4無人機@E3、R5無人機@D3、R2機器狗@E3）承傷 101｜輸出 116｜skirmish/low_hp/撤25%
- B3 機器狗 HP 413/480（86%，近期 -67）@F3→G3｜交戰｜受 3 單位攻擊（R4無人機@E3、R5無人機@D3、R2機器狗@E3）承傷 67｜輸出 116｜advance/low_hp/撤25%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 960/960 @H4｜交戰中
- R2 機器狗 HP 453/480 @E3｜交戰中
- R3 維修工蜂 HP 300/300 @F3
- R4 無人機 HP 19/260 @E3｜交戰中
- R5 無人機 HP 227/260 @D3｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：靜電風暴 C1-I5 剩 19 秒
本期事件：
- 24s 靜電風暴 (C1-I5): 區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":600,"seconds":30,"secondsLeft":210,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":55,"hq":{"own":{"id":"B0","grid":"B2","hp":2220,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"I4"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"G3","stance":"advance","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":120,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":368,"maxHp":480,"hpPct":77,"grid":"F3","targetGrid":"F3","stance":"skirmish","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H4"},{"id":"R4","type":"drone","grid":"E3"},{"id":"R5","type":"drone","grid":"D3"},{"id":"R2","type":"dog","grid":"E3"}],"attackersHidden":0,"dmgTakenLast10s":101,"dmgDealtLast10s":116,"killsLast10s":0,"hpChangeLast10s":-101},{"id":"B3","type":"dog","alive":true,"hp":413,"maxHp":480,"hpPct":86,"grid":"F3","targetGrid":"G3","stance":"advance","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R4","type":"drone","grid":"E3"},{"id":"R5","type":"drone","grid":"D3"},{"id":"R2","type":"dog","grid":"E3"}],"attackersHidden":0,"dmgTakenLast10s":67,"dmgDealtLast10s":116,"killsLast10s":0,"hpChangeLast10s":-67},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"C2","targetGrid":"E3","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":4,"attackersVisible":[{"id":"R5","type":"drone","grid":"D3"},{"id":"R1","type":"heavy","grid":"H4"},{"id":"R2","type":"dog","grid":"E3"},{"id":"R4","type":"drone","grid":"E3"}],"attackersHidden":0,"dmgTakenLast10s":150,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-136}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"H4","engaged":true},{"id":"R2","type":"dog","hp":453,"maxHp":480,"grid":"E3","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"F3","engaged":false},{"id":"R4","type":"drone","hp":19,"maxHp":260,"grid":"E3","engaged":true},{"id":"R5","type":"drone","hp":227,"maxHp":260,"grid":"D3","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.6},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.9}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"static","name":"靜電風暴","zone":"C1-I5","secondsLeft":19}],"events":[{"sec":24,"text":"靜電風暴 (C1-I5): 區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-003.cmd.json
