#!/bin/bash

echo "🚀 MarketPulse AI - Starting Development Server"
echo "==============================================="
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    pnpm install
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "⚙️  Setting up environment variables..."
    cp .env.local .env
    echo "✅ Created .env file. Please update with your actual keys!"
fi

echo ""
echo "🎉 Starting development server..."
echo "📍 Open http://localhost:3000 in your browser"
echo ""
echo "Demo Account:"
echo "  Email: demo@marketpulse.ai"
echo "  Password: demo123"
echo ""

pnpm dev
