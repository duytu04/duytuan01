# 1_Product_Backlog

**Document ID:** `VHR-UAV-5-SCRUM-AGILE-1-PRODUCT-BACKLOG`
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
TÀI LIỆU QUẢN LÝ SẢN PHẨM AGILE / SCRUM (PRODUCT BACKLOG)
Dự án: VHR-UAV (Community-based Aerial Object Detection & Tracking System)
Product Owner: Ban Chỉ Huy (Thông qua National Admin)

----------------------------------------------------------------------
ĐỊNH NGHĨA HOÀN THÀNH (DEFINITION OF DONE - DoD)
----------------------------------------------------------------------
Một User Story chỉ được coi là "Done" (Hoàn thành) khi đáp ứng toàn bộ các tiêu chí:
1. Code hoàn tất, tuân thủ Convention (React 19, TypeScript strict mode).
2. Không còn Bug nghiêm trọng (Blocker/Critical) trên UI/UX.
3. Đã pass qua các vòng kiểm soát Phân quyền (RBAC) & Trạng thái (State Machine).
4. Responsive chuẩn xác trên cả Mobile (dành cho Citizen) và PC (dành cho Admin).
5. Được Product Owner duyệt (UAT - User Acceptance Testing).

----------------------------------------------------------------------
PRODUCT BACKLOG (DANH SÁCH YÊU CẦU TỔNG THỂ)
Phân loại theo Epic (Chủ đề lớn) được ánh xạ từ Tài liệu Đặc tả.
----------------------------------------------------------------------

EPIC 1: QUẢN TRỊ QUỐC GIA & PHÂN QUYỀN (STATE & RBAC)
- [US1.1] Với tư cách là National Admin, tôi muốn chuyển đổi State Machine (PEACETIME, NATIONAL_ALERT, LOCKDOWN) để kiểm soát quyền sử dụng của toàn dân. (Priority: Tối cao).
- [US1.2] Là hệ thống, tôi phải tự động đá toàn bộ người dùng không đủ thẩm quyền khi State chuyển từ ALERT về PEACETIME ngay lập tức.
- [US1.3] Là Operator, tôi chỉ được phép xem các báo cáo và quỹ đạo bay nằm trong ranh giới địa lý của Quận/Huyện/Xã do tôi quản lý.
- [US1.4] Là người dùng hệ thống, tôi bắt buộc phải xác thực 2 bước (2FA) nếu đăng nhập vào tài khoản cấp quản lý trở lên.

EPIC 2: THU THẬP BÁO CÁO CỘNG ĐỒNG (CROWDSOURCING)
- [US2.1] Là Công dân, tôi muốn mở app và chạm-để-báo-cáo vị trí UAV trong vòng chưa đầy 5 giây bằng la bàn số.
- [US2.2] Là Công dân, tôi muốn kéo một vector trên bản đồ mini để chỉ ra hướng di chuyển của vật thể thay vì nhập số liệu phức tạp.
- [US2.3] Là Hệ thống, tôi tự động tính Trust Score cho mỗi báo cáo dựa trên lịch sử hoạt động và Role của người cung cấp thông tin.
- [US2.4] Là Công dân, tôi muốn được phản hồi "Tôi KHÔNG thấy gì" khi nhận được thông báo quan sát để hệ thống loại bỏ thông tin nhiễu.

EPIC 3: LÕI THUẬT TOÁN TÁI TẠO ĐƯỜNG BAY (TRACKING ENGINE)
- [US3.1] Là Hệ thống, tôi tự động lấy giao điểm của 2 tia báo cáo (Multi-bearing) để chốt tọa độ của vật thể bay.
- [US3.2] Là Hệ thống, tôi tự động nối các tọa độ rời rạc lại thành một Quỹ đạo (Track Polyline) và nội suy vận tốc di chuyển.
- [US3.3] Là Hệ thống, tôi tự động lọc bỏ (Outlier Rejection) những báo cáo cực lố (Ví dụ: 100 người chỉ hướng Bắc, 1 người chỉ hướng Nam) để đường bay không bị gãy xéo.

EPIC 4: BẢN ĐỒ CHIẾN THUẬT & LAN TRUYỀN (TACTICAL MAP & PROPAGATION)
- [US4.1] Là Operator, tôi muốn nhìn thấy bản đồ thời gian thực hiển thị 4 lớp: Điểm báo (Dots), Quỹ đạo (Lines), Vùng dự đoán (Corridor) và Điểm nóng (Heatmap).
- [US4.2] Là Hệ thống, tôi tự động vẽ Khu vực Hình nón (Corridor) đón đầu mục tiêu với chiều dài tỉ lệ thuận với vận tốc UAV vừa tính được.
- [US4.3] Là Hệ thống, tôi lập tức bắn Notification tới tất cả thiết bị di động nào đang nằm BÊN TRONG vùng Corridor vừa vẽ để yêu cầu xác nhận.

EPIC 5: BÀN CHỈ HUY TỔNG HỢP & BÁO CÁO (COMMAND DASHBOARD)
- [US5.1] Là National Admin, tôi muốn có một Timeline cuộn (Live Feed) cập nhật miligiây mọi sự kiện diễn ra trên không phận.
- [US5.2] Là National Admin, tôi muốn xem Audit Log bất biến lưu lại ai đã đổi State quốc gia vào lúc nào.
- [US5.3] Là Hệ thống, tôi tự khóa mõm (Rate limit) những thiết bị cố tình spam hàng chục báo cáo trong 1 phút để chống DDOS.

----------------------------------------------------------------------
QUY TRÌNH QUẢN LÝ SCRUM ĐỀ XUẤT:
- Độ dài Sprint: 2 Tuần.
- Lễ nghi: 
  + Sprint Planning (Đầu Sprint: Kéo các User Story từ Backlog vào Sprint).
  + Daily Standup (Hàng ngày 15 phút).
  + Sprint Review (Cuối Sprint: Demo sản phẩm chạy thật cho Chỉ huy).
  + Sprint Retrospective (Cải tiến cách làm việc).




