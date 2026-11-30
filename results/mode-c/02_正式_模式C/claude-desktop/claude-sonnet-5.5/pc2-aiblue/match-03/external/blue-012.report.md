【戰報】第 120 秒（剩 120 秒）｜你是藍方｜開圖 49%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 focus_fire 雷達 K7
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 2.5 秒後
- RL2 陽眼中繼點 K7：藍方持有｜紅方佔領中 3.8/10 秒｜下次軌道打擊 5.6 秒後
己方單位：
- B1 重裝兵 HP 518/960（54%，近期 -31）@F4→F4｜交戰｜受 1 單位攻擊（R1重裝兵@K6）承傷 31｜輸出 80｜hold/nearest/撤20%
- B2 機器狗 HP 202/480（42%，近期 -147）@J6→K7｜交戰｜受 2 單位攻擊（R2機器狗@H6、R1重裝兵@K6）承傷 147｜輸出 60｜advance/low_hp/撤15%
- B3 機器狗 HP 234/480（49%，近期 +78）@D3→F4｜移動｜未受攻擊｜輸出 0｜skirmish/nearest/撤25%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 159/960 @K6｜交戰中
- R2 機器狗 HP 159/480 @H6｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 K4-O7 剩 30 秒
本期事件：
- 120s 區域性暴雨 (K4-O7): 重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2400,"seconds":120,"secondsLeft":120,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":49,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"focus_fire","radarGrid":"K7"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":518,"maxHp":960,"hpPct":54,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"nearest","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"K6"}],"attackersHidden":0,"dmgTakenLast10s":31,"dmgDealtLast10s":80,"killsLast10s":0,"hpChangeLast10s":-31},{"id":"B2","type":"dog","alive":true,"hp":202,"maxHp":480,"hpPct":42,"grid":"J6","targetGrid":"K7","stance":"advance","focus":"low_hp","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"H6"},{"id":"R1","type":"heavy","grid":"K6"}],"attackersHidden":0,"dmgTakenLast10s":147,"dmgDealtLast10s":60,"killsLast10s":0,"hpChangeLast10s":-147},{"id":"B3","type":"dog","alive":true,"hp":234,"maxHp":480,"hpPct":49,"grid":"D3","targetGrid":"F4","stance":"skirmish","focus":"nearest","retreatHp":25,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":78},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"C3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":0,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":159,"maxHp":960,"grid":"K6","engaged":true},{"id":"R2","type":"dog","hp":159,"maxHp":480,"grid":"H6","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.5},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"blue","visible":true,"contested":false,"capturingTeam":"red","captureProgressSec":3.8,"captureNeedSec":10,"nextStrikeInSec":5.6}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"K4-O7","secondsLeft":30}],"events":[{"sec":120,"text":"區域性暴雨 (K4-O7): 重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-012.cmd.json
