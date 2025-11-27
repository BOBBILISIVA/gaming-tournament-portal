@echo off
echo Starting Gaming Tournament Portal...

echo.
echo Starting MySQL service...
net start mysql80

echo.
echo Starting Backend (Spring Boot)...
cd backend
start "Backend Server" cmd /k "mvn spring-boot:run"

echo.
echo Waiting for backend to start...
timeout /t 10

echo.
echo Starting Frontend (React + Vite)...
cd ..\frontend
start "Frontend Server" cmd /k "npm run dev"

echo.
echo Both servers are starting...
echo Backend: http://localhost:9090
echo Frontend: http://localhost:3000
echo.
pause