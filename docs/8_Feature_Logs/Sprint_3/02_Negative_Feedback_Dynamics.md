# Nhóm Chức năng 2: Cơ chế Phản hồi Phủ định & Triệt tiêu Track (Sprint 3)

**Document ID:** `VHR-UAV-8-FEATURE-LOG-SP3-02`
**Version:** `1.0`
**Status:** `Hoàn thành (Sprint 3)`
**Date:** `2026-02-28`

## 1. Nguyên lý "Negative Feedback"
Trong trinh sát cộng đồng, việc xác nhận "Không thấy mục tiêu" có giá trị tình báo cực lớn. Nó giúp hệ thống giảm thiểu các báo cáo giả mạo hoặc nhận diện UAV đã bị tiêu diệt hoặc thay đổi hướng bay đột ngột.

## 2. Tương tác Người dùng (Alert Response)
Trên màn hình Red Alert, ngoài nút xác nhận "Tôi thấy", người dùng có tùy chọn:
- **Nút "KHÔNG THẤY" (Negative Confirmation):** Gửi một tín hiệu phủ định về tọa độ hiện tại của người dùng.
- **Ghi chú bổ sung:** Cho phép nhập nhanh thông tin như "Bầu trời quang đãng", "Không có tiếng động cơ".

## 3. Logic Giảm Độ Tin Cậy (Confidence Decay)
- **Tỉ lệ Phủ định:** Nếu trong một vùng Corridor dự kiến, tỉ lệ phản hồi "Không thấy" vượt quá một ngưỡng nhất định (vd: 60%), hệ thống sẽ tự động hạ mức `Confidence` của Track đó.
- **Triệt tiêu Track:** Khi Confidence giảm xuống mức cực thấp (vd: < 20%), Track sẽ chuyển trạng thái sang `LOST` và biến mất khỏi bản đồ Tactical Map của công dân để tránh gây hoang mang.

## 4. Ý nghĩa Thực chiến
Giúp làm sạch bản đồ chiến thuật, tránh tình trạng "Ghost Tracks" (Quỹ đạo ma) gây phân tán lực lượng phòng không và người dân.
