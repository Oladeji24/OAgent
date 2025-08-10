Write-Host "📊 OAgent Status Check" -ForegroundColor Green
Write-Host "=====================" -ForegroundColor Green

# Check backend server
Write-Host "`n🖥️  Backend Server:" -ForegroundColor Cyan
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/health" -UseBasicParsing -TimeoutSec 5
    $healthData = $response.Content | ConvertFrom-Json
    Write-Host "   ✅ Status: $($healthData.status)" -ForegroundColor Green
    Write-Host "   🕐 Uptime: $($healthData.timestamp)" -ForegroundColor White
    Write-Host "   📍 URL: http://localhost:3000" -ForegroundColor White
} catch {
    Write-Host "   ❌ Backend server is not running" -ForegroundColor Red
    Write-Host "   💡 Start with: .\start-backend.ps1" -ForegroundColor Yellow
}

# Check models endpoint
Write-Host "`n🤖 AI Models:" -ForegroundColor Cyan
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/api/models" -UseBasicParsing -TimeoutSec 5
    $modelsData = $response.Content | ConvertFrom-Json
    Write-Host "   ✅ Available models: $($modelsData.models.Count)" -ForegroundColor Green
    foreach ($model in $modelsData.models) {
        Write-Host "      - $model" -ForegroundColor White
    }
    if ($modelsData.mockMode) {
        Write-Host "   ⚠️  Running in MOCK mode (no OpenAI API key)" -ForegroundColor Yellow
    } else {
        Write-Host "   🔑 OpenAI API configured" -ForegroundColor Green
    }
} catch {
    Write-Host "   ❌ Cannot reach models endpoint" -ForegroundColor Red
}

# Check extension compilation
Write-Host "`n🔧 VS Code Extension:" -ForegroundColor Cyan
if (Test-Path "vscode-extension\dist\extension.js") {
    Write-Host "   ✅ Extension compiled successfully" -ForegroundColor Green
} else {
    Write-Host "   ❌ Extension not compiled" -ForegroundColor Red
    Write-Host "   💡 Run: cd vscode-extension; npm run compile" -ForegroundColor Yellow
}

# Check dependencies
Write-Host "`n📦 Dependencies:" -ForegroundColor Cyan
if (Test-Path "backend\node_modules") {
    Write-Host "   ✅ Backend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "   ❌ Backend dependencies missing" -ForegroundColor Red
}

if (Test-Path "vscode-extension\node_modules") {
    Write-Host "   ✅ Extension dependencies installed" -ForegroundColor Green
} else {
    Write-Host "   ❌ Extension dependencies missing" -ForegroundColor Red
}

Write-Host "`n🎯 Quick Actions:" -ForegroundColor Cyan
Write-Host "   🚀 Start backend: .\start-backend.ps1" -ForegroundColor White
Write-Host "   🔧 Launch VS Code: .\launch-vscode.ps1" -ForegroundColor White
Write-Host "   📚 View docs: Get-Content README.md" -ForegroundColor White