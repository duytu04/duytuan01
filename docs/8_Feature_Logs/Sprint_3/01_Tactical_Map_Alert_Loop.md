# Nhóm Chức năng 3: Bản đồ Chiến thuật Đa Lớp & Cảnh báo (Sprint 3)

**Document ID:** `VHR-UAV-8-FEATURE-LOG-SP3-01`
**Version:** `1.0`
**Status:** `Hoàn thành (Sprint 3)`
**Date:** `2026-02-28`

## 1. Bản đồ Đa lớp (Tactical Map)
Viết component `src/pages/Home/TacticalMap.tsx` làm trái tim hệ thống:
- Hệ nền tảng: Sử dụng `react-leaflet` siêu nhẹ kết hợp bộ Tile layer CartoDB Dark Matter chuẩn màu sắc cảnh báo quân sự.
- Hệ lớp lang (Layers):
  - **Lớp Vị Trí Hiện Tại (Live Target CircleMarker):** Liên tục nhận data `[lat, lng]` từ Mockup Interval (đóng vai trò như Websocket Client).
  - **Lớp Lịch Sử (Track Polyline):** Liên tục nối thẳng mảng tọa độ `history` thành vạch kẻ đứt màu đỏ, hiển thị quỹ đạo đã bay qua. Hỗ trợ tự động clear mảng khi lớn hơn 100 điểm để tiết kiệm RAM điện thoại/trình duyệt.
  - **Lớp Hành Lang (Prediction Polygon):** Sử dụng thuật toán lượng giác viết trong `liveTracking.ts` để vẽ ra một đa giác hình nón (Cone) dài 10km mở rộng về phía trước, hiển thị vùng có khả năng cao sẽ bị mục tiêu quét tới.

## 2. Geo-Fencing & Vòng lặp Lan Truyền (Propagation Loop)
Viết component `src/components/ui/RedAlertModal.tsx` chèn vào Home/Dashboard:
- Cơ chế Trigger: Khi hệ thống AI (Backend) quét ra người dùng có thiết bị di động rơi vào trong khoảng Hành lang Dự đoán (Prediction Corridor), nó gửi cờ ping về máy. UI hiển thị màn hình Đỏ Đen toàn diện chặn toàn bộ phiên làm việc.
- Rung và Khẩn Cấp: Tích hợp API thẻ giật liên hoàn của trình duyệt (`navigator.vibrate`) cùng còi hú mô phỏng (Audio Playback) để bắt người dân nhìn lên trời.
- Thời gian đếm ngược: Ép buộc 60s để phản ứng.

## 3. Negative Feedback Loop (Giảm Nhiễu)
- Nếu nhiều người dùng đồng loạt ấn `TÔI KHÔNG THẤY GÌ CẢ` bên trong `RedAlertModal`, tín hiệu này được đẩy vào Zustand (`handleRespond` - trigger `addToast`). 
- Ở Backend thực tế, việc này sẽ trừ điểm Confidence cực mạnh của Track, bẻ lái hoặc hủy Track nếu đó là chim/câu báo động giả.
