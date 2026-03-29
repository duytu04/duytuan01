# Hướng Dẫn Frontend

Frontend của UAV Platform là một ứng dụng web hiện đại được xây dựng để giám sát và điều khiển các nhiệm vụ bay.

## Cấu Trúc Dự Án (`VHR-UAV/uav/`)

```text
src/
├── assets/         # Tài nguyên tĩnh (hình ảnh, biểu tượng, phông chữ)
├── components/     # Các thành phần UI có thể tái sử dụng (nút, thẻ, modal)
│   ├── ui/         # Các thành phần UI cơ bản
│   └── dashboard/  # Các thành phần dành riêng cho bảng điều khiển
├── hooks/          # Các React hooks tùy chỉnh
├── pages/          # Bố cục trang đầy đủ (Trang chủ, Đăng nhập, Bản đồ, Cài đặt)
├── services/       # Thực thi các cuộc gọi API qua Axios
├── store/          # Quản lý trạng thái toàn cục (Zustand)
├── utils/          # Các hàm tiện ích và định dạng
└── types/          # Định nghĩa TypeScript
```

## Công Nghệ
- **React 18**: Framework UI chính.
- **Vite**: Công cụ build và máy chủ phát triển siêu nhanh.
- **Tailwind CSS**: Styling ưu tiên các tiện ích với các chủ đề tùy chỉnh.
- **Framer Motion**: Các hiệu ứng chuyển cảnh và hoạt ảnh mượt mà.
- **React Query**: Quản lý trạng thái máy chủ và bộ nhớ đệm.
- **Lucide React**: Bộ biểu tượng cao cấp.

## Bắt Đầu
1. Di chuyển đến thư mục `VHR-UAV/uav/`.
2. Cài đặt các phụ thuộc: `npm install`.
3. Khởi động máy chủ phát triển: `npm run dev`.
4. Build cho sản phẩm: `npm run build`.

## Hệ Thống Thiết Kế
Ứng dụng sử dụng ngôn ngữ thiết kế **Glassmorphism** với:
- Các lớp phủ bán trong suốt.
- Bảng màu năng động.
- Kiểu chữ độ tương phản cao để dễ đọc trong các khung nhìn quan trọng của nhiệm vụ.
