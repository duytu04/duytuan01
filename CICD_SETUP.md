# 🚀 Hướng Dẫn Cấu Hình CI/CD cho Frontend UAV Platform

## 📋 Mục Lục
- [Tổng Quan](#tổng-quan)
- [Yêu Cầu Hệ Thống](#yêu-cầu-hệ-thống)
- [Cấu Hình GitHub Actions](#cấu-hình-github-actions)
- [Cấu Hình GitLab CI/CD](#cấu-hình-gitlab-cicd)
- [Cấu Hình Jenkins](#cấu-hình-jenkins)
- [Docker Build & Deploy](#docker-build--deploy)
- [Biến Môi Trường](#biến-môi-trường)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Tổng Quan

Hệ thống CI/CD cho frontend UAV Platform bao gồm:

- ✅ **Lint & Code Quality Check**: ESLint, TypeScript
- ✅ **Build Application**: Vite build optimization
- ✅ **Docker Image Creation**: Multi-stage build với Nginx
- ✅ **Automated Deployment**: Staging & Production
- ✅ **Health Checks**: Container monitoring

### Pipeline Flow

```
┌─────────┐    ┌──────┐    ┌───────┐    ┌────────┐    ┌────────┐
│  Push   │───▶│ Lint │───▶│ Build │───▶│ Docker │───▶│ Deploy │
└─────────┘    └──────┘    └───────┘    └────────┘    └────────┘
```

---

## 🔧 Yêu Cầu Hệ Thống

### Local Development
- Node.js >= 20.x
- npm >= 10.x
- Docker >= 24.x
- docker-compose >= 2.x

### Server Requirements
- Ubuntu 20.04+ hoặc tương đương
- Docker Engine
- Nginx (nếu không dùng Docker)
- SSH access với key authentication

---

## 🐙 Cấu Hình GitHub Actions

### 1. Cấu Trúc File

```
.github/
└── workflows/
    └── ci-cd.yml
```

File `.github/workflows/ci-cd.yml` đã được tạo sẵn với các jobs:
- `lint`: Kiểm tra code quality
- `build`: Build application
- `docker-build`: Tạo Docker image
- `deploy-staging`: Deploy lên staging
- `deploy-production`: Deploy lên production

### 2. Cấu Hình Secrets

Vào **Settings** > **Secrets and variables** > **Actions** và thêm:

#### Required Secrets:
```bash
# API Configuration
VITE_API_URL=https://api.uav-platform.com

# Staging Server
STAGING_HOST=staging.uav-platform.com
STAGING_USERNAME=deploy
STAGING_SSH_KEY=<your-private-ssh-key>

# Production Server
PRODUCTION_HOST=uav-platform.com
PRODUCTION_USERNAME=deploy
PRODUCTION_SSH_KEY=<your-private-ssh-key>
```

### 3. Tạo SSH Key cho Deployment

```bash
# Trên máy local
ssh-keygen -t ed25519 -C "github-actions-deploy" -f ~/.ssh/github_actions

# Copy public key lên server
ssh-copy-id -i ~/.ssh/github_actions.pub deploy@staging.uav-platform.com
ssh-copy-id -i ~/.ssh/github_actions.pub deploy@uav-platform.com

# Copy private key content vào GitHub Secrets
cat ~/.ssh/github_actions
```

### 4. Workflow Triggers

Pipeline tự động chạy khi:
- ✅ Push lên branch `main` → Deploy to Production
- ✅ Push lên branch `develop` → Deploy to Staging
- ✅ Tạo Pull Request → Run tests và build
- ✅ Manual trigger (workflow_dispatch)

---

## 🦊 Cấu Hình GitLab CI/CD

### 1. File Configuration

File `.gitlab-ci.yml` đã được tạo với pipeline:
- `install`: Install dependencies
- `lint`: Code quality checks
- `build`: Build application
- `docker`: Build & push Docker image
- `deploy:staging`: Deploy to staging
- `deploy:production`: Deploy to production (manual)

### 2. Cấu Hình Variables

Vào **Settings** > **CI/CD** > **Variables** và thêm:

```bash
# Docker Registry
CI_REGISTRY=registry.gitlab.com
CI_REGISTRY_USER=${CI_REGISTRY_USER}
CI_REGISTRY_PASSWORD=${CI_REGISTRY_PASSWORD}

# API Configuration
VITE_API_URL=https://api.uav-platform.com

# Staging
STAGING_HOST=staging.uav-platform.com
STAGING_USERNAME=deploy
STAGING_SSH_KEY=<private-ssh-key>

# Production
PRODUCTION_HOST=uav-platform.com
PRODUCTION_USERNAME=deploy
PRODUCTION_SSH_KEY=<private-ssh-key>
```

### 3. GitLab Runner Setup

```bash
# Install GitLab Runner trên server
curl -L https://packages.gitlab.com/install/repositories/runner/gitlab-runner/script.deb.sh | sudo bash
sudo apt-get install gitlab-runner

# Register runner
sudo gitlab-runner register \
  --url https://gitlab.com/ \
  --registration-token YOUR_TOKEN \
  --executor docker \
  --description "uav-frontend-runner" \
  --docker-image "node:20-alpine"
```

### 4. Protected Branches & Environments

```bash
# Settings > Repository > Protected Branches
main     → Maintainers only
develop  → Developers + Maintainers

# Settings > CI/CD > Environments
production → Deploy: Manual, Protected
staging    → Deploy: Automatic, Protected
```

---

## 🔨 Cấu Hình Jenkins

### 1. Cài đặt Jenkins Plugins

```
- Git Plugin
- Docker Plugin
- NodeJS Plugin
- SSH Agent Plugin
- Pipeline Plugin
```

### 2. Tạo Jenkinsfile

```groovy
pipeline {
    agent any
    
    tools {
        nodejs 'NodeJS-20'
    }
    
    environment {
        VITE_API_URL = credentials('vite-api-url')
        DOCKER_REGISTRY = 'registry.example.com'
    }
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        
        stage('Install') {
            steps {
                dir('VHR-UAV/uav') {
                    sh 'npm ci'
                }
            }
        }
        
        stage('Lint') {
            steps {
                dir('VHR-UAV/uav') {
                    sh 'npm run lint'
                    sh 'npx tsc --noEmit'
                }
            }
        }
        
        stage('Build') {
            steps {
                dir('VHR-UAV/uav') {
                    sh 'npm run build'
                }
            }
        }
        
        stage('Docker Build') {
            steps {
                dir('VHR-UAV/uav') {
                    script {
                        docker.build("${DOCKER_REGISTRY}/uav-frontend:${env.BUILD_NUMBER}")
                        docker.build("${DOCKER_REGISTRY}/uav-frontend:latest")
                    }
                }
            }
        }
        
        stage('Deploy') {
            when {
                branch 'main'
            }
            steps {
                sshagent(['production-ssh-key']) {
                    sh '''
                        ssh deploy@uav-platform.com '
                            cd /opt/uav-platform/frontend &&
                            docker-compose pull &&
                            docker-compose up -d
                        '
                    '''
                }
            }
        }
    }
    
    post {
        success {
            echo 'Build succeeded!'
        }
        failure {
            echo 'Build failed!'
        }
    }
}
```

### 3. Cấu Hình Credentials

```
Manage Jenkins > Manage Credentials > Add Credentials:
- Kind: Secret text
  ID: vite-api-url
  Secret: https://api.uav-platform.com

- Kind: SSH Username with private key
  ID: production-ssh-key
  Username: deploy
  Private Key: <your-private-key>
```

---

## 🐳 Docker Build & Deploy

### 1. Build Local

```bash
# Build với default settings
./build-docker.ps1

# Build với custom tag
./build-docker.ps1 -Tag "v1.0.0"

# Build và push lên registry
./build-docker.ps1 -Tag "v1.0.0" -Registry "registry.example.com" -Push

# Build without cache
./build-docker.ps1 -NoBuildCache
```

### 2. Deploy với Docker Compose

```bash
# Development
docker-compose up -d

# Production với environment file
docker-compose --env-file .env.production up -d

# View logs
docker-compose logs -f frontend

# Stop và remove
docker-compose down
```

### 3. Manual Docker Commands

```bash
# Build image
docker build -t uav-frontend:latest \
  --build-arg VITE_API_URL=http://localhost:8080 \
  --build-arg VITE_APP_NAME="UAV Platform" \
  --build-arg VITE_APP_VERSION=1.0.0 \
  .

# Run container
docker run -d \
  --name uav-frontend \
  -p 3000:80 \
  --restart unless-stopped \
  uav-frontend:latest

# Check health
docker inspect --format='{{.State.Health.Status}}' uav-frontend

# View logs
docker logs -f uav-frontend
```

### 4. Server Setup

```bash
# Tạo thư mục project trên server
ssh deploy@uav-platform.com
sudo mkdir -p /opt/uav-platform/frontend
sudo chown deploy:deploy /opt/uav-platform/frontend
cd /opt/uav-platform/frontend

# Copy docker-compose.yml và .env
scp docker-compose.yml deploy@uav-platform.com:/opt/uav-platform/frontend/
scp .env.production deploy@uav-platform.com:/opt/uav-platform/frontend/.env

# Tạo network
docker network create uav-network

# Start services
docker-compose up -d
```

---

## 🔐 Biến Môi Trường

### Development (.env)

```bash
VITE_API_URL=http://localhost:8080
VITE_APP_NAME=UAV Platform Dev
VITE_APP_VERSION=1.0.0
VITE_APP_ENVIRONMENT=development
```

### Staging (.env.staging)

```bash
VITE_API_URL=https://api-staging.uav-platform.com
VITE_APP_NAME=UAV Platform Staging
VITE_APP_VERSION=1.0.0
VITE_APP_ENVIRONMENT=staging
```

### Production (.env.production)

```bash
VITE_API_URL=https://api.uav-platform.com
VITE_APP_NAME=UAV Platform
VITE_APP_VERSION=1.0.0
VITE_APP_ENVIRONMENT=production
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_ERROR_TRACKING=true
```

---

## 🔍 Health Checks

### 1. Container Health

```bash
# Check container status
docker ps --filter name=uav-frontend

# Check health status
curl http://localhost:3000/health

# Expected response
HTTP/1.1 200 OK
healthy
```

### 2. Application Health

```bash
# Homepage
curl -I http://localhost:3000/

# API connectivity (through proxy)
curl http://localhost:3000/api/health
```

### 3. Nginx Status

```bash
# Enter container
docker exec -it uav-frontend sh

# Check nginx config
nginx -t

# View access logs
tail -f /var/log/nginx/access.log

# View error logs
tail -f /var/log/nginx/error.log
```

---

## 🚨 Troubleshooting

### Pipeline Fails at Build Stage

**Problem**: `npm run build` fails

**Solution**:
```bash
# Clear node_modules và rebuild
rm -rf node_modules package-lock.json
npm install
npm run build

# Check TypeScript errors
npx tsc --noEmit
```

### Docker Build Fails

**Problem**: Build context too large

**Solution**:
```bash
# Check .dockerignore
cat .dockerignore

# Should exclude:
node_modules
dist
.git
*.log
```

### Container Won't Start

**Problem**: Port already in use

**Solution**:
```bash
# Find process using port 3000
lsof -i :3000  # macOS/Linux
netstat -ano | findstr :3000  # Windows

# Stop the process or change port in docker-compose.yml
ports:
  - "3001:80"  # Use different port
```

### Deployment SSH Fails

**Problem**: Permission denied (publickey)

**Solution**:
```bash
# Verify SSH key on server
cat ~/.ssh/authorized_keys

# Test SSH connection
ssh -i ~/.ssh/github_actions deploy@uav-platform.com

# Check file permissions
chmod 700 ~/.ssh
chmod 600 ~/.ssh/authorized_keys
```

### API Proxy Not Working

**Problem**: 502 Bad Gateway on /api

**Solution**:
```nginx
# Check nginx.conf proxy settings
location /api {
    proxy_pass http://api-gateway:8080;  # Correct hostname
    
    # Add debugging
    proxy_intercept_errors on;
    error_log /var/log/nginx/proxy_error.log debug;
}

# Verify API gateway is reachable
docker exec uav-frontend ping api-gateway
```

---

## 📊 Monitoring & Logs

### View Container Logs

```bash
# Real-time logs
docker logs -f uav-frontend

# Last 100 lines
docker logs --tail 100 uav-frontend

# With timestamps
docker logs -t uav-frontend
```

### Nginx Access Logs

```bash
# Inside container
docker exec uav-frontend tail -f /var/log/nginx/access.log

# Copy logs to host
docker cp uav-frontend:/var/log/nginx/access.log ./access.log
```

### Performance Metrics

```bash
# Container stats
docker stats uav-frontend

# Detailed inspect
docker inspect uav-frontend | grep -A 10 State
```

---

## 📚 Tài Liệu Tham Khảo

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [GitLab CI/CD Documentation](https://docs.gitlab.com/ee/ci/)
- [Docker Multi-stage Builds](https://docs.docker.com/build/building/multi-stage/)
- [Nginx Configuration](https://nginx.org/en/docs/)
- [Vite Build Configuration](https://vitejs.dev/guide/build.html)

---

## 📞 Hỗ Trợ

Nếu gặp vấn đề, hãy:
1. Kiểm tra logs: `docker logs uav-frontend`
2. Verify environment variables: `docker exec uav-frontend env`
3. Test health endpoint: `curl http://localhost:3000/health`
4. Review pipeline logs trong GitHub Actions/GitLab CI

---

**Version**: 1.0.0  
**Last Updated**: 2026-02-02  
**Maintained by**: UAV Platform Team
