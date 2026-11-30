【戰報】第 160 秒（剩 80 秒）｜你是藍方｜開圖 47%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 968/2400（近 10 秒 -120）模式 radar_pulse 雷達 F4
敵方主營 O9 HP 約 ≤1200（在迷霧中，25% 區間）/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 5.5 秒後
- RL2 陽眼中繼點 K7：紅方持有｜（迷霧中，看不到進度）
己方單位：
- B1 機器狗 HP 203/480（42%，近期 -4）@F5→G5｜交戰｜受 1 單位攻擊（R1重裝兵@G5）承傷 95｜輸出 57｜evade/low_hp/撤25%
- B2 重裝兵 HP 548/960（57%，近期 +0）@F4→F4｜交戰｜未受攻擊｜輸出 69｜hold/low_hp/撤30%
- B3 維修工蜂 HP 290/300（97%，近期 +0）@E4→F4｜移動｜未受攻擊｜輸出 0｜evade/support/撤35%
- B4 無人機 HP 111/260（43%，近期 -14）@F5→D4｜交戰｜受 1 單位攻擊（R1重裝兵@G5）承傷 14｜輸出 30｜skirmish/low_hp/撤20%
- B5 無人機 HP 148/260（57%，近期 +0）@F5→D4｜交戰｜未受攻擊｜輸出 30｜skirmish/low_hp/撤20%
視野內敵軍：
- R1 重裝兵 HP 640/960 @G5｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：濃霧再起 F5-K9 剩 5 秒
本期事件：
- 159s 濃霧再起 (F5-K9): 目標區域重新覆蓋迷霧，須重新偵察開圖
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":3200,"seconds":160,"secondsLeft":80,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":47,"hq":{"own":{"id":"B0","grid":"B2","hp":968,"maxHp":2400,"hpChangeLast10s":-120,"mode":"radar_pulse","radarGrid":"F4"},"enemy":{"id":"R0","grid":"O9","hp":1200,"maxHp":2400,"hpQuantized":true}},"own":[{"id":"B1","type":"dog","alive":true,"hp":203,"maxHp":480,"hpPct":42,"grid":"F5","targetGrid":"G5","stance":"evade","focus":"low_hp","retreatHp":25,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":95,"dmgDealtLast10s":57,"killsLast10s":0,"hpChangeLast10s":-4},{"id":"B2","type":"heavy","alive":true,"hp":548,"maxHp":960,"hpPct":57,"grid":"F4","targetGrid":"F4","stance":"hold","focus":"low_hp","retreatHp":30,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":69,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B3","type":"repair","alive":true,"hp":290,"maxHp":300,"hpPct":97,"grid":"E4","targetGrid":"F4","stance":"evade","focus":"support","retreatHp":35,"status":"moving","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"drone","alive":true,"hp":111,"maxHp":260,"hpPct":43,"grid":"F5","targetGrid":"D4","stance":"skirmish","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"G5"}],"attackersHidden":0,"dmgTakenLast10s":14,"dmgDealtLast10s":30,"killsLast10s":0,"hpChangeLast10s":-14},{"id":"B5","type":"drone","alive":true,"hp":148,"maxHp":260,"hpPct":57,"grid":"F5","targetGrid":"D4","stance":"skirmish","focus":"low_hp","retreatHp":20,"status":"engaged","engaged":true,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":30,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":640,"maxHp":960,"grid":"G5","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":5.5},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"red","visible":false}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"refog","name":"濃霧再起","zone":"F5-K9","secondsLeft":5}],"events":[{"sec":159,"text":"濃霧再起 (F5-K9): 目標區域重新覆蓋迷霧，須重新偵察開圖"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3、B4、B5。

請把指令 JSON 存成：blue-016.cmd.json
