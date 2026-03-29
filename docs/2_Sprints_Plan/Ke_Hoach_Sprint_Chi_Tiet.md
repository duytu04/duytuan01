# Ke_Hoach_Sprint_Chi_Tiet

**Document ID:** `VHR-UAV-2-SPRINTS-PLAN-KE-HOACH-SPRINT-CHI-TIET`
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
KHẾ HOẠCH PHÁT TRIỂN SPRINTS - VHR-UAV FRONTEND PLATFORM

Căn cứ vào nền tảng công nghệ (React 19, TypeScript, Vite, HeroUI, Tailwind CSS v4) và Tài Liệu Đặc Tả Bắt Buộc, dưới đây là bản Kế hoạch phát triển chi tiết chia theo 4 Sprints dự kiến (mỗi Sprint 2 tuần).

--------------------------------------------------------------------------------
🎯 TỔNG QUAN CHIẾN LƯỢC & MỤC TIÊU CỐT LÕI
--------------------------------------------------------------------------------
- Bản chất hệ thống: Không phụ thuộc radar. Huy động nguồn lực nhân dân + lực lượng địa phương.
- Nguyên tắc thiết kế cốt lõi (Bắt buộc):
  1. State-driven system: Mọi chức năng phụ thuộc trạng thái quốc gia (PEACETIME, NATIONAL_ALERT, LOCKDOWN).
  2. Permission-driven UI & API: Không quyền = Không thấy UI = Không gọi API (RBAC + Feature Flags).
  3. Human-in-the-loop: Con người vừa là sensor, vừa là người xác nhận.
  4. Progressive accuracy: Độ chính xác tăng dần theo báo cáo.
  5. Fail-safe & anti-chaos: Không lan truyền thông tin sai.

--------------------------------------------------------------------------------
🚀 SPRINT 1: Nền tảng Quốc gia, Phân quyền & Quản lý Trạng thái (Foundation & State Machine)
--------------------------------------------------------------------------------
Mục tiêu: Xây dựng bộ khung cốt lõi, cơ chế phân quyền (RBAC) và State Machine.

1. Authentication & Identity Verification (Xác thực)
   - Tích hợp luồng Đăng nhập/Đăng ký.
   - Chuẩn bị cơ chế xác minh danh tính công dân (CCCD/VNeID).
   - Phân cấp quản lý (National Admin -> Province Admin -> Ward/Unit Admin -> Operator -> Citizen).

2. National State Machine (Trạng thái Quốc gia - Cốt lõi)
   - Xây dựng UI/Logic cho 3 trạng thái: PEACETIME, NATIONAL_ALERT, LOCKDOWN.
   - Màn hình cho National Admin: Đổi trạng thái (xác nhận 2 bước, Audit Log).
   - Middleware/Route Guards: Reload policy, ẩn/hiện UI tức thời theo State.

3. App Shell & Permission-driven UI
   - Layout động với HeroUI: Các chức năng chỉ hiển thị khi có quyền.
   - Phân quyền dữ liệu nghiêm ngặt theo đơn vị.

--------------------------------------------------------------------------------
🚁 SPRINT 2: Cổng tiếp nhận (Reporting) & Tái tạo Đường bay (Tracking)
--------------------------------------------------------------------------------
Mục tiêu: Giao diện báo cáo và khả năng hợp nhất báo cáo thành Track quỹ đạo.

1. Luồng Báo Cáo (Reporting System)
   - Giao diện báo cáo chuẩn hóa (Hạn chế nhập tay): Kéo mũi tên trên bản đồ, la bàn.
   - Form báo cáo: Loại vật thể, Vị trí, Hướng bay, "Không thấy" (Negative report).
   - Thuật toán tính Trọng số (Trust Score).

2. Hợp nhất Báo cáo (Re-construct track)
   - Gộp (Merge) nhiều Report thành 1 Track.
   - Thuật toán Giao điểm đa hướng (Multi-bearing Intersection).
   - Nội suy quỹ đạo để tính vận tốc và điểm tiếp theo.

3. Quản trị Track
   - Màn hình điều khiển Track: Validate, Split, kết thúc Track.
   - Cơ chế loại bỏ nhiễu (Outlier rejection).

--------------------------------------------------------------------------------
🗺️ SPRINT 3: Bản đồ Đa lớp & Chống hỗn loạn (Multi-layer Map & Propagation Loop)
--------------------------------------------------------------------------------
Mục tiêu: Hiển thị chiến trường trực quan và lan truyền cảnh báo khôn ngoan.

1. VHR-UAV Tactical Map (HeroUI + Mapbox/Leaflet)
   - Vẽ các lớp: Điểm báo cáo, Quỹ đạo (Track), Điểm nóng (Heatmap).
   - Lõi hình học: Vẽ Hành lang dự đoán (Corridor) phía trước hướng bay.

2. Luồng Lan truyền Cảnh báo Thực chiến (Propagation Loop)
   - Tracking Trigger: Xác định người dùng nằm trong Corridor dự đoán.
   - Cảnh báo: Push notification yêu cầu quan sát trinh sát ("Thấy / Không thấy").

3. Cập nhật Live Feed
   - Lắng nghe Websocket: "Thấy" -> Cập nhật Track, nhiều "Không thấy" -> Giảm Confidence.

--------------------------------------------------------------------------------
🛡️ SPRINT 4: Dashboard Điều hành, Báo cáo & Audit (Command Center & Safety)
--------------------------------------------------------------------------------
Mục tiêu: Hoàn thiện bảng điều khiển cho Chỉ huy và đảm bảo an toàn.

1. Dashboard Điều hành (Command Center)
   - Màn hình Live Feed: Timeline thời gian thực hiển thị chuỗi sự kiện.
   - Bộ lọc đa chiều và biểu đồ phân loại.

2. Bảo mật & Chống lạm dụng (Safety & Anti-abuse)
   - Audit log bất biến cho National Admin.
   - UI Rate limit: Cảnh báo spam báo cáo.

3. Kiểm thử & Tối ưu Responsive
   - Tối ưu Mobile UX/UI cho công dân bằng Tailwind + HeroUI.
   - Tối ưu hiệu năng render hàng ngàn điểm trên bản đồ.




