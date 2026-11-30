【戰報】第 220 秒（剩 20 秒）｜你是藍方｜開圖 47%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 792/2400（近 10 秒 +101）模式 repair_aura 雷達 F4
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 6 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 機器狗 HP 159/480（33%，近期 +15）@D3→G5｜撤退回血｜未受攻擊｜輸出 0｜evade/low_hp/撤25%
- B2 重裝兵 HP 311/960（32%，近期 -111）@F4→F4｜交戰｜受 1 單位攻擊（R1重裝兵@G5）承傷 133｜輸出 126｜hold/low_hp/撤30%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@D3→F4｜移動｜未受攻擊｜輸出 0｜evade/support/撤35%
- B4 無人機 HP 99/260（38%，近期 +0）@D4→D4｜待命｜未受攻擊｜輸出 0｜evade/low_hp/撤20%
- B5 無人機 HP 118/260（45%，近期 +0）@D4→D4｜待命｜未受攻擊｜輸出 0｜evade/low_hp/撤20%
視野內敵軍：
- R1 重裝兵 HP 297/960 @G5｜交戰中
- R3 維修工蜂 HP 300/300 @I6
橋樑：北太極橋H4、南太極橋I7
天候：靜電風暴 A3-G7 剩 4 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":4400,"seconds":220,"secondsLeft":20,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":47,"hq":{"own":{"id":"B0","grid":"B2","hp":792,"maxHp":2400,"hpChangeLast10s":101,"mode":"repair_aura","radarGrid":"F4"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"dog","alive":true,"hp":159,"maxHp":480,"hpPct":33,"grid":"D3","targetGrid":"G5","stance":"evade","focus":"low_hp","retreatHp":25,"status":"retreating","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":15},{"id":"B2","type":"heavy","alive":true,"hp":311,"maxHp":960,"hpPct":32,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":133,"dmgDealtLast10s":126,"killsLast10s":0,"hpChangeLast10s":-111},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"D3","targetGrid":"F4","stance":"evade","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"drone","alive":true,"hp":99,"maxHp":260,"hpPct":38,"grid":"D4","targetGrid":"D4","stance":"evade","focus":"low_hp","retreatHp":20,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":true,"hp":118,"maxHp":260,"hpPct":45,"grid":"D4","targetGrid":"D4","stance":"evade","focus":"low_hp","retreatHp":20,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":297,"maxHp":960,"grid":"G5","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"I6","engaged":false}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":6},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"static","name":"靜電風暴","zone":"A3-G7","secondsLeft":4}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-022.cmd.json
