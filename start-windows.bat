@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is not installed. Get the LTS version from https://nodejs.org then run this again. & pause & exit /b 1)
if not exist node_modules\multer\package.json (
  echo First run: installing, please wait...
  call npm install || (echo Install failed. Check your internet connection. & pause & exit /b 1)
)
echo Starting the website. Keep this window open. Close it to stop.
call npm run dev
pause
