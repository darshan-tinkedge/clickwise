@echo off
title CLICKWISE - Cyber Safety Simulator
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Please install the LTS version from https://nodejs.org and run this file again.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing CLICKWISE for the first time ^(needs internet^)...
  call npm install || (pause & exit /b 1)
)
if not exist dist\index.html (
  echo Building CLICKWISE...
  call npm run build || (pause & exit /b 1)
)
echo Starting CLICKWISE at http://127.0.0.1:4173  -  keep this window open.
call npm run preview
pause
