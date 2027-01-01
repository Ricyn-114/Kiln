@echo off
setlocal
cd /d "%~dp0"
title Kiln
where node.exe >nul 2>&1
if errorlevel 1 (
  echo Node.js 24 is recommended to run Kiln.
  pause
  exit /b 1
)
set "KILN_URL=http://127.0.0.1:5276/"
node -e "fetch('http://127.0.0.1:5276/r/ai-index.json',{signal:AbortSignal.timeout(2000),redirect:'error'}).then(r=>r.json()).then(x=>process.exit(x.name==='Kiln Design System' ? 0 : 1)).catch(()=>process.exit(1))"
if not errorlevel 1 (
  if /i "%~1"=="--check" (
    echo Kiln is running at %KILN_URL%
    exit /b 0
  )
  start "" "%KILN_URL%"
  exit /b 0
)
if /i "%~1"=="--check" exit /b 1
if not exist "node_modules\vite\bin\vite.js" (
  echo Install the project dependencies with pnpm install first.
  pause
  exit /b 1
)
echo Open %KILN_URL% and keep this window open while using the library.
node ".\node_modules\vite\bin\vite.js" --host 127.0.0.1 --port 5276 --strictPort --open
if errorlevel 1 (
  echo Kiln could not start. Check whether another app is using port 5276.
  pause
  exit /b 1
)
