【戰報】第 30 秒（剩 210 秒）｜你是藍方｜開圖 27%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 focus_fire 雷達 H5
敵方主營 O9 HP 約 ≤2400（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：中立持有｜爭奪中（佔領暫停）｜藍方佔領中 4.4/10 秒
- RL2 陽眼中繼點 K7：中立持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜佔領中｜未受攻擊｜輸出 118｜hold/low_hp/撤30%
- B2 機器狗 HP 475/480（99%，近期 -5）@E4→F4｜佔領中｜受 1 單位攻擊（迷霧中 1 個）承傷 5｜輸出 119｜advance/low_hp/撤35%
- B3 機器狗 HP 335/480（70%，近期 -132）@E4→F4｜佔領中｜受 3 單位攻擊（R1重裝兵@G5、迷霧中 2 個）承傷 132｜輸出 117 擊殺 2｜advance/low_hp/撤35%
- B4 維修工蜂 HP 7/300（2%，近期 -80）@C2→D4｜撤退回血｜受 3 單位攻擊（R2機器狗@D3、迷霧中 2 個）承傷 152｜輸出 0｜evade/support/撤35%
視野內敵軍：
- R1 重裝兵 HP 960/960 @G5｜交戰中
- R2 機器狗 HP 393/480 @D3｜交戰中
- R3 維修工蜂 HP 300/300 @F4
橋樑：北太極橋H4、南太極橋I7
天候：區域性暴雨 L3-P6 剩 24 秒
本期事件：
- 24s 區域性暴雨 (L3-P6): 重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":600,"seconds":30,"secondsLeft":210,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":27,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"focus_fire","radarGrid":"H5"},"enemy":{"id":"R0","grid":"O9","hp":2400,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"capturing","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":118,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":475,"maxHp":480,"hpPct":99,"grid":"E4","targetGrid":"F4","stance":"advance","focus":"low_hp","retreatHp":35,"status":"capturing","engaged":true,"attackersLast10s":1,"attackersVisible":[],"attackersHidden":1,"dmgTakenLast10s":5,"dmgDealtLast10s":119,"killsLast10s":0,"hpChangeLast10s":-5},{"id":"B3","type":"dog","alive":true,"hp":335,"maxHp":480,"hpPct":70,"grid":"E4","targetGrid":"F4","stance":"advance","focus":"low_hp","retreatHp":35,"status":"capturing","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R1","type":"heavy","grid":"G5"}],"attackersHidden":2,"dmgTakenLast10s":132,"dmgDealtLast10s":117,"killsLast10s":2,"hpChangeLast10s":-132},{"id":"B4","type":"repair","alive":true,"hp":7,"maxHp":300,"hpPct":2,"grid":"C2","targetGrid":"D4","stance":"evade","focus":"support","retreatHp":35,"status":"retreating","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R2","type":"dog","grid":"D3"}],"attackersHidden":2,"dmgTakenLast10s":152,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":-80}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":960,"maxHp":960,"grid":"G5","engaged":true},{"id":"R2","type":"dog","hp":393,"maxHp":480,"grid":"D3","engaged":true},{"id":"R3","type":"repair","hp":300,"maxHp":300,"grid":"F4","engaged":false}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":null,"visible":true,"contested":true,"capturingTeam":"blue","captureProgressSec":4.4,"captureNeedSec":10,"nextStrikeInSec":null},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":null,"visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"rain","name":"區域性暴雨","zone":"L3-P6","secondsLeft":24}],"events":[{"sec":24,"text":"區域性暴雨 (L3-P6): 重裝移速-40% / 遠程傷害-30% / 腐蝕扣血4/s / 順流移速+35%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4。

請把指令 JSON 存成：blue-003.cmd.json
