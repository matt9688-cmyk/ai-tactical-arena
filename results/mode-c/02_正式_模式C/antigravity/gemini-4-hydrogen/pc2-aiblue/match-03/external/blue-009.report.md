【戰報】第 90 秒（剩 150 秒）｜你是藍方｜開圖 71%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1800/2400（近 10 秒 +0）模式 repair_aura 雷達 K7
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 3 秒後
- RL2 陽眼中繼點 K7：藍方持有｜下次軌道打擊 5.1 秒後
己方單位：
- B1 重裝兵 HP 955/960（99%，近期 -5）@F4→F4｜交戰｜受 1 單位攻擊（R4無人機@E5）承傷 5｜輸出 126｜hold/low_hp/撤35%
- B2 機器狗 HP 142/480（30%，近期 -12）@K7→K7｜待命｜未受攻擊｜輸出 0｜hold/low_hp/撤25%
- B3 維修工蜂 HP 300/300（100%，近期 +150）@C2→F4｜移動｜未受攻擊｜輸出 0｜hold/support/撤35%
- B4 維修工蜂 HP 92/300（31%，近期 -145）@D3→F4｜撤退回血｜受 3 單位攻擊（R4無人機@E5、R5無人機@D5、R1重裝兵@E4）承傷 168｜輸出 0｜hold/support/撤35%
- B5 無人機 HP 252/260（97%，近期 +149）@B2→B2｜待命｜受 1 單位攻擊（R1重裝兵@E4）承傷 31｜輸出 17｜evade/low_hp/撤40%
視野內敵軍：
- R1 重裝兵 HP 960/960 @E4｜交戰中
- R2 機器狗 HP 196/480 @G6
- R3 維修工蜂 HP 297/300 @F6
- R4 無人機 HP 105/260 @E5｜交戰中
- R5 無人機 HP 132/260 @D5｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 K5-O8 剩 27 秒
本期事件：
- 87s 區域性暴雨 (K5-O8): 重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1800,"seconds":90,"secondsLeft":150,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":71,"hq":{"own":{"id":"B0","grid":"B2","hp":1800,"maxHp":2400,"hpChangeLast10s":0,"mode":"repair_aura","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":955,"maxHp":960,"hpPct":99,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R4","type":"drone","grid":"E5"}],"attackersHidden":0,"dmgTakenLast10s":5,"dmgDealtLast10s":126,"killsLast10s":0,"hpChangeLast10s":-5},{"id":"B2","type":"dog","alive":true,"hp":142,"maxHp":480,"hpPct":30,"grid":"K7","targetGrid":"K7","stance":"hold","focus":"low_hp","retreatHp":25,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-12},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"C2","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":150},{"id":"B4","type":"repair","alive":true,"hp":92,"maxHp":300,"hpPct":31,"grid":"D3","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"retreating","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R4","type":"drone","grid":"E5"},{"id":"R5","type":"drone","grid":"D5"},{"id":"R1","type":"heavy","grid":"E4"}],"attackersHidden":0,"dmgTakenLast10s":168,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-145},{"id":"B5","type":"drone","alive":true,"hp":252,"maxHp":260,"hpPct":97,"grid":"B2","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":40,"status":"idle","engaged":false,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"E4"}],"attackersHidden":0,"dmgTakenLast10s":31,"dmgDealtLast10s":17,"killsLast10s":0,"hpChangeLast10s":149}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"E4","engaged":true},{"id":"R2","type":"dog","hp":196,"maxHp":480,"grid":"G6","engaged":false},{"id":"R3","type":"repair","hp":297,"maxHp":300,"grid":"F6","engaged":false},{"id":"R4","type":"drone","hp":105,"maxHp":260,"grid":"E5","engaged":true},{"id":"R5","type":"drone","hp":132,"maxHp":260,"grid":"D5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.1}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"K5-O8","secondsLeft":27}],"events":[{"sec":87,"text":"區域性暴雨 (K5-O8): 重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-009.cmd.json
