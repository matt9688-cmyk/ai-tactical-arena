【戰報】第 10 秒（剩 230 秒）｜你是藍方｜開圖 54%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：中立持有｜藍方佔領中 6.1/10 秒
- RL2 陽眼中繼點 K7：中立持有｜紅方佔領中 4.5/10 秒
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜佔領中｜未受攻擊｜輸出 31｜hold/low_hp/撤35%
- B2 機器狗 HP 480/480（100%，近期 +0）@G4→F4｜佔領中｜未受攻擊｜輸出 42｜advance/support/撤30%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜佔領中｜未受攻擊｜輸出 0｜hold/support/撤35%
- B4 維修工蜂 HP 293/300（98%，近期 -7）@F4→F4｜佔領中｜受 1 單位攻擊（R4無人機@G3）承傷 9｜輸出 0｜hold/support/撤35%
- B5 無人機 HP 249/260（96%，近期 -11）@E2→H4｜交戰｜受 2 單位攻擊（R4無人機@G3、R5無人機@F2）承傷 43｜輸出 26｜skirmish/support/撤30%
視野內敵軍：
- R1 重裝兵 HP 960/960 @L7
- R2 機器狗 HP 480/480 @J5
- R3 維修工蜂 HP 300/300 @J5
- R4 無人機 HP 230/260 @G3｜交戰中
- R5 無人機 HP 192/260 @F2｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":200,"seconds":10,"secondsLeft":230,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":54,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":35,"status":"capturing","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":31,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":480,"maxHp":480,"hpPct":100,"grid":"G4","targetGrid":"F4","stance":"advance","focus":"support","retreatHp":30,"status":"capturing","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":42,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"capturing","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":293,"maxHp":300,"hpPct":98,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"capturing","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R4","type":"drone","grid":"G3"}],"attackersHidden":0,"dmgTakenLast10s":9,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-7},{"id":"B5","type":"drone","alive":true,"hp":249,"maxHp":260,"hpPct":96,"grid":"E2","targetGrid":"H4","stance":"skirmish","focus":"support","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"G3"},{"id":"R5","type":"drone","grid":"F2"}],"attackersHidden":0,"dmgTakenLast10s":43,"dmgDealtLast10s":26,"killsLast10s":0,"hpChangeLast10s":-11}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"L7","engaged":false},{"id":"R2","type":"dog","hp":480,"maxHp":480,"grid":"J5","engaged":false},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"J5","engaged":false},{"id":"R4","type":"drone","hp":230,"maxHp":260,"grid":"G3","engaged":true},{"id":"R5","type":"drone","hp":192,"maxHp":260,"grid":"F2","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":null,"visible":true,"contested":false,"capturingTeam":"blue","captureProgressSec":6.1,"captureNeedSec":10,"nextStrikeInSec":null},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":null,"visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":4.5,"captureNeedSec":10,"nextStrikeInSec":null}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-001.cmd.json
