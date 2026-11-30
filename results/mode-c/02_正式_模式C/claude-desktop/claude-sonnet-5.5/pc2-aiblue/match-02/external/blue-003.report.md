【戰報】第 30 秒（剩 210 秒）｜你是藍方｜開圖 49%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2220/2400（近 10 秒 -120）模式 focus_fire 雷達 I5
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 2.6 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@E6→E6｜待命｜未受攻擊｜輸出 0｜hold/support/撤30%
- B2 機器狗 HP 218/480（45%，近期 -127）@I1→E6｜交戰｜受 2 單位攻擊（R2機器狗@I2、迷霧中 1 個）承傷 127｜輸出 88｜evade/low_hp/撤40%
- B3 機器狗 HP 322/480（67%，近期 +21）@E6→E6｜待命｜受 3 單位攻擊（R5無人機@H5、R4無人機@H5、迷霧中 1 個）承傷 30｜輸出 33｜evade/support/撤40%
- B4 維修工蜂 HP 214/300（71%，近期 -86）@G5→E6｜交戰｜受 2 單位攻擊（R4無人機@H5、R5無人機@H5）承傷 86｜輸出 0｜hold/support/撤35%
視野內敵軍：
- R2 機器狗 HP 445/480 @I2｜交戰中
- R4 無人機 HP 248/260 @H5｜交戰中
- R5 無人機 HP 259/260 @H5｜交戰中
橋樑：北太極橋H4、南太極橋I7
本期事件：
- 24s 濃霧再起 (G3-L7): 目標區域重新覆蓋迷霧，須重新偵察開圖
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":600,"seconds":30,"secondsLeft":210,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":49,"hq":{"own":{"id":"B0","grid":"B2","hp":2220,"maxHp":2400,"hpChangeLast10s":-120,"mode":"focus_fire","radarGrid":"I5"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"E6","targetGrid":"E6","stance":"hold","focus":"support","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":218,"maxHp":480,"hpPct":45,"grid":"I1","targetGrid":"E6","stance":"evade","focus":"low_hp","retreatHp":40,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"I2"}],"attackersHidden":1,"dmgTakenLast10s":127,"dmgDealtLast10s":88,"killsLast10s":0,"hpChangeLast10s":-127},{"id":"B3","type":"dog","alive":true,"hp":322,"maxHp":480,"hpPct":67,"grid":"E6","targetGrid":"E6","stance":"evade","focus":"support","retreatHp":40,"status":"idle","engaged":false,"attackersLast10s":3,"attackersVisible":[{"id":"R5","type":"drone","grid":"H5"},{"id":"R4","type":"drone","grid":"H5"}],"attackersHidden":1,"dmgTakenLast10s":30,"dmgDealtLast10s":33,"killsLast10s":0,"hpChangeLast10s":21},{"id":"B4","type":"repair","alive":true,"hp":214,"maxHp":300,"hpPct":71,"grid":"G5","targetGrid":"E6","stance":"hold","focus":"support","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"H5"},{"id":"R5","type":"drone","grid":"H5"}],"attackersHidden":0,"dmgTakenLast10s":86,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-86}],"enemiesVisible":[{"id":"R2","type":"dog","hp":445,"maxHp":480,"grid":"I2","engaged":true},{"id":"R4","type":"drone","hp":248,"maxHp":260,"grid":"H5","engaged":true},{"id":"R5","type":"drone","hp":259,"maxHp":260,"grid":"H5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.6},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[{"sec":24,"text":"濃霧再起 (G3-L7): 目標區域重新覆蓋迷霧，須重新偵察開圖"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-003.cmd.json
