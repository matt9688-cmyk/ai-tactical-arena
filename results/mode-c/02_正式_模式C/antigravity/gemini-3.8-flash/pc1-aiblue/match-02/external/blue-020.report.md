【戰報】第 200 秒（剩 40 秒）｜你是藍方｜開圖 44%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 910/2400（近 10 秒 +21）模式 repair_aura 雷達 F5
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 1.8 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 機器狗 HP 181/480（38%，近期 +6）@D4→D4｜交戰｜受 1 單位攻擊（R1重裝兵@F5）承傷 73｜輸出 0｜evade/heavy/撤20%
- B2 重裝兵 HP 504/960（52%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 69｜hold/heavy/撤25%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@D3→F4｜移動｜未受攻擊｜輸出 0｜evade/support/撤35%
- B4 無人機 HP 114/260（44%，近期 +0）@E5→D4｜交戰｜未受攻擊｜輸出 31｜skirmish/heavy/撤20%
- B5 無人機 HP 121/260（47%，近期 +0）@E4→D4｜交戰｜未受攻擊｜輸出 30｜skirmish/heavy/撤20%
視野內敵軍：
- R1 重裝兵 HP 626/960 @F5｜交戰中
橋樑：北太極橋H4、南太極橋I7
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":4000,"seconds":200,"secondsLeft":40,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":44,"hq":{"own":{"id":"B0","grid":"B2","hp":910,"maxHp":2400,"hpChangeLast10s":21,"mode":"repair_aura","radarGrid":"F5"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"dog","alive":true,"hp":181,"maxHp":480,"hpPct":38,"grid":"D4","targetGrid":"D4","stance":"evade","focus":"heavy","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"F5"}],"attackersHidden":0,"dmgTakenLast10s":73,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":6},{"id":"B2","type":"heavy","alive":true,"hp":504,"maxHp":960,"hpPct":52,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"heavy","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":69,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"D3","targetGrid":"F4","stance":"evade","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"drone","alive":true,"hp":114,"maxHp":260,"hpPct":44,"grid":"E5","targetGrid":"D4","stance":"skirmish","focus":"heavy","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":31,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B5","type":"drone","alive":true,"hp":121,"maxHp":260,"hpPct":47,"grid":"E4","targetGrid":"D4","stance":"skirmish","focus":"heavy","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":30,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":626,"maxHp":960,"grid":"F5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":1.8},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-020.cmd.json
