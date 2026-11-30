【戰報】第 70 秒（剩 170 秒）｜你是藍方｜開圖 55%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1790/2400（近 10 秒 -120）模式 focus_fire 雷達 E3
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 4.9 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 5.3 秒後
己方單位：
- B1 重裝兵 HP 929/960（97%，近期 -31）@G4→E4｜交戰｜受 1 單位攻擊（R1重裝兵@H4）承傷 31｜輸出 92｜advance/low_hp/撤20%
- B2 機器狗 HP 37/480（8%，近期 -39）@C2→B2｜撤退回血｜受 2 單位攻擊（R1重裝兵@H4、R2機器狗@M8）承傷 71｜輸出 28｜evade/low_hp/撤10%
- B3 機器狗 HP 165/480（34%，近期 +79）@B2→B2｜待命｜未受攻擊｜輸出 0｜evade/low_hp/撤10%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 763/960 @H4｜交戰中
- R2 機器狗 HP 47/480 @M8
橋樑：北太極橋H4、南太極橋I7
天候：靜電風暴 B6-H10 剩 17 秒
本期事件：
- 62s 靜電風暴 (B6-H10): 區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1400,"seconds":70,"secondsLeft":170,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":55,"hq":{"own":{"id":"B0","grid":"B2","hp":1790,"maxHp":2400,"hpChangeLast10s":-120,"mode":"focus_fire","radarGrid":"E3"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":929,"maxHp":960,"hpPct":97,"grid":"G4","targetGrid":"E4","stance":"advance","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H4"}],"attackersHidden":0,"dmgTakenLast10s":31,"dmgDealtLast10s":92,"killsLast10s":0,"hpChangeLast10s":-31},{"id":"B2","type":"dog","alive":true,"hp":37,"maxHp":480,"hpPct":8,"grid":"C2","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":10,"status":"retreating","engaged":false,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"H4"},{"id":"R2","type":"dog","grid":"M8"}],"attackersHidden":0,"dmgTakenLast10s":71,"dmgDealtLast10s":28,"killsLast10s":0,"hpChangeLast10s":-39},{"id":"B3","type":"dog","alive":true,"hp":165,"maxHp":480,"hpPct":34,"grid":"B2","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":10,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":79},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"C2","targetGrid":"E3","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":763,"maxHp":960,"grid":"H4","engaged":true},{"id":"R2","type":"dog","hp":47,"maxHp":480,"grid":"M8","engaged":false}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4.9},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.3}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"static","name":"靜電風暴","zone":"B6-H10","secondsLeft":17}],"events":[{"sec":62,"text":"靜電風暴 (B6-H10): 區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-007.cmd.json
