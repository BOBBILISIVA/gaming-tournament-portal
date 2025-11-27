@echo off
echo ====================================
echo   Gaming Tournament Portal Deployment
echo ====================================
echo.

echo [1/4] Building backend...
cd backend
call mvn clean package -DskipTests
if %errorlevel% neq 0 (
    echo ERROR: Backend build failed!
    pause
    exit /b 1
)
cd ..

echo [2/4] Building frontend...
cd frontend
call npm install
call npm run build
if %errorlevel% neq 0 (
    echo ERROR: Frontend build failed!
    pause
    exit /b 1
)
cd ..

echo [3/4] Starting backend server...
start "Backend Server" cmd /k "cd backend && java -jar target/tournament-portal-1.0.0.jar --server.port=9090"

timeout /t 10 /nobreak > nul

echo [4/4] Starting frontend server...
start "Frontend Server" cmd /k "cd frontend && npm run preview -- --port 3000"

echo.
echo ====================================
echo   Deployment Complete!
echo ====================================
echo.
echo Backend API: http://localhost:9090
echo Frontend:    http://localhost:3000
echo.
echo Admin Login:
echo Username: admin
echo Password: Admin@101
echo.
echo Press any key to exit...
pause > nul