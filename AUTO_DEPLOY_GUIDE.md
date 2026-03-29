# 🚀 AUTO DEPLOY - NPM RUN BUILD

**Mode**: Build + Auto Deploy trong 1 lệnh!

---

## ✅ ĐÃ CẤU HÌNH

Khi chạy `npm run build`, hệ thống sẽ:
1. ✅ Build React app → tạo dist/
2. ✅ Tự động commit dist/
3. ✅ Tự động push to GitLab
4. ✅ Trigger CI/CD deployment

**KHÔNG CẦN git commit/push thủ công nữa!**

---

## 🎯 CÁCH SỬ DỤNG

### **Option 1: npm run build** (Auto deploy)
```bash
npm run build
```

**Sẽ làm**:
- Build React app
- **Tự động** commit + push
- **Tự động** deploy to production

---

### **Option 2: npm run build:deploy** (Explicit)
```bash
npm run build:deploy
```

**Giống Option 1** nhưng rõ ràng hơn.

---

## 📋 QUY TRÌNH

```
npm run build
  ↓
1. TypeScript compile (tsc -b)
  ↓
2. Vite build → dist/
  ↓
3. Auto-deploy script chạy:
   - git add dist/
   - git commit
   - git push origin main
  ↓
4. GitLab CI/CD trigger:
   - Docker build
   - Deploy to 192.168.2.10
  ↓
✅ Done! (~2-3 phút)
```

---

## ⚡ DEMO

```bash
# Trước đây (Manual):
npm run build
git add dist/
git commit -m "..."
git push origin main

# Bây giờ (Auto):
npm run build
# → Tự động làm hết!
```

---

## 🛠️ CẤU HÌNH

### **package.json**:
```json
{
  "scripts": {
    "build": "tsc -b && vite build",
    "postbuild": "node scripts/auto-deploy.js",  ← Auto trigger
    "build:deploy": "npm run build && node scripts/auto-deploy.js"
  }
}
```

### **scripts/auto-deploy.js**:
- Check dist/ exists
- git add + commit + push
- Show deployment info

---

## 🎨 OUTPUT MẪU

```
$ npm run build

> uav@0.0.0 build
> tsc -b && vite build

✓ built in 1.08s

🚀 UAV Platform - Auto Deploy

✅ dist/ folder found
📊 Checking git status...
➕ Adding files to git...
💾 Committing changes...
✅ Committed: build: deploy frontend - 2026-02-07 15:22:00
🚀 Pushing to GitLab...
✅ Push successful!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎉 DEPLOYMENT STARTED!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 GitLab CI/CD will now:
   1. 🐳 Build Docker image
   2. 📤 Push to registry
   3. 🚀 Deploy to 192.168.2.10

⏱️  Estimated time: ~1-2 minutes

🔗 Pipeline: https://gitlab.com/duytu178204/uav/-/pipelines
🌐 Website:  http://192.168.2.10:80

✅ Done! Your changes will be live soon.
```

---

## 💡 TẠI SAO TỐT?

### **Ưu điểm**:
1. ✅ **Nhanh**: Chỉ 1 lệnh thay vì 4-5 lệnh
2. ✅ **Tự động**: Không quên commit/push
3. ✅ **Consistent**: Luôn deploy sau mỗi build
4. ✅ **Simple**: Workflow rõ ràng

### **So sánh**:

| Workflow | Frontend | Backend |
|----------|----------|---------|
| **Trước** | npm build → git add → commit → push | git push |
| **Bây giờ** | **npm build** 🎯 | git push |

---

## 🔧 DISABLE AUTO DEPLOY

Nếu muốn build KHÔNG deploy:

### **Cách 1: Tạm thời**
```bash
# Build only (không auto deploy)
npm run build --ignore-scripts
```

### **Cách 2: Remove postbuild**
Xóa dòng này trong package.json:
```json
"postbuild": "node scripts/auto-deploy.js",  ← Xóa dòng này
```

Sau đó chỉ dùng:
```bash
npm run build:deploy  # Khi cần deploy
npm run build         # Build only
```

---

## 🐛 TROUBLESHOOTING

### **Q: Script không chạy?**
```bash
# Check Node.js version
node --version  # Cần >= 14

# Check scripts folder
ls scripts/auto-deploy.js
```

### **Q: Git push failed?**
```bash
# Check git status
git status

# Manual push
git push origin main
```

### **Q: Muốn skip deploy?**
```bash
# Build only
npm run build -- --ignore-scripts

# Or temporarily disable
git stash  # Stash changes
npm run build
git stash pop
```

---

## 📊 WORKFLOW HOÀN CHỈNH

### **Development**:
```bash
# 1. Code changes
code src/App.tsx

# 2. Test local
npm run dev

# 3. Build + Deploy
npm run build
↓
Auto: commit + push
↓
CI/CD: build Docker + deploy
↓
✅ Live in ~2 minutes!
```

### **Production**:
```bash
npm run build
# → Tự động deploy to production
# → Website update at http://192.168.2.10:80
```

---

## ✅ CHECKLIST

Trước khi build:
- [ ] Code tested với `npm run dev`
- [ ] No TypeScript errors
- [ ] No ESLint errors
- [ ] Ready to deploy to production

Sau build:
- [ ] Check terminal output
- [ ] Verify GitLab pipeline
- [ ] Wait ~2 minutes
- [ ] Test website with `Ctrl + Shift + R`

---

## 🎯 QUICK REFERENCE

```bash
# Development
npm run dev              # Test local

# Build + Deploy (Auto)
npm run build           # Build + auto deploy

# Build + Deploy (Explicit)
npm run build:deploy    # Same as above, explicit

# Build only (no deploy)
npm run build --ignore-scripts
```

---

**Enjoy one-command deployment! 🚀**

**Workflow**: `npm run build` → Tự động deploy! ✨
