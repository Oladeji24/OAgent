Write-Host "🚀 Launching OAgent VS Code Extension..." -ForegroundColor Green

# Check if backend is running
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/health" -UseBasicParsing -TimeoutSec 5
    Write-Host "✅ Backend server is running" -ForegroundColor Green
} catch {
    Write-Host "❌ Backend server is not running!" -ForegroundColor Red
    Write-Host "   Please start the backend first with: .\start-backend.ps1" -ForegroundColor Yellow
    exit 1
}

# Navigate to extension directory
Set-Location "vscode-extension"

# Check if compiled
if (-not (Test-Path "dist\extension.js")) {
    Write-Host "🔨 Compiling extension..." -ForegroundColor Yellow
    npm run compile
}

Write-Host "🎯 Opening VS Code for extension development..." -ForegroundColor Cyan
Write-Host "   Press F5 in VS Code to launch the extension" -ForegroundColor White
Write-Host "   In the new window, use Ctrl+Shift+P and search 'OAgent'" -ForegroundColor White

# Open VS Code in the extension directory
code .