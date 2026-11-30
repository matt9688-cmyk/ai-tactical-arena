【戰報】第 120 秒（剩 120 秒）｜你是藍方｜開圖 57%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 754/2400（近 10 秒 -240）模式 focus_fire 雷達 F4
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：紅方持有｜下次軌道打擊 3.3 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 3.7 秒後
己方單位：
- B1 重裝兵 HP 819/960（85%，近期 +0）@D5→D5｜交戰｜未受攻擊｜輸出 101｜hold/support/撤15%
- B2 機器狗：陣亡
- B3 機器狗 HP 151/480（31%，近期 -45）@D5→D5｜交戰｜受 2 單位攻擊（R2機器狗@D6、R1重裝兵@F5）承傷 195｜輸出 88｜skirmish/support/撤25%
- B4 維修工蜂 HP 150/300（50%，近期 +0）@C4→D5｜移動｜未受攻擊｜輸出 0｜hold/support/撤20%
視野內敵軍：
- R1 重裝兵 HP 960/960 @F5｜交戰中
- R2 機器狗 HP 239/480 @D6｜交戰中
- R3 維修工蜂 HP 82/300 @L8
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 B7-F10 剩 9 秒
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2400,"seconds":120,"secondsLeft":120,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":57,"hq":{"own":{"id":"B0","grid":"B2","hp":754,"maxHp":2400,"hpChangeLast10s":-240,"mode":"focus_fire","radarGrid":"F4"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":819,"maxHp":960,"hpPct":85,"grid":"D5","targetGrid":"D5","stance":"hold","focus":"support","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":101,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":false,"hp":0,"maxHp":480,"hpPct":0,"grid":"H5","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":40,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"dog","alive":true,"hp":151,"maxHp":480,"hpPct":31,"grid":"D5","targetGrid":"D5","stance":"skirmish","focus":"support","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"D6"},{"id":"R1","type":"heavy","grid":"F5"}],"attackersHidden":0,"dmgTakenLast10s":195,"dmgDealtLast10s":88,"killsLast10s":0,"hpChangeLast10s":-45},{"id":"B4","type":"repair","alive":true,"hp":150,"maxHp":300,"hpPct":50,"grid":"C4","targetGrid":"D5","stance":"hold","focus":"support","retreatHp":20,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"F5","engaged":true},{"id":"R2","type":"dog","hp":239,"maxHp":480,"grid":"D6","engaged":true},{"id":"R3","type":"repair","hp":82,"maxHp":300,"grid":"L8","engaged":false}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.3},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":3.7}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"B7-F10","secondsLeft":9}],"events":[]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B3、B4。

請把指令 JSON 存成：blue-012.cmd.json
