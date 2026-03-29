# 5_Sprint_4_Backlog

**Document ID:** `VHR-UAV-5-SCRUM-AGILE-5-SPRINT-4-BACKLOG`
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
KẾ HOẠCH THỰC THI SPRINT 4 (SPRINT 4 BACKLOG)
Dự án: VHR-UAV
Mục tiêu Sprint: "Dashboard Điều hành (Command Center), Quản lý An toàn (Audit/Rate Limit) & Đóng gói DevOps".
Thời gian dự kiến: 2 Tuần.

----------------------------------------------------------------------
DANH SÁCH CÔNG VIỆC CỤ THỂ (SPRINT TASKS)
----------------------------------------------------------------------

| STT | Mã Task | Tên Công Việc (Task Name) | Người nhận | Trạng thái |
| :--- | :--- | :--- | :--- | :--- |
| 1 | SP4-01 | Xây dựng Live Feed Timeline: Sidebar trôi chữ báo cáo thời gian thực cho Chỉ huy. | Dev Team | To Do |
| 2 | SP4-02 | Giao diện Tách/Gộp Track Thủ công (Manual Tracking Ops) bằng cách khoanh chuột trên bản đồ. | Dev Team | To Do |
| 3 | SP4-03 | Xây dựng Bộ lọc (Heatmap Filter): Chỉ xem điểm Nóng, chỉ xem lực lượng quân sự báo cáo. | Dev Team | To Do |
| 4 | SP4-04 | Giao diện Xem Audit Log Bất Biến dành cho National Admin. | Dev Team | To Do |
| 5 | SP4-05 | Code logic chống Spam báo cáo khốc liệt (Rate limiting 10 report/phút/máy). | Dev Team | To Do |
| 6 | SP4-06 | Viết E2E Cypress Tests cho luồng Khởi động quốc gia -> Báo cáo -> Hiện Map. | QA Team  | To Do |

----------------------------------------------------------------------
CHI TIẾT MỘT SỐ TASK QUAN TRỌNG
----------------------------------------------------------------------
*   **[SP4-02] Tách Gộp Thủ Công**: Tính năng cực kỳ phức tạp về UI. Dùng thư viện `@mapbox/mapbox-gl-draw` để tạo công cụ đứt nét, cho phép Admin khoanh 1 vùng khoai tây, biến 1 Track lỗi thành 2 Track song song.
*   **[SP4-05] Rate Limit Screen**: Thay vì báo lỗi Red 500, nếu User spam bấm liên tục, render một màn hình xám với thông điệp: "Hệ thống đã nhận đủ thông tin ở khu vực của bạn, vui lòng giữ an toàn và theo dõi cập nhật từ chính phủ".

----------------------------------------------------------------------
TIÊU CHÍ NGHIỆM THU (ACCEPTANCE CRITERIA) SPRINT 4
----------------------------------------------------------------------
1. Timeline trôi mượt mà dù nhận 100 tin/giây. Hover vào 1 dòng chữ, bản đồ tự "Fly to" tới tọa độ đó.
2. Cảnh báo Spam hiện lên chính xác và vô hiệu hóa nút gửi trong 2 phút tiếp theo.




