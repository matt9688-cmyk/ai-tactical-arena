【戰報】第 140 秒（剩 100 秒）｜你是藍方｜開圖 64%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1140/2400（近 10 秒 -120）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 1.4 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 3 秒後
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→F5｜交戰｜未受攻擊｜輸出 125｜advance/low_hp/撤35%
- B2 機器狗 HP 225/480（47%，近期 -25）@F4→F5｜交戰｜受 2 單位攻擊（R2機器狗@F5、R1重裝兵@H6）承傷 200｜輸出 108｜advance/low_hp/撤35%
- B3 維修工蜂 HP 143/300（48%，近期 -17）@F4→F4｜交戰｜受 1 單位攻擊（R5無人機@E5）承傷 28｜輸出 0｜hold/support/撤35%
- B4 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤35%
- B5 無人機 HP 124/260（48%，近期 -12）@D4→D5｜交戰｜受 2 單位攻擊（R4無人機@D5、R5無人機@E5）承傷 53｜輸出 59｜skirmish/low_hp/撤35%
視野內敵軍：
- R1 重裝兵 HP 960/960 @H6｜交戰中
- R2 機器狗 HP 19/480 @F5｜交戰中
- R3 維修工蜂 HP 297/300 @E6
- R4 無人機 HP 15/260 @D5｜交戰中
- R5 無人機 HP 163/260 @E5｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：靜電風暴 B5-H9 剩 16 秒
本期事件：
- 131s 靜電風暴 (B5-H9): 區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2800,"seconds":140,"secondsLeft":100,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":64,"hq":{"own":{"id":"B0","grid":"B2","hp":1140,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F5","stance":"advance","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":125,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":225,"maxHp":480,"hpPct":47,"grid":"F4","targetGrid":"F5","stance":"advance","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"F5"},{"id":"R1","type":"heavy","grid":"H6"}],"attackersHidden":0,"dmgTakenLast10s":200,"dmgDealtLast10s":108,"killsLast10s":0,"hpChangeLast10s":-25},{"id":"B3","type":"repair","alive":true,"hp":143,"maxHp":300,"hpPct":48,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R5","type":"drone","grid":"E5"}],"attackersHidden":0,"dmgTakenLast10s":28,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-17},{"id":"B4","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":true,"hp":124,"maxHp":260,"hpPct":48,"grid":"D4","targetGrid":"D5","stance":"skirmish","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"D5"},{"id":"R5","type":"drone","grid":"E5"}],"attackersHidden":0,"dmgTakenLast10s":53,"dmgDealtLast10s":59,"killsLast10s":0,"hpChangeLast10s":-12}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"H6","engaged":true},{"id":"R2","type":"dog","hp":19,"maxHp":480,"grid":"F5","engaged":true},{"id":"R3","type":"repair","hp":297,"maxHp":300,"grid":"E6","engaged":false},{"id":"R4","type":"drone","hp":15,"maxHp":260,"grid":"D5","engaged":true},{"id":"R5","type":"drone","hp":163,"maxHp":260,"grid":"E5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":1.4},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"static","name":"靜電風暴","zone":"B5-H9","secondsLeft":16}],"events":[{"sec":131,"text":"靜電風暴 (B5-H9): 區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-014.cmd.json
