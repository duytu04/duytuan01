# 📋 HƯỚNG DẪN: MANUAL BUILD & AUTO DEPLOY

**Cập nhật**: 2026-02-07  
**Mode**: Frontend = Manual Build, Backend = Auto Build

---

## 🎯 QUY TRÌNH HOẠT ĐỘNG

### **FRONTEND** (Manual Build)
```
1. Bạn: npm run build ở local
2. Bạn: git commit dist/
3. Bạn: git push origin main
4. CI/CD: Docker build (dùng dist/ đã build)
5. CI/CD: Deploy to server
```

### **BACKEND** (Auto Build)
```
1. Bạn: git push origin main
2. CI/CD: Maven build
3. CI/CD: Docker build
4. CI/CD: Deploy to server
```

---

## 🚀 CÁCH SỬ DỤNG - FRONTEND

### **Option 1: Script Tự Động** ⭐ (Khuyến nghị)

```powershell
cd c:\Users\Public\duytuan\uav-platform\VHR-UAV\uav
.\build-and-deploy.ps1 "feat: your commit message"
```

**Script sẽ làm**:
1. ✅ Clean old build
2. ✅ npm run build
3. ✅ Verify dist/ folder
4. ✅ git add dist/
5. ✅ git commit
6. ✅ git push origin main
7. ✅ Open GitLab pipeline

---

### **Option 2: Manual Commands**

```bash
cd c:\Users\Public\duytuan\uav-platform\VHR-UAV\uav

# Step 1: Build
npm run build

# Step 2: Verify
ls dist/

# Step 3: Commit
git add dist/ .gitignore .gitlab-ci.yml Dockerfile
git commit -m "feat: update frontend"

# Step 4: Push (CI/CD tự động deploy)
git push origin main
```

---

## 📊 SO SÁNH FRONTEND VS BACKEND

| Aspect | Frontend | Backend |
|--------|----------|---------|
| **Build** | 👤 Manual (local) | 🤖 Auto (CI/CD) |
| **Commit** | ✅ dist/ folder | ✅ Source code only |
| **CI/CD Build** | ❌ No | ✅ Yes (Maven) |
| **CI/CD Deploy** | ✅ Yes | ✅ Yes |
| **Time** | ~1-2 mins | ~3-5 mins |

---

## ❓ TẠI SAO FRONTEND MANUAL BUILD?

### **Ưu điểm**:
1. ✅ **Tốc độ**: Build local nhanh hơn
2. ✅ **Kiểm soát**: Bạn test build trước khi commit
3. ✅ **Nhẹ CI/CD**: Không tốn tài nguyên CI/CD
4. ✅ **Simple**: CI/CD chỉ deploy (không build)

### **Nhược điểm**:
1. ⚠️ Phải build manual mỗi lần
2. ⚠️ dist/ folder lớn trong git (nhưng OK)

---

## 📁 CẤU TRÚC FILE SAU BUILD

```
VHR-UAV/uav/
├── dist/                    # ✅ COMMIT vào git
│   ├── index.html
│   ├── assets/
│   │   ├── index-xxx.js
│   │   └── index-xxx.css
│   └── vite.svg
├── src/                     # Source code
├── Dockerfile               # Simple (chỉ COPY dist/)
├── .gitlab-ci.yml           # Deploy-only
├── .gitignore              # dist/ NOT ignored
└── build-and-deploy.ps1    # Script tự động
```

---

## 🔄 WORKFLOW MẪU

### **Thay đổi giao diện:**

```powershell
# 1. Edit code
code src/App.tsx

# 2. Test local
npm run dev
# → Mở http://localhost:5173

# 3. Build & deploy
.\build-and-deploy.ps1 "feat: update home page"

# 4. Wait ~1-2 minutes
# 5. Check: http://192.168.2.10:80
```

---

## 📋 CHECKLIST TRƯỚC KHI DEPLOY

### **Frontend**:
- [ ] Code changes tested với `npm run dev`
- [ ] No TypeScript errors: `npx tsc --noEmit`
- [ ] No ESLint errors: `npm run lint`
- [ ] `npm run build` thành công
- [ ] dist/ folder tồn tại
- [ ] dist/index.html có nội dung đúng

### **Backend**:
- [ ] Code changes tested local
- [ ] No compilation errors
- [ ] Push to GitLab
- [ ] CI/CD sẽ lo phần còn lại

---

## 🐛 TROUBLESHOOTING

### **Q: Build failed - TypeScript errors?**
```bash
# Fix errors first
npm run dev
# Fix the errors you see
npm run build
```

### **Q: dist/ folder empty?**
```bash
# Clean and rebuild
rm -rf dist
npm run build
ls dist/  # Verify
```

### **Q: GitLab CI failed - dist/ not found?**
```bash
# Make sure dist/ is committed
git add dist/
git commit -m "fix: add dist folder"
git push origin main
```

### **Q: Website vẫn cũ sau deploy?**
```bash
# Clear browser cache
Ctrl + Shift + R  (hard refresh)
Ctrl + Shift + N  (incognito mode)
```

---

## 🔧 CẤU HÌNH ĐÃ THAY ĐỔI

### **1. Dockerfile** (Simple)
```dockerfile
FROM nginx:alpine
COPY dist /usr/share/nginx/html  # Chỉ copy
```

### **2. .gitlab-ci.yml** (Deploy-only)
```yaml
stages:
  - docker   # Build Docker (dùng dist/)
  - deploy   # Deploy to server
# NO build stage!
```

### **3. .gitignore** (Allow dist/)
```gitignore
node_modules
# dist - NOT IGNORED ← Changed!
dist-ssr
```

---

## 📞 HỖ TRỢ

**Nếu build failed**:
1. Check errors: `npm run build`
2. Fix TypeScript: `npm run dev`
3. Fix ESLint: `npm run lint`

**Nếu deploy failed**:
1. Check GitLab pipeline logs
2. Verify dist/ exists in git
3. Check `TROUBLESHOOT_NGINX_DEFAULT.md`

**Tài liệu liên quan**:
- `build-and-deploy.ps1` - Script tự động
- `TROUBLESHOOT_NGINX_DEFAULT.md` - Fix issues
- `DEPLOY_GUIDE.md` - General deploy guide

---

## ✅ SUMMARY

**FRONTEND** = Manual Build:
```powershell
.\build-and-deploy.ps1
```

**BACKEND** = Auto Build:
```bash
git push origin main
```

**Simple!** 🎉

---

**Tạo**: 2026-02-07  
**Status**: ✅ Configured  
**Next**: Run `.\build-and-deploy.ps1` to deploy!
