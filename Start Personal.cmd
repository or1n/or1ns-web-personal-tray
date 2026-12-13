@echo off
title Personal suite (port 8780)
rem Starts the one Personal server: /planner/ /resume/ /invoices/ /splitter/ /app-inventory/ on http://localhost:8780. Close the window to stop it.
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Install Node.js 26 or newer from https://nodejs.org and start this file again.
  pause
  exit /b 1
)
if /i not "%~1"=="/noopen" start "" http://localhost:8780/planner/
node server.mjs
