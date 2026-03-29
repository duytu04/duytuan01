# Nhóm Chức năng 5: Thao tác Quỹ đạo Thủ công (Sprint 4)

**Document ID:** `VHR-UAV-8-FEATURE-LOG-SP4-05`
**Version:** `1.0`
**Status:** `Hoàn thành (Sprint 4)`
**Date:** `2026-02-28`

## 1. Mục tiêu Human-in-the-loop
Mặc dù thuật toán tự động gộp (Clustering) hoạt động hiệu quả, nhưng trong các tình huống UAV bay song song hoặc nhiễu loạn cao, con người cần can thiệp để đính chính dữ liệu.

## 2. Công cụ Chia tách (Split Track)
- **Tình huống:** Khi 2 UAV bay quá gần khiến hệ thống nhận nhầm thành 1 Track.
- **Thao tác:** Operator sử dụng công cụ "Kéo thả/Khoanh vùng" các báo cáo bị gộp nhầm và chọn lệnh **Split**.
- **Kết quả:** Hệ thống tạo ra 2 UUID Track riêng biệt với các đường bay song song.

## 3. Công cụ Hợp nhất (Merge Track)
- **Tình huống:** Khi 1 UAV bay qua vùng mù khiến Track bị đứt đoạn thành 2 phần.
- **Thao tác:** Chọn 2 chuỗi Polyline rời rạc và thực hiện lệnh **Merge**.
- **Kết quả:** Quỹ đạo được nối liền, vận tốc được tính toán lại dựa trên khoảng cách và thời gian gián đoạn.

## 4. Giao diện Chỉ huy trên Bản đồ
- Tích hợp thanh công cụ (Toolbar) mini ở góc trái bản đồ.
- Icons minh họa trực quan: **Merge (Hợp nhất)** và **Scissors (Chia tách)**.
- Giao diện có độ phản hồi cao, hỗ trợ thao tác nhanh cho Operator trong điều kiện tác chiến khẩn cấp.
