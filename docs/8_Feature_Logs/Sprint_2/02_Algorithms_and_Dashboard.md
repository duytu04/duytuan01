# Nhóm Chức năng 2: Thuật toán Cốt lõi & Dashboard Điều hành (Sprint 2)

**Document ID:** `VHR-UAV-8-FEATURE-LOG-SP2-02`
**Version:** `1.0`
**Status:** `Hoàn thành (Sprint 2)`
**Date:** `2026-02-28`

## 1. Thuật toán Lượng giác Hình cầu (Triangulation / Ray Intersection)
Viết module `src/utils/trackingAlgorithm.ts` làm lõi bản đồ hệ thống:
- Sử dụng công thức Lượng giác Hình cầu (Spherical Trigonometry) do Trái Đất là một khối cầu.
- Cho phép nhận 2 tập tọa độ GPS & hướng truyền tín hiệu (Compass Bearing) để tính chính xác Giao điểm cắt ngang của chúng trên không trung (Tọa độ UAV mục tiêu).
- Khử nhiễu: Tự động loại bỏ và trả về `null` trong trường hợp 2 tia tạo thành đường thẳng phân kỳ hoặc song song.

## 2. Hệ thống Trust Score (Điểm Tin Cậy Đa lới)
Viết module `src/utils/trustScore.ts` mô phỏng lõi phòng vệ của hệ thống trước rác báo cáo:
- Tự động gán Base Score tùy vào `UserRole` (National Admin cực cao `100`, Citizen thường mốc cơ sở `40`).
- Mở rộng (Tương lai): Xử lý Bonus Score nếu báo cáo có đính kèm video bằng chứng.

## 3. Mock Data Generator & Logic Phân cụm (Clustering)
- File `mockData.ts` được thiết lập để giả lập API trả về cấu trúc mảng `Report[]` liên tục quanh Hà Nội.
- Thuật toán Cluster (Gom cụm không gian/thời gian): Tự động quét 2 báo cáo nếu cùng chủng loại, sai lệch khoảng cách `< 2km` và thời gian `< 5 phút` thì tự động ghép chúng thành một cụm `CLUSTER-ID`, loại bỏ tình trạng spam màn hình điều hành.

## 4. Bảng điều khiển Tình báo (Operator Dashboard - ReportList.tsx)
- Kế thừa component `Table`, `Chip`, `Input` chất lượng cao từ HeroUI để render dữ liệu báo cáo mượt mà nhất.
- Responsive, ghim thanh tiêu đề (`isHeaderSticky`) ở khung nhỏ.
- Có bộ đếm và phân loại realtime để trinh sát đánh giá nhanh tình hình ngay khi vào trang `/reports`.
