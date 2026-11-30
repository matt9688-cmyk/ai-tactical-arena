【戰報】第 80 秒（剩 160 秒）｜你是藍方｜開圖 55%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1730/2400（近 10 秒 -60）模式 repair_aura 雷達 H4
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 1 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 1.3 秒後
己方單位：
- B1 重裝兵 HP 860/960（90%，近期 -69）@G4→G4｜交戰｜受 1 單位攻擊（R1重裝兵@H4）承傷 69｜輸出 69｜hold/heavy/撤20%
- B2 機器狗 HP 217/480（45%，近期 +180）@C2→B2｜移動｜未受攻擊｜輸出 0｜evade/low_hp/撤10%
- B3 機器狗 HP 345/480（72%，近期 +180）@B2→B2｜待命｜未受攻擊｜輸出 0｜evade/low_hp/撤10%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 694/960 @H4｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：靜電風暴 B6-H10 剩 7 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1600,"seconds":80,"secondsLeft":160,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":55,"hq":{"own":{"id":"B0","grid":"B2","hp":1730,"maxHp":2400,"hpChangeLast10s":-60,"mode":"repair_aura","radarGrid":"H4"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":860,"maxHp":960,"hpPct":90,"grid":"G4","targetGrid":"G4","stance":"hold","focus":"heavy","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H4"}],"attackersHidden":0,"dmgTakenLast10s":69,"dmgDealtLast10s":69,"killsLast10s":0,"hpChangeLast10s":-69},{"id":"B2","type":"dog","alive":true,"hp":217,"maxHp":480,"hpPct":45,"grid":"C2","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":10,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":180},{"id":"B3","type":"dog","alive":true,"hp":345,"maxHp":480,"hpPct":72,"grid":"B2","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":10,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":180},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"C2","targetGrid":"E3","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":694,"maxHp":960,"grid":"H4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":1},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":1.3}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"static","name":"靜電風暴","zone":"B6-H10","secondsLeft":7}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-008.cmd.json
