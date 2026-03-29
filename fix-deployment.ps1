# ============================================
# Quick Fix - Rebuild & Deploy Frontend
# ============================================

Write-Host "`n🔧 FIXING FRONTEND DEPLOYMENT`n" -ForegroundColor Cyan

$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptPath

# Step 1: Show current status
Write-Host "📊 Current Status:" -ForegroundColor Yellow
Write-Host "  - Dockerfile: Multi-stage build (Node + Nginx)" -ForegroundColor Gray
Write-Host "  - Will build React app inside Docker" -ForegroundColor Gray
Write-Host ""

# Step 2: Git commit the fixed Dockerfile
Write-Host "📝 Committing fixed Dockerfile..." -ForegroundColor Green
git add Dockerfile
git status --short

$hasChanges = git diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
    git commit -m "fix: update Dockerfile to multi-stage build for proper React app build"
    Write-Host "✅ Dockerfile committed" -ForegroundColor Green
} else {
    Write-Host "⚠️  No changes to commit (Dockerfile may already be updated)" -ForegroundColor Yellow
}

Write-Host ""

# Step 3: Ask to push
$push = Read-Host "Push to GitLab and trigger CI/CD? (y/N)"
if ($push -eq 'y' -or $push -eq 'Y') {
    Write-Host "`n🚀 Pushing to GitLab..." -ForegroundColor Green
    git push origin main
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "`n✅ Pushed successfully!" -ForegroundColor Green
        Write-Host ""
        Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
        Write-Host "🎉 CI/CD PIPELINE STARTED!" -ForegroundColor Cyan
        Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "Pipeline will:" -ForegroundColor White
        Write-Host "  1. ⚙️  Install npm dependencies" -ForegroundColor Gray
        Write-Host "  2. 🔨 Build React app (npm run build)" -ForegroundColor Gray
        Write-Host "  3. 🐳 Build Docker image (multi-stage)" -ForegroundColor Gray
        Write-Host "  4. 📤 Push to GitLab Registry" -ForegroundColor Gray
        Write-Host "  5. 🚀 Deploy to server 192.168.2.10" -ForegroundColor Gray
        Write-Host "  6. 🔄 Restart frontend container" -ForegroundColor Gray
        Write-Host ""
        Write-Host "⏱️  Estimated time: 3-5 minutes" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "🔗 View pipeline: https://gitlab.com/duytu178204/uav/-/pipelines" -ForegroundColor Blue
        Write-Host ""
    } else {
        Write-Host "`n❌ Push failed!" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "`n⚠️  Skipped push. To deploy later, run:" -ForegroundColor Yellow
    Write-Host "     git push origin main" -ForegroundColor Gray
}

Write-Host ""

# Step 4: Provide manual fix option
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host "📋 ALTERNATIVE: Manual Fix on Server" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""
Write-Host "If CI/CD takes too long, you can manually rebuild on server:" -ForegroundColor White
Write-Host ""
Write-Host "1. SSH to server:" -ForegroundColor Yellow
Write-Host "   ssh duytu@192.168.2.10" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Go to deploy directory:" -ForegroundColor Yellow
Write-Host "   cd /home/duytu/infra" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Pull latest code:" -ForegroundColor Yellow
Write-Host "   git pull origin main" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Rebuild frontend:" -ForegroundColor Yellow
Write-Host "   docker compose build --no-cache frontend" -ForegroundColor Gray
Write-Host ""
Write-Host "5. Restart container:" -ForegroundColor Yellow
Write-Host "   docker compose up -d frontend" -ForegroundColor Gray
Write-Host ""
Write-Host "6. Check status:" -ForegroundColor Yellow
Write-Host "   docker compose ps frontend" -ForegroundColor Gray
Write-Host "   docker compose logs --tail=50 frontend" -ForegroundColor Gray
Write-Host ""
Write-Host "7. Test:" -ForegroundColor Yellow
Write-Host "   curl http://localhost:80" -ForegroundColor Gray
Write-Host ""

# Step 5: Browser cache warning
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host "⚠️  IMPORTANT: CLEAR BROWSER CACHE!" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""
Write-Host "After deployment, clear browser cache:" -ForegroundColor White
Write-Host "  - Chrome/Edge: Ctrl + Shift + Delete" -ForegroundColor Gray
Write-Host "  - Or: Hard Refresh with Ctrl + Shift + R" -ForegroundColor Gray
Write-Host "  - Or: Open in Incognito/Private mode" -ForegroundColor Gray
Write-Host ""

Write-Host "✅ Done! Your frontend should update soon." -ForegroundColor Green
Write-Host ""
