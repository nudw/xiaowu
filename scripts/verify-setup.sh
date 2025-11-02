#!/bin/bash

# Verify CI and deployment setup
echo "🔍 Verifying CI and deployment setup..."
echo "========================================"

# Check required files exist
echo "📁 Checking required files..."
required_files=(
  "package.json"
  "next.config.js"
  "tsconfig.json"
  "contentlayer.config.ts"
  ".eslintrc.json"
  "tailwind.config.ts"
  "postcss.config.js"
  "vercel.json"
  ".github/workflows/ci.yml"
  ".github/workflows/deploy.yml"
  "README.md"
  "DEPLOYMENT.md"
  ".gitignore"
)

missing_files=()
for file in "${required_files[@]}"; do
  if [ ! -f "$file" ]; then
    missing_files+=("$file")
  fi
done

if [ ${#missing_files[@]} -eq 0 ]; then
  echo "✅ All required files present"
else
  echo "❌ Missing files:"
  for file in "${missing_files[@]}"; do
    echo "   - $file"
  done
fi

# Check package.json scripts
echo "📜 Checking package.json scripts..."
required_scripts=("dev" "build" "start" "lint" "type-check")
missing_scripts=()

for script in "${required_scripts[@]}"; do
  if ! npm run | grep -q "$script"; then
    missing_scripts+=("$script")
  fi
done

if [ ${#missing_scripts[@]} -eq 0 ]; then
  echo "✅ All required scripts present"
else
  echo "❌ Missing scripts:"
  for script in "${missing_scripts[@]}"; do
    echo "   - $script"
  done
fi

# Test CI commands
echo "🧪 Testing CI commands..."
echo "Running 'npm ci'..."
if npm ci > /dev/null 2>&1; then
  echo "✅ npm ci successful"
else
  echo "❌ npm ci failed"
fi

echo "Running 'npm run lint'..."
if npm run lint > /dev/null 2>&1; then
  echo "✅ npm run lint successful"
else
  echo "❌ npm run lint failed"
fi

echo "Running 'npm run type-check'..."
if npm run type-check > /dev/null 2>&1; then
  echo "✅ npm run type-check successful"
else
  echo "❌ npm run type-check failed"
fi

echo "Running 'npm run build'..."
if npm run build > /dev/null 2>&1; then
  echo "✅ npm run build successful"
else
  echo "❌ npm run build failed"
fi

# Check Contentlayer
echo "📄 Checking Contentlayer..."
if [ -d ".contentlayer" ] && [ -f ".contentlayer/generated.json" ]; then
  echo "✅ Contentlayer generated files present"
else
  echo "❌ Contentlayer files not found"
fi

echo "========================================"
echo "🎉 Setup verification complete!"
echo ""
echo "📋 Next steps:"
echo "1. Push changes to GitHub to trigger CI"
echo "2. Connect repository to Vercel"
echo "3. Configure environment variables in Vercel"
echo "4. Test deployment with a pull request"
echo ""
echo "📚 See DEPLOYMENT.md for detailed instructions"