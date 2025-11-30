# GitHub'a Deploy Script
Write-Host "🚀 GitHub'a yükleme başlatılıyor..." -ForegroundColor Green

# Git init (eğer yoksa)
if (-not (Test-Path .git)) {
    Write-Host "📦 Git repository başlatılıyor..." -ForegroundColor Yellow
    git init
}

# Tüm dosyaları ekle
Write-Host "📝 Dosyalar ekleniyor..." -ForegroundColor Yellow
git add .

# Commit
Write-Host "💾 Commit yapılıyor..." -ForegroundColor Yellow
git commit -m "Initial commit - App Review Analyzer with AI Analysis"

# Branch'i main yap
Write-Host "🌿 Branch ayarlanıyor..." -ForegroundColor Yellow
git branch -M main

Write-Host ""
Write-Host "✅ Hazır! Şimdi şu komutu çalıştırın:" -ForegroundColor Green
Write-Host "git remote add origin https://github.com/KULLANICI_ADINIZ/ps-comment-analyser.git" -ForegroundColor Cyan
Write-Host "git push -u origin main" -ForegroundColor Cyan
Write-Host ""
Write-Host "Not: KULLANICI_ADINIZ yerine GitHub kullanıcı adınızı yazın!" -ForegroundColor Yellow

