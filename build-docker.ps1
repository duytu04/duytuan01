#!/usr/bin/env pwsh

# UAV Platform Frontend - Docker Build Script
# Version: 1.0.0

param(
    [string]$Tag = "latest",
    [string]$Registry = "",
    [switch]$Push = $false,
    [switch]$NoBuildCache = $false
)

# Color output functions
function Write-Success { Write-Host $args -ForegroundColor Green }
function Write-Info { Write-Host $args -ForegroundColor Cyan }
function Write-Error { Write-Host $args -ForegroundColor Red }

# Constants
$IMAGE_NAME = "uav-platform-frontend"
$FULL_IMAGE_NAME = if ($Registry) { "$Registry/$IMAGE_NAME" } else { $IMAGE_NAME }

Write-Info "========================================="
Write-Info "  UAV Platform Frontend - Docker Build  "
Write-Info "========================================="
Write-Info ""

# Load .env.production if exists
if (Test-Path ".env.production") {
    Write-Info "Loading environment variables from .env.production..."
    Get-Content .env.production | ForEach-Object {
        if ($_ -match '^([^#][^=]+)=(.*)$') {
            $key = $matches[1].Trim()
            $value = $matches[2].Trim()
            [Environment]::SetEnvironmentVariable($key, $value, "Process")
            Write-Info "  Loaded: $key"
        }
    }
}

# Build arguments
$BUILD_ARGS = @(
    "--build-arg", "VITE_API_URL=$env:VITE_API_URL",
    "--build-arg", "VITE_APP_NAME=$env:VITE_APP_NAME",
    "--build-arg", "VITE_APP_VERSION=$env:VITE_APP_VERSION"
)

if ($NoBuildCache) {
    $BUILD_ARGS += "--no-cache"
}

# Build Docker image
Write-Info ""
Write-Info "Building Docker image: ${FULL_IMAGE_NAME}:${Tag}..."
docker build `
    -t "${FULL_IMAGE_NAME}:${Tag}" `
    -t "${FULL_IMAGE_NAME}:latest" `
    @BUILD_ARGS `
    .

if ($LASTEXITCODE -ne 0) {
    Write-Error "❌ Docker build failed!"
    exit 1
}

Write-Success "✅ Docker image built successfully!"

# Show image info
Write-Info ""
Write-Info "Image information:"
docker images $FULL_IMAGE_NAME --format "table {{.Repository}}\t{{.Tag}}\t{{.Size}}\t{{.CreatedAt}}"

# Push to registry if requested
if ($Push) {
    if (-not $Registry) {
        Write-Error "❌ Registry not specified. Use -Registry parameter."
        exit 1
    }
    
    Write-Info ""
    Write-Info "Pushing image to registry..."
    
    docker push "${FULL_IMAGE_NAME}:${Tag}"
    if ($LASTEXITCODE -ne 0) {
        Write-Error "❌ Failed to push ${FULL_IMAGE_NAME}:${Tag}"
        exit 1
    }
    
    docker push "${FULL_IMAGE_NAME}:latest"
    if ($LASTEXITCODE -ne 0) {
        Write-Error "❌ Failed to push ${FULL_IMAGE_NAME}:latest"
        exit 1
    }
    
    Write-Success "✅ Images pushed successfully!"
}

Write-Info ""
Write-Success "========================================="
Write-Success "  Build completed successfully!  "
Write-Success "========================================="
Write-Info ""
Write-Info "To run the container:"
Write-Info "  docker-compose up -d"
Write-Info ""
Write-Info "Or manually:"
Write-Info "  docker run -d -p 3000:80 --name uav-frontend ${FULL_IMAGE_NAME}:${Tag}"
