【戰報】第 140 秒（剩 100 秒）｜你是藍方｜開圖 54%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1208/2400（近 10 秒 -60）模式 radar_pulse 雷達 F4
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 1.3 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 1.8 秒後
己方單位：
- B1 機器狗 HP 237/480（49%，近期 +32）@G5→G5｜交戰｜受 3 單位攻擊（R5無人機@G4、R1重裝兵@G5、迷霧中 1 個）承傷 83｜輸出 136 擊殺 1｜evade/low_hp/撤25%
- B2 重裝兵 HP 551/960（57%，近期 -10）@F4→F4｜交戰｜受 2 單位攻擊（R5無人機@G4、迷霧中 1 個）承傷 10｜輸出 126｜hold/low_hp/撤30%
- B3 維修工蜂 HP 290/300（97%，近期 +0）@E4→F4｜待命｜未受攻擊｜輸出 0｜evade/support/撤35%
- B4 無人機 HP 133/260（51%，近期 -60）@F5→D4｜交戰｜受 3 單位攻擊（R5無人機@G4、R1重裝兵@G5、迷霧中 1 個）承傷 60｜輸出 54｜skirmish/low_hp/撤20%
- B5 無人機 HP 148/260（57%，近期 -40）@F5→D4｜交戰｜受 3 單位攻擊（R1重裝兵@G5、R5無人機@G4、迷霧中 1 個）承傷 40｜輸出 54｜skirmish/low_hp/撤20%
視野內敵軍：
- R1 重裝兵 HP 960/960 @G5｜交戰中
- R3 維修工蜂 HP 300/300 @I6
- R5 無人機 HP 76/260 @G4｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 K4-O7 剩 10 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2800,"seconds":140,"secondsLeft":100,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":54,"hq":{"own":{"id":"B0","grid":"B2","hp":1208,"maxHp":2400,"hpChangeLast10s":-60,"mode":"radar_pulse","radarGrid":"F4"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"dog","alive":true,"hp":237,"maxHp":480,"hpPct":49,"grid":"G5","targetGrid":"G5","stance":"evade","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R5","type":"drone","grid":"G4"},{"id":"R1","type":"heavy","grid":"G5"}],"attackersHidden":1,"dmgTakenLast10s":83,"dmgDealtLast10s":136,"killsLast10s":1,"hpChangeLast10s":32},{"id":"B2","type":"heavy","alive":true,"hp":551,"maxHp":960,"hpPct":57,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R5","type":"drone","grid":"G4"}],"attackersHidden":1,"dmgTakenLast10s":10,"dmgDealtLast10s":126,"killsLast10s":0,"hpChangeLast10s":-10},{"id":"B3","type":"repair","alive":true,"hp":290,"maxHp":300,"hpPct":97,"grid":"E4","targetGrid":"F4","stance":"evade","focus":"support","retreatHp":35,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"drone","alive":true,"hp":133,"maxHp":260,"hpPct":51,"grid":"F5","targetGrid":"D4","stance":"skirmish","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R5","type":"drone","grid":"G4"},{"id":"R1","type":"heavy","grid":"G5"}],"attackersHidden":1,"dmgTakenLast10s":60,"dmgDealtLast10s":54,"killsLast10s":0,"hpChangeLast10s":-60},{"id":"B5","type":"drone","alive":true,"hp":148,"maxHp":260,"hpPct":57,"grid":"F5","targetGrid":"D4","stance":"skirmish","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R1","type":"heavy","grid":"G5"},{"id":"R5","type":"drone","grid":"G4"}],"attackersHidden":1,"dmgTakenLast10s":40,"dmgDealtLast10s":54,"killsLast10s":0,"hpChangeLast10s":-40}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"G5","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"I6","engaged":false},{"id":"R5","type":"drone","hp":76,"maxHp":260,"grid":"G4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":1.3},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":1.8}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"K4-O7","secondsLeft":10}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-014.cmd.json
