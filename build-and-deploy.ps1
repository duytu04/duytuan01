# ============================================
# Frontend Manual Build & Deploy
# Step 1: Build locally (npm run build)
# Step 2: Commit dist/
# Step 3: Push to GitLab → Auto deploy
# ============================================

param(
    [Parameter(Mandatory=$false)]
    [string]$Message = "feat: update frontend"
)

Write-Host "`n🚀 UAV Platform - Manual Build & Deploy`n" -ForegroundColor Cyan

$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptPath

# ============================================
# Step 1: Clean old build
# ============================================
Write-Host "🧹 Cleaning old build..." -ForegroundColor Yellow
if (Test-Path "dist") {
    Remove-Item -Recurse -Force dist
    Write-Host "   ✅ Removed old dist/ folder" -ForegroundColor Green
}
Write-Host ""

# ============================================
# Step 2: Install dependencies (if needed)
# ============================================
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ npm install failed!" -ForegroundColor Red
        exit 1
    }
    Write-Host "   ✅ Dependencies installed" -ForegroundColor Green
    Write-Host ""
}

# ============================================
# Step 3: Build React app
# ============================================
Write-Host "🔨 Building React app..." -ForegroundColor Yellow
Write-Host "   Command: npm run build" -ForegroundColor Gray
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "`n❌ Build failed!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Common issues:" -ForegroundColor Yellow
    Write-Host "  1. TypeScript errors - run: npm run dev to see errors" -ForegroundColor Gray
    Write-Host "  2. ESLint errors - run: npm run lint" -ForegroundColor Gray
    Write-Host "  3. Missing dependencies - run: npm install" -ForegroundColor Gray
    exit 1
}

Write-Host "   ✅ Build successful!" -ForegroundColor Green
Write-Host ""

# ============================================
# Step 4: Verify dist/ folder
# ============================================
Write-Host "🔍 Verifying build output..." -ForegroundColor Yellow

if (-not (Test-Path "dist")) {
    Write-Host "   ❌ dist/ folder not found after build!" -ForegroundColor Red
    exit 1
}

$distFiles = Get-ChildItem -Path "dist" -Recurse | Measure-Object
Write-Host "   ✅ dist/ folder created" -ForegroundColor Green
Write-Host "   📊 Total files: $($distFiles.Count)" -ForegroundColor Gray

# Check key files
$hasIndex = Test-Path "dist/index.html"
$hasAssets = Test-Path "dist/assets"

if (-not $hasIndex) {
    Write-Host "   ⚠️  index.html not found in dist/" -ForegroundColor Yellow
}

if (-not $hasAssets) {
    Write-Host "   ⚠️  assets/ folder not found in dist/" -ForegroundColor Yellow
}

if ($hasIndex -and $hasAssets) {
    Write-Host "   ✅ All required files present" -ForegroundColor Green
}

Write-Host ""

# Show dist/ size
$distSize = (Get-ChildItem -Path "dist" -Recurse | Measure-Object -Property Length -Sum).Sum
$distSizeMB = [math]::Round($distSize / 1MB, 2)
Write-Host "   📦 Build size: $distSizeMB MB" -ForegroundColor Cyan
Write-Host ""

# ============================================
# Step 5: Git add dist/
# ============================================
Write-Host "📝 Adding dist/ to Git..." -ForegroundColor Yellow
git add dist/
git add .gitignore .gitlab-ci.yml Dockerfile

Write-Host "   Modified files:" -ForegroundColor Gray
git status --short
Write-Host ""

# ============================================
# Step 6: Commit
# ============================================
Write-Host "💾 Committing changes..." -ForegroundColor Yellow
Write-Host "   Message: $Message" -ForegroundColor Gray

git commit -m "$Message"

if ($LASTEXITCODE -ne 0) {
    Write-Host "   ⚠️  No changes to commit or commit failed" -ForegroundColor Yellow
    $continue = Read-Host "Continue to push anyway? (y/N)"
    if ($continue -ne 'y' -and $continue -ne 'Y') {
        Write-Host "`n❌ Deployment cancelled" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "   ✅ Changes committed" -ForegroundColor Green
}

Write-Host ""

# ============================================
# Step 7: Push to GitLab
# ============================================
$push = Read-Host "Push to GitLab and trigger deployment? (y/N)"
if ($push -ne 'y' -and $push -ne 'Y') {
    Write-Host "`n⚠️  Deployment cancelled" -ForegroundColor Yellow
    Write-Host "To deploy later, run: git push origin main" -ForegroundColor Gray
    exit 0
}

Write-Host "`n🚀 Pushing to GitLab..." -ForegroundColor Green
git push origin main

if ($LASTEXITCODE -ne 0) {
    Write-Host "`n❌ Push failed!" -ForegroundColor Red
    exit 1
}

# ============================================
# Success!
# ============================================
Write-Host "`n✅ Successfully pushed to GitLab!`n" -ForegroundColor Green

Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host "🎉 DEPLOYMENT STARTED!" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""
Write-Host "📋 GitLab CI/CD will now:" -ForegroundColor White
Write-Host "   1. 🐳 Build Docker image (using your pre-built dist/)" -ForegroundColor Gray
Write-Host "   2. 📤 Push to GitLab Container Registry" -ForegroundColor Gray
Write-Host "   3. 🚀 Deploy to server 192.168.2.10" -ForegroundColor Gray
Write-Host "   4. 🔄 Restart frontend container" -ForegroundColor Gray
Write-Host ""
Write-Host "⏱️  Estimated time: ~1-2 minutes" -ForegroundColor Yellow
Write-Host ""
Write-Host "🔗 View pipeline:" -ForegroundColor White
Write-Host "   https://gitlab.com/duytu178204/uav/-/pipelines" -ForegroundColor Blue
Write-Host ""
Write-Host "🌐 After deployment:" -ForegroundColor White
Write-Host "   http://192.168.2.10:80" -ForegroundColor Blue
Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan

# Ask to open browser
Write-Host ""
$openBrowser = Read-Host "Open GitLab pipeline in browser? (y/N)"
if ($openBrowser -eq 'y' -or $openBrowser -eq 'Y') {
    Start-Process "https://gitlab.com/duytu178204/uav/-/pipelines"
}

Write-Host "`n✅ Done! Wait ~1-2 minutes and check your website.`n" -ForegroundColor Green
