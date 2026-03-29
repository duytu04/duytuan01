# FEATURE LOG: QUẢN LÝ TÀI KHOẢN & PHÂN QUYỀN (AUTH STORE)
**Mã Task:** SP1-02
**Ngày hoàn thành:** 28/02/2026
**Người thực hiện:** Dev Team

## 1. Mô tả tính năng
Hệ thống lưu trữ Token JWT và thông tin người dùng được sử dụng xuyên suốt vòng đời ứng dụng sau khi đăng nhập thành công.

## 2. Mã nguồn triển khai
- **Zustand Store:** `src/store/authStore.ts`
- **Tích hợp:** `src/App.tsx` (Xóa bỏ Context cũ, thay bằng Zustand hook với cơ chế Silent Refresh).

## 3. Hoạt động thực tế
- Quản lý 5 Role chính: `CITIZEN`, `OPERATOR`, `WARD_ADMIN`, `PROVINCE_ADMIN`, `NATIONAL_ADMIN`.
- Cung cấp hành động `login(user, token)` và `logout()` cho toàn bộ Component.
