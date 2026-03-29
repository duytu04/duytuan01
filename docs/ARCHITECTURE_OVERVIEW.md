# Tổng Quan Kiến Trúc

Tài liệu này mô tả kiến trúc cấp cao của nền tảng UAV, các thành phần cốt lõi và sự tương tác giữa chúng.

## Kiến Trúc Hệ Thống

Uav Platform tuân theo **Kiến trúc Microservices** để đảm bảo khả năng mở rộng, khả năng chịu lỗi và dễ dàng triển khai.

```mermaid
graph TD
    User((Người dùng)) -->|HTTPS| Gateway(API Gateway)
    Gateway -->|Chuyển tiếp| Auth(Auth Service)
    Gateway -->|Chuyển tiếp| Profile(User Profile Service)
    Gateway -->|Chuyển tiếp| UAV(Command & Control Service)
    Gateway -->|Chuyển tiếp| AI(AI Analysis Service)
    Gateway -->|Chuyển tiếp| Media(Media Service)
    Gateway -->|Chuyển tiếp| Geo(Geo-Location Service)
    Gateway -->|Chuyển tiếp| Audit(Audit Log Service)
    Gateway -->|Chuyển tiếp| Notif(Notification Service)
    Gateway -->|Chuyển tiếp| Incident(Incident Report Service)

    Auth -.-> DB_Auth[(Auth DB)]
    Profile -.-> DB_Profile[(Profile DB)]
    UAV -.-> DB_UAV[(UAV DB)]
    AI -.-> DB_AI[(AI DB)]
    
    UAV <--> GIS(Hệ thống GIS bên ngoài)
    UAV <--> Drone((Thiết bị UAV))
```

## Công Nghệ Sử Dụng

### Backend
- **Ngôn ngữ**: Java 17+
- **Framework**: Spring Boot 3.x
- **Microservices**: Spring Cloud Netflix (Eureka), Spring Cloud Gateway, Config Server
- **Bảo mật**: Spring Security, OAuth2, JWT
- **Cơ sở dữ liệu**: Oracle (Quan hệ), Redis (Caching)
- **Truyền thông tin**: RabbitMQ / Kafka (Sự kiện không đồng bộ)

### Frontend
- **Framework**: React 18+
- **Công cụ build**: Vite
- **Styling**: Tailwind CSS, Lucide React (Icons)
- **Quản lý trạng thái**: React Query, Zustand
- **Bản đồ/Biểu đồ**: Recharts, Leaflet / Mapbox

### Hạ Tầng
- **Container hóa**: Docker
- **Điều phối**: Kubernetes
- **CI/CD**: GitLab CI / GitHub Actions
- **Ghi nhật ký**: ELK Stack (Elasticsearch, Logstash, Kibana)
- **Giám sát**: Prometheus & Grafana

## Mô Hình Giao Tiếp

1. **Đồng bộ**: Các lệnh REST API thông qua API Gateway sử dụng JSON.
2. **Không đồng bộ**: Giao tiếp dựa trên sự kiện cho các tác vụ không chặn (ví dụ: ghi nhật ký, thông báo).
3. **Thời gian thực**: WebSocket / MQTT cho dữ liệu đo từ xa trực tiếp từ UAV.
