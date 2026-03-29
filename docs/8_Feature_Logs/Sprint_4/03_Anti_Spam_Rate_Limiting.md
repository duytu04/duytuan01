# Nhóm Chức năng 3: Chống Spam & Giới hạn Tần suất (Sprint 4)

**Document ID:** `VHR-UAV-8-FEATURE-LOG-SP4-03`
**Version:** `1.0`
**Status:** `Hoàn thành (Sprint 4)`
**Date:** `2026-02-28`

## 1. Cơ chế Chống Nhiễu Lạn
Để ngăn chặn các cuộc tấn công spam báo cáo làm quá tải hệ thống xử lý hoặc gây hoang mang dư luận, hệ thống đã triển khai cơ chế Rate Limiting (Giới hạn tần suất) nghiêm ngặt tại giao diện người dùng.

## 2. Luồng Xử lý Cooldown (RateLimitStore)
Sử dụng **Zustand Persistence** để quản lý trạng thái giới hạn:
- **Bộ đếm thời gian (Timer):** Sau khi gửi một báo cáo, người dùng sẽ rơi vào trạng thái "Cooldown" trong vòng 60 giây.
- **Lưu trữ cục bộ:** Trạng thái cooldown được lưu vào `localStorage` để ngăn chặn việc F5 trình duyệt để lách luật.
- **Tự động cập nhật:** Hook `useEffect` liên tục cập nhật số giây còn lại trên UI.

## 3. Trải nghiệm Người dùng (UX Safety)
- **Cảnh bảo Chủ động (Alert):** Hiển thị Banner cảnh báo màu Vàng kèm đồng hồ đếm ngược khi cooldown đang kích hoạt.
- **Vô hiệu hóa Thông minh:** Nút "GỬI BÁO CÁO" tự động chuyển sang trạng thái `Disabled` và thay đổi nội dung để người dùng biết họ cần chờ đợi.
- **Phòng thủ đa tầng:** Ngay cả khi người dùng cố tình lách UI, logic kiểm tra trong store sẽ chặn đứng việc gọi API nếu timestamp chưa hợp lệ.

## 4. Ý nghĩa Chiến thuật
Đảm bảo mỗi báo cáo gửi về đều có giá trị, bắt buộc người dùng phải cân nhắc kỹ trước khi thực hiện hành động, từ đó tăng Trust Score cho mạng lưới cảm biến cộng đồng.
