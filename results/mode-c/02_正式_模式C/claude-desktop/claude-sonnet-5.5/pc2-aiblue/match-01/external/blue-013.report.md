【戰報】第 130 秒（剩 110 秒）｜你是藍方｜開圖 57%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 514/2400（近 10 秒 -240）模式 repair_aura 雷達 F4
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：紅方持有｜下次軌道打擊 5.4 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 5.8 秒後
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +141）@C3→C3｜待命｜未受攻擊｜輸出 60｜hold/nearest/撤15%
- B2 機器狗：陣亡
- B3 機器狗 HP 122/480（25%，近期 -29）@C5→B2｜撤退回血｜受 2 單位攻擊（R2機器狗@H6、R1重裝兵@F5）承傷 161｜輸出 54｜evade/low_hp/撤30%
- B4 維修工蜂 HP 300/300（100%，近期 +150）@C4→B2｜移動｜未受攻擊｜輸出 0｜hold/support/撤0%
視野內敵軍：
- R1 重裝兵 HP 960/960 @F5｜交戰中
- R2 機器狗 HP 125/480 @H6
- R3 維修工蜂 HP 150/300 @L8
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2600,"seconds":130,"secondsLeft":110,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":57,"hq":{"own":{"id":"B0","grid":"B2","hp":514,"maxHp":2400,"hpChangeLast10s":-240,"mode":"repair_aura","radarGrid":"F4"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"C3","targetGrid":"C3","stance":"hold","focus":"nearest","retreatHp":15,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":60,"killsLast10s":0,"hpChangeLast10s":141},{"id":"B2","type":"dog","alive":false,"hp":0,"maxHp":480,"hpPct":0,"grid":"H5","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":40,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"dog","alive":true,"hp":122,"maxHp":480,"hpPct":25,"grid":"C5","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":30,"status":"retreating","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"H6"},{"id":"R1","type":"heavy","grid":"F5"}],"attackersHidden":0,"dmgTakenLast10s":161,"dmgDealtLast10s":54,"killsLast10s":0,"hpChangeLast10s":-29},{"id":"B4","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"C4","targetGrid":"B2","stance":"hold","focus":"support","retreatHp":0,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":150}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"F5","engaged":true},{"id":"R2","type":"dog","hp":125,"maxHp":480,"grid":"H6","engaged":false},{"id":"R3","type":"repair","hp":150,"maxHp":300,"grid":"L8","engaged":false}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.4},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.8}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B3、B4。

請把指令 JSON 存成：blue-013.cmd.json
