#!/bin/bash

echo "🚀 Starting E-Commerce Demo Setup"
echo "=================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if MongoDB is running
if ! pgrep mongod > /dev/null; then
    echo "⚠️  MongoDB doesn't appear to be running. Please start MongoDB first."
    echo "   On macOS: brew services start mongodb/brew/mongodb-community"
    echo "   On Ubuntu: sudo systemctl start mongod"
    echo "   Or use a cloud MongoDB instance and update the .env file"
fi

echo "📦 Installing backend dependencies..."
cd backend
npm install

echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install

echo "🌱 Seeding demo data..."
cd ../backend
npm run seed

echo ""
echo "🎉 Demo setup complete!"
echo ""
echo "🚀 To start the demo:"
echo "1. Terminal 1 - Backend: cd backend && npm run dev"
echo "2. Terminal 2 - Frontend: cd frontend && npm start"
echo ""
echo "📱 Demo URLs:"
echo "Frontend: http://localhost:3000"
echo "Backend API: http://localhost:5000"
echo ""
echo "👤 Demo Login:"
echo "Email: demo@example.com"
echo "Password: demo123"
echo ""
echo "💳 Demo Payment: Works without real Stripe keys!"
echo ""