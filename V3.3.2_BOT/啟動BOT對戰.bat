@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"
title V3.3.2_BOT 模式C 同步回合

where node >nul 2>nul
if errorlevel 1 (
  echo [錯誤] 找不到 Node.js，請先安裝 https://nodejs.org （22 版以上）
  pause
  exit /b 1
)

echo ============================================
echo  V3.3.2_BOT  文字戰報＋同步回合（模式 C）
echo ============================================
echo  1. 自我測試（不連網，約 1 分鐘）
echo  2. 試跑 1 場：mock 對 PC2（不連網）
echo  3. Claude Haiku 5.5（medium）挑戰 PC1/PC2 共 12 場
echo  4. Gemini（自填模型 ID，思考 medium）挑戰 PC1/PC2 共 12 場
echo  5. AI 對 AI：Claude Haiku 5.5（藍）vs Gemini，藍紅對調各 3 場
echo  6. 桌面 AI 親自下場（external）對 PC2，1 場
echo ============================================
set /p CHOICE=請輸入選項數字：

if "%CHOICE%"=="1" node --test tests/bot.test.mjs & goto END
if "%CHOICE%"=="2" node tools/run_bot_series.mjs --matches 1 --blue ai --red pc2 --blue-env "AI_PROVIDER=mock,AGENT_NAME=mock-text" --out records\smoke-mock & goto END

if "%CHOICE%"=="3" (
  if not defined ANTHROPIC_API_KEY ( echo [錯誤] 未設定 ANTHROPIC_API_KEY，請先執行 setx ANTHROPIC_API_KEY "金鑰" 後重開視窗 & goto END )
  node tools/run_bot_matrix.mjs --env "AI_PROVIDER=anthropic,AI_MODEL=claude-haiku-5-5,AI_EFFORT=medium,AGENT_NAME=claude-haiku-5-5" --out records\matrix-haiku55-medium
  goto END
)

if "%CHOICE%"=="4" (
  if not defined GEMINI_API_KEY ( echo [錯誤] 未設定 GEMINI_API_KEY，請先執行 setx GEMINI_API_KEY "金鑰" 後重開視窗 & goto END )
  set /p GMODEL=請輸入 Gemini API 模型 ID（以 AI Studio 顯示為準）：
  goto GEMINI
)

if "%CHOICE%"=="5" (
  if not defined ANTHROPIC_API_KEY ( echo [錯誤] 未設定 ANTHROPIC_API_KEY & goto END )
  if not defined GEMINI_API_KEY ( echo [錯誤] 未設定 GEMINI_API_KEY & goto END )
  set /p GMODEL=請輸入 Gemini API 模型 ID：
  goto AIVAI
)

if "%CHOICE%"=="6" (
  echo 戰報會寫到 records\external-desktop\match-01\external\ ，請讓桌面 AI 讀 .report.md 並寫入對應的 .cmd.json
  node tools/run_bot_series.mjs --matches 1 --blue external --red pc2 --blue-env "AGENT_NAME=desktop-ai" --external-timeout 900 --out records\external-desktop
  goto END
)
echo 無效的選項
goto END

:GEMINI
node tools/run_bot_matrix.mjs --env "AI_PROVIDER=gemini,AI_MODEL=%GMODEL%,AI_THINKING_LEVEL=medium,AGENT_NAME=%GMODEL%-medium" --out records\matrix-%GMODEL%-medium
goto END

:AIVAI
node tools/run_bot_series.mjs --matches 3 --blue ai --red ai --blue-env "AI_PROVIDER=anthropic,AI_MODEL=claude-haiku-5-5,AI_EFFORT=medium,AGENT_NAME=claude-haiku-5-5" --red-env "AI_PROVIDER=gemini,AI_MODEL=%GMODEL%,AI_THINKING_LEVEL=medium,AGENT_NAME=%GMODEL%-medium" --out records\aivai-haiku-blue
node tools/run_bot_series.mjs --matches 3 --blue ai --red ai --blue-env "AI_PROVIDER=gemini,AI_MODEL=%GMODEL%,AI_THINKING_LEVEL=medium,AGENT_NAME=%GMODEL%-medium" --red-env "AI_PROVIDER=anthropic,AI_MODEL=claude-haiku-5-5,AI_EFFORT=medium,AGENT_NAME=claude-haiku-5-5" --out records\aivai-haiku-red
goto END

:END
echo.
echo 完成。紀錄在 records 資料夾（會自動同步到雲端硬碟）。
pause
