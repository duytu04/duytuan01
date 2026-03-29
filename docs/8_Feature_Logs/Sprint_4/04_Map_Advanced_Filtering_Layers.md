# Nhóm Chức năng 4: Bộ lọc Bản đồ Nâng cao (Sprint 4)

**Document ID:** `VHR-UAV-8-FEATURE-LOG-SP4-04`
**Version:** `1.0`
**Status:** `Hoàn thành (Sprint 4)`
**Date:** `2026-02-28`

## 1. Giới thiệu Bộ lọc
Bản đồ Tactical Map thường chứa lượng lớn dữ liệu (Points, Tracks, Heatmaps). Để giúp Operator tập trung vào các mục tiêu quan trọng, một bảng điều hành bộ lọc (Filter Panel) chuyên dụng đã được triển khai.

## 2. MapFilterPanel Component
- **Thiết kế Floating:** Overlay nằm ở góc trên bên phải bản đồ với hiệu ứng Blur nền (`backdrop-blur`).
- **Phân loại Mục tiêu (Toggle Group):** Cho phép ẩn/hiện nhanh các loại vật thể (UAV, Máy bay có lái, Vật thể lạ).
- **Tùy chỉnh Heatmap:** Thanh Slider điều chỉnh độ nhạy (Sensitivity) của lớp mật độ báo cáo.

## 3. Lớp Dữ liệu Đa tầng
- Tích hợp điều khiển hiển thị cho:
    - **Lưới tọa độ (Grid):** Hỗ trợ xác định vị trí chính xác.
    - **Tên địa danh:** Hiển thị/ẩn nhãn các khu vực hành chính.
    - **Lớp Radar phủ:** (Chuẩn bị cho các giai đoạn sau).

## 4. Trải nghiệm Điều khiển
- Sử dụng phím tắt hoặc nút bấm "Layers" ở thanh công cụ bản đồ để đóng/mở nhanh bảng lọc.
- Trạng thái lọc được đồng bộ hóa tức thì với các lớp render của Leaflet mà không cần reload trang.
