# ĐẶC TẢ THIẾT KẾ CƠ SỞ DỮ LIỆU TOÀN DIỆN (COMPREHENSIVE DATABASE SCHEMA)

**Document ID:** `VHR-UAV-3-ARCHITECTURE-THIET-KE-CO-SO-DU-LIEU`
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
**Dự án:** VHR-UAV (Community-based Aerial Object Detection & Tracking System)
**Hệ quản trị CSDL:** PostgreSQL 16+
**Spatial Extension:** PostGIS 3+ (Bắt buộc)
**Mô hình cấp phát:** Microservices-Ready Relational Database.

---

## 1. MÔ HÌNH THỰC THỂ LIÊN KẾT (ER DIAGRAM)

Biểu đồ dưới đây minh họa mối quan hệ giữa các thực thể cốt lõi trong hệ thống VHR-UAV, được thiết kế để chịu tải cao và truy vấn không gian.

```mermaid
erDiagram
    USERS ||--o{ REPORTS : creates
    USERS ||--o{ AUDIT_LOGS : performs
    USERS ||--o{ USER_DEVICES : binds
    REGIONS ||--o{ USERS : belongs_to
    
    TRACKS ||--o{ REPORTS : aggregates
    TRACKS ||--o{ TRACK_HISTORY : records_movement
    TRACKS ||--o{ ALERTS : triggers
    
    ALERTS ||--o{ ALERT_RESPONSES : receives
    USERS ||--o{ ALERT_RESPONSES : replies
```

---

## 2. ĐỊNH NGHĨA KIỂU DỮ LIỆU ĐẶC THÙ (ENUMERATIONS)

Trong PostgreSQL, chúng ta định nghĩa sẵn các ENUM để tối ưu không gian lưu trữ và đảm bảo tính toàn vẹn dữ liệu ở cấp độ Database:

- `enum_user_role`: `('CITIZEN', 'OPERATOR', 'WARD_ADMIN', 'PROVINCE_ADMIN', 'NATIONAL_ADMIN')`
- `enum_system_state`: `('PEACETIME', 'NATIONAL_ALERT', 'LOCKDOWN')`
- `enum_object_type`: `('UAV_SMALL', 'UAV_LARGE', 'AIRCRAFT', 'BIRD', 'BALLOON', 'UNKNOWN')`
- `enum_obs_status`: `('SEEN', 'NOT_SEEN', 'HEARD_ONLY')`
- `enum_track_status`: `('INVESTIGATING', 'ACTIVE', 'LOST', 'INTERCEPTED', 'ARCHIVED')`
- `enum_alert_severity`: `('INFO', 'LOW', 'MODERATE', 'HIGH', 'CRITICAL')`

---

## 3. CHI TIẾT TỪNG BẢNG (TABLE SPECIFICATIONS)

### 3.1 Nhóm Quản Trị Hệ Thống & Phân Quyền (System & Identity)

#### Bảng `regions` (Khu vực hành chính)
Lưu trữ đa giác ranh giới địa lý để phân quyền admin.
- `code` (VARCHAR 20, **PK**): Mã hành chính (VD: VN-HN-HK).
- `name` (VARCHAR 100): Tên khu vực.
- `level` (INTEGER): Phân cấp (1: Tỉnh, 2: Huyện, 3: Xã).
- `parent_code` (VARCHAR 20, **FK**): Trỏ về `code` của cha.
- `boundary` (**GEOMETRY(MultiPolygon, 4326)**): Đường bao ranh giới thực tế.

#### Bảng `users` (Danh tính & User)
- `id` (UUID, **PK**, Default: `uuid_generate_v4()`): Mã định danh.
- `cccd_vneid` (VARCHAR 20, Unique, Index): Căn cước công dân / VNeID.
- `full_name` (VARCHAR 100): Họ và tên.
- `role` (`enum_user_role`, Default: 'CITIZEN', Index): Cấp bậc.
- `phone_number` (VARCHAR 15, Unique, Nullable): SĐT liên hệ.
- `region_code` (VARCHAR 20, **FK**, Index): Chịu sự quản lý của Region nào.
- `trust_score` (DECIMAL 5,2, Default: 10.00): Điểm tín nhiệm, tối đa 100.
- `last_known_location` (**GEOMETRY(Point, 4326)**): Tọa độ cập nhật mới nhất (dùng để quét còi báo động).
- `is_active` (BOOLEAN, Default: true): Trạng thái tài khoản.
- `created_at`, `updated_at` (TIMESTAMPTZ).

#### Bảng `user_devices` (Thiết bị nhận Push)
- `id` (UUID, **PK**).
- `user_id` (UUID, **FK**).
- `fcm_token` (VARCHAR 500, Unique): Token Firebase Cloud Messaging đẩy cảnh báo.
- `device_os` (VARCHAR 50): 'iOS', 'Android', 'Web'.
- `last_active_at` (TIMESTAMPTZ).

---

### 3.2 Nhóm Thu Thập Dữ Liệu Tức Thời (Crowdsourcing)

#### Bảng `reports` (Báo cáo sơ cấp từ công dân)
**Chú ý:** Bảng này chịu tải INSERT cực cao, áp dụng **Table Partitioning** theo thời gian (Từng ngày).
- `id` (UUID, **PK**).
- `user_id` (UUID, **FK**, Index): Người báo cáo.
- `location` (**GEOMETRY(Point, 4326)**): Tọa độ lúc đứng bấm báo cáo.
- `bearing` (DECIMAL 5,2): Góc chỉ hướng (0.00 - 359.99).
- `object_type` (`enum_object_type`): Phân loại.
- `observation_status` (`enum_obs_status`): "Thấy" hay "Không thấy".
- `track_id` (UUID, **FK**, Nullable, Index): Null lúc mới tạo, sau khi AI quét gom chung thì gắn ID của Track vào.
- `trust_weight_applied` (DECIMAL 5,2): Tại thời điểm báo cáo, user này đang có uy tín bao nhiêu (Tránh thay đổi uy tín quá khứ).
- `created_at` (TIMESTAMPTZ, Index): Thời gian báo cực chuẩn (Đến ms).

---

### 3.3 Nhóm Xung Kích: Xử Lý Quỹ Đạo (Tracking Core)

#### Bảng `tracks` (Mục tiêu đang bay)
Bảng quan trọng nhất của Core Operator.
- `id` (UUID, **PK**).
- `status` (`enum_track_status`, Default: 'INVESTIGATING', Index): Trạng thái mục tiêu.
- `initial_report_time` (TIMESTAMPTZ): Điểm bùng phát đầu tiên.
- `current_location` (**GEOMETRY(Point, 4326)**): Tọa độ nội suy hiện tại.
- `current_bearing` (DECIMAL 5,2): Hướng bay hiện tại.
- `current_velocity_kmh` (DECIMAL 6,2): Vận tốc tính toán.
- `confidence_score` (DECIMAL 5,2): Trọng số tin cậy (0 - 100%).
- `route_polyline` (**GEOMETRY(LineString, 4326)**): Đường đứt nét nối các tọa độ đã bay qua.
- `predicted_corridor` (**GEOMETRY(Polygon, 4326)**): Mảnh ghép lõi! Đây là Đa giác Hình nón đón đầu hướng bay.
- `assigned_ward_code` (VARCHAR 20, **FK**): Thuộc quản lý của Tỉnh/Quận nào tại thời điểm đó.
- `updated_at` (TIMESTAMPTZ).

#### Bảng `track_history` (Lưu vết di chuyển để vẽ biểu đồ)
- `id` (UUID, **PK**).
- `track_id` (UUID, **FK**, Index).
- `recorded_at` (TIMESTAMPTZ): Thời điểm lưu.
- `location` (**GEOMETRY(Point, 4326)**): Vị trí lúc đó.
- `calculated_velocity` (DECIMAL 6,2).

---

### 3.4 Nhóm Cảnh Báo Phản Hồi (Alerting Loop)

#### Bảng `alerts` (Phát sóng báo động)
- `id` (UUID, **PK**).
- `track_id` (UUID, **FK**, Nullable).
- `severity` (`enum_alert_severity`).
- `target_polygon` (**GEOMETRY(Polygon, 4326)**): Khu vực rọi còi (Copy từ `predicted_corridor` của Track).
- `total_devices_pushed` (INTEGER): Có bao nhiêu thiết bị đã nhận Push.
- `created_at` (TIMESTAMPTZ).

#### Bảng `alert_responses` (Người dùng phản hồi còi)
- `id` (UUID, **PK**).
- `alert_id` (UUID, **FK**, Index).
- `user_id` (UUID, **FK**).
- `response_status` (`enum_obs_status`): User hú lên là "Thấy" hay "Không thấy".
- `location` (**GEOMETRY(Point, 4326)**): Vị trí lúc user bấm phản hồi.
- `created_at` (TIMESTAMPTZ).

---

### 3.5 Nhóm Lịch sử Vận hành (Audit & Security)

#### Bảng `system_state_audit` (Lịch sử Quốc gia)
Tuyệt đối không cấp quyền (GRANT) `UPDATE` hoặc `DELETE` cho bảng này, kể cả Admin. CHỈ `INSERT`.
- `id` (UUID, **PK**).
- `changed_by` (UUID, **FK**): Admin ID.
- `from_state` (`enum_system_state`).
- `to_state` (`enum_system_state`).
- `reason` (TEXT): Lý do chuyển (VD: Phát hiện xâm nhập không phận HD).
- `two_factor_verified` (BOOLEAN): Đã qua 2FA chưa.
- `created_at` (TIMESTAMPTZ).

---

## 4. CHIẾN LƯỢC TỐI ƯU HÓA (INDEXING & PARTITIONING STRATEGY)

### 4.1. Phân vùng dữ liệu (Table Partitioning)
- Bảng `reports` sẽ phình to ra tới hàng chục triệu row trong 1 ngày nếu có báo động. 
- **Giải pháp:** Sử dụng PostgreSQL Range Partitioning trên cột `created_at`.
  ```sql
  CREATE TABLE reports (...) PARTITION BY RANGE (created_at);
  CREATE TABLE reports_2026_01 PARTITION OF reports FOR VALUES FROM ('2026-01-01') TO ('2026-02-01');
  ```
- Lợi ích: Khi truy vấn Track hiện tại, DB chỉ quét 1 partition nhỏ của ngày hôm đó, trả kết quả tức thì.

### 4.2. Chỉ mục Không gian (Spatial GIST Indexes)
Đây là "Bùa hộ mệnh" để hệ thống không sập khi tìm xem ai đang lọt vào vùng báo động.
- Bắt buộc phải tạo GIST Index trên TẤT CẢ các cột GEOMETRY:
  ```sql
  CREATE INDEX idx_users_location ON users USING GIST (last_known_location);
  CREATE INDEX idx_reports_location ON reports USING GIST (location);
  CREATE INDEX idx_tracks_corridor ON tracks USING GIST (predicted_corridor);
  ```

### 4.3. Ví dụ Truy vấn Cốt Lõi (Core Queries Breakdown)

**Truy vấn 1: "Còi báo động lan truyền" (The Propagation Hit)**
Tình huống: Track #A vừa quét ra được hình nón `predicted_corridor` MỚI. Hãy tìm TẤT CẢ các thiết bị điện thoại nằm trong khu vực đó để đẩy Socket Alert.
```sql
SELECT d.fcm_token 
FROM users u
JOIN user_devices d ON u.id = d.user_id
WHERE ST_Contains(
    (SELECT predicted_corridor FROM tracks WHERE id = 'Track-A-UUID'), 
    u.last_known_location
);
```
*(Chạy chưa tới 5-10ms nhờ Spatial GIST Index!)*

**Truy vấn 2: Phân tích Cụm (Clustering) Dành cho Lập trình Backend (DB-Level)**
Tình huống: Operator khoanh 1 vùng bản đồ. Đếm số lượng UAV thô được báo cáo nằm trong vùng đó.
```sql
SELECT count(*), object_type
FROM reports
WHERE report_time > p_recent_time AND ST_Intersects(location, p_operator_drawn_polygon)
GROUP BY object_type;
```

---
> **KHUYẾN NGHỊ CUỐI CÙNG:**
> Kiến trúc này yêu cầu DBA (Database Admin) phải tuning cấu hình PostgreSQL file `postgresql.conf` cực kỳ cẩn thận cho phần cứng RAM lớn (Tăng `shared_buffers`, `work_mem` và `maintenance_work_mem` cho PostGIS). Tuyệt đối không xài config mặc định.




