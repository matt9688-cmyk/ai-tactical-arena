【戰報】第 100 秒（剩 140 秒）｜你是藍方｜開圖 57%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1114/2400（近 10 秒 -240）模式 focus_fire 雷達 F4
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：紅方持有｜下次軌道打擊 5.1 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 5.5 秒後
己方單位：
- B1 重裝兵 HP 819/960（85%，近期 +0）@D5→D5｜交戰｜未受攻擊｜輸出 106｜hold/support/撤15%
- B2 機器狗：陣亡
- B3 機器狗 HP 201/480（42%，近期 +25）@C5→D5｜撤退回血｜受 2 單位攻擊（R2機器狗@D6、R1重裝兵@F5）承傷 195｜輸出 88｜skirmish/low_hp/撤25%
- B4 維修工蜂 HP 150/300（50%，近期 +0）@C4→D5｜移動｜未受攻擊｜輸出 0｜hold/support/撤20%
視野內敵軍：
- R1 重裝兵 HP 960/960 @F5｜交戰中
- R2 機器狗 HP 385/480 @D6｜交戰中
- R3 維修工蜂 HP 194/300 @F6｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 B7-F10 剩 29 秒
本期事件：
- 99s 區域性暴雨 (B7-F10): 重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":2000,"seconds":100,"secondsLeft":140,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":57,"hq":{"own":{"id":"B0","grid":"B2","hp":1114,"maxHp":2400,"hpChangeLast10s":-240,"mode":"focus_fire","radarGrid":"F4"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":819,"maxHp":960,"hpPct":85,"grid":"D5","targetGrid":"D5","stance":"hold","focus":"support","retreatHp":15,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":106,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":false,"hp":0,"maxHp":480,"hpPct":0,"grid":"H5","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":40,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"dog","alive":true,"hp":201,"maxHp":480,"hpPct":42,"grid":"C5","targetGrid":"D5","stance":"skirmish","focus":"low_hp","retreatHp":25,"status":"retreating","engaged":true,"attackersLast10s":2,"attackersVisible":[{"id":"R2","type":"dog","grid":"D6"},{"id":"R1","type":"heavy","grid":"F5"}],"attackersHidden":0,"dmgTakenLast10s":195,"dmgDealtLast10s":88,"killsLast10s":0,"hpChangeLast10s":25},{"id":"B4","type":"repair","alive":true,"hp":150,"maxHp":300,"hpPct":50,"grid":"C4","targetGrid":"D5","stance":"hold","focus":"support","retreatHp":20,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"F5","engaged":true},{"id":"R2","type":"dog","hp":385,"maxHp":480,"grid":"D6","engaged":true},{"id":"R3","type":"repair","hp":194,"maxHp":300,"grid":"F6","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.1},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.5}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"B7-F10","secondsLeft":29}],"events":[{"sec":99,"text":"區域性暴雨 (B7-F10): 重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B3、B4。

請把指令 JSON 存成：blue-010.cmd.json
