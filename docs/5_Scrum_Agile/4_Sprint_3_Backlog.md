# 4_Sprint_3_Backlog

**Document ID:** `VHR-UAV-5-SCRUM-AGILE-4-SPRINT-3-BACKLOG`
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
KẾ HOẠCH THỰC THI SPRINT 3 (SPRINT 3 BACKLOG)
Dự án: VHR-UAV
Mục tiêu Sprint: "Bản đồ Chiến thuật Đa Lớp (Tactical Map) & Vòng lặp Lan truyền Cảnh báo (Propagation Loop)".
Thời gian dự kiến: 2 Tuần.

----------------------------------------------------------------------
DANH SÁCH CÔNG VIỆC CỤ THỂ (SPRINT TASKS)
----------------------------------------------------------------------

| STT | Mã Task | Tên Công Việc (Task Name) | Người nhận | Trạng thái |
| :--- | :--- | :--- | :--- | :--- |
| 1 | SP3-01 | Tích hợp React-Map-GL (Mapbox) hoặc Leaflet làm lõi bản đồ Tactical. | Dev Team | To Do |
| 2 | SP3-02 | Code Lớp 1 (Layer 1): Render hàng nghìn điểm báo cáo (Report Dots) dạng HTML5 Canvas. | Dev Team | To Do |
| 3 | SP3-03 | Code Lớp 2 (Layer 2): Vẽ đường chéo Track Polyline nối các giao điểm. | Dev Team | To Do |
| 4 | SP3-04 | Code Lớp 3 (Layer 3): Tính toán hình học và vẽ Đa giác Hành lang (Corridor) đón đầu. | Dev Team | To Do |
| 5 | SP3-05 | Setup kết nối WebSocket (`socket.io-client`) để nhận luồng Live-Feed (Ping báo cáo thời gian thực). | Dev Team | To Do |
| 6 | SP3-06 | Luồng Lan Truyền: Giao diện Modal Khẩn cấp "Yêu cầu ngước nhìn lên trời" (Red Alert UI). | Dev Team | To Do |
| 7 | SP3-07 | Tính năng "Tôi KHÔNG thấy" (Negative Report) để triệt tiêu nhiễu giả. | Dev Team | To Do |

----------------------------------------------------------------------
CHI TIẾT MỘT SỐ TASK QUAN TRỌNG
----------------------------------------------------------------------
*   **[SP3-04] Hình nón/Hành lang**: Nếu mục tiêu bay 100km/h về hướng Bắc. Dựa trên PostGIS, trả về tọa độ 4 điểm tạo thành đa giác chóp nón phía Bắc. Mapbox GL sẽ tô màu vàng nhạt lên đa giác này.
*   **[SP3-06] Modal Khẩn Cấp**: Vượt qua mọi Modal khác. Chiếm toàn màn hình, màu đỏ sọc đen. Có âm thanh hú còi bằng HTML5 Audio. Buộc user phải bấm Thấy / Không Thấy trong 60 giây.

----------------------------------------------------------------------
TIÊU CHÍ NGHIỆM THU (ACCEPTANCE CRITERIA) SPRINT 3
----------------------------------------------------------------------
1. Khi có sự kiện `report_tick` từ WebSocket, xuất hiện một chấm nhấp nháy trên bản đồ mà TỐC ĐỘ RENDER KHÔNG BỊ KHỰNG (Không tụt FPS).
2. Đường Line và Đa giác vẽ chuẩn tọa độ thực tế lên Mapbox.
3. Khi Server ping Alert, điện thoại rung lên (Vibration API) và phát ra âm thanh báo động. Nút "Không thấy gì" gửi data có giá trị âm để hạ Confidence.




