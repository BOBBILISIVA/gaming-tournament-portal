@echo off
setlocal enabledelayedexpansion

echo 🚀 Starting Gaming Tournament Portal Production Deployment...

REM Check if Docker is installed
docker --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker is not installed. Please install Docker Desktop first.
    pause
    exit /b 1
)

REM Check if Docker Compose is installed
docker-compose --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker Compose is not installed. Please install Docker Compose first.
    pause
    exit /b 1
)

REM Load environment variables
if exist .env (
    echo 📝 Loading environment variables from .env file...
    for /f "usebackq tokens=*" %%i in (`.env`) do (
        set %%i
    )
) else (
    echo ⚠️  No .env file found. Using default values.
)

REM Stop existing containers
echo 🛑 Stopping existing containers...
docker-compose -f docker-compose.prod.yml down

REM Ask about removing old images
set /p remove_images="🗑️  Do you want to remove old images? (y/N): "
if /i "%remove_images%"=="y" (
    echo 🗑️  Removing old images...
    docker-compose -f docker-compose.prod.yml down --rmi all
)

REM Build and start services
echo 🔨 Building and starting services...
docker-compose -f docker-compose.prod.yml up --build -d

REM Wait for services to be ready
echo ⏳ Waiting for services to be ready...
timeout /t 30 /nobreak >nul

REM Check service health
echo 🏥 Checking service health...
docker-compose -f docker-compose.prod.yml ps

echo.
echo 🎉 Deployment completed!
echo.
echo 📱 Application URLs:
echo    Frontend: http://localhost
echo    API: http://localhost/api
echo    Database: localhost:3306
echo.
echo 🔧 Management Commands:
echo    View logs: docker-compose -f docker-compose.prod.yml logs -f
echo    Stop: docker-compose -f docker-compose.prod.yml down
echo    Restart: docker-compose -f docker-compose.prod.yml restart
echo.
echo 👤 Admin Credentials:
echo    Username: admin
echo    Password: Admin@101
echo.

pause