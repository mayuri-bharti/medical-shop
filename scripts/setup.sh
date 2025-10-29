#!/bin/bash

# Medical Shop Setup Script

echo "🏥 Setting up Medical Shop Application..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Create necessary directories
echo "📁 Creating directories..."
mkdir -p backend/uploads/prescriptions
mkdir -p frontend/public/uploads

# Set up environment files
echo "⚙️ Setting up environment files..."

# Backend .env
if [ ! -f backend/.env ]; then
    cp backend/env.example backend/.env
    echo "✅ Created backend/.env from template"
    echo "⚠️  Please update backend/.env with your configuration"
else
    echo "✅ backend/.env already exists"
fi

# Frontend .env
if [ ! -f frontend/.env ]; then
    cp frontend/env.example frontend/.env
    echo "✅ Created frontend/.env from template"
    echo "⚠️  Please update frontend/.env with your configuration"
else
    echo "✅ frontend/.env already exists"
fi

# Install dependencies
echo "📦 Installing dependencies..."

# Backend dependencies
if [ -f backend/package.json ]; then
    echo "Installing backend dependencies..."
    cd backend && npm install && cd ..
fi

# Frontend dependencies
if [ -f frontend/package.json ]; then
    echo "Installing frontend dependencies..."
    cd frontend && npm install && cd ..
fi

# Start development services
echo "🚀 Starting development services..."
docker-compose -f docker-compose.dev.yml up -d

echo "✅ Setup complete!"
echo ""
echo "🎉 Medical Shop is ready!"
echo ""
echo "📱 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:5000/api"
echo "🗄️ MongoDB: localhost:27017"
echo "⚡ Redis: localhost:6379"
echo ""
echo "📚 Next steps:"
echo "1. Update environment variables in backend/.env and frontend/.env"
echo "2. Run 'docker-compose up -d' to start all services"
echo "3. Visit http://localhost:3000 to access the application"
echo ""
echo "🛠️ Development commands:"
echo "- Start frontend: cd frontend && npm run dev"
echo "- Start backend: cd backend && npm run dev"
echo "- View logs: docker-compose logs -f"
echo "- Stop services: docker-compose down"




