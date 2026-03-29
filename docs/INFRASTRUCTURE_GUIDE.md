# Hướng Dẫn Hạ Tầng

Tài liệu này bao gồm việc triển khai, điều phối và tự động hóa của UAV Platform.

## Container Hóa

### Docker Compose
Chúng tôi sử dụng Docker Compose để điều phối cục bộ và phát triển.
- `docker-compose.yml`: Stack tiêu chuẩn cho phát triển.
- `infra/docker-compose-full.yml`: Stack đầy đủ bao gồm giám sát và cụm cơ sở dữ liệu.

**Bắt đầu nhanh**:
```bash
docker-compose up -d
```

### Dockerfiles
Mỗi dịch vụ có `Dockerfile` riêng, thường sử dụng build đa giai đoạn (multi-stage):
1. **Giai đoạn build**: Biên dịch mã nguồn Java với Maven.
2. **Giai đoạn runtime**: Sử dụng hình ảnh JRE nhẹ cho sản xuất.

## Triển Khai

### Các Kịch Bản Tự Động Hóa
Nằm trong thư mục gốc và thư mục `scripts/`:
- `build-all-services.ps1`: Build tất cả các dự án Maven và tạo hình ảnh Docker.
- `deploy-full.sh`: Kịch bản triển khai toàn diện cho môi trường Linux/Unix.
- `build-and-deploy.ps1`: Kết hợp build và chạy cho Windows.

### Kubernetes (`infrastructure/k8s/`)
Đối với các triển khai cấp sản xuất, các manifest Kubernetes được cung cấp cho:
- Deployments & StatefullSets.
- Services & Ingress.
- ConfigMaps & Secrets.

## Khả Năng Quan Sát (Observability)

### Ghi Nhật Ký (Logging)
Nhật ký tập trung được quản lý qua **ELK Stack**:
- **Elasticsearch**: Lưu trữ chỉ mục cho dữ liệu nhật ký.
- **Logstash**: Thu nạp và biến đổi nhật ký.
- **Kibana**: Bảng điều khiển để trực quan hóa và tìm kiếm nhật ký.

### Giám Sát (Monitoring)
- **Prometheus**: Cơ sở dữ liệu chuỗi thời gian cho các số liệu hệ thống.
- **Grafana**: Bảng điều khiển hiệu suất thời gian thực.
- **Spring Boot Actuator**: Phơi bày các số liệu để Prometheus thu thập.

## Luồng CI/CD
- Được định nghĩa trong `.gitlab-ci.yml` và `.github/workflows/`.
- Các giai đoạn: `build` -> `test` -> `dockerize` -> `deploy`.
