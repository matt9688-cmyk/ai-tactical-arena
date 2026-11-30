【戰報】第 160 秒（剩 80 秒）｜你是藍方｜開圖 56%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1991/2400（近 10 秒 +0）模式 focus_fire 雷達 K7
敵方主營 O9 HP 約 ≤600（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 5.6 秒後
- RL2 陽眼中繼點 K7：藍方持有｜（迷霧中，看不到進度）｜下次軌道打擊 1.7 秒後
己方單位：
- B1 重裝兵 HP 302/960（31%，近期 -126）@F4→F4｜交戰｜受 2 單位攻擊（R1重裝兵@E4、R2機器狗@G5）承傷 126｜輸出 107｜hold/low_hp/撤25%
- B2 機器狗 HP 398/480（83%，近期 +0）@D3→F4｜交戰｜未受攻擊｜輸出 44｜advance/low_hp/撤30%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@C2→E4｜移動｜未受攻擊｜輸出 0｜hold/support/撤35%
- B4 維修工蜂 HP 250/300（83%，近期 +0）@D3→F4｜移動｜未受攻擊｜輸出 0｜hold/support/撤35%
- B5 無人機 HP 216/260（83%，近期 +0）@C3→E5｜交戰｜未受攻擊｜輸出 22｜skirmish/low_hp/撤30%
視野內敵軍：
- R1 重裝兵 HP 959/960 @E4｜交戰中
- R2 機器狗 HP 19/480 @G5｜交戰中
- R3 維修工蜂 HP 283/300 @G5
橋樑：北太極橋H4、南太極橋I7
天候：濃霧再起 F5-K9 剩 5 秒
本期事件：
- 159s 濃霧再起 (F5-K9): 目標區域重新覆蓋迷霧，須重新偵察開圖
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":3200,"seconds":160,"secondsLeft":80,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":56,"hq":{"own":{"id":"B0","grid":"B2","hp":1991,"maxHp":2400,"hpChangeLast10s":0,"mode":"focus_fire","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":600,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":302,"maxHp":960,"hpPct":31,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"E4"},{"id":"R2","type":"dog","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":126,"dmgDealtLast10s":107,"killsLast10s":0,"hpChangeLast10s":-126},{"id":"B2","type":"dog","alive":true,"hp":398,"maxHp":480,"hpPct":83,"grid":"D3","targetGrid":"F4","stance":"advance","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":44,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"C2","targetGrid":"E4","stance":"hold","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":250,"maxHp":300,"hpPct":83,"grid":"D3","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":true,"hp":216,"maxHp":260,"hpPct":83,"grid":"C3","targetGrid":"E5","stance":"skirmish","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":22,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":959,"maxHp":960,"grid":"E4","engaged":true},{"id":"R2","type":"dog","hp":19,"maxHp":480,"grid":"G5","engaged":true},{"id":"R3","type":"repair","hp":283,"maxHp":300,"grid":"G5","engaged":false}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.6},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"blue","visible":false,"nextStrikeInSec":1.7}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"refog","name":"濃霧再起","zone":"F5-K9","secondsLeft":5}],"events":[{"sec":159,"text":"濃霧再起 (F5-K9): 目標區域重新覆蓋迷霧，須重新偵察開圖"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-016.cmd.json
