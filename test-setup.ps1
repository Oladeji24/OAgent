# OAgent Setup Test Script
Write-Host "🧪 Testing OAgent Setup..." -ForegroundColor Green
Write-Host "=========================" -ForegroundColor Green

$allGood = $true

# Test 1: Check Node.js
Write-Host "`n1. Checking Node.js installation..." -ForegroundColor Cyan
try {
    $nodeVersion = node --version
    Write-Host "   ✅ Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "   ❌ Node.js not found" -ForegroundColor Red
    $allGood = $false
}

# Test 2: Check project structure
Write-Host "`n2. Checking project structure..." -ForegroundColor Cyan
$requiredPaths = @(
    "backend\package.json",
    "backend\src\server.ts",
    "vscode-extension\package.json",
    "vscode-extension\src\extension.ts"
)

foreach ($path in $requiredPaths) {
    if (Test-Path $path) {
        Write-Host "   ✅ Found: $path" -ForegroundColor Green
    } else {
        Write-Host "   ❌ Missing: $path" -ForegroundColor Red
        $allGood = $false
    }
}

# Test 3: Check backend dependencies
Write-Host "`n3. Checking backend dependencies..." -ForegroundColor Cyan
if (Test-Path "backend\node_modules") {
    Write-Host "   ✅ Backend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "   ⚠️  Backend dependencies not installed (run: cd backend && npm install)" -ForegroundColor Yellow
}

# Test 4: Check extension dependencies
Write-Host "`n4. Checking extension dependencies..." -ForegroundColor Cyan
if (Test-Path "vscode-extension\node_modules") {
    Write-Host "   ✅ Extension dependencies installed" -ForegroundColor Green
} else {
    Write-Host "   ⚠️  Extension dependencies not installed (run: cd vscode-extension && npm install)" -ForegroundColor Yellow
}

# Test 5: Check environment file
Write-Host "`n5. Checking environment configuration..." -ForegroundColor Cyan
if (Test-Path "backend\.env") {
    Write-Host "   ✅ Environment file exists" -ForegroundColor Green
    $envContent = Get-Content "backend\.env" -Raw
    if ($envContent -match "OPENAI_API_KEY=sk-") {
        Write-Host "   ✅ OpenAI API key configured" -ForegroundColor Green
    } else {
        Write-Host "   ⚠️  OpenAI API key not configured (will run in mock mode)" -ForegroundColor Yellow
    }
} else {
    Write-Host "   ⚠️  Environment file missing (will be created on first run)" -ForegroundColor Yellow
}

# Test 6: Try to compile TypeScript
Write-Host "`n6. Testing TypeScript compilation..." -ForegroundColor Cyan
try {
    Set-Location "backend"
    $buildResult = npm run build 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "   ✅ Backend TypeScript compilation successful" -ForegroundColor Green
    } else {
        Write-Host "   ❌ Backend compilation failed" -ForegroundColor Red
        $allGood = $false
    }
    Set-Location ".."
} catch {
    Write-Host "   ❌ Backend compilation test failed" -ForegroundColor Red
    $allGood = $false
}

try {
    Set-Location "vscode-extension"
    $compileResult = npm run compile 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "   ✅ Extension TypeScript compilation successful" -ForegroundColor Green
    } else {
        Write-Host "   ❌ Extension compilation failed" -ForegroundColor Red
        $allGood = $false
    }
    Set-Location ".."
} catch {
    Write-Host "   ❌ Extension compilation test failed" -ForegroundColor Red
    $allGood = $false
}

# Summary
Write-Host "`n" -NoNewline
Write-Host "🎯 Test Summary" -ForegroundColor Cyan
Write-Host "===============" -ForegroundColor Cyan

if ($allGood) {
    Write-Host "✅ All critical tests passed! Your OAgent setup is ready." -ForegroundColor Green
    Write-Host "`n🚀 Next steps:" -ForegroundColor Yellow
    Write-Host "   1. Run: .\quick-start.ps1" -ForegroundColor White
    Write-Host "   2. Choose option 3 (Both) for first-time setup" -ForegroundColor White
    Write-Host "   3. Follow the prompts to start your AI assistant" -ForegroundColor White
} else {
    Write-Host "❌ Some tests failed. Please check the errors above." -ForegroundColor Red
    Write-Host "`n🔧 Common fixes:" -ForegroundColor Yellow
    Write-Host "   - Install Node.js from https://nodejs.org/" -ForegroundColor White
    Write-Host "   - Run: cd backend; npm install" -ForegroundColor White
    Write-Host "   - Run: cd vscode-extension; npm install" -ForegroundColor White
}

Write-Host "`n📚 For help, check README.md or PROJECT_OVERVIEW.md" -ForegroundColor Cyan