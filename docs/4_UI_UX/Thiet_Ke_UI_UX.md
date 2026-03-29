# Thiet_Ke_UI_UX

**Document ID:** `VHR-UAV-4-UI-UX-THIET-KE-UI-UX`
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
TÀI LIỆU HƯỚNG DẪN THIẾT KẾ & TRẢI NGHIỆM NGƯỜI DÙNG (UI/UX DESIGN GUIDELINES)
Dự án: VHR-UAV (Community-based Aerial Object Detection & Tracking System)

1. NGÔN NGỮ THIẾT KẾ (DESIGN LANGUAGE)
- Thư viện Core: HeroUI (NextUI) - Các component bo góc, bóng đổ đa lớp, phong cách Glassmorphism.
- CSS Framework: Tailwind CSS v4.
- Tone Màu Chủ Đạo: Không gian "Command Center" tối màu (Dark Mode) để làm nổi bật các điểm sáng cảnh báo trên bản đồ.
- Font Chữ: Inter (Mặc định của Tailwind) / Roboto - Ưu tiên sự rõ ràng, dễ đọc các con số tọa độ.

2. CẤU TRÚC LUỒNG MÀN HÌNH (SCREEN FLOWS)

2.1. Luồng Xác thực (Authentication Flow)
- /login -> Giao diện Glassmorphism êm dịu, bảo mật MFA.
- /register -> Dành cho công dân đăng ký trong tình trạng NATIONAL_ALERT. Yêu cầu tải lên CCCD/VNeID.

2.2. Luồng Điều hành Chính (Command Center Flow - Role: Admin/Operator)
- /dashboard -> Trang tổng quan Widget, biểu đồ thống kê mức độ an toàn không phận.
- /map -> [Màn hình Cốt lõi] Bản đồ 100% full height. 
  - Sidebar trái: Danh sách Tracks, Lọc hiển thị.
  - Overlay dưới: Timeline sự kiện, luồng chat/audit log.
  - Controls phải: Lớp bản đồ, chế độ đo đạc (Thước đo, vẽ tâm).

2.3. Luồng Báo cáo Chớp nhoáng (Quick Report Flow - Role: Citizen)
- Mobile-first Design. 
- Màn hình chính là Camera/Bản đồ AR hoặc bản đồ 2D.
- Thao tác: Vuốt (Kéo vector hướng bay) -> Chọn độ to -> Gửi. (Mục tiêu: Dưới 5 giây/báo cáo).

3. UX CHO "FAIL-SAFE & ANTI-CHAOS"
Bởi vì đây là hệ thống báo động cấp quốc gia, UX phải tránh gây hoang mang:
- Từ ngữ (Copywriting): Không dùng "UAV Địch", "Tấn công". Dùng từ trung tính: "Vật thể bay chưa xác định", "Cần xác minh", "Khu vực cần quan sát".
- Cảnh báo: Tránh dùng màu Đỏ chót nhấp nháy liên tục nếu mức độ nguy hiểm chưa được Admin xác nhận. Ưu tiên Vàng (Cảnh giác) và Cam (Xác nhận sự cố). Đỏ chỉ dùng khi "LOCKDOWN" hoặc track độ nguy hiểm cực cao.

4. HỆ THỐNG COMPONENT ĐẶC THÙ SẼ XÂY DỰNG
- TacticalMap: Component bọc lấy thư viện Core Map, expose các hàm vẽ Corridor dự đoán.
- BearingInput: Widget vòng tròn la bàn 360 độ dùng để nhập hướng báo cáo (thay thế cho thẻ <input> nhập số bình thường).
- ConfidenceMeter: Thanh ProgressBar hiển thị độ tin cậy của 1 Track (Màu đỏ -> Cam -> Xanh lá tương ứng với mức độ verify).
- AlertBanners: Dòng chữ chạy ngang màn hình (Marquee) hiển thị các thông báo cấp báo quốc gia (Chỉ dành cho State = NATIONAL_ALERT).




