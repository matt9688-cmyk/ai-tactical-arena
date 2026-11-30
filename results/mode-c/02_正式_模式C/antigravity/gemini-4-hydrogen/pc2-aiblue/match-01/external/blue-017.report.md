【戰報】第 170 秒（剩 70 秒）｜你是藍方｜開圖 57%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1921/2400（近 10 秒 +0）模式 focus_fire 雷達 K7
敵方主營 O9 HP 約 ≤600（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 1.7 秒後
- RL2 陽眼中繼點 K7：藍方持有｜（迷霧中，看不到進度）｜下次軌道打擊 2 秒後
己方單位：
- B1 重裝兵 HP 762/960（79%，近期 -7）@F4→F4｜交戰｜受 2 單位攻擊（R1重裝兵@E3、R2機器狗@G5）承傷 133｜輸出 107｜hold/low_hp/撤35%
- B2 機器狗 HP 385/480（80%，近期 +0）@D3→F4｜交戰｜未受攻擊｜輸出 66｜advance/low_hp/撤30%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@D3→E4｜移動｜未受攻擊｜輸出 0｜hold/support/撤35%
- B4 維修工蜂：陣亡
- B5 無人機 HP 250/260（96%，近期 +0）@D3→F4｜交戰｜未受攻擊｜輸出 33｜skirmish/low_hp/撤30%
視野內敵軍：
- R1 重裝兵 HP 958/960 @E3｜交戰中
- R2 機器狗 HP 20/480 @G5｜交戰中
- R3 維修工蜂 HP 150/300 @G4
橋樑：北太極橋H4、南太極橋I7
天候：濃霧再起 E5-J9 剩 3 秒
本期事件：
- 167s 濃霧再起 (E5-J9): 目標區域重新覆蓋迷霧，須重新偵察開圖
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":3400,"seconds":170,"secondsLeft":70,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":57,"hq":{"own":{"id":"B0","grid":"B2","hp":1921,"maxHp":2400,"hpChangeLast10s":0,"mode":"focus_fire","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":600,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":762,"maxHp":960,"hpPct":79,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"E3"},{"id":"R2","type":"dog","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":133,"dmgDealtLast10s":107,"killsLast10s":0,"hpChangeLast10s":-7},{"id":"B2","type":"dog","alive":true,"hp":385,"maxHp":480,"hpPct":80,"grid":"D3","targetGrid":"F4","stance":"advance","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":66,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"D3","targetGrid":"E4","stance":"hold","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"F3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":45,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":true,"hp":250,"maxHp":260,"hpPct":96,"grid":"D3","targetGrid":"F4","stance":"skirmish","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":33,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":958,"maxHp":960,"grid":"E3","engaged":true},{"id":"R2","type":"dog","hp":20,"maxHp":480,"grid":"G5","engaged":true},{"id":"R3","type":"repair","hp":150,"maxHp":300,"grid":"G4","engaged":false}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":1.7},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"blue","visible":false,"nextStrikeInSec":2}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"refog","name":"濃霧再起","zone":"E5-J9","secondsLeft":3}],"events":[{"sec":167,"text":"濃霧再起 (E5-J9): 目標區域重新覆蓋迷霧，須重新偵察開圖"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B5。

請把指令 JSON 存成：blue-017.cmd.json
