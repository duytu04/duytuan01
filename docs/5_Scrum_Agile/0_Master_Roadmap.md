# 0_Master_Roadmap

**Document ID:** `VHR-UAV-5-SCRUM-AGILE-0-MASTER-ROADMAP`
**Version:** `2.0`
**Owner:** `VHR-UAV Project Office`
**Status:** `Draft for Enterprise Standardization`
**Last Updated:** `2026-02-28`

---
# LỘ TRÌNH TỔNG THỂ DỰ ÁN VHR-UAV (MASTER ROADMAP)

Tài liệu này tổng hợp toàn bộ lộ trình phát triển của hệ thống **Community-based Aerial Object Detection & Tracking System**.

## 🏁 GIAI ĐOẠN 1: NỀN TẢNG & ĐIỀU HÀNH CỐT LÕI (HOÀN TẤT)

### 2_Sprint 1: Foundation & RBAC
- [x] Cơ chế Auth & Phân quyền (Zustand + JWT).
- [x] State Machine quốc gia (Peacetime, Alert, Lockdown).
- [x] Giao diện Admin 2FA & Sidebar thông minh.

### 3_Sprint 2: Reporting & Ray-casting
- [x] Hook Geolocation & Compass La bàn 360 độ.
- [x] Thuật toán Ray intersection tính toán tọa độ UAV.
- [x] Hệ thống Auto-clustering (Gộp báo cáo gần nhau).

### 4_Sprint 3: Tactical Map & Alert Loop
- [x] Bản đồ Tactical Đa lớp (Leaflet + CartoDB Dark).
- [x] Vẽ Corridor (Hành lang dự báo) & Track Polylines.
- [x] Modal "Red Alert" lan truyền cưỡng bức.

### 5_Sprint 4: Command Center & Audit
- [x] Dashboard KPI & Biểu đồ phân loại mục tiêu.
- [x] Nhật ký hệ thống bất biến (Immutable Audit Logs).
- [x] Chống spam (Rate Limiting) & Filter bản đồ.

---

## 🚀 GIAI ĐOẠN 2: TRÍ TUỆ ĐÁM ĐÔNG & SINH TỒN (ĐANG TRIỂN KHAI)

### 6_Sprint 5: Propagation Heartbeat & KYC (Trái tim hệ thống)
- **Mục tiêu**: Tự động hóa việc săn đuổi mục tiêu bằng mắt người và định danh công dân.
- [ ] **KYC Citizen**: Xác minh CCCD/VNeID để mở quyền báo cáo diện rộng.
- [ ] **Auto-Spatial Trigger**: Hệ thống tự động đẩy còi báo động tới người dùng trong Corridor.
- [ ] **Track Transitions**: Logic chuyển trạng thái Track: `ACTIVE` -> `LOST` -> `ARCHIVED`.

### 7_Sprint 6: Intelligence Maturation & Export
- **Mục tiêu**: Tinh lọc dữ liệu và xuất báo cáo chính thống.
- [ ] **Triangulation**: Tam giác hóa từ ≥ 3 tia để chốt vị trí X,Y tuyệt đối.
- [ ] **RANSAC Engine**: Lọc bỏ các "tia nhiễu" (báo cáo sai/phá hoại).
- [ ] **Export Module**: Xuất báo cáo PDF/CSV có chữ ký số xác thực.

---

## 🛡️ GIAI ĐOẠN 3: TỐI ƯU & QUY MÔ QUỐC GIA (DỰ KIẾN)

### 8_Sprint 7: Production Hardening & PWA
- **Mục tiêu**: Sẵn sàng cho hàng triệu người dùng đồng thời và hoạt động offline.
- [ ] **Offline Maps**: Cache bản đồ tactical để hoạt động khi mất internet (PWA).
- [ ] **High-Concurrency Benchmarking**: Tối ưu hóa render hàng ngàn tia (ray) cùng lúc.
- [ ] **Final Security Audit**: Kiểm định lỗ hổng phân quyền và SQL Injection.

---
*Ghi chú: Roadmap này sẽ được cập nhật định kỳ sau mỗi Sprint Review.*
