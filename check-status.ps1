Write-Host "OAgent Status Check" -ForegroundColor Green

Write-Host "`nBackend Server:" -ForegroundColor Cyan
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/health" -UseBasicParsing -TimeoutSec 3
    Write-Host "Running on port 3000" -ForegroundColor Green
}
catch {
    Write-Host "Not running - Start with: .\start-backend.ps1" -ForegroundColor Red
}

Write-Host "`nExtension:" -ForegroundColor Cyan
if (Test-Path "vscode-extension\dist\extension.js") {
    Write-Host "Compiled and ready - Launch with: .\launch-vscode.ps1" -ForegroundColor Green
} else {
    Write-Host "Not compiled" -ForegroundColor Red
}

Write-Host "`nYour OAgent is ready!" -ForegroundColor Green