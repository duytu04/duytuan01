# Hướng Dẫn Các Dịch Vụ

Tài liệu này cung cấp chi tiết về các microservices backend vận hành nền tảng UAV.

## Tổng Quan Các Microservices

### 1. auth-service
- **Mục đích**: Quản lý xác thực người dùng, phân quyền và bảo mật phiên làm việc.
- **Công nghệ**: Spring Security, OAuth2, JWT, Oracle.
- **Các Endpoint chính**:
    - `POST /api/auth/login`: Xác thực người dùng và trả về JWT.
    - `POST /api/auth/register`: Đăng ký người dùng hệ thống mới.
    - `GET /api/auth/validate`: Kiểm tra tính hợp lệ của token JWT.

### 2. user-profile-service
- **Mục đích**: Lưu trữ và quản lý thông tin chi tiết của người dùng và các tùy chọn cá nhân.
- **Trách nhiệm chính**: Hồ sơ người dùng, vai trò và cài đặt tài khoản.

### 3. aianalysis-service
- **Mục đích**: Xử lý dữ liệu truyền thông từ UAV để phát hiện đối tượng và phân tích tình huống theo thời gian thực.
- **Công nghệ**: OpenCV, tích hợp TensorFlow/PyTorch.

### 4. command-control-service
- **Mục đích**: "Bộ não" của các hoạt động UAV. Quản lý lập kế hoạch nhiệm vụ, lệnh bay và đo từ xa.
- **Trách nhiệm chính**: Theo dõi UAV thời gian thực, quản lý các điểm mốc (waypoint).

### 5. geo-location-service
- **Mục đích**: Cung cấp khả năng GIS, các lớp bản đồ và xử lý dữ liệu không gian.
- **Trách nhiệm chính**: Hàng rào địa lý (Geofencing), tìm kiếm không gian và chuyển đổi tọa độ.

### 6. incident-report-service
- **Mục đích**: Theo dõi các sự cố được báo cáo trong quá trình thực hiện nhiệm vụ UAV.
- **Trách nhiệm chính**: Quản lý báo cáo sự cố, đính kèm bằng chứng.

### 7. media-service
- **Mục đích**: Xử lý việc lưu trữ và truy xuất hình ảnh, video được ghi lại từ UAV.
- **Công nghệ**: Lưu trữ tương thích MinIO / S3.

### 8. notification-service
- **Mục đích**: Gửi các cảnh báo và cập nhật qua nhiều kênh khác nhau.
- **Các kênh**: Email, SMS, Web Push.

### 9. audit-log-service
- **Mục đích**: Ghi lại tất cả các hành động quản trị và hệ thống quan trọng để phục vụ kiểm tra và gỡ lỗi.

## Đặc Điểm Chung
- **Config Client**: Tất cả các dịch vụ lấy cấu hình từ một Config Server trung tâm.
- **Eureka Discovery**: Tự động đăng ký với máy chủ phát hiện dịch vụ để giao tiếp nội bộ.
- **Health Checks**: Các endpoint `/actuator/health` tiêu chuẩn để giám sát.
