【戰報】第 60 秒（剩 180 秒）｜你是藍方｜開圖 71%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1920/2400（近 10 秒 -120）模式 radar_pulse 雷達 K7
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 2.8 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 4.4 秒後
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 110｜hold/low_hp/撤35%
- B2 機器狗 HP 328/480（68%，近期 -81）@D7→D7｜交戰｜受 2 單位攻擊（R1重裝兵@G5、R2機器狗@E6）承傷 124｜輸出 88｜hold/low_hp/撤25%
- B3 維修工蜂 HP 217/300（72%，近期 -80）@F4→F4｜交戰｜受 1 單位攻擊（R1重裝兵@G5）承傷 80｜輸出 0｜hold/support/撤35%
- B4 維修工蜂 HP 300/300（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/support/撤35%
- B5 無人機 HP 178/260（68%，近期 -43）@E4→D5｜交戰｜受 2 單位攻擊（R4無人機@D5、R5無人機@D5）承傷 87｜輸出 49｜skirmish/low_hp/撤35%
視野內敵軍：
- R1 重裝兵 HP 960/960 @G5｜交戰中
- R2 機器狗 HP 234/480 @E6｜交戰中
- R3 維修工蜂 HP 297/300 @E6
- R4 無人機 HP 126/260 @D5｜交戰中
- R5 無人機 HP 163/260 @D5｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：全圖沙塵暴 全圖 A1-P10 剩 19 秒
本期事件：
- 54s 全圖沙塵暴 (全圖 A1-P10): 全圖視野-50% / 遠程射程-20%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1200,"seconds":60,"secondsLeft":180,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":71,"hq":{"own":{"id":"B0","grid":"B2","hp":1920,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":110,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":328,"maxHp":480,"hpPct":68,"grid":"D7","targetGrid":"D7","stance":"hold","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R1","type":"heavy","grid":"G5"},{"id":"R2","type":"dog","grid":"E6"}],"attackersHidden":0,"dmgTakenLast10s":124,"dmgDealtLast10s":88,"killsLast10s":0,"hpChangeLast10s":-81},{"id":"B3","type":"repair","alive":true,"hp":217,"maxHp":300,"hpPct":72,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":80,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-80},{"id":"B4","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":35,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":true,"hp":178,"maxHp":260,"hpPct":68,"grid":"E4","targetGrid":"D5","stance":"skirmish","focus":"low_hp","retreatHp":35,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R4","type":"drone","grid":"D5"},{"id":"R5","type":"drone","grid":"D5"}],"attackersHidden":0,"dmgTakenLast10s":87,"dmgDealtLast10s":49,"killsLast10s":0,"hpChangeLast10s":-43}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"G5","engaged":true},{"id":"R2","type":"dog","hp":234,"maxHp":480,"grid":"E6","engaged":true},{"id":"R3","type":"repair","hp":297,"maxHp":300,"grid":"E6","engaged":false},{"id":"R4","type":"drone","hp":126,"maxHp":260,"grid":"D5","engaged":true},{"id":"R5","type":"drone","hp":163,"maxHp":260,"grid":"D5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.8},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4.4}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"sandstorm","name":"全圖沙塵暴","zone":"全圖 A1-P10","secondsLeft":19}],"events":[{"sec":54,"text":"全圖沙塵暴 (全圖 A1-P10): 全圖視野-50% / 遠程射程-20%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-006.cmd.json
