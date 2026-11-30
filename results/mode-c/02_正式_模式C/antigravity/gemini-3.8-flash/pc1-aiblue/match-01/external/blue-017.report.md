【戰報】第 170 秒（剩 70 秒）｜你是藍方｜開圖 45%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 866/2400（近 10 秒 -60）模式 radar_pulse 雷達 G5
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 1.6 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 機器狗 HP 209/480（44%，近期 +0）@E4→E4｜待命｜未受攻擊｜輸出 0｜hold/support/撤25%
- B2 重裝兵 HP 599/960（62%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 126｜hold/support/撤30%
- B3 維修工蜂 HP 285/300（95%，近期 +0）@D3→F4｜移動｜未受攻擊｜輸出 0｜evade/support/撤35%
- B4 無人機 HP 95/260（36%，近期 -10）@F4→E4｜交戰｜受 2 單位攻擊（R1重裝兵@H5、R5無人機@G5）承傷 80｜輸出 54｜skirmish/support/撤20%
- B5 無人機 HP 92/260（35%，近期 -15）@F4→E4｜交戰｜受 2 單位攻擊（R1重裝兵@H5、R5無人機@G5）承傷 100｜輸出 54｜skirmish/support/撤20%
視野內敵軍：
- R1 重裝兵 HP 914/960 @H5｜交戰中
- R3 維修工蜂 HP 300/300 @I6
- R5 無人機 HP 67/260 @G5｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：濃霧再起 E5-J9 剩 3 秒
本期事件：
- 167s 濃霧再起 (E5-J9): 目標區域重新覆蓋迷霧，須重新偵察開圖
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":3400,"seconds":170,"secondsLeft":70,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":45,"hq":{"own":{"id":"B0","grid":"B2","hp":866,"maxHp":2400,"hpChangeLast10s":-60,"mode":"radar_pulse","radarGrid":"G5"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"dog","alive":true,"hp":209,"maxHp":480,"hpPct":44,"grid":"E4","targetGrid":"E4","stance":"hold","focus":"support","retreatHp":25,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"heavy","alive":true,"hp":599,"maxHp":960,"hpPct":62,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":126,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":285,"maxHp":300,"hpPct":95,"grid":"D3","targetGrid":"F4","stance":"evade","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"drone","alive":true,"hp":95,"maxHp":260,"hpPct":36,"grid":"F4","targetGrid":"E4","stance":"skirmish","focus":"support","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H5"},{"id":"R5","type":"drone","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":80,"dmgDealtLast10s":54,"killsLast10s":0,"hpChangeLast10s":-10},{"id":"B5","type":"drone","alive":true,"hp":92,"maxHp":260,"hpPct":35,"grid":"F4","targetGrid":"E4","stance":"skirmish","focus":"support","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H5"},{"id":"R5","type":"drone","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":100,"dmgDealtLast10s":54,"killsLast10s":0,"hpChangeLast10s":-15}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":914,"maxHp":960,"grid":"H5","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"I6","engaged":false},{"id":"R5","type":"drone","hp":67,"maxHp":260,"grid":"G5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":1.6},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"refog","name":"濃霧再起","zone":"E5-J9","secondsLeft":3}],"events":[{"sec":167,"text":"濃霧再起 (E5-J9): 目標區域重新覆蓋迷霧，須重新偵察開圖"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-017.cmd.json
