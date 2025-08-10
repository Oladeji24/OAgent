# OAgent Quick Start Script
Write-Host "🚀 OAgent AI Code Assistant - Quick Start" -ForegroundColor Green
Write-Host "=======================================" -ForegroundColor Green
Write-Host ""

# Check if Node.js is installed
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js is not installed. Please install Node.js first." -ForegroundColor Red
    Write-Host "   Download from: https://nodejs.org/" -ForegroundColor Cyan
    exit 1
}

Write-Host ""
Write-Host "What would you like to do?" -ForegroundColor Cyan
Write-Host "1. Setup and start backend server" -ForegroundColor White
Write-Host "2. Setup VS Code extension" -ForegroundColor White
Write-Host "3. Both (recommended for first time)" -ForegroundColor White
Write-Host "4. Just start backend (if already setup)" -ForegroundColor White
Write-Host ""

$choice = Read-Host "Enter your choice (1-4)"

switch ($choice) {
    "1" {
        Write-Host "🔧 Setting up and starting backend..." -ForegroundColor Yellow
        & ".\start-backend.ps1"
    }
    "2" {
        Write-Host "🔧 Setting up VS Code extension..." -ForegroundColor Yellow
        & ".\setup-extension.ps1"
    }
    "3" {
        Write-Host "🔧 Setting up both backend and extension..." -ForegroundColor Yellow
        
        # Setup extension first
        & ".\setup-extension.ps1"
        
        Write-Host ""
        Write-Host "Press any key to continue with backend setup..." -ForegroundColor Yellow
        $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
        
        # Then start backend
        & ".\start-backend.ps1"
    }
    "4" {
        Write-Host "🚀 Starting backend server..." -ForegroundColor Yellow
        Set-Location "backend"
        npm start
    }
    default {
        Write-Host "❌ Invalid choice. Please run the script again." -ForegroundColor Red
        exit 1
    }
}