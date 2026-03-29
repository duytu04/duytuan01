# FEATURE LOG: BẢNG ĐIỀU KHIỂN QUỐC GIA & 2FA (SYSTEM CONFIG)
**Mã Task:** SP1-04
**Ngày hoàn thành:** 28/02/2026
**Người thực hiện:** Dev Team

## 1. Mô tả tính năng
Màn hình Tuyệt mật chỉ dành riêng cho role mức `NATIONAL_ADMIN`. Cho phép hiển thị, kiểm soát thẻ trạng thái và kích hoạt lệnh Báo động hoặc Phong tỏa.

## 2. Mã nguồn triển khai
- **Component chính:** `src/pages/Config/SystemConfig.tsx`
- **UI Framework Library:** HeroUI (NextUI) - dùng `Modal`, `Button`, `Input`.

## 3. Hoạt động thực tế
- Hiển thị 3 thẻ bài màu sắc trực quan (Xanh: Peacetime, Đỏ: Alert, Vàng: Lockdown).
- Khi Admin bấm chuyển trạng thái, một Modal sẽ bật lên yêu cầu tính pháp lý cao:
    1. Bắt buộc nhập lý do thay đổi từ 10 chữ trở lên (Dùng cho Audit Log sau này).
    2. Bắt buộc nhập mã PIN 2FA.
- Sau khi nhập đúng, gọi hàm `setSystemState` của Zustand để đổi state cục bộ toàn Application.
