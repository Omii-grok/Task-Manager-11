@echo off
echo Starting Backend Server...
start cmd /k "cd server && npm run dev"
timeout /t 5
echo Starting Frontend Client...
start cmd /k "cd client && npm run dev"
echo.
echo Application is starting...
echo Once compiled, open http://localhost:3000 in your browser.
pause
