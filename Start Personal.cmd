@echo off
title Personal suite (port 8780)
rem Starts the one Personal server: /planner/ /resume/ /invoices/ /splitter/ /app-inventory/ /home-inventory/ on http://127.0.0.1:8780. Close the window to stop it.
rem Argument: the page folder to open once the server answers, or /noopen.
cd /d "%~dp0"
set "PAGE=%~1"
if "%PAGE%"=="" set "PAGE=planner"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Install Node.js 26 or newer from https://nodejs.org and start this file again.
  pause
  exit /b 1
)
if /i not "%PAGE%"=="/noopen" start "" /b node "%~dp0..\..\shared\node\open-when-up.mjs" http://127.0.0.1:8780/%PAGE%/
node server.mjs
if errorlevel 1 pause
