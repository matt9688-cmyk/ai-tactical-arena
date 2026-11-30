# 發布步驟（維護者用）

| 步驟 | 指令／動作 |
|---|---|
| 1. 組裝 | `node tools/assemble_release.mjs --project <含 v2、v3 的專案資料夾> --drive <雲端硬碟上的 AI視覺戰術沙盤競技場> --out <新的空資料夾>`（先加 `--dry-run` 預覽） |
| 2. 檢查 | 看最後的「發布前檢查」；有 ⚠️ 就逐條確認。可再跑 `node tools/scan_release.mjs <輸出資料夾>` |
| 3. 測試 | 在輸出資料夾：`cd v33 && npm install && cd ..`，`node --test v33/tests/v33.test.mjs`（31 項）、`node --test V3.3.2_BOT/tests/bot.test.mjs`（11 項） |
| 4. 看回放 | `node v33/server.mjs` → `http://localhost:8787/v33/studio3d/`，確認純視覺與模式 C（`C-` 開頭）都能播放 |
| 5. 建 repo | GitHub 建立新 repo（建議先設 **Private**，確認無誤再改 Public） |
| 6. 推送 | 在輸出資料夾：`git init`、`git add .`、`git commit -m "AI Tactical Arena V3.3.4 + BOT r1.1"`、`git branch -M main`、`git remote add origin <repo 網址>`、`git push -u origin main`（或用 GitHub Desktop） |
| 7. 版本 | GitHub → Releases → 建立 `v3.3.4`（附 ZIP）；README 填入影片連結 |
| 8. 公開 | Settings → Change visibility → Public |
