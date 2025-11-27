@echo off
setlocal enabledelayedexpansion

echo 🚀 Starting Gaming Tournament Portal Development Environment...

REM Check if Docker is installed
docker --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker is not installed. Please install Docker Desktop first.
    pause
    exit /b 1
)

REM Stop existing containers
echo 🛑 Stopping existing development containers...
docker-compose -f docker-compose.dev.yml down

REM Build and start development services
echo 🔨 Building and starting development services...
docker-compose -f docker-compose.dev.yml up --build -d

REM Wait for services to be ready
echo ⏳ Waiting for services to be ready...
timeout /t 45 /nobreak >nul

REM Show running services
echo 📊 Running development services:
docker-compose -f docker-compose.dev.yml ps

echo.
echo 🎉 Development environment started!
echo.
echo 📱 Development URLs:
echo    Frontend: http://localhost:3000 (with hot reload)
echo    Backend: http://localhost:9090 (with hot reload)
echo    Backend Debug: localhost:5005
echo    Database: localhost:3306
echo.
echo 🔧 Development Commands:
echo    View logs: docker-compose -f docker-compose.dev.yml logs -f
echo    Stop: docker-compose -f docker-compose.dev.yml down
echo    Restart: docker-compose -f docker-compose.dev.yml restart
echo    Backend logs: docker-compose -f docker-compose.dev.yml logs -f backend-dev
echo    Frontend logs: docker-compose -f docker-compose.dev.yml logs -f frontend-dev
echo.
echo 👤 Admin Credentials:
echo    Username: admin
echo    Password: Admin@101
echo.

pause