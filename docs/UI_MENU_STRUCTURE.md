# Cấu Trúc Menu Quản Lý Hệ Thống (UI) - Phiên Bản Tinh Gọn

Tài liệu này mô tả cấu trúc cây menu chuẩn cho giao diện UAV, trong đó các luồng nghiệp vụ chính được đặt ở bên ngoài (Top-level) và các chức năng quản trị được gom nhóm vào một cây menu "Quản Trị Hệ Thống" để làm gọn giao diện.

## Sơ Đồ Cây Menu (Giao diện chính)

```mermaid
graph TD
    Root[Giao Diện UAV] --> M1[PHÂN HỆ TÁC CHIẾN]
    Root --> M2[PHÂN HỆ DỮ LIỆU]
    Root --> M3[QUẢN TRỊ HỆ THỐNG]

    M1 --> M1_1[Bản Đồ Tổng Hợp]
    M1 --> M1_2[Trung Tâm Điều Hành]
    M1 --> M1_3[Báo Cáo Nhanh]
    M1 --> M1_4[Giám Sát Thiết Bị UAV]

    M2 --> M2_1[Thư Viện Đa Phương Tiện]
    M2 --> M2_2[Phân Tích AI]
    M2 --> M2_3[Báo Cáo Thống Kê]

    M3 --> M3_Tree[Cây Menu Quản Trị]
    
    subgraph Cây Menu Quản Trị (Mở rộng)
        M3_Tree --> M3_1[Quản Lý Người Dùng & Phân Quyền]
        M3_Tree --> M3_2[Cấu Trúc Tổ Chức & Đơn Vị]
        M3_Tree --> M3_3[Nhật Ký Truy Cập (Audit Logs)]
        M3_Tree --> M3_4[Cấu Hình Tham Số Hệ Thống]
        M3_Tree --> M3_5[Quản Lý Bản Đồ & GIS]
        M3_Tree --> M3_6[Giám Sát Trạng Thái Dịch Vụ]
    end
```

## Chi Tiết Phân Phối Menu

### 1. Phân Hệ Tác Chiến (Main Flows - Outside)
Các mục này luôn hiển thị ở sidebar chính để truy cập nhanh:
- **Bản Đồ Tổng Hợp**: Theo dõi trực quan toàn bộ hoạt động.
- **Trung Tâm Điều Hành**: Giao diện điều khiển nhiệm vụ tập trung.
- **Báo Cáo Nhanh**: Chức năng khẩn cấp để gửi báo cáo thực địa.
- **Giám Sát Thiết Bị**: Xem trạng thái và luồng video từ các UAV đang bay.

### 2. Phân Hệ Dữ Liệu (Data Flows - Outside)
- **Thư Viện Đa Phương Tiện**: Truy cập hình ảnh/video nhiệm vụ.
- **Phân Tích AI**: Kết quả nhận diện đối tượng tự động.

### 3. Quản Trị Hệ Thống (Nesting - Inside Tree)
Gom tất cả các chức năng cấu hình vào một mục duy nhất để tránh làm rối sidebar:
- **Người Dùng & Phân Quyền**: Quản lý tài khoản và vai trò.
- **Cấu Trúc Đơn Vị**: Thiết lập các cấp hành chính (Tỉnh/Huyện/Xã).
- **Audit Logs**: Truy vết hoạt động hệ thống.
- **Tham Số Hệ Thống**: Cấu hình các giá trị ngưỡng, thời gian timeout, v.v.
- **GIS & Maps**: Quản lý các lớp bản đồ đặc thù.
- **Sức Khỏe Dịch Vụ**: Xem trạng thái hoạt động của các microservices.

## Phân Quyền Theo Vai Trò

| Vai Trò | Quyền Hạn Chính |
| :--- | :--- |
| **QUẢN TRỊ QUỐC GIA** | Toàn quyền tất cả các mục, bao gồm cấu hình toàn hệ thống. |
| **QUẢN TRỊ TỈNH/TP** | Quản lý người dùng, thiết bị và dữ liệu trong phạm vi địa phương. |
| **ĐIỀU HÀNH VIÊN** | Chỉ truy cập Giám sát, Quản lý thực địa và Thư viện dữ liệu. |
| **KHÁCH VÃNG LAI** | Chỉ xem được Bản đồ tổng hợp và một số báo cáo công khai. |
