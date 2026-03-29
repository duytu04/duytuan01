# Chien_Luoc_Kiem_Thu

**Document ID:** `VHR-UAV-6-QUALITY-ASSURANCE-CHIEN-LUOC-KIEM-THU`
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
TÀI LIỆU CHIẾN LƯỢC ĐẢM BẢO CHẤT LƯỢNG (QA/QC & TESTING STRATEGY)
Dự án: VHR-UAV

Vì đây là Hệ thống Cảnh báo Quốc gia (Mission-Critical System), việc để lọt rò rỉ bảo mật hoặc sai sót thuật toán đều không thể chấp nhận. Tiêu chuẩn Test phải cực kỳ khắt khe bám sát tiêu chuẩn "Fail-safe".

----------------------------------------------------------------------
1. CÁC CẤP ĐỘ KIỂM THỬ FRONTEND (REACT/HEROUI)
----------------------------------------------------------------------

A. Unit Testing (Kiểm thử Mức Hàm cốt lõi)
- Công cụ: Jest + React Testing Library.
- Trọng tâm:
  1. File `utils/math.ts`: Thuật toán Giao điểm tia (Ray intersection). Test 100 case với các tọa độ kinh Vĩ độ khác nhau xem có tính sai lệch không.
  2. `RoleGuard`: Truyền vào Role `CITIZEN` xem có render được nút "Chuyển State" của Admin không (Kỳ vọng: Render `null`).

B. Integration Testing (Kiểm thử Tích hợp Store & API)
- Trọng tâm:
  - Khi chọt API Login thành công trả JWT -> Zustand Store phải cập nhật đúng thông tin User.
  - Khi Server bắn Socket `system_state_changed` -> Giao diện phải tự động thay màu đỏ (Lockdown) mà không cần f5 trình duyệt.

C. End-to-End (E2E) UI Testing
- Công cụ: Cypress / Playwright.
- Trọng tâm UX giả lập:
  - Viết kịch bản: Mở App trình duyệt Mobile ảo -> Bấm nút "Báo Cáo" -> Kéo la bàn -> Bấm Gửi. Yêu cầu thời gian Test Runner thực thi thao tác đó < 3 giây (Đảm bảo flow mượt).

----------------------------------------------------------------------
2. TÌNH HUỐNG KIỂM THỬ ĐẶC THÙ HỆ THỐNG (EDGE CASES - MUST TEST)
----------------------------------------------------------------------
* Tình huống 1 (The Chaos Test): Cố tình tạo 10,000 báo cáo "Thấy" nhưng mỗi báo cáo chỉ về một hướng khác nhau hoàn toàn.
  -> Kỳ vọng: Thuật toán Backend/Frontend phải "thả" hết vào nhiễu (Outlier), hoặc Track.confidence tụt về 0%, KHÔNG vẽ được hình nón kéo đi.

* Tình huống 2 (The Blinder Test): Giả định mất kết nối mạng.
  -> Kỳ vọng Frontend: Nút gửi báo cáo không bị đơ, mà đổi thành "Lưu vào hàng đợi Local". Khi có mạng lại tự động Sync (Offline-first / PWA Service Worker).

* Tình huống 3 (The Render Crash Test): Bắn 1 triệu điểm ảnh rác lên Bản đồ (Map Component).
  -> Kỳ vọng: Firefox/Chrome không bị out of memory (Out of Memory Crash). React phải tự động gộp (Cluster) hoặc ẩn bớt điểm (Level of Detail). (Đây là bài toán performance tuning cực khó).

----------------------------------------------------------------------
3. QUY TRÌNH KÝ DUYỆT (SIGN-OFF)
----------------------------------------------------------------------
- Không ai được Merge code vào nhánh `main` nếu Test Coverage của các thư mục lõi (State, Auth, AuthStore) < 95%.
- Security Scan bắt buộc mỗi lần PR (Chống nhét key Mapbox giả vào Github).




