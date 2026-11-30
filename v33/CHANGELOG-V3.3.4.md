# CHANGELOG V3.3.4（2026-11-30，公開發布版）

| 項目 | 內容 |
|---|---|
| 基準版本 | V3.3.3 |
| 差異檔 | `V3.3.3-to-V3.3.4.patch` |
| 測試 | `node --test v33/tests/v33.test.mjs` 31/31 通過 |

| # | 檔案 | 變更 | 原因 |
|---|---|---|---|
| 1 | `roomManager.js` | 預設**不再自動刪除**舊回放（原本超過 100 場就刪檔）；需要上限時設環境變數 `MAX_RETAINED_REPLAYS` | 研究用回放不應被自動刪除 |
| 2 | `roomManager.js` | 回放清單上限 30 → 500（環境變數 `MAX_LISTED_REPLAYS` 可調） | 原本超過 30 場的回放在 3D 工作室看不到 |
| 3 | `package.json` | version 3.3.4 | — |
| 4 | `tests/v33.test.mjs` | V333-3 的費用上限從 0.05 改成 1 | 較快的電腦在同樣時間內呼叫次數較多，上限設得太嚴 |

模式 C 的回放可用 `V3.3.2_BOT/tools/import_to_studio.mjs` 匯入 `v33/replays/`，在 3D 工作室播放。
