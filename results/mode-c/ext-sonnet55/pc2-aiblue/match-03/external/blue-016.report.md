【戰報】第 160 秒（剩 80 秒）｜你是藍方｜開圖 46%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 2400/2400（近 10 秒 +0）模式 radar_pulse 雷達 H5
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜爭奪中（佔領暫停）｜下次軌道打擊 5.8 秒後
- RL2 陽眼中繼點 K7：中立持有｜（迷霧中，看不到進度）
己方單位：
- B1 重裝兵 HP 960/960（100%，近期 +0）@F4→F4｜交戰｜受 1 單位攻擊（迷霧中 1 個）承傷 2｜輸出 79｜hold/support/撤30%
- B2 機器狗 HP 480/480（100%，近期 +0）@E4→F4｜交戰｜未受攻擊｜輸出 57｜evade/support/撤30%
- B3 維修工蜂 HP 300/300（100%，近期 +0）@E3→F4｜移動｜未受攻擊｜輸出 0｜evade/low_hp/撤40%
- B4 維修工蜂 HP 227/300（76%，近期 +95）@F4→F4｜交戰｜受 3 單位攻擊（R1重裝兵@F4、迷霧中 2 個）承傷 125｜輸出 0｜evade/low_hp/撤40%
- B5 無人機 HP 260/260（100%，近期 +0）@E4→E4｜交戰｜未受攻擊｜輸出 30｜evade/support/撤30%
視野內敵軍：
- R1 重裝兵 HP 806/960 @F4｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：濃霧再起 F5-K9 剩 5 秒
本期事件：
- 159s 濃霧再起 (F5-K9): 目標區域重新覆蓋迷霧，須重新偵察開圖
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":3200,"seconds":160,"secondsLeft":80,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":46,"hq":{"own":{"id":"B0","grid":"B2","hp":2400,"maxHp":2400,"hpChangeLast10s":0,"mode":"radar_pulse","radarGrid":"H5"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":960,"maxHp":960,"hpPct":100,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"support","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[],"attackersHidden":1,"dmgTakenLast10s":2,"dmgDealtLast10s":79,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B2","type":"dog","alive":true,"hp":480,"maxHp":480,"hpPct":100,"grid":"E4","targetGrid":"F4","stance":"evade","focus":"support","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":57,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":300,"maxHp":300,"hpPct":100,"grid":"E3","targetGrid":"F4","stance":"evade","focus":"low_hp","retreatHp":40,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":true,"hp":227,"maxHp":300,"hpPct":76,"grid":"F4","targetGrid":"F4","stance":"evade","focus":"low_hp","retreatHp":40,"status":"engaged","engaged":true,"attackersLast10s":3,"attackersVisible":[{"id":"R1","type":"heavy","grid":"F4"}],"attackersHidden":2,"dmgTakenLast10s":125,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":95},{"id":"B5","type":"drone","alive":true,"hp":260,"maxHp":260,"hpPct":100,"grid":"E4","targetGrid":"E4","stance":"evade","focus":"support","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":30,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":806,"maxHp":960,"grid":"F4","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":true,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.8},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":null,"visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"refog","name":"濃霧再起","zone":"F5-K9","secondsLeft":5}],"events":[{"sec":159,"text":"濃霧再起 (F5-K9): 目標區域重新覆蓋迷霧，須重新偵察開圖"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-016.cmd.json
