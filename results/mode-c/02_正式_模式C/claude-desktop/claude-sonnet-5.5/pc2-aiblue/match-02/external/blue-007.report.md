【戰報】第 70 秒（剩 170 秒）｜你是藍方｜開圖 54%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 1800/2400（近 10 秒 -120）模式 focus_fire 雷達 F4
敵方主營 O9 HP 約 ≤1800（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜紅方佔領中 3.4/10 秒｜下次軌道打擊 4.9 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 821/960（85%，近期 -77）@F4→F4｜交戰｜受 3 單位攻擊（R4無人機@M8、R1重裝兵@H4、R2機器狗@F4）承傷 77｜輸出 100｜hold/support/撤25%
- B2 機器狗 HP 296/480（62%，近期 +56）@E4→D3｜交戰｜受 1 單位攻擊（R2機器狗@F4）承傷 37｜輸出 80｜advance/low_hp/撤25%
- B3 機器狗 HP 297/480（62%，近期 +104）@E3→F4｜交戰｜受 1 單位攻擊（R2機器狗@F4）承傷 17｜輸出 87｜skirmish/support/撤30%
- B4 維修工蜂 HP 150/300（50%，近期 +0）@C2→C3｜待命｜未受攻擊｜輸出 0｜hold/support/撤0%
視野內敵軍：
- R1 重裝兵 HP 948/960 @H4｜交戰中
- R2 機器狗 HP 71/480 @F4｜交戰中
- R4 無人機 HP 105/260 @M8
- R5 無人機 HP 99/260 @M8
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 B7-F10 剩 23 秒
本期事件：
- 63s 區域性暴雨 (B7-F10): 重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":1400,"seconds":70,"secondsLeft":170,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":54,"hq":{"own":{"id":"B0","grid":"B2","hp":1800,"maxHp":2400,"hpChangeLast10s":-120,"mode":"focus_fire","radarGrid":"F4"},"enemy":{"id":"R0","grid":"O9","hp":1800,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":821,"maxHp":960,"hpPct":85,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R4","type":"drone","grid":"M8"},{"id":"R1","type":"heavy","grid":"H4"},{"id":"R2","type":"dog","grid":"F4"}],"attackersHidden":0,"dmgTakenLast10s":77,"dmgDealtLast10s":100,"killsLast10s":0,"hpChangeLast10s":-77},{"id":"B2","type":"dog","alive":true,"hp":296,"maxHp":480,"hpPct":62,"grid":"E4","targetGrid":"D3","stance":"advance","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R2","type":"dog","grid":"F4"}],"attackersHidden":0,"dmgTakenLast10s":37,"dmgDealtLast10s":80,"killsLast10s":0,"hpChangeLast10s":56},{"id":"B3","type":"dog","alive":true,"hp":297,"maxHp":480,"hpPct":62,"grid":"E3","targetGrid":"F4","stance":"skirmish","focus":"support","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R2","type":"dog","grid":"F4"}],"attackersHidden":0,"dmgTakenLast10s":17,"dmgDealtLast10s":87,"killsLast10s":0,"hpChangeLast10s":104},{"id":"B4","type":"repair","alive":true,"hp":150,"maxHp":300,"hpPct":50,"grid":"C2","targetGrid":"C3","stance":"hold","focus":"support","retreatHp":0,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":948,"maxHp":960,"grid":"H4","engaged":true},{"id":"R2","type":"dog","hp":71,"maxHp":480,"grid":"F4","engaged":true},{"id":"R4","type":"drone","hp":105,"maxHp":260,"grid":"M8","engaged":false},{"id":"R5","type":"drone","hp":99,"maxHp":260,"grid":"M8","engaged":false}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":"red","captureProgressSec":3.4,"captureNeedSec":10,"nextStrikeInSec":4.9},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"B7-F10","secondsLeft":23}],"events":[{"sec":63,"text":"區域性暴雨 (B7-F10): 重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-007.cmd.json
