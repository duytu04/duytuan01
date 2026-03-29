# 2_Sprint_1_Backlog

**Document ID:** `VHR-UAV-5-SCRUM-AGILE-2-SPRINT-1-BACKLOG`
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
KẾ HOẠCH THỰC THI SPRINT 1 (SPRINT 1 BACKLOG)
Dự án: VHR-UAV
Mục tiêu Sprint: "Thiết lập nền móng Quốc gia, Phân quyền Bảo mật (RBAC) và Môi trường UI lõi (HeroUI/Tailwind)".
Thời gian dự kiến: 2 Tuần.

----------------------------------------------------------------------
DANH SÁCH CÔNG VIỆC CỤ THỂ (SPRINT TASKS)
----------------------------------------------------------------------

STT | Mã Task | Tên Công Việc (Task Name) | Người nhận | Trạng thái (To Do/In Progress/Done)
---|---|---|---|---
1 | SP1-01 | Khởi tạo cấu trúc dự án React (Vite, TypeScript, Tailwind v4, HeroUI). | Dev Team | Done (Đã hoàn tất cơ bản ở setup).
2 | SP1-02 | Setup Zustand Store (AuthStore, UIStore) với persist middleware. | Dev Team | To Do
3 | SP1-03 | Xây dựng Component Layout chính (Sidebar, Header, Main Context). | Dev Team | To Do
4 | SP1-04 | Xây dựng Màn hình Đăng nhập (Login/Register) và tích hợp Role JWT. | Dev Team | To Do
5 | SP1-05 | Xây dựng State Machine Guard: Route chỉ render tùy theo State hiện tại (PEACETIME, ALERT). | Dev Team | To Do
6 | SP1-06 | Xây dựng RBAC Provider (Phân quyền UI): Ẩn hiện button/menu theo Role người dùng. | Dev Team | To Do
7 | SP1-07 | Xây dựng Màn hình Config Hệ thống (Chỉ dành cho National Admin đổi State). | Dev Team | To Do

----------------------------------------------------------------------
CHI TIẾT MỘT SỐ TASK QUAN TRỌNG (IMPLEMENTATION DETAILS)
----------------------------------------------------------------------

[SP1-05] State Machine Guard
- Kỹ thuật: Viết một Higher Order Component (HOC) hoặc một `ProtectedRoute` bọc ngoài các trang.
- Logic: Nếu `Hệ thống = PEACETIME` VÀ `UserRole == CITIZEN` -> Render `<AccessDenied />` hoặc đá về trang Homepage giới thiệu.

[SP1-06] RBAC Provider
- Kỹ thuật: Tạo một component `<Can action="view" resource="track"> ... </Can>`.
- UI: Sử dụng Tailwind CSS kết hợp HeroUI để đảm bảo Layout không bị nhảy vỡ khi một nút bấm bị ẩn đi do thiếu quyền.

[SP1-07] Dashboard Đổi State (Của Admin)
- UI: Áp dụng HeroUI Card sang trọng. Nút bấm "CHUYỂN TRẠNG THÁI SANG NATIONAL ALERT" phải là nút màu cực kỳ nổi bật (Đỏ/Cam) và bắt buộc phải mở một Modal yêu cầu nhập mã Confirm (Ngăn chặn bấm nhầm).

----------------------------------------------------------------------
TIÊU CHÍ NGHIỆM THU (ACCEPTANCE CRITERIA) SPRINT 1
----------------------------------------------------------------------
1. Login thành công bằng tài khoản Admin thì thấy Menu "Quản lý hệ thống", Login bằng Citizen thì KHÔNG THẤY.
2. Khi Admin bấm đổi từ Alert sang Peacetime, tải lại trang của Citizen sẽ bị văng ra khỏi chức năng Báo cáo màn hình.
3. Code không có lỗi TypeScript, giao diện chạy mượt trên dark mode của HeroUI.




