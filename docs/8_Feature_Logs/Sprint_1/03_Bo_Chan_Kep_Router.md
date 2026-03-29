# FEATURE LOG: BỘ CHẶN KÉP - BẢO MẬT ĐIỀU HƯỚNG (DUAL-GUARD ROUTING)
**Mã Task:** SP1-03
**Ngày hoàn thành:** 28/02/2026
**Người thực hiện:** Dev Team

## 1. Mô tả tính năng
Đây là Vệ binh gác cửa (Route Guard) của ứng dụng React. Bất cứ Component nào muốn hiển thị đều phải đi qua bộ lọc này. Nó kiểm tra không chỉ Quyền (Role) mà còn kiểm tra chéo với Trạng thái Quốc gia (State Machine).

## 2. Mã nguồn triển khai
- **Component:** `src/routes/PrivateRoute.tsx`
- **Routing:** Được bọc tại `src/App.tsx`

## 3. Hoạt động thực tế - Logic Chặn (Zero-Trust)
1. **Unauthenticated:** Đẩy về `/login`.
2. **Citizen ở Peacetime:** Dân thường truy cập lúc Peacetime -> Đá văng ra màn `403 Access Denied`.
3. **Lockdown:** Khóa chặt hệ thống, chỉ trừ `NATIONAL_ADMIN`.
4. **Role Check:** Kiểm tra list `allowedRoles` xem có khớp với cấp bậc hiện tại không.
