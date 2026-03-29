# FEATURE LOG: QUẢN LÝ TRẠNG THÁI QUỐC GIA (SYSTEM STATE)
**Mã Task:** SP1-01
**Ngày hoàn thành:** 28/02/2026
**Người thực hiện:** Dev Team

## 1. Mô tả tính năng
Tính năng lõi của hệ thống VHR-UAV. Duy trì trạng thái sống còn của ứng dụng: `PEACETIME`, `NATIONAL_ALERT`, `LOCKDOWN`.
Bất kỳ thay đổi nào về State này sẽ ảnh hưởng diện rộng đến toàn bộ phiên đăng nhập của người dùng.

## 2. Mã nguồn triển khai
- **Zustand Store:** `src/store/systemStore.ts` (Sử dụng middleware `persist` để lưu state xuống LocalStorage, chống mất dữ liệu khi F5).
- **State Interface:** `SystemStateStatus`

## 3. Hoạt động thực tế
- Khi App khởi động, nó đọc `currentState` từ Store.
- Nếu `currentState === 'PEACETIME'`, công dân (Citizen) không được phép truy cập.
- Chỉ Admin mới có quyền ghi đè state thông qua biến `setSystemState`.
