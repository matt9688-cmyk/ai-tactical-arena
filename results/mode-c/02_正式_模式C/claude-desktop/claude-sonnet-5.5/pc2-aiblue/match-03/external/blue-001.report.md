【戰報】第 10 秒（剩 230 秒）｜你是藍方｜開圖 26%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 focus_fire 雷達 I6
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：中立持有
- RL2 陽眼中繼點 K7：中立持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@E4→E4｜交戰｜未受攻擊｜輸出 50｜hold/support/撤30%
- B2 機器狗 HP 480/480（100%，近期 +0）@E4→E4｜交戰｜受 2 單位攻擊（R4無人機@F4、R5無人機@F4）承傷 4｜輸出 29｜hold/low_hp/撤35%
- B3 機器狗 HP 480/480（100%，近期 +0）@E4→E4｜交戰｜未受攻擊｜輸出 29｜hold/support/撤35%
- B4 維修工蜂 HP 284/300（95%，近期 -16）@E4→E4｜交戰｜受 2 單位攻擊（R4無人機@F4、R5無人機@F4）承傷 16｜輸出 0｜hold/support/撤35%
視野內敵軍：
- R4 無人機 HP 181/260 @F4｜交戰中
- R5 無人機 HP 232/260 @F4｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":200,"seconds":10,"secondsLeft":230,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":26,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"focus_fire","radarGrid":"I6"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"E4","targetGrid":"E4","stance":"hold","focus":"support","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":50,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":480,"maxHp":480,"hpPct":100,"grid":"E4","targetGrid":"E4","stance":"hold","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"F4"},{"id":"R5","type":"drone","grid":"F4"}],"attackersHidden":0,"dmgTakenLast10s":4,"dmgDealtLast10s":29,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"dog","alive":true,"hp":480,"maxHp":480,"hpPct":100,"grid":"E4","targetGrid":"E4","stance":"hold","focus":"support","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":29,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":284,"maxHp":300,"hpPct":95,"grid":"E4","targetGrid":"E4","stance":"hold","focus":"support","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"F4"},{"id":"R5","type":"drone","grid":"F4"}],"attackersHidden":0,"dmgTakenLast10s":16,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-16}],"enemiesVisible":[{"id":"R4","type":"drone","hp":181,"maxHp":260,"grid":"F4","engaged":true},{"id":"R5","type":"drone","hp":232,"maxHp":260,"grid":"F4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":null,"visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":null},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":null,"visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-001.cmd.json
