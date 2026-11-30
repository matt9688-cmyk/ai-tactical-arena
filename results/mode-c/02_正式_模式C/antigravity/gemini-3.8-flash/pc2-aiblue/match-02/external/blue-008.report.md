【戰報】第 80 秒（剩 160 秒）｜你是藍方｜開圖 50%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1740/2400（近 10 秒 -60）模式 repair_aura 雷達 F3
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 1 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 733/960（76%，近期 -130）@F3→F3｜交戰｜受 2 單位攻擊（R1重裝兵@H4、R2機器狗@F3）承傷 130｜輸出 113｜hold/low_hp/撤20%
- B2 機器狗 HP 427/480（89%，近期 +180）@B2→B2｜待命｜未受攻擊｜輸出 0｜evade/low_hp/撤10%
- B3 機器狗 HP 326/480（68%，近期 +180）@B2→B2｜待命｜未受攻擊｜輸出 0｜evade/low_hp/撤10%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 960/960 @H4｜交戰中
- R2 機器狗 HP 311/480 @F3｜交戰中
- R3 維修工蜂 HP 300/300 @G2
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 B7-F10 剩 13 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1600,"seconds":80,"secondsLeft":160,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":50,"hq":{"own":{"id":"B0","grid":"B2","hp":1740,"maxHp":2400,"hpChangeLast10s":-60,"mode":"repair_aura","radarGrid":"F3"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":733,"maxHp":960,"hpPct":76,"grid":"F3","targetGrid":"F3","stance":"hold","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H4"},{"id":"R2","type":"dog","grid":"F3"}],"attackersHidden":0,"dmgTakenLast10s":130,"dmgDealtLast10s":113,"killsLast10s":0,"hpChangeLast10s":-130},{"id":"B2","type":"dog","alive":true,"hp":427,"maxHp":480,"hpPct":89,"grid":"B2","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":10,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":180},{"id":"B3","type":"dog","alive":true,"hp":326,"maxHp":480,"hpPct":68,"grid":"B2","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":10,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":180},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"E3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"H4","engaged":true},{"id":"R2","type":"dog","hp":311,"maxHp":480,"grid":"F3","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"G2","engaged":false}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":1},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"B7-F10","secondsLeft":13}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-008.cmd.json
