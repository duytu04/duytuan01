# 6_Sprint_5_Backlog

**Document ID:** `VHR-UAV-5-SCRUM-AGILE-6-SPRINT-5-BACKLOG`
**Version:** `1.0`
**Owner:** `VHR-UAV Project Office`
**Status:** `Draft for Enterprise Standardization`
**Last Updated:** `2026-02-28`

---
# KẾ HOẠCH THỰC THI SPRINT 5 (SPRINT 5 BACKLOG)
Dự án: VHR-UAV
Mục tiêu Sprint: "Vòng lặp Lan truyền (Propagation Loop) & Định danh Công dân (KYC)".

----------------------------------------------------------------------
DANH SÁCH CÔNG VIỆC CỤ THỂ (SPRINT TASKS)
----------------------------------------------------------------------

| STT | Mã Task | Tên Công Việc (Task Name) | Người nhận | Trạng thái |
| :--- | :--- | :--- | :--- | :--- |
| 1 | SP5-01 | Xây dựng luồng KYC Citizen: UI chụp mặt, CCCD giả lập để active quyền báo cáo. | Dev Team | To Do |
| 2 | SP5-02 | Phát triển Spatial Trigger Logic: Tự động phát hiện user nằm trong Corridor dự đoán. | Backend (Mock) | To Do |
| 3 | SP5-03 | UI Alert Response Full-screen: Màn hình đỏ, Siren sound, Forced feedback (Thấy/Không thấy). | Dev Team | To Do |
| 4 | SP5-04 | Logic tự động hạ Confidence: Xử lý Negative reports từ người dân để đóng Track. | Engine Dev | To Do |
| 5 | SP5-05 | State Transition Engine: Chuyển đổi trạng thái Track (Active -> Lost -> Archived). | Dev Team | To Do |

----------------------------------------------------------------------
TIÊU CHÍ NGHIỆM THU (ACCEPTANCE CRITERIA)
----------------------------------------------------------------------
1. Công dân chưa KYC không thể báo cáo UAV ngay cả trong trạng thái NATIONAL_ALERT.
2. Khi một Track di chuyển, người dùng nằm phía trước 10km phải nhận được Alert trong < 2 giây.
3. Track tự động biến mất trên bản đồ sau khi nhận > 50% feedback "Không thấy" từ vùng Corridor.
