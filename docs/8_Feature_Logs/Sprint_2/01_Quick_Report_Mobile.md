# Nhóm Chức năng 1: Cổng Báo Cáo Nhanh (Sprint 2)

**Document ID:** `VHR-UAV-8-FEATURE-LOG-SP2-01`
**Version:** `1.0`
**Status:** `Hoàn thành (Sprint 2)`
**Date:** `2026-02-28`

## 1. Giới thiệu Giao diện
Sprint 2 mở đầu bằng việc xây dựng Cổng Báo Cáo Nhanh (Quick Report) nhắm tới đối tượng công dân. Tính năng này đóng vai trò như một Radar chạy bằng cơm sinh học. Thiết bị cung cấp một trải nghiệm báo cáo mượt mà trên Mobile tập trung vào yếu tố "Hạn chế nhập liệu thủ công tối đa".

## 2. useGeolocation (Hook Định tuyến Vệ tinh)
Hoàn thành file `useGeolocation.ts`:
- **Độ chính xác cao:** Kích hoạt `enableHighAccuracy: true` để yêu cầu GPS thay vì IP.
- **La bàn 360 độ:** Triển khai `DeviceOrientationEvent` tương thích cho cả hai nền tảng:
  - iOS/Safari: Xử lý thông qua `webkitCompassHeading`.
  - Android/Chrome: Xử lý thông qua `alpha` từ sự kiện `deviceorientationabsolute`.

## 3. Giao diện Cổng Báo cáo (QuickReport.tsx)
Giao diện được thiết kế mang đậm chất công nghệ quân sự và hướng tới trải nghiệm One-Touch (Một chạm):
- **Cụm lựa chọn Nhanh (Giant Buttons):** Button to, rõ ràng theo mã màu tương phản: `[1] UAV/DRONE (Đỏ)` - `[2] MÁY BAY CHỞ NGƯỜI (Vàng)` - `[3] VẬT THỂ LẠ (Xanh Cyan)`.
- **Giao diện La Bàn Sinh động:** Áp dụng rotate compass ring từ biến `heading` lấy ra từ hook GPS.
- **Tích hợp Tự động Loading State:** Toàn bộ form submit bị khóa khi đang dò tìm Vệ tinh hoặc chờ GPS.
- **Tương thích UI System:** Kế thừa Dark Mode, layout Card trong suốt, viền Neon từ HeroUI.

## 4. Bổ sung Navigation
Đã đưa Navigation vào Sidebar `/quick-report` có phong cách cảnh báo cực lớn nhấp nháy liên tục để thu hút ánh nhìn đầu tiên của người dùng ở cấp Citizen/Operator.
