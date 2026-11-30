【戰報】第 150 秒（剩 90 秒）｜你是藍方｜開圖 56%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1020/2400（近 10 秒 -120）模式 focus_fire 雷達 D3
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 3.6 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 3.9 秒後
己方單位：
- B1 重裝兵 HP 480/960（50%，近期 +32）@D3→D3｜待命｜受 1 單位攻擊（R1重裝兵@H4）承傷 27｜輸出 51｜hold/heavy/撤10%
- B2 機器狗 HP 255/480（53%，近期 -48）@G4→D3｜交戰｜受 1 單位攻擊（R1重裝兵@H4）承傷 48｜輸出 53｜advance/heavy/撤15%
- B3 機器狗 HP 442/480（92%，近期 +0）@G4→D3｜交戰｜未受攻擊｜輸出 53｜advance/heavy/撤15%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 132/960 @H4｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":3000,"seconds":150,"secondsLeft":90,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":56,"hq":{"own":{"id":"B0","grid":"B2","hp":1020,"maxHp":2400,"hpChangeLast10s":-120,"mode":"focus_fire","radarGrid":"D3"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":480,"maxHp":960,"hpPct":50,"grid":"D3","targetGrid":"D3","stance":"hold","focus":"heavy","retreatHp":10,"status":"idle","engaged":false,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H4"}],"attackersHidden":0,"dmgTakenLast10s":27,"dmgDealtLast10s":51,"killsLast10s":0,"hpChangeLast10s":32},{"id":"B2","type":"dog","alive":true,"hp":255,"maxHp":480,"hpPct":53,"grid":"G4","targetGrid":"D3","stance":"advance","focus":"heavy","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H4"}],"attackersHidden":0,"dmgTakenLast10s":48,"dmgDealtLast10s":53,"killsLast10s":0,"hpChangeLast10s":-48},{"id":"B3","type":"dog","alive":true,"hp":442,"maxHp":480,"hpPct":92,"grid":"G4","targetGrid":"D3","stance":"advance","focus":"heavy","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":53,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"E3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":132,"maxHp":960,"grid":"H4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.6},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.9}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-015.cmd.json
