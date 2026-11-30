【戰報】第 100 秒（剩 140 秒）｜你是藍方｜開圖 47%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1500/2400（近 10 秒 -120）模式 focus_fire 雷達 H4
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜紅方佔領中 3.4/10 秒｜下次軌道打擊 5.1 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 803/960（84%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 69｜hold/nearest/撤25%
- B2 機器狗 HP 196/480（41%，近期 +3）@G4→F4｜交戰｜未受攻擊｜輸出 57｜skirmish/low_hp/撤30%
- B3 機器狗 HP 197/480（41%，近期 +64）@H5→F4｜撤退回血｜受 2 單位攻擊（R5無人機@I5、R1重裝兵@H4）承傷 153｜輸出 57｜skirmish/low_hp/撤35%
- B4 維修工蜂 HP 150/300（50%，近期 +0）@G4→F4｜移動｜未受攻擊｜輸出 0｜hold/support/撤0%
視野內敵軍：
- R1 重裝兵 HP 905/960 @H4｜交戰中
- R3 維修工蜂 HP 150/300 @J5
- R4 無人機 HP 51/260 @J5
- R5 無人機 HP 71/260 @I5｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：濃霧再起 G5-L9 剩 5 秒
本期事件：
- 99s 濃霧再起 (G5-L9): 目標區域重新覆蓋迷霧，須重新偵察開圖
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2000,"seconds":100,"secondsLeft":140,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":47,"hq":{"own":{"id":"B0","grid":"B2","hp":1500,"maxHp":2400,"hpChangeLast10s":-120,"mode":"focus_fire","radarGrid":"H4"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":803,"maxHp":960,"hpPct":84,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"nearest","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":69,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":196,"maxHp":480,"hpPct":41,"grid":"G4","targetGrid":"F4","stance":"skirmish","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":57,"killsLast10s":0,"hpChangeLast10s":3},{"id":"B3","type":"dog","alive":true,"hp":197,"maxHp":480,"hpPct":41,"grid":"H5","targetGrid":"F4","stance":"skirmish","focus":"low_hp","retreatHp":35,"status":"retreating","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R5","type":"drone","grid":"I5"},{"id":"R1","type":"heavy","grid":"H4"}],"attackersHidden":0,"dmgTakenLast10s":153,"dmgDealtLast10s":57,"killsLast10s":0,"hpChangeLast10s":64},{"id":"B4","type":"repair","alive":true,"hp":150,"maxHp":300,"hpPct":50,"grid":"G4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":0,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":905,"maxHp":960,"grid":"H4","engaged":true},{"id":"R3","type":"repair","hp":150,"maxHp":300,"grid":"J5","engaged":false},{"id":"R4","type":"drone","hp":51,"maxHp":260,"grid":"J5","engaged":false},{"id":"R5","type":"drone","hp":71,"maxHp":260,"grid":"I5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":3.4,"captureNeedSec":10,"nextStrikeInSec":5.1},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"refog","name":"濃霧再起","zone":"G5-L9","secondsLeft":5}],"events":[{"sec":99,"text":"濃霧再起 (G5-L9): 目標區域重新覆蓋迷霧，須重新偵察開圖"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-010.cmd.json
