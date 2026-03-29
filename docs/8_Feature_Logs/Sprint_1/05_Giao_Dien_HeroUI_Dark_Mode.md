# Nhóm Chức năng 5: Giao diện Hệ thống bằng HeroUI & Tailwind (Sprint 1)

**Document ID:** `VHR-UAV-8-FEATURE-LOG-SP1-05`
**Version:** `1.0`
**Status:** `Hoàn thành (Sprint 1)`
**Date:** `2026-02-28`

## 1. Giới thiệu Giao diện
Sprint 1 tập trung vào việc thiết lập **Nền tảng Giao diện Cốt lõi** nhằm cung cấp một bảng điều khiển chiến thuật hiện đại, bảo mật và trực quan. Việc sử dụng kết hợp **Tailwind CSS v4** và **HeroUI** mang lại hiệu năng cao và một hệ thống thiết kế đồng nhất theo phong cách "National Security Dark Mode".

## 2. Giao diện Đăng nhập (Login.tsx)
Giao diện Đăng nhập được thiết kế lại hoàn toàn để phản ánh tính nghiêm trọng và bảo mật của hệ thống VHR-UAV:
- **HeroUI Card:** Sử dụng Component `Card` có hiệu ứng kính (glassmorphism/backdrop-blur) với viền mờ (`border-divider/50`).
- **HeroUI Inputs & Buttons:** Thay thế các input truyền thống bằng Component `Input` và `Button` chất lượng cao, có màu chủ đạo là `primary` (`#00f0ff` cyan cyber).
- **Background Effects:** Tích hợp lưới Grid ẩn và Gradient mờ thông qua tập hơp class Tailwind `bg-[radial-gradient]` và `bg-grid-white/[0.02]`.
- **Handling Error:** Sử dụng banner cảnh báo màu đỏ (`bg-danger/10 text-danger`) thay thế cho alert mặc định.

## 3. Giao diện Truy cập Bị Từ chối (Unauthorized.tsx)
Một trang báo lỗi 403 Access Denied hoàn toàn mới dành cho những trường hợp vi phạm quyền bảo mật quốc gia (Role chéo quyền, truy cập lúc Lockdown):
- Chứa các logo Cảnh báo Nhấp nháy (`animate-pulse`).
- Văn bản răn đe vi phạm bảo mật, thể hiện rõ đây là ứng dụng quản trị quân sự.
- Link chuyển hướng có giao diện chuyên nghiệp.
- Background đỏ/cam cảnh báo (`bg-danger-50/20`).

## 4. Khu vực Khung ứng dụng (MainLayout.tsx, Sidebar.tsx, Header.tsx)
Khung tổng thể quản trị (MainLayout) bọc toàn bộ các view của hệ thống chiến thuật:
- **Sidebar Khám phá Mới:**
  - Sidebar cố định, áp dụng class active hover theo tuỳ chọn `group`, `group-hover:opacity-100`.
  - Phân vùng menu rõ ràng (Chiến thuật, Hệ thống) dựa trên RBAC Profile.
  - Profile thẻ cuối trang (`truncate`) với mũi tên.
- **Header Chiến thuật:**
  - Component `Dropdown` cùng `Avatar` của HeroUI để hiển thị người xử lý hiện tại và menu Log out.
  - `Chip` trạng thái hệ thống góc trái cực kì rõ ràng. (DANGER, WARNING, SUCCESS tuỳ mức cảnh báo).
  - Tích hợp `Badge` đếm số lượng thông báo (icon chuông).

## 5. CSS & HTML Baseline Override
Hệ thống sử dụng triệt để Dark Mode của Tailwind `class="dark text-foreground bg-background"`. Đã loại bỏ hoàn toàn các CSS flex tổng quát trong `index.css` gây nhảy layout truyền thống.

## 6. Luồng Khởi tạo Trạng thái UI
Ứng dụng có thêm cơ chế **Hydrating State Spinner** trong quá trình Silent Refresh JWT (khi người dùng F5). Khi trạng thái Authorization chưa rõ ràng hệ thống sẽ báo `VERIFYING UPLINK...` bằng `Spinner` của HeroUI, không gây giật chuyển route.
