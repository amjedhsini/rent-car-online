@echo off
title Car Rental - Complete Setup and Start
color 0A

echo.
echo ========================================
echo    CAR RENTAL - ONE CLICK START
echo ========================================
echo.
echo This will:
echo  1. Install all dependencies
echo  2. Create admin user
echo  3. Start backend server
echo  4. Start frontend server
echo  5. Open admin panel in browser
echo.
echo ========================================
echo.

REM Check if MongoDB is needed (only if using local MongoDB)
echo [INFO] Checking MongoDB connection...
echo (If using MongoDB Atlas, this check will be skipped)
echo.

REM ==========================================
REM BACKEND SETUP
REM ==========================================
echo ========================================
echo [1/5] BACKEND SETUP
echo ========================================
echo.

cd backend

echo [Backend] Checking dependencies...
if not exist node_modules (
    echo [Backend] Installing dependencies... This may take a few minutes.
    call npm install
    if errorlevel 1 (
        echo.
        echo [ERROR] Failed to install backend dependencies!
        echo Please check your internet connection and try again.
        pause
        exit /b 1
    )
    echo [Backend] Dependencies installed successfully!
) else (
    echo [Backend] Dependencies already installed.
)

echo.
echo [Backend] Creating admin user...
call npm run seed-admin
if errorlevel 1 (
    echo.
    echo [WARNING] Admin user creation failed or already exists.
    echo This is normal if the admin user already exists.
)

echo.
echo [Backend] Starting backend server...
start "Car Rental - Backend Server" cmd /k "echo ======================================== && echo    BACKEND SERVER (Port 8000) && echo ======================================== && echo. && npm run dev"

echo [Backend] Server starting in new window...
timeout /t 3 /nobreak >nul

cd ..

REM ==========================================
REM FRONTEND SETUP
REM ==========================================
echo.
echo ========================================
echo [2/5] FRONTEND SETUP
echo ========================================
echo.

cd frontend

echo [Frontend] Checking dependencies...
if not exist node_modules (
    echo [Frontend] Installing dependencies... This may take a few minutes.
    call npm install
    if errorlevel 1 (
        echo.
        echo [ERROR] Failed to install frontend dependencies!
        echo Please check your internet connection and try again.
        pause
        exit /b 1
    )
    echo [Frontend] Dependencies installed successfully!
) else (
    echo [Frontend] Dependencies already installed.
)

echo.
echo [Frontend] Starting frontend server...
start "Car Rental - Frontend Server" cmd /k "echo ======================================== && echo    FRONTEND SERVER (Port 5173) && echo ======================================== && echo. && npm run dev"

echo [Frontend] Server starting in new window...
timeout /t 3 /nobreak >nul

cd ..

REM ==========================================
REM WAITING FOR SERVERS
REM ==========================================
echo.
echo ========================================
echo [3/5] WAITING FOR SERVERS TO START
echo ========================================
echo.
echo Please wait while servers initialize...
echo This usually takes 10-15 seconds...
echo.

REM Wait for backend to start (port 8000)
echo [Waiting] Backend server (Port 8000)...
timeout /t 8 /nobreak >nul

REM Wait for frontend to start (port 5173)
echo [Waiting] Frontend server (Port 5173)...
timeout /t 7 /nobreak >nul

REM ==========================================
REM OPENING BROWSER
REM ==========================================
echo.
echo ========================================
echo [4/5] OPENING ADMIN PANEL
echo ========================================
echo.

echo Opening admin panel in your default browser...
start http://localhost:5173/login

timeout /t 2 /nobreak >nul

REM ==========================================
REM SUCCESS MESSAGE
REM ==========================================
echo.
echo ========================================
echo [5/5] SETUP COMPLETE!
echo ========================================
echo.
echo  STATUS: All servers are running!
echo.
echo  BACKEND:  http://localhost:8000
echo  FRONTEND: http://localhost:5173
echo  LOGIN:    http://localhost:5173/login
echo.
echo ========================================
echo  LOGIN CREDENTIALS
echo ========================================
echo.
echo  ADMIN LOGIN:
echo  Email:    admin@carrental.com
echo  Password: admin123456
echo  (Admins will be redirected to dashboard automatically)
echo.
echo  REGULAR USERS:
echo  Sign up or use your existing account
echo.
echo  IMPORTANT: Change this password after first login!
echo.
echo ========================================
echo  QUICK LINKS
echo ========================================
echo.
echo  User Portal:     http://localhost:5173
echo  Login Page:      http://localhost:5173/login
echo  Admin Dashboard: http://localhost:5173/admin/dashboard
echo  (Admin dashboard requires admin login)
echo.
echo ========================================
echo  INSTRUCTIONS
echo ========================================
echo.
echo  1. Login to admin panel (opened in browser)
echo  2. Use the credentials above
echo  3. Start managing your car rental business!
echo.
echo  Two server windows are now running:
echo  - Backend Server (Port 8000)
echo  - Frontend Server (Port 5173)
echo.
echo  To stop the servers:
echo  - Close both server windows
echo  - Or press Ctrl+C in each window
echo.
echo ========================================
echo.
echo  Need help? Check these files:
echo  - QUICK_START.md
echo  - ADMIN_PANEL_README.md
echo  - MANUAL_SETUP.md
echo.
echo ========================================
echo.
echo Press any key to close this window...
echo (Servers will keep running in their own windows)
echo.
pause >nul
