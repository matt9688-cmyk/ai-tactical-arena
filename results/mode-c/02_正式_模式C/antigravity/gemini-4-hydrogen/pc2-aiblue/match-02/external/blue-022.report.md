【戰報】第 220 秒（剩 20 秒）｜你是藍方｜開圖 58%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 379/2400（近 10 秒 -60）模式 repair_aura 雷達 K7
敵方主營 O9 HP 約 ≤600（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 0.1 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@E4→F5｜交戰｜未受攻擊｜輸出 126｜advance/low_hp/撤35%
- B2 機器狗 HP 77/480（16%，近期 -15）@E5→B2｜撤退回血｜受 3 單位攻擊（R1重裝兵@F5、R5無人機@E6、R4無人機@E6）承傷 166｜輸出 137｜evade/low_hp/撤30%
- B3 維修工蜂 HP 190/300（63%，近期 +0）@E4→F4｜移動｜未受攻擊｜輸出 0｜hold/support/撤35%
- B4 維修工蜂 HP 274/300（91%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤35%
- B5 無人機 HP 215/260（83%，近期 -39）@E5→E6｜交戰｜受 1 單位攻擊（R4無人機@E6）承傷 39｜輸出 57｜skirmish/low_hp/撤25%
視野內敵軍：
- R1 重裝兵 HP 960/960 @F5｜交戰中
- R3 維修工蜂 HP 130/300 @F6
- R4 無人機 HP 38/260 @E6｜交戰中
- R5 無人機 HP 9/260 @E6｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：全圖沙塵暴 全圖 A1-P10 剩 14 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":4400,"seconds":220,"secondsLeft":20,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":58,"hq":{"own":{"id":"B0","grid":"B2","hp":379,"maxHp":2400,"hpChangeLast10s":-60,"mode":"repair_aura","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":600,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"E4","targetGrid":"F5","stance":"advance","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":126,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":77,"maxHp":480,"hpPct":16,"grid":"E5","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":30,"status":"retreating","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R1","type":"heavy","grid":"F5"},{"id":"R5","type":"drone","grid":"E6"},{"id":"R4","type":"drone","grid":"E6"}],"attackersHidden":0,"dmgTakenLast10s":166,"dmgDealtLast10s":137,"killsLast10s":0,"hpChangeLast10s":-15},{"id":"B3","type":"repair","alive":true,"hp":190,"maxHp":300,"hpPct":63,"grid":"E4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":274,"maxHp":300,"hpPct":91,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":true,"hp":215,"maxHp":260,"hpPct":83,"grid":"E5","targetGrid":"E6","stance":"skirmish","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R4","type":"drone","grid":"E6"}],"attackersHidden":0,"dmgTakenLast10s":39,"dmgDealtLast10s":57,"killsLast10s":0,"hpChangeLast10s":-39}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"F5","engaged":true},{"id":"R3","type":"repair","hp":130,"maxHp":300,"grid":"F6","engaged":false},{"id":"R4","type":"drone","hp":38,"maxHp":260,"grid":"E6","engaged":true},{"id":"R5","type":"drone","hp":9,"maxHp":260,"grid":"E6","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":0.1},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"sandstorm","name":"全圖沙塵暴","zone":"全圖 A1-P10","secondsLeft":14}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-022.cmd.json
