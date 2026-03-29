# Tai_Lieu_Chuc_Nang_Chi_Tiet

**Document ID:** `VHR-UAV-1-REQUIREMENTS-TAI-LIEU-CHUC-NANG-CHI-TIET`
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
TÀI LIỆU ĐẶC TẢ CHỨC NĂNG CHI TIẾT (FUNCTIONAL SPECIFICATION)
Dự án: VHR-UAV

Tài liệu này không nói về chiến lược (như file Dac_Ta_He_Thong), mà đi thẳng vào TỪNG TÍNH NĂNG (Feature) hiển thị trên màn hình người dùng, nó làm gì, và đầu ra như thế nào.

----------------------------------------------------------------------
MODULE 1: QUẢN TRỊ TÀI KHOẢN & TRẠNG THÁI (AUTH & STATE)
----------------------------------------------------------------------
1.1. Tính năng Đăng nhập & Xác minh JWT
- Input: Tên đăng nhập (sdt/email/cccd), Mật khẩu. Bắt buộc 2FA OTP đối với cấp Admin.
- Output: Token JWT gắn liền với Role (Citizen, Operator, Admin).
- Ràng buộc: Nếu hệ thống đang `PEACETIME`, chặn đứng đăng nhập của Citizen.

1.2. Tính năng Chuyển Trạng thái Quốc gia (State Machine Switch)
- Giao diện: Nút bấm to ở góc phải màn hình Admin (Màu Xanh: Peacetime, Đỏ: Alert).
- Thao tác: Bấm vào -> Hiện Modal cảnh báo "Hành động này sẽ thay đổi quyền truy cập toàn dân" -> Yêu cầu nhập mã PIN xác nhận.
- Output: Trạng thái hệ thống thay đổi realtime, đẩy Socket xuống toàn quốc.

----------------------------------------------------------------------
MODULE 2: CỔNG BÁO CÁO CÔNG DÂN (CITIZEN REPORTING GATEWAY)
----------------------------------------------------------------------
2.1. Màn hình Báo cáo Siêu Tốc (Quick Report UI)
- Trạng thái mở: Chỉ khi `NATIONAL_ALERT`.
- Chức năng 1 (Định vị tự động): Tự bắt GPS tọa độ hiện tại khi mở App (Có nút Refresh thủ công).
- Chức năng 2 (Compass Vector): Trình diễn một vòng xoay 360 độ trên màn hình. Người dùng quay điện thoại hướng nào, mũi tên trên màn hình xoay theo hướng đó.
- Chức năng 3 (Chọn loại vật thể): Nút chọn nhanh (Icon UAV, Icon Khác, Không Rõ).
- Output: Gói Report JSON gửi về server.

2.2 Tính năng Nhận Lệnh & Phản hồi (Alert Response)
- Hành vi: Điện thoại rung/chuông ngay cả khi ẩn màn hình (Cần cấu hình PWA cấp quyền Notification).
- Giao diện: Màn hình đỏ bóp chặt, đếm ngược 60 giây. Hai nút bấm duy nhất khổng lồ: [TÔI THẤY NÓ] (Xanh) -- [HOÀN TOÀN KHÔNG THẤY] (Xám).

----------------------------------------------------------------------
MODULE 3: BÀN CHỈ HUY BẢN ĐỒ CHIẾN THUẬT (TACTICAL COMMAND MAP)
----------------------------------------------------------------------
Chỉ dành cho Operator & Admin.

3.1. Tính năng Render Bản đồ Đa Lớp (Multi-Layer Render)
- Lớp Nền: Bản đồ vệ tinh sẫm màu (Dark Satellite Map).
- Lớp 1 (Report Dots): Các dấu chấm tròn nhấp nháy, click vào hiện Popup (Tên người báo, Trọng số 0.0 - 10.0, Thời gian).
- Lớp 2 (Tracks): Đường kẻ vàng đứt quãng nối các điểm.
- Lớp 3 (Corridors): Vùng sáng mờ hình nón (đang phóng to về phía trước). Màu của Corridor thay đổi theo mức độ nguy hiểm (Vàng -> Đỏ).

3.2 Tính năng Tách / Gộp Quỹ Đạo Bằng Tay (Manual Split/Merge)
- Tính năng: Nếu thuật toán máy tính nhận nhầm 2 chiếc UAV bay song song thành 1 đường.
- Thao tác: Operator dùng chuột khoanh vùng các điểm ảo -> Chuột phải chọn "Split Track".
- Output: Sinh ra 2 Track riêng biệt chạy song song trên màn hình.

----------------------------------------------------------------------
MODULE 4: DASHBOARD THEO DÕI LOG & PHÂN TÍCH (ANALYTICS)
----------------------------------------------------------------------
4.1. Live Feed (Dòng thời gian sự kiện)
- Hiển thị danh sách cuộn dọc các sự kiện mới nhất: "14:02: Công dân A báo cáo hướng X", "14:03: Hệ thống chốt Track #192", "14:03: Kích hoạt cảnh báo Quận Hoàn Kiếm".

4.2. Bộ lọc Nâng cao (Advanced Filters)
- Giao diện: Sidebar bên trái bản đồ.
- Chức năng: Filter mảng dữ liệu cực lớn. Ví dụ: Tắt hết hiển thị, "Chỉ cắm cờ các Track có Confidence > 80% do lực lượng Công An cắm".

4.3 Audit Log (Lịch sử Bất biến)
- Chức năng: Admin Quốc gia rà soát lại biến cố. Xem ai tạo ra Track, ai xóa Track. Bảng hiển thị Read-only, Export CSV/PDF với tem chống giả mạo.




