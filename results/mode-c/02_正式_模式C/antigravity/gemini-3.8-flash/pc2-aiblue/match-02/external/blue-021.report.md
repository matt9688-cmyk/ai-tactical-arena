【戰報】第 210 秒（剩 30 秒）｜你是藍方｜開圖 42%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 120/2400（近 10 秒 -180）模式 focus_fire 雷達 E3
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 5.1 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 327/960（34%，近期 +18）@C2→E3｜撤退回血｜受 1 單位攻擊（R1重裝兵@E3）承傷 62｜輸出 62｜advance/heavy/撤10%
- B2 機器狗 HP 415/480（86%，近期 -12）@F4→F4｜交戰｜受 1 單位攻擊（R1重裝兵@E3）承傷 12｜輸出 0｜hold/low_hp/撤10%
- B3 機器狗 HP 480/480（100%，近期 +0）@D3→E3｜交戰｜未受攻擊｜輸出 66｜advance/heavy/撤10%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 799/960 @E3｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：全圖沙塵暴 全圖 A1-P10 剩 24 秒
本期事件：
- 209s 藍方 佔領了 陰眼中繼點 (F4)！
- 209s 全圖沙塵暴 (全圖 A1-P10): 全圖視野-50% / 遠程射程-20%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":4200,"seconds":210,"secondsLeft":30,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":42,"hq":{"own":{"id":"B0","grid":"B2","hp":120,"maxHp":2400,"hpChangeLast10s":-180,"mode":"focus_fire","radarGrid":"E3"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":327,"maxHp":960,"hpPct":34,"grid":"C2","targetGrid":"E3","stance":"advance","focus":"heavy","retreatHp":10,"status":"retreating","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"E3"}],"attackersHidden":0,"dmgTakenLast10s":62,"dmgDealtLast10s":62,"killsLast10s":0,"hpChangeLast10s":18},{"id":"B2","type":"dog","alive":true,"hp":415,"maxHp":480,"hpPct":86,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":10,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"E3"}],"attackersHidden":0,"dmgTakenLast10s":12,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-12},{"id":"B3","type":"dog","alive":true,"hp":480,"maxHp":480,"hpPct":100,"grid":"D3","targetGrid":"E3","stance":"advance","focus":"heavy","retreatHp":10,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":66,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"E3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":799,"maxHp":960,"grid":"E3","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.1},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"sandstorm","name":"全圖沙塵暴","zone":"全圖 A1-P10","secondsLeft":24}],"events":[{"sec":209,"text":"藍方 佔領了 陰眼中繼點 (F4)！"},{"sec":209,"text":"全圖沙塵暴 (全圖 A1-P10): 全圖視野-50% / 遠程射程-20%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-021.cmd.json
