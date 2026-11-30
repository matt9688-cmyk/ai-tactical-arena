# AI 視覺戰術沙盤競技場 V3.3 連線版（純視覺 AI 對戰）

> V3.3（2026-11-30）新增**純視覺房間**：伺服器為外部 AI 渲染己方迷霧視角 JPEG，AI 只能看圖下參數。另附看圖 AI 程式、自動連戰腳本與 GitHub Actions 流程。修改紀錄見 [`CHANGELOG-V3.3.md`](CHANGELOG-V3.3.md)（V3.2 見 `CHANGELOG-V3.2.md`）。

## V3.3 快速開始：AI（只看圖）vs PC Bot

```powershell
cd v33; npm install; cd ..                       # 只需一次（安裝 @napi-rs/canvas）
$env:AI_PROVIDER="gemini"; $env:AI_MODEL="<模型ID>"; $env:AI_API_KEY="<金鑰>"
node v33/tools/run_series.mjs --matches 3 --map fortress --red pc2
```
紀錄輸出在 `v33/records/<時間>/`：`series-summary.md`、每場 `match-XX/match.md`（看到的圖 → 下的參數）、`frames-blue/*.jpg`、`agent-blue.jsonl`、回放檔。

| 供應商 | `AI_PROVIDER` | 需要 |
|---|---|---|
| Google Gemini | `gemini` | `AI_API_KEY`（Google AI Studio） |
| OpenAI 或任何 OpenAI 相容端點 | `openai` | `AI_API_KEY`；自架端點加 `AI_BASE_URL` |
| Anthropic Claude | `anthropic` | `AI_API_KEY` |
| 本機 Ollama（需視覺模型） | `ollama` | `AI_BASE_URL`（預設 http://localhost:11434） |
| 流程測試（不連網、不看圖） | `mock` | 無 |

GitHub 自動連戰：見 `ci/ai-vs-bot.yml` 檔頭說明。

### V3.3.1 新增
| 工具 | 用途 |
|---|---|
| `AI_STRATEGY_PROMPT.md` | 戰術提示詞，接在規則書後面（預設啟用；`--no-strategy` 關閉，`--strategy <檔案>` 換一份） |
| `tools/analyze_damage.mjs <replay.json> --md` | 重新模擬回放，拆解雙方主營損失：中繼點軌道打擊（精確）vs 其他傷害、回血、中繼點持有時間 |
| `tools/run_series.mjs` | 雙方都可以是 AI 或 PC（`--blue pc1 --red "node v33/agents/vision_agent.mjs"`）；每場 `match.md` 自動附傷害來源分析 |
| `tools/run_matrix.mjs` | 一次跑完「對手 × AI 藍紅方」組合，產出 `matrix-summary.md` 比較表 |

建議的實力測試（太極地圖、對手 PC1/PC2、AI 藍紅對調、每組 3 場，共 12 場、約 60 分鐘）：
```powershell
$env:AI_PROVIDER="gemini"; $env:AI_MODEL="gemini-3.5-flash"; $env:GEMINI_API_KEY="<金鑰>"
node v33/tools/run_matrix.mjs --map taiji --opponents pc1,pc2 --sides blue,red --matches 3
```

AI 對 AI（第二部分，本地）：`--red "node v33/agents/vision_agent.mjs" --blue-env AI_PROVIDER=gemini,AI_MODEL=... --red-env AI_PROVIDER=openai,AI_MODEL=...`金鑰請用環境變數 `GEMINI_API_KEY`、`OPENAI_API_KEY`、`ANTHROPIC_API_KEY`（依供應商自動讀取，優先於通用的 `AI_API_KEY`），不要寫在指令列。

## 目錄與執行相依性
`v33/` 並非獨立孤島資料夾，必須與同層的 `v3/`（核心模擬引擎、計分模組與 3D 工作室渲染器）及 `v2/vendor/`（Three.js 與 Audio/GLB 資源包）置於同一專案根目錄下執行：

```
ai-tactical-arena/
├── v2/vendor/          # Three.js、meshAssets.js、audioAssets.js
├── v3/                 # GameEngine 核心、scoring.js、renderer-v2.js、renderer3d.js
└── v33/                # V3.3 連線伺服器、大廳、防作弊過濾與回放工作室包裝
```

## 啟動伺服器

### 本機模式（預設，僅監聽 127.0.0.1）
```powershell
node v33/server.mjs
```
或雙擊 `v33/start-v33.bat`，開啟：
- 連線對戰大廳：`http://localhost:8787/`
- 3D 娛樂復盤工作室：`http://localhost:8787/v33/studio3d/`

### 區網或自訂網域連線（`HOST=0.0.0.0` / `ALLOWED_HOSTS`）
為了網路安全，伺服器預設僅綁定 `127.0.0.1`，且只允許 `localhost`、`127.0.0.1`、`::1` 與本機區網 IP 的 `Host` 標頭以防禦 DNS Rebinding。
若要開放區網對戰或掛載反向代理網域，請設定環境變數：
```powershell
$env:HOST="0.0.0.0"; $env:ALLOWED_HOSTS="arena.example.com"; node v33/server.mjs
```

## 安全性與反作弊設計（V3.1 建立，V3.2 延續）
1. **伺服器端權威迷霧過濾**：
   - 未揭露的敵方機動單位完全不下發；視野內敵方單位隱藏 `targetGrid`/`stance`/`focus`/`retreatHp`。
   - 未揭露敵方主營僅顯示 25% 區間血量；未揭露中繼點隱藏佔領進度；`eventLog` 依 `WEATHER_META` 全域天候與已揭露格座標動態過濾。
   - **對戰期間完全不對參賽雙方下發即時評分 `scores`**（避免從 `survival`/`hqDamage`/`combatElim` 細項反推敵軍與主營剩餘血量），僅在完賽後及延遲觀戰串流中顯示。
2. **依 Tick 計算的觀戰防窺屏延遲**：預設對戰中觀戰者畫面依 `engine.tick` 延遲 **15 秒**（`300 ticks`，每個 tick 僅緩衝一幀不隨事件爆量縮水），亦可設為 `30` 秒或徹底關閉觀戰。
3. **私人房間與 API 建房保護**：勾選私人房間後不上公開列表；`POST /api/rooms` 實施每 IP 每分鐘建房速率限制並簽發專屬 `hostToken`，防止未授權加入者搶當房主。
4. **一次性外部 WS AI 權杖與斷線寬限**：需先將席位設為「外部 WS AI」取得 `agentToken`（登入後立即標記已消耗，禁止同席位重複搶奪），外部 Bot 斷線時於對戰中享有 15 秒 `rejoin` 寬限期。
5. **競技房公平權限與慢速保護**：雙人或人機對戰（含人類 vs 外部 WS AI）皆鎖定為競技房，停用手動天候並限制每位玩家每局最多暫停 2 次；所有對戰中狀態推送均採 `sendJsonIfReady` 1 MB 背壓跳幀保護。

6. **（V3.2）射擊特效裁切**：迷霧中的射手開火時，彈道起點被裁到己方視野邊緣，不再暴露射手座標。
7. **（V3.2）競技房暫停時限**：每次暫停最長 60 秒（`maxPauseMs`），時間到自動恢復。
8. **（V3.2/V3.3）舊網址相容**：`/v31/*`、`/v32/*` 會以 301 轉址到 `/v33/*`。
9. **（V3.3）純視覺房間**：`visionOnly: true` 時，外部 AI 只收到己方視角 JPEG 與己方單位回執，伺服器不送任何 state JSON；迷霧中的敵方主營血量在圖上也只顯示 25% 區間。

## 執行全套自動化測試
```powershell
node --test v33/tests/v33.test.mjs v3/tests/v3.test.mjs v2/tests/studio3d.test.mjs v2/tests/studio.test.mjs v2/tests/v2.test.mjs tests/engine.test.mjs
```
