# 🔧 FIX: "Welcome to nginx!" - Không Thấy Giao Diện Mới

**Vấn đề**: CI/CD chạy xong nhưng vẫn thấy trang nginx default  
**Nguyên nhân**: Dockerfile cũ không build React app đúng cách  
**Giải pháp**: ✅ ĐÃ SỬA!

---

## 🎯 NGUYÊN NHÂN

### **Dockerfile cũ** (SAI):
```dockerfile
FROM nginx:alpine
COPY dist /usr/share/nginx/html  # ❌ Chỉ copy dist/ có sẵn
```

**Vấn đề**: 
- Dockerfile chỉ copy folder `dist/` có sẵn
- Nhưng `dist/` không tồn tại trong repo
- CI/CD build riêng nhưng không copy vào Docker

### **Dockerfile mới** (ĐÚNG):
```dockerfile
# Stage 1: Build React app
FROM node:20-alpine AS builder
COPY . .
RUN npm ci
RUN npm run build  # ✅ Build TRONG Docker

# Stage 2: Nginx serve
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html  # ✅ Copy từ stage 1
```

**Giải pháp**:
- Multi-stage build
- Build React app BÊN TRONG Docker
- Không cần `dist/` có sẵn

---

## ✅ ĐÃ SỬA - CẦN LÀM GÌ TIẾP?

### **Option 1: Chạy Script Tự Động** (Khuyến nghị)

```powershell
cd c:\Users\Public\duytuan\uav-platform\VHR-UAV\uav
.\fix-deployment.ps1
```

Script sẽ:
1. ✅ Commit Dockerfile mới
2. ✅ Push lên GitLab
3. ✅ Trigger CI/CD tự động
4. ✅ Hướng dẫn kiểm tra

---

### **Option 2: Manual Git Commands**

```bash
cd c:\Users\Public\duytuan\uav-platform\VHR-UAV\uav

# Commit Dockerfile mới
git add Dockerfile
git commit -m "fix: update Dockerfile to multi-stage build"

# Push (CI/CD tự động chạy)
git push origin main
```

**Đợi 3-5 phút** → CI/CD sẽ rebuild với Dockerfile mới

---

### **Option 3: Fix Trực Tiếp Trên Server** (Nhanh nhất)

Nếu cần kết quả NGAY LẬP TỨC:

```bash
# 1. SSH to server
ssh duytu@192.168.2.10

# 2. Go to deploy path
cd /home/duytu/infra

# 3. Pull latest code (Dockerfile mới)
git pull origin main

# 4. Stop frontend container
docker compose down frontend

# 5. Rebuild with new Dockerfile (no cache)
docker compose build --no-cache frontend

# 6. Start container
docker compose up -d frontend

# 7. Check logs
docker compose logs -f frontend
```

**Thời gian**: ~2-3 phút (build on server)

---

## 🔍 KIỂM TRA SAU KHI FIX

### 1. **Xem Docker logs:**
```bash
ssh duytu@192.168.2.10
cd /home/duytu/infra
docker compose logs --tail=100 frontend
```

**Bạn SẼ THẤY**:
```
frontend  | /docker-entrypoint.sh: Configuration complete; ready for start up
frontend  | 2026/02/07 08:00:00 [notice] 1#1: start worker processes
```

### 2. **Test với curl:**
```bash
curl http://192.168.2.10:80
```

**Bạn SẼ THẤY** HTML của React app (không phải nginx default):
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>UAV Platform</title>
    <script type="module" crossorigin src="/assets/index-xxx.js"></script>
    <link rel="stylesheet" crossorigin href="/assets/index-xxx.css">
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
```

### 3. **Test trong Browser:**

```
http://192.168.2.10:80
```

**⚠️ QUAN TRỌNG**: Clear browser cache!
- **Hard Refresh**: `Ctrl + Shift + R` (Windows)
- **Incognito Mode**: `Ctrl + Shift + N`
- **Clear Cache**: `Ctrl + Shift + Delete`

**Bạn SẼ THẤY**:
- 🌈 Animated gradient background (purple/pink)
- 💎 Glassmorphism card
- **"Hello Tú 👋"** with animations
- ⏰ Live clock
- 📅 Date display

---

## 🐛 NẾU VẪN THẤY NGINX DEFAULT

### **Check 1: Docker image có đúng không?**
```bash
ssh duytu@192.168.2.10
docker compose images frontend
```

Xem `TAG` - phải là latest hoặc SHA mới nhất

### **Check 2: Container có restart không?**
```bash
docker compose ps frontend
```

Xem `STATUS` - phải là `Up X minutes` (không phải Up nhiều giờ)

### **Check 3: Xem bên trong container:**
```bash
# Exec into container
docker compose exec frontend ls -la /usr/share/nginx/html/

# Bạn SẼ THẤY:
# index.html
# assets/
# vite.svg
# (KHÔNG thấy 50x.html default của nginx)
```

### **Check 4: Kiểm tra nginx config:**
```bash
docker compose exec frontend cat /etc/nginx/conf.d/default.conf
```

Phải thấy custom config (không phải default)

---

## 🚨 COMMON ISSUES

### **Issue 1: Browser Cache**

**Triệu chứng**: Vẫn thấy trang cũ

**Fix**:
```
1. Hard refresh: Ctrl + Shift + R
2. Clear cache: Ctrl + Shift + Delete
3. Incognito mode: Ctrl + Shift + N
4. Different browser
```

### **Issue 2: Docker Image Không Update**

**Triệu chứng**: Container restart nhưng vẫn code cũ

**Fix**:
```bash
ssh duytu@192.168.2.10
cd /home/duytu/infra

# Force pull latest image
docker compose pull frontend

# Stop and remove
docker compose down frontend

# Rebuild from scratch
docker compose build --no-cache frontend

# Start fresh
docker compose up -d frontend
```

### **Issue 3: Build Failed**

**Triệu chứng**: CI/CD hoặc Docker build failed

**Check logs**:
```bash
# CI/CD logs
https://gitlab.com/duytu178204/uav/-/pipelines

# Server build logs
docker compose logs frontend
```

**Common errors**:
- `npm ERR!` → Check package.json
- `TypeScript error` → Fix TS errors first
- `COPY failed` → Check file paths in Dockerfile

---

## 📋 VERIFICATION CHECKLIST

Sau khi fix, verify:

- [ ] ✅ Dockerfile updated to multi-stage build
- [ ] ✅ Code pushed to GitLab
- [ ] ✅ CI/CD pipeline success
- [ ] ✅ Container restarted on server
- [ ] ✅ Browser cache cleared
- [ ] ✅ Website shows "Hello Tú"
- [ ] ✅ Gradient background animating
- [ ] ✅ Live clock updating
- [ ] ✅ No console errors

---

## 🚀 QUICK FIX COMMANDS

### **Nhanh nhất - Server rebuild:**
```bash
ssh duytu@192.168.2.10 "cd /home/duytu/infra && git pull && docker compose build --no-cache frontend && docker compose up -d frontend"
```

### **Push code mới:**
```bash
cd c:\Users\Public\duytuan\uav-platform\VHR-UAV\uav
git add .
git commit -m "fix: multi-stage Dockerfile"
git push origin main
```

### **Clear browser cache:**
```
Ctrl + Shift + R (Hard refresh)
Ctrl + Shift + N (Incognito)
```

---

## 📞 STILL NOT WORKING?

### **Debug steps:**

1. **Check GitLab pipeline logs**
   - https://gitlab.com/duytu178204/uav/-/pipelines
   - Look for errors in build/docker/deploy stages

2. **Check server logs**
   ```bash
   ssh duytu@192.168.2.10
   cd /home/duytu/infra
   docker compose logs --tail=200 frontend
   ```

3. **Verify files in container**
   ```bash
   docker compose exec frontend sh
   ls -la /usr/share/nginx/html/
   cat /usr/share/nginx/html/index.html
   ```

4. **Check nginx config**
   ```bash
   docker compose exec frontend nginx -t
   ```

5. **Test connection**
   ```bash
   curl -v http://192.168.2.10:80
   ```

---

## ✅ SUMMARY

**NGUYÊN NHÂN**: Dockerfile cũ không build React app

**ĐÃ SỬA**: 
- ✅ Updated Dockerfile to multi-stage build
- ✅ Now builds React app inside Docker
- ✅ No longer needs pre-built dist/

**HÀNH ĐỘNG TIẾP THEO**:
```bash
# Quick fix
.\fix-deployment.ps1

# Or manual
git push origin main

# Or server rebuild
ssh duytu@192.168.2.10 "cd /home/duytu/infra && docker compose build --no-cache frontend && docker compose up -d frontend"

# Then clear browser cache!
```

**SAU 3-5 PHÚT**: Bạn sẽ thấy "Hello Tú" 🎉

---

**Created**: 2026-02-07  
**Status**: ✅ Fixed  
**Next**: Run fix-deployment.ps1 hoặc push code
