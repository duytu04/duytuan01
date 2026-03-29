# Cấu Trúc Hệ Thống UAV Platform

Tài liệu này cung cấp cái nhìn trực quan về cấu trúc dự án của nền tảng UAV.

```text
uav/
├── services/                 # Các Microservices Backend (Spring Boot)
│   ├── aianalysis-service/   # Phân tích hình ảnh/video dựa trên AI
│   ├── audit-log-service/    # Ghi nhật ký hoạt động toàn hệ thống
│   ├── auth-service/         # Xác thực & Phân quyền (OAuth2/JWT)
│   ├── command-control-service/# Điều khiển chuyến bay & nhiệm vụ UAV
│   ├── geo-location-service/ # Quản lý dữ liệu không gian & GIS
│   ├── incident-report-service/# Theo dõi & báo cáo sự cố
│   ├── media-service/        # Lưu trữ & xử lý đa phương tiện
│   ├── notification-service/ # Thông báo qua Email/SMS/Push
│   └── user-profile-service/ # Quản lý tài khoản người dùng
├── gateway/                  # Cổng kết nối API
│   └── api-gateway/          # Spring Cloud Gateway
├── shared/                   # Thư viện dùng chung
│   └── common-lib/           # Các lớp tiện ích & DTO dùng chung
├── VHR-UAV/                  # Ứng dụng Frontend (React/Vite)
│   └── uav/                  # Nguồn chính của frontend
├── infra/                    # Hạ tầng triển khai
│   ├── docker-compose.yml    # Điều phối các container chính
│   └── DEPLOYMENT_GUIDE.md   # Hướng dẫn triển khai
├── infrastructure/           # Cấu hình Ops & Cloud
│   ├── k8s/                  # Các manifest Kubernetes
│   └── observability/        # Giám sát & Ghi nhật ký (ELK/Grafana)
├── docs/                     # Tài liệu hệ thống (SRS, Kiến trúc)
├── scripts/                  # Các kịch bản tự động hóa & bảo trì
├── docker-compose.yml        # Stack môi trường phát triển
└── pom.xml                   # Cấu hình Maven cha
```

## Các Thành Phần Chính

- **Services**: Mỗi dịch vụ là một ứng dụng Spring Boot độc lập.
- **Gateway**: Điểm truy cập duy nhất cho tất cả các yêu cầu từ frontend.
- **Frontend**: Giao diện điều khiển hiện đại được xây dựng với React, Vite và Tailwind CSS.
- **Infrastructure**: Triển khai dựa trên container sử dụng Docker và Kubernetes.
