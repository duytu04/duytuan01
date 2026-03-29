# Nhóm Chức năng 3: Hệ thống Báo động Âm thanh & Rung (Sprint 3)

**Document ID:** `VHR-UAV-8-FEATURE-LOG-SP3-03`
**Version:** `1.0`
**Status:** `Hoàn thành (Sprint 3)`
**Date:** `2026-02-28`

## 1. Mục tiêu Cảnh báo Cưỡng bức
Khi một mục tiêu UAV đi vào vùng nguy hiểm, hệ thống cần thu hút sự chú ý của người dùng ngay lập tức, ngay cả khi họ không nhìn vào màn hình điện thoại.

## 2. Audio Siren (Còi báo động)
- **Web Audio API:** Sử dụng Oscillator để tạo ra tiếng còi hú dồn dập với tần số thay đổi (Siren effect).
- **Tự động kích hoạt:** Âm thanh tự động phát khi Modal Red Alert xuất hiện.
- **Cơ chế An toàn:** Cho phép người dùng tắt tiếng sau 5 giây nếu đã nhận thức được tình hình.

## 3. Haptic Feedback (Vibration)
- **Vibration API:** Kích hoạt mô tơ rung của thiết bị di động theo nhịp độ dồn dập `[500ms rung, 200ms nghỉ]`.
- **Hiệu ứng Nhịp Tim:** Tạo cảm giác khẩn cấp và thúc giục người dùng phản hồi hệ thống.

## 4. Trải nghiệm Red Alert Overlay
- **Màn hình Đỏ rực:** Sử dụng hiệu ứng `animate-pulse` trên toàn bộ nền màn hình.
- **Đếm ngược Cưỡng bức:** Hiển thị đồng hồ đếm ngược 60 giây, bắt buộc người dùng phải chọn "Thấy" hoặc "Không thấy" trước khi màn hình tự đóng.
