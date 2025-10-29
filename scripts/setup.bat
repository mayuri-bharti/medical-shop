@echo off
echo 🏥 Setting up Medical Shop Application...

REM Check if Docker is installed
docker --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker is not installed. Please install Docker first.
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

REM Create necessary directories
echo 📁 Creating directories...
if not exist "backend\uploads\prescriptions" mkdir backend\uploads\prescriptions
if not exist "frontend\public\uploads" mkdir frontend\public\uploads

REM Set up environment files
echo ⚙️ Setting up environment files...

REM Backend .env
if not exist "backend\.env" (
    copy "backend\env.example" "backend\.env"
    echo ✅ Created backend\.env from template
    echo ⚠️  Please update backend\.env with your configuration
) else (
    echo ✅ backend\.env already exists
)

REM Frontend .env
if not exist "frontend\.env" (
    copy "frontend\env.example" "frontend\.env"
    echo ✅ Created frontend\.env from template
    echo ⚠️  Please update frontend\.env with your configuration
) else (
    echo ✅ frontend\.env already exists
)

REM Install dependencies
echo 📦 Installing dependencies...

REM Backend dependencies
if exist "backend\package.json" (
    echo Installing backend dependencies...
    cd backend
    npm install
    cd ..
)

REM Frontend dependencies
if exist "frontend\package.json" (
    echo Installing frontend dependencies...
    cd frontend
    npm install
    cd ..
)

REM Start development services
echo 🚀 Starting development services...
docker-compose -f docker-compose.dev.yml up -d

echo ✅ Setup complete!
echo.
echo 🎉 Medical Shop is ready!
echo.
echo 📱 Frontend: http://localhost:3000
echo 🔧 Backend API: http://localhost:5000/api
echo 🗄️ MongoDB: localhost:27017
echo ⚡ Redis: localhost:6379
echo.
echo 📚 Next steps:
echo 1. Update environment variables in backend\.env and frontend\.env
echo 2. Run 'docker-compose up -d' to start all services
echo 3. Visit http://localhost:3000 to access the application
echo.
echo 🛠️ Development commands:
echo - Start frontend: cd frontend && npm run dev
echo - Start backend: cd backend && npm run dev
echo - View logs: docker-compose logs -f
echo - Stop services: docker-compose down

pause




