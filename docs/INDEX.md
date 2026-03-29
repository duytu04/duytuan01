# VHR-UAV Documentation Index

**Document ID:** `VHR-UAV-INDEX`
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
**Last Updated:** `2026-02-28`
**Canonical baseline:** `docs/VHR_UAV_MASTER_DOCUMENT.md`

## 1. How to Read This Documentation
1. Đọc `VHR_UAV_MASTER_DOCUMENT.md` trước để nắm chuẩn thiết kế doanh nghiệp.
2. Đọc nhóm tài liệu chi tiết theo vai trò (BA/Dev/QA/DevOps).
3. Mọi thay đổi kiến trúc hoặc quy trình phát hành phải cập nhật lại baseline trước.

## 2. Document Map
### 2.1 Requirements
- `docs/1_Requirements/Dac_Ta_He_Thong.md`
- `docs/1_Requirements/Tai_Lieu_Chuc_Nang_Chi_Tiet.md`
- `docs/1_Requirements/Chi_Tiet_Luong_Nghiep_Vu.md`

### 2.2 Planning
- `docs/2_Sprints_Plan/Ke_Hoach_Sprint_Chi_Tiet.md`
- `docs/5_Scrum_Agile/1_Product_Backlog.md`
- `docs/5_Scrum_Agile/2_Sprint_1_Backlog.md`
- `docs/5_Scrum_Agile/3_Sprint_2_Backlog.md`
- `docs/5_Scrum_Agile/4_Sprint_3_Backlog.md`
- `docs/5_Scrum_Agile/5_Sprint_4_Backlog.md`

### 2.3 Architecture and Design
- `docs/3_Architecture/Kien_Truc_He_Thong.md`
- `docs/3_Architecture/Thiet_Ke_Co_So_Du_Lieu.md`
- `docs/3_Architecture/Thiet_Ke_API_REST_Websocket.md`
- `docs/4_UI_UX/Thiet_Ke_UI_UX.md`

### 2.4 Quality and Operations
- `docs/6_Quality_Assurance/Chien_Luoc_Kiem_Thu.md`
- `docs/7_DevOps_Deployment/Quy_Trinh_CI_CD.md`

### 8. Feature Logs (Nhật ký Xây dựng Chức năng)
Lưu trữ toàn bộ tài liệu đặc tả chức năng được chia ra theo từng cụm hoặc tính năng riêng lẻ.
- **Sprint 1: System Baseline & Auth**
  - [Chức năng 1: Quản lý Trạng thái Quốc gia](./8_Feature_Logs/Sprint_1/01_Quan_Ly_Trang_Thai_Quoc_Gia.md)
  - [Chức năng 2: Zustand Authentication Store](./8_Feature_Logs/Sprint_1/02_Zustand_Auth_Store.md)
  - [Chức năng 3: Bộ Chặn Kép Router (Dual-Guard) & RBAC](./8_Feature_Logs/Sprint_1/03_Bo_Chan_Kep_Router.md)
  - [Chức năng 4: Bảng Điều khiển Cấu hình Quốc gia & 2FA](./8_Feature_Logs/Sprint_1/04_Bang_Dieu_Khien_Quoc_Gia.md)
  - [Chức năng 5: Giao diện Hệ thống HeroUI & Tailwind](./8_Feature_Logs/Sprint_1/05_Giao_Dien_HeroUI_Dark_Mode.md)
- **Sprint 2: Core Reporting & Tracking**
  - [Chức năng 6: Cổng Báo Cáo Nhanh & Định vị Vệ tinh (Mobile)](./8_Feature_Logs/Sprint_2/01_Quick_Report_Mobile.md)
  - [Chức năng 7: Thuật toán Giao điểm, Gom Cụm & Bảng Điều Hành](./8_Feature_Logs/Sprint_2/02_Algorithms_and_Dashboard.md)
- **Sprint 3: Tactical Map & Propagation Loop**
  - [Chức năng 8: Bản đồ Chiến thuật Đa lớp & Lan truyền Cảnh báo Khẩn](./8_Feature_Logs/Sprint_3/01_Tactical_Map_Alert_Loop.md)

## 3. Governance Rules
1. Không tham chiếu file/thư mục chưa tồn tại.
2. Mỗi tài liệu nên có metadata tối thiểu: `Document ID`, `Version`, `Owner`, `Status`, `Last updated`.
3. Ngôn ngữ tài liệu ưu tiên trung tính, đo lường được, tránh khẩu hiệu.
