@echo off
title Car Rental - Stop All Servers
color 0C

echo.
echo ========================================
echo    CAR RENTAL - STOP ALL SERVERS
echo ========================================
echo.

echo Stopping all Node.js processes...
echo.

REM Kill all node processes (this will stop both backend and frontend)
taskkill /F /IM node.exe >nul 2>&1

if errorlevel 1 (
    echo [INFO] No running servers found.
) else (
    echo [SUCCESS] All servers stopped successfully!
)

echo.
echo ========================================
echo  SERVERS STOPPED
echo ========================================
echo.
echo All Car Rental servers have been stopped.
echo.
echo To start again, run: start_app.bat
echo.
echo ========================================
echo.
pause
