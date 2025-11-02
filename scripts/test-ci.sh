#!/bin/bash

# Test CI script - simulates the GitHub Actions workflow locally
echo "🧪 Testing CI workflow locally..."
echo "=================================="

# Clean install dependencies
echo "📦 Installing dependencies..."
npm ci

# Run linter
echo "🔍 Running linter..."
npm run lint

# Run type check
echo "📋 Running type check..."
npm run type-check

# Build application
echo "🏗️ Building application..."
npm run build

echo "✅ All CI checks passed!"
echo "=================================="
echo "Ready for deployment to Vercel!"