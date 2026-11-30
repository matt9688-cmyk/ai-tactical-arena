【戰報】第 30 秒（剩 210 秒）｜你是藍方｜開圖 52%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2220/2400（近 10 秒 -120）模式 radar_pulse 雷達 I6
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 2.4 秒後
- RL2 陽眼中繼點 K7：紅方持有｜下次軌道打擊 2.9 秒後
己方單位：
- B1 機器狗 HP 442/480（92%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/low_hp/撤25%
- B2 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜待命｜未受攻擊｜輸出 0｜hold/low_hp/撤30%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@F5→F4｜移動｜未受攻擊｜輸出 0｜evade/support/撤35%
- B4 無人機 HP 158/260（61%，近期 -75）@H5→E4｜交戰｜受 3 單位攻擊（R5無人機@I6、R1重裝兵@J5、R4無人機@I6）承傷 183｜輸出 54｜skirmish/low_hp/撤20%
- B5 無人機 HP 169/260（65%，近期 -71）@H6→E4｜交戰｜受 3 單位攻擊（R2機器狗@I6、R4無人機@I6、R5無人機@I6）承傷 183｜輸出 54｜skirmish/low_hp/撤20%
視野內敵軍：
- R1 重裝兵 HP 960/960 @J5｜交戰中
- R2 機器狗 HP 470/480 @I6｜交戰中
- R3 維修工蜂 HP 300/300 @K7
- R4 無人機 HP 241/260 @I6｜交戰中
- R5 無人機 HP 260/260 @I6｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 L3-P6 剩 24 秒
本期事件：
- 24s 區域性暴雨 (L3-P6): 重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":600,"seconds":30,"secondsLeft":210,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":52,"hq":{"own":{"id":"B0","grid":"B2","hp":2220,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"I6"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"dog","alive":true,"hp":442,"maxHp":480,"hpPct":92,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":25,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"F5","targetGrid":"F4","stance":"evade","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"drone","alive":true,"hp":158,"maxHp":260,"hpPct":61,"grid":"H5","targetGrid":"E4","stance":"skirmish","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R5","type":"drone","grid":"I6"},{"id":"R1","type":"heavy","grid":"J5"},{"id":"R4","type":"drone","grid":"I6"}],"attackersHidden":0,"dmgTakenLast10s":183,"dmgDealtLast10s":54,"killsLast10s":0,"hpChangeLast10s":-75},{"id":"B5","type":"drone","alive":true,"hp":169,"maxHp":260,"hpPct":65,"grid":"H6","targetGrid":"E4","stance":"skirmish","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R2","type":"dog","grid":"I6"},{"id":"R4","type":"drone","grid":"I6"},{"id":"R5","type":"drone","grid":"I6"}],"attackersHidden":0,"dmgTakenLast10s":183,"dmgDealtLast10s":54,"killsLast10s":0,"hpChangeLast10s":-71}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"J5","engaged":true},{"id":"R2","type":"dog","hp":470,"maxHp":480,"grid":"I6","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"K7","engaged":false},{"id":"R4","type":"drone","hp":241,"maxHp":260,"grid":"I6","engaged":true},{"id":"R5","type":"drone","hp":260,"maxHp":260,"grid":"I6","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.4},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2.9}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"L3-P6","secondsLeft":24}],"events":[{"sec":24,"text":"區域性暴雨 (L3-P6): 重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-003.cmd.json
