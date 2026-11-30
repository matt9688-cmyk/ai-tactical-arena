【戰報】第 40 秒（剩 200 秒）｜你是藍方｜開圖 30%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 focus_fire 雷達 D3
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：中立持有｜藍方佔領中 6.6/10 秒
- RL2 陽眼中繼點 K7：中立持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 944/960（98%，近期 -16）@F4→F4｜佔領中｜受 1 單位攻擊（R2機器狗@E3）承傷 16｜輸出 118｜hold/support/撤30%
- B2 機器狗 HP 475/480（99%，近期 +0）@G4→F4｜佔領中｜未受攻擊｜輸出 112｜advance/support/撤35%
- B3 機器狗 HP 199/480（41%，近期 -136）@G4→F4｜佔領中｜受 2 單位攻擊（R1重裝兵@G5、R2機器狗@E3）承傷 136｜輸出 107 擊殺 1｜advance/support/撤35%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 941/960 @G5｜交戰中
- R2 機器狗 HP 433/480 @E3｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 L3-P6 剩 14 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":800,"seconds":40,"secondsLeft":200,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":30,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"focus_fire","radarGrid":"D3"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":944,"maxHp":960,"hpPct":98,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"capturing","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R2","type":"dog","grid":"E3"}],"attackersHidden":0,"dmgTakenLast10s":16,"dmgDealtLast10s":118,"killsLast10s":0,"hpChangeLast10s":-16},{"id":"B2","type":"dog","alive":true,"hp":475,"maxHp":480,"hpPct":99,"grid":"G4","targetGrid":"F4","stance":"advance","focus":"support","retreatHp":35,"status":"capturing","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":112,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"dog","alive":true,"hp":199,"maxHp":480,"hpPct":41,"grid":"G4","targetGrid":"F4","stance":"advance","focus":"support","retreatHp":35,"status":"capturing","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"G5"},{"id":"R2","type":"dog","grid":"E3"}],"attackersHidden":0,"dmgTakenLast10s":136,"dmgDealtLast10s":107,"killsLast10s":1,"hpChangeLast10s":-136},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"C3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":0,"status":"dead","engaged":false,"attackersLast10s":1,"attackersVisible":[{"id":"R2","type":"dog","grid":"E3"}],"attackersHidden":0,"dmgTakenLast10s":7,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-7}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":941,"maxHp":960,"grid":"G5","engaged":true},{"id":"R2","type":"dog","hp":433,"maxHp":480,"grid":"E3","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":null,"visible":true,"contested":false,"capturingTeam":"blue","captureProgressSec":6.6,"captureNeedSec":10,"nextStrikeInSec":null},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":null,"visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"L3-P6","secondsLeft":14}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-004.cmd.json
