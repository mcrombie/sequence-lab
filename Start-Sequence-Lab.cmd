@echo off
setlocal
cd /d "%~dp0"
if not exist "node_modules\vite\bin\vite.js" (
  echo Installing Sequence Lab dependencies...
  call npm ci
  if errorlevel 1 (
    echo Installation failed. Check that Node.js 24 and npm are installed.
    pause
    exit /b 1
  )
)
echo Starting Sequence Lab. Keep this window open while learning.
call npm run dev -- --open
pause
