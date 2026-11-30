【戰報】第 30 秒（剩 210 秒）｜你是藍方｜開圖 56%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2220/2400（近 10 秒 -120）模式 radar_pulse 雷達 H4
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 2.6 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 2.9 秒後
己方單位：
- B1 重裝兵 HP 956/960（100%，近期 -4）@G4→G4｜交戰｜受 1 單位攻擊（R1重裝兵@I4）承傷 4｜輸出 120｜hold/low_hp/撤30%
- B2 機器狗 HP 398/480（83%，近期 +16）@E3→F3｜交戰｜受 4 單位攻擊（R1重裝兵@I4、R2機器狗@F3、R4無人機@D2、R5無人機@D2）承傷 59｜輸出 98｜skirmish/low_hp/撤25%
- B3 機器狗 HP 467/480（97%，近期 -13）@E3→G4｜交戰｜受 2 單位攻擊（R4無人機@D2、R5無人機@D2）承傷 13｜輸出 125｜advance/low_hp/撤25%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 960/960 @I4｜交戰中
- R2 機器狗 HP 395/480 @F3｜交戰中
- R3 維修工蜂 HP 300/300 @G3
- R4 無人機 HP 73/260 @D2｜交戰中
- R5 無人機 HP 260/260 @D2｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 L3-P6 剩 24 秒
本期事件：
- 24s 區域性暴雨 (L3-P6): 重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":600,"seconds":30,"secondsLeft":210,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":56,"hq":{"own":{"id":"B0","grid":"B2","hp":2220,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"H4"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":956,"maxHp":960,"hpPct":100,"grid":"G4","targetGrid":"G4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"I4"}],"attackersHidden":0,"dmgTakenLast10s":4,"dmgDealtLast10s":120,"killsLast10s":0,"hpChangeLast10s":-4},{"id":"B2","type":"dog","alive":true,"hp":398,"maxHp":480,"hpPct":83,"grid":"E3","targetGrid":"F3","stance":"skirmish","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":4,"attackersVisible":[{"id":"R1","type":"heavy","grid":"I4"},{"id":"R2","type":"dog","grid":"F3"},{"id":"R4","type":"drone","grid":"D2"},{"id":"R5","type":"drone","grid":"D2"}],"attackersHidden":0,"dmgTakenLast10s":59,"dmgDealtLast10s":98,"killsLast10s":0,"hpChangeLast10s":16},{"id":"B3","type":"dog","alive":true,"hp":467,"maxHp":480,"hpPct":97,"grid":"E3","targetGrid":"G4","stance":"advance","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"D2"},{"id":"R5","type":"drone","grid":"D2"}],"attackersHidden":0,"dmgTakenLast10s":13,"dmgDealtLast10s":125,"killsLast10s":0,"hpChangeLast10s":-13},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"E3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":4,"attackersVisible":[{"id":"R2","type":"dog","grid":"F3"},{"id":"R1","type":"heavy","grid":"I4"},{"id":"R4","type":"drone","grid":"D2"},{"id":"R5","type":"drone","grid":"D2"}],"attackersHidden":0,"dmgTakenLast10s":232,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-232}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"I4","engaged":true},{"id":"R2","type":"dog","hp":395,"maxHp":480,"grid":"F3","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"G3","engaged":false},{"id":"R4","type":"drone","hp":73,"maxHp":260,"grid":"D2","engaged":true},{"id":"R5","type":"drone","hp":260,"maxHp":260,"grid":"D2","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.6},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.9}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"L3-P6","secondsLeft":24}],"events":[{"sec":24,"text":"區域性暴雨 (L3-P6): 重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-003.cmd.json
