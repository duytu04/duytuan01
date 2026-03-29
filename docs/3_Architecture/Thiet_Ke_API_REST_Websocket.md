# Thiet_Ke_API_REST_Websocket

**Document ID:** `VHR-UAV-3-ARCHITECTURE-THIET-KE-API-REST-WEBSOCKET`
**Version:** `2.0`
**Owner:** `VHR-UAV Project Office`
**Status:** `Draft for Enterprise Standardization`
**Last Updated:** `2026-02-28`

## Mục Đích
Tài liệu này là một phần của bộ tài liệu VHR-UAV đã được chuẩn hóa theo tiêu chuẩn doanh nghiệp.

## Phạm Vi
Áp dụng cho phạm vi được mô tả trong nội dung tài liệu này và phải tuân thủ baseline tại `docs/VHR_UAV_MASTER_DOCUMENT.md`.

## Kiểm Soát Thay Đổi
Mọi thay đổi quan trọng phải cập nhật phiên bản tài liệu, ngày cập nhật và tham chiếu tới backlog/task liên quan.

---
TÀI LIỆU ĐẶC TẢ GIAO TIẾP (API & WEBSOCKET SPECIFICATIONS)
Dự án: VHR-UAV
Giao thức: RESTful (CRUD) + Socket.io / WebSocket (Realtime Live Feed)

----------------------------------------------------------------------
I. CHUẨN MỰC BẢO MẬT API
----------------------------------------------------------------------
- Toàn bộ gọi qua HTTPS.
- Authentication: Bearer JWT Token ở Header (`Authorization: Bearer <token>`).
- Authorization: Middleware kiểm tra chặt chẽ `Req.User.Role` VÀ `Global.SystemState`. Nếu System đang `PEACETIME` mà User (Citizen) gọi `/reports` -> Phản hồi `403 Forbidden` (Thông báo: "Hệ thống đang nghỉ ngơi").
- Rate Limit Mức Cực Cao: Phễu API của Report phải chịu tải 100,000 requests/giây ở giờ G. Cần dùng Redis để hứng trước khi nhồi xuống DB.

----------------------------------------------------------------------
II. RESTFUL API ENDPOINTS QUAN TRỌNG
----------------------------------------------------------------------

1. Module Báo Cáo (Reporting Service)
* `POST /api/v1/reports`
  - Auth: Bắt buộc `NATIONAL_ALERT` cho Citizen (hoặc Operator).
  - Body:
    {
      "lat": 21.0285, "lng": 105.8542,
      "bearing": 135.5,
      "objectType": "UAV_SMALL", // Hoặc null nếu "observationStatus" = "NOT_SEEN"
      "observationStatus": "SEEN", // SEEN, NOT_SEEN
      "radiusEstimate": "MEDIUM"
    }
  - Res: `201 Created`
  - Flow: API lập tức đẩy Payload vào Kafka/RabbitMQ queue để Worker tính toán giao điểm, thay vì chèn DB thẳng để chống treo.

2. Module Quản Lý Track (Tracking Service)
* `GET /api/v1/tracks/active`
  - Lấy danh sách UAV đang bay. Tham số lọc `?region=HN`.
* `POST /api/v1/tracks/{id}/split`
  - Auth: Chỉ Operator/Admin. Tách luồng.

3. Module Hệ Thống (System State)
* `GET /api/v1/system/state`
  - Res: `{ "currentState": "NATIONAL_ALERT", "lastChanged": "2026-10-10T..." }`
* `POST /api/v1/system/state`
  - Auth: Chỉ National Admin + kèm mã OTP `X-2FA-Token: 123456`.
  - Body: `{ "newState": "PEACETIME", "reason": "Kết thúc" }`

----------------------------------------------------------------------
III. CƠ CHẾ WEBSOCKET (REALTIME LIVE-FEED)
----------------------------------------------------------------------
Là thành phần sinh tử để vẽ lên bản đồ những chấm báo cáo di chuyển tức thì.

1. Rooms (Kênh phân luồng)
- Frontend tự động Join vào Room tương ứng với Tỉnh/Huyện của mình: VD `socket.join('REGION_HN')`. Để tránh phải nhận data toàn quốc (gây sập 4G). Admin Quốc gia được join room `GLOBAL`.

2. Events từ Server đẩy xuống Client (Server -> Client)
- Event: `system_state_changed`
  + Data: `{ "newState": "LOCKDOWN" }`
  + Frontend lắng nghe event này -> Nếu đang mở App, lập tức hiện màn hình đỏ quạch, khóa toàn bộ nút bấm nếu là dân.

- Event: `new_track_corridor_alert`
  + Data: `{ "trackId": "uuid", "polygon": [...] }`
  + Frontend kiểm tra tọa độ bản thân có vô tình nằm lọt thỏm trong `polygon` đó không? NẾU CÓ -> Rung điện thoại liên tục, hú còi (HTML5 Audio), bật Camera/La bàn.

- Event: `report_tick`
  + Data: `{ "lat": 21.0, "lng": 105.0 }`
  + Frontend: Sinh ra 1 chấm tròn sáng chớp nháy (Ping) trên Bản đồ. (Render bằng Canvas thay vì DOM).

3. Events từ Client đẩy lên Server (Hạn chế tối đa)
- Thường Client không đẩy qua Socket mà bắn qua REST API.
- Socket chỉ dùng cho mục đích: Client "PONG" trả lại vị trí hiện tại (GPS Location) định kỳ 5 phút/lần vào Room `user_locations` để Server biết có bao nhiêu máy đang bám trụ trong 1 khu vực.




