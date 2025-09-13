@echo off
echo 🚀 Starting E-Commerce Demo Setup
echo ==================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

echo 📦 Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install backend dependencies
    cd ..
    pause
    exit /b 1
)

echo.
echo 📦 Installing frontend dependencies...
cd ../frontend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install frontend dependencies
    cd ..
    pause
    exit /b 1
)

echo.
echo 🌱 Seeding demo data...
cd ../backend
call npm run seed
if %errorlevel% neq 0 (
    echo ❌ Failed to seed demo data
    cd ..
    pause
    exit /b 1
)

echo.
echo 🎉 Demo setup complete!
echo.
echo 🚀 To start the demo:
echo 1. Terminal 1 - Backend: cd backend ^&^& npm run dev
echo 2. Terminal 2 - Frontend: cd frontend ^&^& npm start
echo.
echo 📱 Demo URLs:
echo Frontend: http://localhost:3000
echo Backend API: http://localhost:5000
echo.
echo 👤 Demo Login:
echo Email: demo@example.com
echo Password: demo123
echo.
echo 💳 Demo Payment: Works without real Stripe keys!
echo.
pause