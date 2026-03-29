# Kien_Truc_He_Thong

**Document ID:** `VHR-UAV-3-ARCHITECTURE-KIEN-TRUC-HE-THONG`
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
TÀI LIỆU KIẾN TRÚC & THIẾT KẾ HỆ THỐNG (SYSTEM ARCHITECTURE DESIGN)
Dự án: VHR-UAV (Community-based Aerial Object Detection & Tracking System)

1. TỔNG QUAN KIẾN TRÚC MẶT TRƯỚC (FRONTEND ARCHITECTURE)

Hệ thống Frontend áp dụng kiến trúc Component-Driven và API-First Flow, được tổ chức thành các Layer (Lớp) độc lập để dễ dàng bảo trì và mở rộng trong môi trường doanh nghiệp.

[ UI Layer ] - React Components (HeroUI + Tailwind CSS)
   │
[ Flow & Logic Layer ] - Custom Hooks & State Management (Zustand)
   │
[ Service Layer ] - Data Fetching & API Interceptors (Axios + React Query)
   │
[ Infrastructure Layer ] - Utils, Socket.io, Map engines

2. THIẾT KẾ CƠ SỞ DỮ LIỆU & STATE (STATE MANAGEMENT)

Hệ thống quản lý State bằng Zustand được chia làm 3 Store chính:
- AuthStore: Lưu trữ JWT Token, Thông tin User, Nhóm Quyền (RBAC Role), và Trạng thái Quốc gia (State Machine: PEACETIME, NATIONAL_ALERT).
- MapStore: Chứa các điểm dữ liệu (Reports), Quỹ đạo (Tracks), và Khu vực cảnh báo (Corridors). Cập nhật realtime qua Websocket.
- UIStore: Quản lý trạng thái giao diện (Dark/Light mode, ẩn/hiện Sidebar, Global Loading, Notifications).

3. SƠ ĐỒ LUỒNG LAN TRUYỀN CẢNH BÁO THỰC CHIẾN (PROPAGATION LOOP)

Đây là "Trái tim" của hệ thống - Luồng xử lý khi có vật thể bay xâm nhập.

[Người dùng A (Citizen)] --(Nhập Report: Vị trí, Hướng bay)--> [API Gateway]
                                                                │
[Hệ thống Backend] <---------------------------------------------
        │
        ├──> (Validate Trust Score)
        ├──> (Tính toán Giao điểm Multi-bearing)
        ├──> (Tạo/Cập nhật Track mới)
        └──> (Tính toán Hành lang dự đoán - Corridor)
                 │
                 v
[Notification Service] --(Websocket/FCM)--> [Frontend Users trong vùng Corridor]
                 │
[Người dùng B, C, D] --(Hiển thị Toast/Alert)--> (Yêu cầu ngước nhìn lên trời)
                 │
                 ├──> (Bấm "THẤY") -----> Tạo Report mới (Quay lại vòng lặp)
                 └──> (Bấm "KHÔNG THẤY") -> Tạo Negative Report -> Giảm Confidence của Track

4. CẤU TRÚC FOLDER CHUẨN DOANH NGHIỆP (DIRECTORY STRUCTURE)

src/
 ┣ 📂 assets/          # Hình ảnh, icons, fonts
 ┣ 📂 components/      # UI Component dùng chung (HeroUI Wrappers, Buttons, Modals)
 ┃ ┣ 📂 common/        # Component cơ bản không gắn logic nghiệp vụ
 ┃ ┗ 📂 specific/      # Component gắn với nghiệp vụ (VD: TrackInfoCard)
 ┣ 📂 config/          # Cấu hình hằng số, biến môi trường (constants.ts, env.ts)
 ┣ 📂 contexts/        # React Contexts (nếu có dùng, ưu tiên Zustand hơn)
 ┣ 📂 hooks/           # Custom React Hooks (useMap, useAuth, useWebSocket)
 ┣ 📂 layouts/         # Bố cục trang (MainLayout, AuthLayout, MapLayout)
 ┣ 📂 pages/           # Các trang chính (Home, MapCenter, CommandDashboard)
 ┣ 📂 routes/          # Cấu hình Routing & Protected Routes
 ┣ 📂 services/        # Lớp giao tiếp API (authService, mapService, api.ts)
 ┣ 📂 store/           # Zustand state management stores
 ┣ 📂 types/           # TypeScript Interfaces & Types định nghĩa models
 ┗ 📂 utils/           # Các hàm hỗ trợ (formatDate, calculateDistance, logger)

5. CHUẨN MỰC BẢO MẬT & HIỆU NĂNG (SECURITY & PERFORMANCE)

5.1. Bảo mật (Security)
- XSS Prevention: Xử lý chặt chẽ dữ liệu hiển thị (React tự động escape, tuy nhiên cần cẩn thận với dangerouslySetInnerHTML).
- API Security: Axios Interceptor tự động refresh token khi mã 401 trả về. Không lưu trữ token trong localStorage (ưu tiên HttpOnly Cookie từ backend, nếu lưu local phải mã hóa).
- Route Guards: Phân quyền tại Frontend kết hợp với Backend. UI bị vô hiệu hóa nếu Role/State không phù hợp.

5.2. Hiệu năng (Performance Tuning)
- Bản đồ: Hàng nghìn điểm cảnh báo sẽ gây lag render. Sử dụng Canvas thay vì DOM Nodes (Ví dụ: dùng `react-map-gl` hoặc tính năng WebGL của thư viện Map). Thuật toán Cluster (nhóm) các điểm gần nhau khi zoom out.
- Code Splitting: Sử dụng `React.lazy()` chia nhỏ các trang (Chunks), chỉ tải mã JS của Trang Map khi User vào trang Map.
- Rerender Optimization: Sử dụng `React.memo` cho các thẻ hiển thị Track/UAV để tránh render lại toàn bộ bản đồ mỗi khi có 1 UAV cập nhật vị trí.




