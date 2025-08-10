Write-Host "🧪 OAgent Quick Test" -ForegroundColor Green

# Check Node.js
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js not found" -ForegroundColor Red
    exit 1
}

# Check files
$files = @(
    "backend\package.json",
    "backend\src\server.ts", 
    "vscode-extension\package.json",
    "vscode-extension\src\extension.ts"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        Write-Host "✅ $file" -ForegroundColor Green
    } else {
        Write-Host "❌ Missing: $file" -ForegroundColor Red
    }
}

Write-Host "`n🚀 Ready to start! Run: .\quick-start.ps1" -ForegroundColor Cyan