【戰報】第 80 秒（剩 160 秒）｜你是藍方｜開圖 44%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 focus_fire 雷達 D3
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 0.1 秒後
- RL2 陽眼中繼點 K7：藍方持有｜下次軌道打擊 3.3 秒後
己方單位：
- B1 重裝兵 HP 664/960（69%，近期 -73）@F4→F4｜交戰｜受 1 單位攻擊（R1重裝兵@F5）承傷 73｜輸出 69｜hold/low_hp/撤25%
- B2 機器狗 HP 450/480（94%，近期 -24）@K7→K7｜待命｜受 1 單位攻擊（迷霧中 1 個）承傷 24｜輸出 20｜hold/support/撤15%
- B3 機器狗 HP 208/480（43%，近期 +80）@C2→B2｜撤退回血｜未受攻擊｜輸出 0｜hold/low_hp/撤20%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 603/960 @F5｜交戰中
橋樑：北太極橋H4、南太極橋I7
本期事件：
- 77s 藍方 佔領了 陽眼中繼點 (K7)！
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1600,"seconds":80,"secondsLeft":160,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":44,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"focus_fire","radarGrid":"D3"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":664,"maxHp":960,"hpPct":69,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"F5"}],"attackersHidden":0,"dmgTakenLast10s":73,"dmgDealtLast10s":69,"killsLast10s":0,"hpChangeLast10s":-73},{"id":"B2","type":"dog","alive":true,"hp":450,"maxHp":480,"hpPct":94,"grid":"K7","targetGrid":"K7","stance":"hold","focus":"support","retreatHp":15,"status":"idle","engaged":false,"attackersLast10s":1,"attackersVisible":[],"attackersHidden":1,"dmgTakenLast10s":24,"dmgDealtLast10s":20,"killsLast10s":0,"hpChangeLast10s":-24},{"id":"B3","type":"dog","alive":true,"hp":208,"maxHp":480,"hpPct":43,"grid":"C2","targetGrid":"B2","stance":"hold","focus":"low_hp","retreatHp":20,"status":"retreating","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":80},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"C3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":0,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":603,"maxHp":960,"grid":"F5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":0.1},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.3}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[{"sec":77,"text":"藍方 佔領了 陽眼中繼點 (K7)！"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-008.cmd.json
