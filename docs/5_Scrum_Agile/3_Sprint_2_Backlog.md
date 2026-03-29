# 3_Sprint_2_Backlog

**Document ID:** `VHR-UAV-5-SCRUM-AGILE-3-SPRINT-2-BACKLOG`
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
KẾ HOẠCH THỰC THI SPRINT 2 (SPRINT 2 BACKLOG)
Dự án: VHR-UAV
Mục tiêu Sprint: "Cổng tiếp nhận Báo cáo nhanh của Công dân (Reporting) & Thuật toán Tái tạo Đường bay (Tracking)".
Thời gian dự kiến: 2 Tuần.

----------------------------------------------------------------------
DANH SÁCH CÔNG VIỆC CỤ THỂ (SPRINT TASKS)
----------------------------------------------------------------------

| STT | Mã Task | Tên Công Việc (Task Name) | Người nhận | Trạng thái |
| :--- | :--- | :--- | :--- | :--- |
| 1 | SP2-01 | Xây dựng màn hình "Báo Cáo Nhanh" (Quick Report) trên Mobile (La bàn 360 độ). | Dev Team | To Do |
| 2 | SP2-02 | Viết custom hook `useGeolocation` bắt tọa độ GPS chuẩn xác < 10m. | Dev Team | To Do |
| 3 | SP2-03 | Code cụm nút [UAV] / [Máy Bay] / [Cái Khác] siêu to, dễ chạm. | Dev Team | To Do |
| 4 | SP2-04 | Viết Logic tính Trust Score sơ cấp (dựa trên Role người báo cáo). | Dev Team | To Do |
| 5 | SP2-05 | [Backend/Algorithm] Viết thuật toán Giao điểm 2 tia (Ray Intersection) để chốt tọa độ vật thể. | Backend Team| To Do |
| 6 | SP2-06 | Xây dựng màn hình Operator Dashboard: Xem danh sách các Báo cáo thô (List View). | Dev Team | To Do |
| 7 | SP2-07 | Code logic tự động gom nhóm (Cluster) các báo cáo gần nhau về không gian/thời gian. | Backend Team| To Do |

----------------------------------------------------------------------
CHI TIẾT MỘT SỐ TASK QUAN TRỌNG
----------------------------------------------------------------------
*   **[SP2-01] Màn hình La Bàn 360**: Dùng CSS Transform để xoay một mũi tên Vector dựa trên API cảm biến hướng của trình duyệt điện thoại (`DeviceOrientation Event`). Nếu thiết bị không hỗ trợ, lùi về phương án kéo thả Vector trên bản đồ mini.
*   **[SP2-05] Thuật toán Giao điểm**: Hàm `calculateIntersection(lat1, lng1, bearing1, lat2, lng2, bearing2)`. Cần xử lý trường hợp 2 đường thẳng song song hoặc phân kỳ để tránh lỗi chia số 0 (Zero division error).

----------------------------------------------------------------------
TIÊU CHÍ NGHIỆM THU (ACCEPTANCE CRITERIA) SPRINT 2
----------------------------------------------------------------------
1. Mở app bằng 3G, tự động lấy được GPS trong vòng < 3 giây (Nếu đã cấp quyền trước đó).
2. Xoay điện thoại ngoài đời thực, mũi tên trên màn hình xoay khớp 95% hướng la bàn.
3. Khi giả lập gõ 2 báo cáo từ 2 máy khác nhau chỉ về cùng một tụ điểm, hệ thống (Backend hoặc mock data) trả về đúng 1 Track tọa độ ở giữa.




