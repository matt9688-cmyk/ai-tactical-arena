【戰報】第 70 秒（剩 170 秒）｜你是藍方｜開圖 54%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1800/2400（近 10 秒 -120）模式 radar_pulse 雷達 G5
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 4.8 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 5.3 秒後
己方單位：
- B1 機器狗 HP 447/480（93%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 49｜advance/low_hp/撤25%
- B2 重裝兵 HP 768/960（80%，近期 -94）@F4→F4｜交戰｜受 3 單位攻擊（R4無人機@G4、R5無人機@G4、R1重裝兵@G5）承傷 94｜輸出 107｜hold/low_hp/撤30%
- B3 維修工蜂 HP 290/300（97%，近期 +0）@D3→E4｜移動｜未受攻擊｜輸出 0｜evade/support/撤35%
- B4 無人機 HP 186/260（72%，近期 +54）@D4→D4｜待命｜未受攻擊｜輸出 3｜evade/low_hp/撤25%
- B5 無人機 HP 175/260（67%，近期 -33）@E5→E4｜交戰｜受 2 單位攻擊（R2機器狗@G5、R1重裝兵@G5）承傷 200｜輸出 46｜skirmish/low_hp/撤20%
視野內敵軍：
- R1 重裝兵 HP 960/960 @G5｜交戰中
- R2 機器狗 HP 353/480 @G5｜交戰中
- R3 維修工蜂 HP 300/300 @H5
- R4 無人機 HP 230/260 @G4｜交戰中
- R5 無人機 HP 260/260 @G4｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：全圖沙塵暴 全圖 A1-P10 剩 9 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1400,"seconds":70,"secondsLeft":170,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":54,"hq":{"own":{"id":"B0","grid":"B2","hp":1800,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"G5"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"dog","alive":true,"hp":447,"maxHp":480,"hpPct":93,"grid":"F4","targetGrid":"F4","stance":"advance","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":49,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"heavy","alive":true,"hp":768,"maxHp":960,"hpPct":80,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R4","type":"drone","grid":"G4"},{"id":"R5","type":"drone","grid":"G4"},{"id":"R1","type":"heavy","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":94,"dmgDealtLast10s":107,"killsLast10s":0,"hpChangeLast10s":-94},{"id":"B3","type":"repair","alive":true,"hp":290,"maxHp":300,"hpPct":97,"grid":"D3","targetGrid":"E4","stance":"evade","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"drone","alive":true,"hp":186,"maxHp":260,"hpPct":72,"grid":"D4","targetGrid":"D4","stance":"evade","focus":"low_hp","retreatHp":25,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":3,"killsLast10s":0,"hpChangeLast10s":54},{"id":"B5","type":"drone","alive":true,"hp":175,"maxHp":260,"hpPct":67,"grid":"E5","targetGrid":"E4","stance":"skirmish","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"G5"},{"id":"R1","type":"heavy","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":200,"dmgDealtLast10s":46,"killsLast10s":0,"hpChangeLast10s":-33}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"G5","engaged":true},{"id":"R2","type":"dog","hp":353,"maxHp":480,"grid":"G5","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"H5","engaged":false},{"id":"R4","type":"drone","hp":230,"maxHp":260,"grid":"G4","engaged":true},{"id":"R5","type":"drone","hp":260,"maxHp":260,"grid":"G4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4.8},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.3}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"sandstorm","name":"全圖沙塵暴","zone":"全圖 A1-P10","secondsLeft":9}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-007.cmd.json
