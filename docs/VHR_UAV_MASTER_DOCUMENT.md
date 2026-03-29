# VHR-UAV Enterprise Design Baseline
**Document ID:** `VHR-UAV-VHR-UAV-MASTER-DOCUMENT`
**Version:** `2.0`
**Owner:** `VHR-UAV Architecture Board`
**Last Updated:** `2026-02-28`
**Status:** `Approved Enterprise Baseline`

## 1. Purpose and Scope
Tài liệu này thống nhất chuẩn thiết kế doanh nghiệp cho toàn bộ thư mục `docs`, dùng làm baseline cho:
- Yêu cầu nghiệp vụ và hệ thống (BRD/SRS)
- Thiết kế kỹ thuật (SDD)
- QA/DevOps và tiêu chí phát hành
- Quản trị thay đổi tài liệu

Phạm vi áp dụng: Web app VHR-UAV, API, WebSocket, cơ sở dữ liệu, vận hành triển khai.

## 2. Reference Documents
- `docs/1_Requirements/Dac_Ta_He_Thong.md`
- `docs/1_Requirements/Tai_Lieu_Chuc_Nang_Chi_Tiet.md`
- `docs/1_Requirements/Chi_Tiet_Luong_Nghiep_Vu.md`
- `docs/3_Architecture/Kien_Truc_He_Thong.md`
- `docs/3_Architecture/Thiet_Ke_Co_So_Du_Lieu.md`
- `docs/3_Architecture/Thiet_Ke_API_REST_Websocket.md`
- `docs/4_UI_UX/Thiet_Ke_UI_UX.md`
- `docs/6_Quality_Assurance/Chien_Luoc_Kiem_Thu.md`
- `docs/7_DevOps_Deployment/Quy_Trinh_CI_CD.md`

## 3. Business Context
Mục tiêu hệ thống:
- Thu thập báo cáo phát hiện thiết bị bay từ nhiều nguồn người dùng
- Hợp nhất dữ liệu để hình thành track theo thời gian thực
- Cảnh báo theo vùng nguy cơ dựa trên hướng và quỹ đạo dự báo

Nguyên tắc điều hành:
- State-driven operations: `PEACETIME`, `NATIONAL_ALERT`, `LOCKDOWN`
- RBAC và phạm vi dữ liệu theo vùng địa lý
- Human-in-the-loop và kiểm soát nhiễu dữ liệu

## 4. Functional Baseline
Nhóm chức năng bắt buộc:
1. Xác thực và phân quyền: đăng nhập, 2FA cho cấp quản trị, route/API guard.
2. Thu nhận báo cáo: vị trí, hướng, loại mục tiêu, thời gian.
3. Xử lý hợp nhất: gom cụm báo cáo, cập nhật track, quản lý confidence.
4. Lan truyền cảnh báo: tính corridor, push notification, phản hồi thấy/không thấy.
5. Giám sát vận hành: dashboard, audit log, lịch sử cảnh báo.

Yêu cầu traceability:
- Mỗi user story phải ánh xạ ít nhất 1 API, 1 test case và 1 tiêu chí nghiệm thu.

## 5. Non-functional Baseline (NFR)
Các chỉ tiêu tối thiểu:
- Hiệu năng: thao tác gửi báo cáo thành công dưới 5 giây ở điều kiện mạng tiêu chuẩn.
- Sẵn sàng: triển khai zero/near-zero downtime khi phát hành.
- Bảo mật: bắt buộc TLS, JWT có thời hạn, 2FA cho role nhạy cảm.
- Quan sát hệ thống: logging chuẩn hóa, metrics theo service, trace cho request lỗi.
- Khả năng mở rộng: hỗ trợ tăng tải theo chiều ngang cho API và socket workers.

## 6. Technical Architecture Baseline
Stack hiện hành:
- Frontend: React + TypeScript + Vite
- State và data-fetching: Zustand + React Query
- Realtime: REST + WebSocket
- Data: PostgreSQL + PostGIS

Ràng buộc kiến trúc:
- API theo versioning (`/api/v1/...`)
- Chuẩn response/error thống nhất toàn hệ thống
- Dữ liệu không gian bắt buộc có index phù hợp (`GIST`) cho truy vấn vùng
- Audit log dạng append-only cho hành động quản trị quan trọng

## 7. Data and Integration Standards
Quy ước dữ liệu:
- Thời gian dùng UTC (`ISO-8601`)
- Tọa độ theo WGS84
- Idempotency key cho các thao tác ghi quan trọng có khả năng retry

Quy ước API:
- REST cho CRUD, WebSocket cho event thời gian thực
- Có schema validation ở biên API
- Contract API phải được versioned và kiểm thử contract trước khi merge

## 8. Security and Compliance Baseline
Kiểm soát bắt buộc:
- RBAC theo vai trò và theo vùng dữ liệu
- Rate limit cho endpoint báo cáo
- Mã hóa dữ liệu nhạy cảm khi lưu trữ
- Lưu vết audit với actor, action, timestamp, correlation id

## 9. Quality Gates and Release Governance
Pull request chỉ được merge khi đạt:
1. Lint và type check pass.
2. Unit/integration tests pass.
3. Security scan không có lỗ hổng mức nghiêm trọng.
4. Build artifact thành công.
5. Có bằng chứng test cho thay đổi chức năng chính.

Release checklist:
1. Đã cập nhật changelog.
2. Có kế hoạch rollback.
3. Có kết quả smoke test trên môi trường staging.

## 10. Delivery Plan Alignment
Sprint backlog hiện tại vẫn dùng được, nhưng phải bổ sung cho mỗi task:
- Acceptance criteria rõ ràng, đo được
- Phụ thuộc kỹ thuật (dependency)
- Test scope (unit/integration/e2e)
- Rủi ro và phương án giảm thiểu

## 11. Document Governance
Quy tắc chuẩn hóa tài liệu trong `docs`:
1. Mỗi file phải có: mục đích, phạm vi, định nghĩa thuật ngữ, thay đổi phiên bản.
2. Không dùng ngôn ngữ khẩu hiệu; dùng ngôn ngữ kiểm chứng và đo lường được.
3. Mọi số liệu hiệu năng phải có ngữ cảnh đo hoặc giả định.
4. Mọi thay đổi kiến trúc phải cập nhật file này trước khi triển khai.

## 12. Gap Summary from Current Docs Review
Khoảng cách đã nhận diện trong bộ tài liệu hiện tại:
1. Giọng văn chưa đồng nhất chuẩn doanh nghiệp (nhiều khẩu hiệu, ít tiêu chí đo lường).
2. Thiếu mục traceability xuyên suốt từ yêu cầu tới test và release.
3. Thiếu baseline NFR rõ ràng theo SLA/SLO.
4. `INDEX.md` tham chiếu thư mục `8_Developer_Guide` chưa tồn tại.
5. Một số file chưa có metadata chuẩn (document id, version, owner, status).

## 13. Mandatory Next Actions
1. Chuẩn hóa header metadata cho toàn bộ file trong `docs`.
2. Bổ sung ma trận traceability (Requirement -> Story -> API -> Test -> Release).
3. Chuẩn hóa template backlog task theo format enterprise.
4. Rà soát security controls và cập nhật test cases tương ứng trong QA strategy.


