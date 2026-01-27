@echo off
echo Starting Chill Thrive Hub Setup...

REM Check and install root dependencies
if not exist node_modules (
    echo Installing frontend dependencies...
    cmd /c "npm install"
)

REM Check and install server dependencies
if not exist "server\node_modules" (
    echo Installing backend dependencies...
    cd server
    cmd /c "npm install"
    cd ..
)

echo.
echo Starting Application...
echo The application handles both Client (8080) and Server (5001).
echo.

REM Open Browser in parallel after a delay to allow server to start
start "" /B cmd /c "timeout /t 8 >nul & start http://localhost:8080 & start http://localhost:8080/admin"

REM Start the development server (runs both client and server concurrently)
cmd /c "npm run dev"
pause
