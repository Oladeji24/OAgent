Write-Host "Launching OAgent VS Code Extension..." -ForegroundColor Green

# Check backend
try {
    Invoke-WebRequest -Uri "http://localhost:3000/health" -UseBasicParsing -TimeoutSec 3 | Out-Null
    Write-Host "Backend is running" -ForegroundColor Green
} catch {
    Write-Host "Backend not running! Start it first with: .\start-backend.ps1" -ForegroundColor Red
    exit 1
}

# Open VS Code in extension directory
Set-Location "vscode-extension"
Write-Host "Opening VS Code..." -ForegroundColor Cyan
Write-Host "Press F5 to launch the extension in development mode" -ForegroundColor Yellow

code .