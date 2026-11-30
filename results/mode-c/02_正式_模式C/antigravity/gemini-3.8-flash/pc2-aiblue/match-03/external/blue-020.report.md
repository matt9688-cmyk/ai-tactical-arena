【戰報】第 200 秒（剩 40 秒）｜你是藍方｜開圖 70%
指令鎖定剩 0 秒；交戰中（送出後鎖 10 秒）
己方主營 B2 HP 840/2400（近 10 秒 +0）模式 radar_pulse 雷達 O9
敵方主營 O9 HP 180/2400
中繼點：
- RL1 陰眼中繼點 F4：藍方持有｜下次軌道打擊 2 秒後
- RL2 陽眼中繼點 K7：藍方持有｜下次軌道打擊 4.7 秒後
己方單位：
- B1 重裝兵 HP 296/960（31%，近期 -76）@K7→K7｜交戰｜受 1 單位攻擊（R1重裝兵@M8）承傷 76｜輸出 47｜hold/heavy/撤10%
- B2 機器狗 HP 148/480（31%，近期 +80）@C3→B2｜撤退回血｜未受攻擊｜輸出 0｜evade/low_hp/撤10%
- B3 機器狗 HP 442/480（92%，近期 +0）@K7→K7｜待命｜未受攻擊｜輸出 0｜hold/heavy/撤10%
- B4 維修工蜂：陣亡
視野內敵軍：
- R1 重裝兵 HP 172/960 @M8｜交戰中
橋樑：北太極橋H4、南太極橋I7
天候：靜電風暴 A3-G7 剩 24 秒
本期事件：
- 199s 靜電風暴 (A3-G7): 區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%
【戰報 JSON】
{"version":"bot-report-1","team":"blue","mapId":"taiji","tick":4000,"seconds":200,"secondsLeft":40,"windowSec":10,"lockRemaining":0,"inCombat":true,"exploredPct":70,"hq":{"own":{"id":"B0","grid":"B2","hp":840,"maxHp":2400,"hpChangeLast10s":0,"mode":"radar_pulse","radarGrid":"O9"},"enemy":{"id":"R0","grid":"O9","hp":180,"maxHp":2400,"hpQuantized":false}},"own":[{"id":"B1","type":"heavy","alive":true,"hp":296,"maxHp":960,"hpPct":31,"grid":"K7","targetGrid":"K7","stance":"hold","focus":"heavy","retreatHp":10,"status":"engaged","engaged":true,"attackersLast10s":1,"attackersVisible":[{"id":"R1","type":"heavy","grid":"M8"}],"attackersHidden":0,"dmgTakenLast10s":76,"dmgDealtLast10s":47,"killsLast10s":0,"hpChangeLast10s":-76},{"id":"B2","type":"dog","alive":true,"hp":148,"maxHp":480,"hpPct":31,"grid":"C3","targetGrid":"B2","stance":"evade","focus":"low_hp","retreatHp":10,"status":"retreating","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":80},{"id":"B3","type":"dog","alive":true,"hp":442,"maxHp":480,"hpPct":92,"grid":"K7","targetGrid":"K7","stance":"hold","focus":"heavy","retreatHp":10,"status":"idle","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0},{"id":"B4","type":"repair","alive":false,"hp":0,"maxHp":300,"hpPct":0,"grid":"E3","targetGrid":"B2","stance":"evade","focus":"support","retreatHp":30,"status":"dead","engaged":false,"attackersLast10s":0,"attackersVisible":[],"attackersHidden":0,"dmgTakenLast10s":0,"dmgDealtLast10s":0,"killsLast10s":0,"hpChangeLast10s":0}],"enemiesVisible":[{"id":"R1","type":"heavy","hp":172,"maxHp":960,"grid":"M8","engaged":true}],"relays":[{"id":"RL1","name":"陰眼中繼點","grid":"F4","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":2},{"id":"RL2","name":"陽眼中繼點","grid":"K7","owner":"blue","visible":true,"contested":false,"capturingTeam":null,"captureProgressSec":0,"captureNeedSec":10,"nextStrikeInSec":4.7}],"bridges":[{"id":"BR1","name":"北太極橋","grid":"H4","broken":false,"hp":240},{"id":"BR2","name":"南太極橋","grid":"I7","broken":false,"hp":240}],"weather":[{"type":"static","name":"靜電風暴","zone":"A3-G7","secondsLeft":24}],"events":[{"sec":199,"text":"靜電風暴 (A3-G7): 區內所有護甲減傷歸零(重裝變脆) / 無人機移速-20%"}]}
遊戲已暫停等待你的指令。只輸出局中調參 JSON；units 只能使用存活單位：B1、B2、B3。

請把指令 JSON 存成：blue-020.cmd.json
