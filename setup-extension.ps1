# OAgent VS Code Extension Setup Script
Write-Host "🔧 Setting up OAgent VS Code Extension..." -ForegroundColor Green

# Check if Node.js is installed
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js is not installed. Please install Node.js first." -ForegroundColor Red
    exit 1
}

# Navigate to extension directory
Set-Location "vscode-extension"

# Install dependencies
Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

# Compile the extension
Write-Host "🔨 Compiling TypeScript..." -ForegroundColor Yellow
npm run compile
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Compilation failed" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Extension setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next steps:" -ForegroundColor Cyan
Write-Host "1. Open this folder in VS Code" -ForegroundColor White
Write-Host "2. Press F5 to launch the extension in development mode" -ForegroundColor White
Write-Host "3. In the new VS Code window, use Ctrl+Shift+P and search for 'OAgent'" -ForegroundColor White
Write-Host "4. Make sure the backend server is running first!" -ForegroundColor Yellow