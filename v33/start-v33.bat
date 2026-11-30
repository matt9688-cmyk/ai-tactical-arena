@echo off
title AI Tactical Arena V3.3 Server
cd /d "%~dp0.."
echo Starting AI Tactical Arena V3.3 Online Server...
start "" /b cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:8787/"
node v33\server.mjs
pause
