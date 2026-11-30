【戰報】第 180 秒（剩 60 秒）｜你是藍方｜開圖 45%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 838/2400（近 10 秒 -29）模式 radar_pulse 雷達 G5
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 3.7 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 機器狗 HP 209/480（44%，近期 +0）@F4→G5｜交戰｜未受攻擊｜輸出 73｜advance/support/撤25%
- B2 重裝兵 HP 599/960（62%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 85｜hold/support/撤30%
- B3 維修工蜂 HP 285/300（95%，近期 +0）@D3→F4｜移動｜未受攻擊｜輸出 0｜evade/support/撤35%
- B4 無人機 HP 92/260（35%，近期 -3）@D3→D4｜撤退回血｜受 2 單位攻擊（R1重裝兵@F5、迷霧中 1 個）承傷 88｜輸出 12｜evade/support/撤35%
- B5 無人機 HP 130/260（50%，近期 +38）@D4→D4｜待命｜受 2 單位攻擊（R1重裝兵@F5、迷霧中 1 個）承傷 9｜輸出 10 擊殺 1｜evade/support/撤35%
視野內敵軍：
- R1 重裝兵 HP 820/960 @F5｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":3600,"seconds":180,"secondsLeft":60,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":45,"hq":{"own":{"id":"B0","grid":"B2","hp":838,"maxHp":2400,"hpChangeLast10s":-29,"mode":"radar_pulse","radarGrid":"G5"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"dog","alive":true,"hp":209,"maxHp":480,"hpPct":44,"grid":"F4","targetGrid":"G5","stance":"advance","focus":"support","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":73,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"heavy","alive":true,"hp":599,"maxHp":960,"hpPct":62,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":85,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":285,"maxHp":300,"hpPct":95,"grid":"D3","targetGrid":"F4","stance":"evade","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"drone","alive":true,"hp":92,"maxHp":260,"hpPct":35,"grid":"D3","targetGrid":"D4","stance":"evade","focus":"support","retreatHp":35,"status":"retreating","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"F5"}],"attackersHidden":1,"dmgTakenLast10s":88,"dmgDealtLast10s":12,"killsLast10s":0,"hpChangeLast10s":-3},{"id":"B5","type":"drone","alive":true,"hp":130,"maxHp":260,"hpPct":50,"grid":"D4","targetGrid":"D4","stance":"evade","focus":"support","retreatHp":35,"status":"idle","engaged":false,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"F5"}],"attackersHidden":1,"dmgTakenLast10s":9,"dmgDealtLast10s":10,"killsLast10s":1,"hpChangeLast10s":38}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":820,"maxHp":960,"grid":"F5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.7},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-018.cmd.json
