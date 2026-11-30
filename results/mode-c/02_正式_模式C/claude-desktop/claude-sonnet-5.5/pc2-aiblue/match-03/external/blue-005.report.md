【戰報】第 50 秒（剩 190 秒）｜你是藍方｜開圖 31%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 focus_fire 雷達 E3
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 5.9 秒後
- RL2 陽眼中繼點 K7：中立持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 895/960（93%，近期 -49）@F4→F4｜交戰｜受 2 單位攻擊（R2機器狗@D3、R1重裝兵@F5）承傷 49｜輸出 99｜hold/low_hp/撤25%
- B2 機器狗 HP 475/480（99%，近期 +0）@G4→F4｜交戰｜未受攻擊｜輸出 57｜advance/low_hp/撤30%
- B3 機器狗 HP 113/480（24%，近期 -86）@C2→F4｜撤退回血｜受 2 單位攻擊（R1重裝兵@F5、R2機器狗@D3）承傷 117｜輸出 54｜skirmish/low_hp/撤35%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 865/960 @F5｜交戰中
- R2 機器狗 HP 276/480 @D3｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 L3-P6 剩 4 秒
本期事件：
- 43s 藍方 佔領了 陰眼中繼點 (F4)！
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1000,"seconds":50,"secondsLeft":190,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":31,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"focus_fire","radarGrid":"E3"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":895,"maxHp":960,"hpPct":93,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"D3"},{"id":"R1","type":"heavy","grid":"F5"}],"attackersHidden":0,"dmgTakenLast10s":49,"dmgDealtLast10s":99,"killsLast10s":0,"hpChangeLast10s":-49},{"id":"B2","type":"dog","alive":true,"hp":475,"maxHp":480,"hpPct":99,"grid":"G4","targetGrid":"F4","stance":"advance","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":57,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"dog","alive":true,"hp":113,"maxHp":480,"hpPct":24,"grid":"C2","targetGrid":"F4","stance":"skirmish","focus":"low_hp","retreatHp":35,"status":"retreating","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"F5"},{"id":"R2","type":"dog","grid":"D3"}],"attackersHidden":0,"dmgTakenLast10s":117,"dmgDealtLast10s":54,"killsLast10s":0,"hpChangeLast10s":-86},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"C3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":0,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":865,"maxHp":960,"grid":"F5","engaged":true},{"id":"R2","type":"dog","hp":276,"maxHp":480,"grid":"D3","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.9},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":null,"visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"L3-P6","secondsLeft":4}],"events":[{"sec":43,"text":"藍方 佔領了 陰眼中繼點 (F4)！"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-005.cmd.json
