# Nhóm Chức năng 1: Trung tâm Chỉ huy & KPI (Sprint 4)

**Document ID:** `VHR-UAV-8-FEATURE-LOG-SP4-01`
**Version:** `1.0`
**Status:** `Hoàn thành (Sprint 4)`
**Date:** `2026-02-28`

## 1. Giới thiệu Màn hình Chỉ huy
Màn hình Trung tâm Chỉ huy (Command Center) là trung tâm điều hành cấp chiến thuật, cung cấp cái nhìn tổng quát về tình hình an ninh không phận. Đây là nơi các Chỉ huy cấp cao theo dõi các chỉ số quan trọng và đưa ra quyết định dựa trên dữ liệu thời gian thực.

## 2. Thẻ KPI Chiến thuật (Tactical KPI Cards)
Tích hợp các thẻ thống kê động sử dụng HeroUI và Lucide Icons:
- **Mối đe dọa (Active Threats):** Hiển thị số lượng Track đang ở trạng thái `ACTIVE`.
- **Vật thể theo dõi (Tracked Objects):** Tổng số lượng vật thể bay lạ đã được xác nhận.
- **Công dân tích cực (Active Citizens):** Số lượng người dùng đang gửi báo cáo hoặc phản hồi.
- **Mức độ tin cậy (System Trust):** Chỉ số phần trăm độ chính xác trung bình của toàn hệ thống.

## 3. Phân tích Phân loại Mục tiêu (Target Classification)
Sử dụng thư viện **Recharts** để trực quan hóa dữ liệu:
- **Biểu đồ Tròn (Pie Chart):** Phân chia tỉ lệ giữa UAV/Drones, Máy bay có lái và Vật thể không xác định.
- **Chú giải Động:** Tự động cập nhật số liệu khi có báo cáo mới được gộp vào Track.

## 4. Bảng đe dọa theo Khu vực (Regional Threats)
- Hiển thị danh sách các khu vực trọng điểm (Sơn Tây, Hòa Lạc, Đông Anh...) kèm theo mức độ đe dọa (Low, Moderate, High, Critical).
- Sử dụng màu sắc tương phản (Chip HeroUI) để phân loại cấp độ nguy hiểm.

## 5. Timeline Sự kiện Trực tiếp (Live Event Timeline)
- Một danh sách cuộn dọc hiển thị mọi sự kiện diễn ra theo mili giây.
- Cho phép Chỉ huy theo dõi luồng báo cáo đến, trạng thái Track thay đổi và các lệnh cảnh báo được phát đi.
