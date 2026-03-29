# 7_Sprint_6_Backlog

**Document ID:** `VHR-UAV-5-SCRUM-AGILE-7-SPRINT-6-BACKLOG`
**Version:** `1.0`
**Owner:** `VHR-UAV Project Office`
**Status:** `Draft for Enterprise Standardization`
**Last Updated:** `2026-02-28`

---
# KẾ HOẠCH THỰC THI SPRINT 6 (SPRINT 6 BACKLOG)
Dự án: VHR-UAV
Mục tiêu Sprint: "Trí tuệ Hội tụ (Intelligence Maturation) & Xuất bản Báo cáo".

----------------------------------------------------------------------
DANH SÁCH CÔNG VIỆC CỤ THỂ (SPRINT TASKS)
----------------------------------------------------------------------

| STT | Mã Task | Tên Công Việc (Task Name) | Người nhận | Trạng thái |
| :--- | :--- | :--- | :--- | :--- |
| 1 | SP6-01 | Thuật toán Tam giác hóa (Triangulation): Hiển thị vùng giao thoa điểm từ ≥ 3 tia. | Math Dev | To Do |
| 2 | SP6-02 | RANSAC Outlier Rejection: Tự động loại bỏ các báo cáo chỉ sai hướng bay. | Engine Dev | To Do |
| 3 | SP6-03 | Dynamic Trust Score Matrix: Cập nhật độ uy tín user dựa trên độ chính xác lịch sử. | Backend | To Do |
| 4 | SP6-04 | Module Export Audit Log: Xuất báo cáo PDF/CSV có ký số bảo mật. | Dev Team | To Do |

----------------------------------------------------------------------
TIÊU CHÍ NGHIỆM THU (ACCEPTANCE CRITERIA)
----------------------------------------------------------------------
1. Vị trí UAV được chốt bằng tam giác hóa phải có độ lệch < 50m so với dữ liệu giả lập.
2. Hệ thống tự động bỏ qua 100% các báo cáo ngược hướng (180 độ) so với số đông.
3. Báo cáo PDF xuất ra phải bao gồm đầy đủ Timeline và tọa độ các điểm mấu chốt.
