# Quy_Trinh_CI_CD

**Document ID:** `VHR-UAV-7-DEVOPS-DEPLOYMENT-QUY-TRINH-CI-CD`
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
QUY TRÌNH TÍCH HỢP VÀ TRIỂN KHAI LIÊN TỤC (CI/CD & DEPLOYMENT STRATEGY)
Dự án: VHR-UAV

Phần này quy định nghiêm ngặt về vòng đời từ dòng code của Developer cho đến khi Build & Deploy lên Server thực tế, phục vụ hệ thống cảnh báo Quốc gia.

----------------------------------------------------------------------
1. QUẢN LÝ NHÁNH & MÃ NGUỒN (GIT FLOW & BRANCHING)
----------------------------------------------------------------------
Áp dụng GitHub Flow (chuẩn Enterprise):
- Nhánh `main`: Tương đương môi trường Production. Mã nguồn trên nhánh này LÚC NÀO CŨNG PHẢI SẴN SÀNG TRIỂN KHAI VÀ KHÔNG CÓ BUG BIẾT TRƯỚC. Code cực kỳ ổn định.
- Nhánh `staging`: Môi trường kiểm thử nội bộ (UAT). Dành cho Tester (QA) và National Admin duyệt duyệt tính năng / giao diện.
- Nhánh `feature/*` (VD: `feature/RBAC-Login`, `feature/Propagation-Loop`): Nhánh của Developer tạo ra từ `main`. Viết code ở đây.

Quy định khắt khe: (Mọi thứ đều đi qua Pull Request)
- Cấm PUSH thẳng (Direct push) vào `main` hoặc `staging` dưới mọi hình thức, kể cả Admin xịn nhất.

----------------------------------------------------------------------
2. PIPELINE TÍCH HỢP LIÊN TỤC (CI PIPELINE - GITHUB ACTIONS)
----------------------------------------------------------------------
Mọi Pull Request (PR) gộp code vào `main` hoặc `staging` phải vượt qua các Check sau (Tự động tự chạy bởi Server CI):
1. **Linter / Type Checking**: `npm run lint` & `tsc --noEmit`. Đảm bảo code chuẩn TypeScript, không có `any`, không rác.
2. **Unit Tests (Jest)**: Chạy > 100 Tests cốt lõi. Code coverage phải lọt qua > 85%. Fail 1 test, Block PR.
3. **Security Scan**: (VD dùng SonarQube / Dependabot) quét xem có lộ file `.env` hoặc sử dụng các thư viện NPM dính lỗ hổng bảo mật rách nát (CVE) hay chưa.
4. **Build Check**: `npm run build` xem Vite có nổ lỗi (Vd: thiếu RAM) trước khi lên mâm không.

----------------------------------------------------------------------
3. PIPELINE TRIỂN KHAI LIÊN TỤC (CD OUT-PIPELINE)
----------------------------------------------------------------------

A. ĐÓNG GÓI DOCKER (DOCKERIZATION)
- App React/Vite này không đẩy thư mục `dist` thẳng lên Server. Bắt buộc BUILD thành 1 cục Docker Image.
- Dockerfile gồm 2 Stage (Multi-stage Build):
  + Stage 1: (NodeJS Image) - Nhận Source code -> `npm install` -> `npm run build` (Tạo cục tĩnh siêu nhẹ).
  + Stage 2: (Nginx Image Alpine) - Cài Nginx cấu hình siêu tiết kiệm -> Nhận cục tĩnh kia ném vào thư mục `/html`. Chế độ Read-Only.

B. MÔI TRƯỜNG DOCKER REGISTRY
- Image xong được đẩy lên 1 kho chứa Nội Bộ (Private Registry) (VD: AWS ECR, Gitlab Registry), không public lung tung.

C. TRIỂN KHAI LÊN MÁY CHỦ (PRODUCTION SERVER)
- Cấu hình hạ tầng: Multi-zone Kubernetes Cluster / Docker Swarm (Chống chết nguyên cụm). Trái tim phân tán.
- Load Balancer: Điều hướng Traffic đầu vào đi qua hệ thống WAF (Web Application Firewall) chuyên lọc các cú Request bẩn DDoS chặn tại viền Cổng bảo mật quốc gia, trước khi trượt tới File Frontend.
- Chiến lược "Cập nhật không sụp chờ" (Zero-Downtime Deployment):
  + Áp dụng cách Blue-Green (Hoạt động song song) hoặc Rolling Update (Thay thế từng Pod nhỏ lẻ). Khách hàng không bao giờ biết ứng dụng vừa được cập nhật, không có giây nào hiện lỗi 404/503.

----------------------------------------------------------------------
KẾT QUẢ VẬN HÀNH
----------------------------------------------------------------------
Trọn bộ quy chuẩn DevOps này kết hợp với chuẩn Scrum (tài liệu Agile) và Phân rã Thuật toán, giúp VHR-UAV trở thành một dự án "Chống Đạn", vừa Agile trong việc phát triển Code mới (Mở rộng cho Machine Learning tương lai), vừa cực kỳ Rắn Rỏi trong vòng cung chất lượng.
Mọi Code lên Production đều đạt Mức Độ Quân Sụ (Military-Grade).




