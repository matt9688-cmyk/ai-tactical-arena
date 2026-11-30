【戰報】第 170 秒（剩 70 秒）｜你是藍方｜開圖 38%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 118/2400（近 10 秒 -74）模式 repair_aura 雷達 D4
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：紅方持有｜下次軌道打擊 1.7 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@C3→C3｜交戰｜未受攻擊｜輸出 73｜hold/low_hp/撤0%
- B2 機器狗：陣亡
- B3 機器狗 HP 20/480（4%，近期 -30）@C4→B2｜撤退回血｜受 2 單位攻擊（R1重裝兵@F5、R2機器狗@D4）承傷 204｜輸出 60｜evade/low_hp/撤30%
- B4 維修工蜂 HP 300/300（100%，近期 +0）@C4→B2｜移動｜未受攻擊｜輸出 0｜skirmish/support/撤0%
視野內敵軍：
- R1 重裝兵 HP 960/960 @F5｜交戰中
- R2 機器狗 HP 383/480 @D4｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：濃霧再起 E5-J9 剩 3 秒
本期事件：
- 167s 濃霧再起 (E5-J9): 目標區域重新覆蓋迷霧，須重新偵察開圖
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":3400,"seconds":170,"secondsLeft":70,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":38,"hq":{"own":{"id":"B0","grid":"B2","hp":118,"maxHp":2400,"hpChangeLast10s":-74,"mode":"repair_aura","radarGrid":"D4"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"C3","targetGrid":"C3","stance":"hold","focus":"low_hp","retreatHp":0,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":73,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":false,"hp":0,"maxHp":480,"hpPct":0,"grid":"H5","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":40,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"dog","alive":true,"hp":20,"maxHp":480,"hpPct":4,"grid":"C4","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":30,"status":"retreating","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"F5"},{"id":"R2","type":"dog","grid":"D4"}],"attackersHidden":0,"dmgTakenLast10s":204,"dmgDealtLast10s":60,"killsLast10s":0,"hpChangeLast10s":-30},{"id":"B4","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"C4","targetGrid":"B2","stance":"skirmish","focus":"support","retreatHp":0,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"F5","engaged":true},{"id":"R2","type":"dog","hp":383,"maxHp":480,"grid":"D4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":1.7},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"refog","name":"濃霧再起","zone":"E5-J9","secondsLeft":3}],"events":[{"sec":167,"text":"濃霧再起 (E5-J9): 目標區域重新覆蓋迷霧，須重新偵察開圖"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B3、B4。

請把指令 JSON 存成：blue-017.cmd.json
