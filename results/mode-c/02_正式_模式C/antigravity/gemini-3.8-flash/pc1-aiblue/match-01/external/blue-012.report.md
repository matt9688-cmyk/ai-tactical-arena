【戰報】第 120 秒（剩 120 秒）｜你是藍方｜開圖 54%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1344/2400（近 10 秒 -120）模式 radar_pulse 雷達 G4
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 3.2 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 3.7 秒後
己方單位：
- B1 機器狗 HP 205/480（43%，近期 -8）@G4→F4｜交戰｜受 4 單位攻擊（R1重裝兵@H5、R4無人機@H5、R5無人機@G4、迷霧中 1 個）承傷 218｜輸出 118｜skirmish/low_hp/撤35%
- B2 重裝兵 HP 604/960（63%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 121｜hold/low_hp/撤30%
- B3 維修工蜂 HP 285/300（95%，近期 +0）@E4→F4｜待命｜未受攻擊｜輸出 0｜evade/support/撤35%
- B4 無人機 HP 209/260（80%，近期 +0）@G5→E4｜交戰｜未受攻擊｜輸出 50 擊殺 1｜skirmish/low_hp/撤20%
- B5 無人機 HP 209/260（80%，近期 +0）@G5→E4｜交戰｜未受攻擊｜輸出 52｜skirmish/low_hp/撤20%
視野內敵軍：
- R1 重裝兵 HP 960/960 @H5｜交戰中
- R3 維修工蜂 HP 300/300 @I5
- R4 無人機 HP 16/260 @H5｜交戰中
- R5 無人機 HP 254/260 @G4｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 B7-F10 剩 9 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2400,"seconds":120,"secondsLeft":120,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":54,"hq":{"own":{"id":"B0","grid":"B2","hp":1344,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"G4"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"dog","alive":true,"hp":205,"maxHp":480,"hpPct":43,"grid":"G4","targetGrid":"F4","stance":"skirmish","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H5"},{"id":"R4","type":"drone","grid":"H5"},{"id":"R5","type":"drone","grid":"G4"}],"attackersHidden":1,"dmgTakenLast10s":218,"dmgDealtLast10s":118,"killsLast10s":0,"hpChangeLast10s":-8},{"id":"B2","type":"heavy","alive":true,"hp":604,"maxHp":960,"hpPct":63,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":121,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":285,"maxHp":300,"hpPct":95,"grid":"E4","targetGrid":"F4","stance":"evade","focus":"support","retreatHp":35,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"drone","alive":true,"hp":209,"maxHp":260,"hpPct":80,"grid":"G5","targetGrid":"E4","stance":"skirmish","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":50,"killsLast10s":1,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":true,"hp":209,"maxHp":260,"hpPct":80,"grid":"G5","targetGrid":"E4","stance":"skirmish","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":52,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"H5","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"I5","engaged":false},{"id":"R4","type":"drone","hp":16,"maxHp":260,"grid":"H5","engaged":true},{"id":"R5","type":"drone","hp":254,"maxHp":260,"grid":"G4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.2},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.7}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"B7-F10","secondsLeft":9}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-012.cmd.json
