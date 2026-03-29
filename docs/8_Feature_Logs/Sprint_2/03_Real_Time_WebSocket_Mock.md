# Nhóm Chức năng 3: WebSocket Mock & Cập nhật Thời gian thực (Sprint 2)

**Document ID:** `VHR-UAV-8-FEATURE-LOG-SP2-03`
**Version:** `1.0`
**Status:** `Hoàn thành (Sprint 2)`
**Date:** `2026-02-28`

## 1. Mục tiêu Live-Feed
Để mô phỏng môi trường tác chiến thực tế nơi các mục tiêu UAV di chuyển liên tục, hệ thống đã triển khai một cơ chế giả lập WebSocket (Socket Mock) nhằm đẩy dữ liệu tọa độ về Frontend theo từng giây.

## 2. Logic Giả lập Luồng Dữ liệu (src/utils/liveTracking.ts)
- **Hàm calculateDestination:** Tính toán tọa độ (lat, lng) tiếp theo dựa trên tọa độ hiện tại, vận tốc (V) và hướng bay (Bearing) sử dụng công thức Haversine.
- **Vòng lặp Cập nhật (Update Loop):** Trong `TacticalMap.tsx`, sử dụng `setInterval` để cập nhật trạng thái mục tiêu mỗi 1000ms.
- **Lưu trữ Lịch sử (History Tracking):** Tự động lưu vết 100 điểm tọa độ gần nhất để vẽ Polyline (đường bay thực tế) mà không gây quá tải bộ nhớ.

## 3. Đồng bộ hóa UI
- Khi tọa độ mục tiêu thay đổi, `CircleMarker` trên bản đồ sẽ dịch chuyển mượt mà.
- Các phụ thuộc hình học (vd: Corridor nón dự báo) tự động tính toán lại và render lại tức thì theo vị trí mới của mục tiêu.

## 4. Ý nghĩa Kiểm thử
Cơ chế này cho phép QA và Dev Team kiểm thử các tính năng cảnh báo và hiển thị bản đồ mà không cần kết nối tới Backend thật, đảm bảo UI/UX ổn định trước khi tích hợp hệ thống lớn.
