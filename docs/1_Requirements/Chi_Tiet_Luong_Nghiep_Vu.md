# Chi_Tiet_Luong_Nghiep_Vu

**Document ID:** `VHR-UAV-1-REQUIREMENTS-CHI-TIET-LUONG-NGHIEP-VU`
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
TÀI LIỆU CHI TIẾT LUỒNG NGHIỆP VỤ HỆ THỐNG VHR-UAV
(System Flow & Propagation Loop Documentation)

----------------------------------------------------------------------
PHẦN I. TỔNG QUAN CÁC LUỒNG NGHIỆP VỤ (SYSTEM FLOWS)
----------------------------------------------------------------------
Hệ thống VHR-UAV vận hành dựa trên 4 luồng nghiệp vụ chính, gắn kết chặt chẽ với nhau:

1. Luồng Xác thực & Phân quyền (Auth & RBAC Flow): 
   Xác định "Ai" được phép làm "Gì" dựa trên Trạng thái Quốc gia (State).
2. Luồng Báo cáo Sơ cấp (Primary Reporting Flow): 
   Cách công dân/operator nhập liệu một cảnh báo nhanh nhất.
3. Luồng Xử lý Trung tâm (Core Processing Engine): 
   Hệ thống thuật toán gộp (merge) các điểm báo cáo lẻ tẻ thành một Quỹ đạo bay (Track).
4. Luồng Lan truyền Cảnh báo (Propagation Loop): THÀNH PHẦN QUAN TRỌNG NHẤT. 
   Cách hệ thống dự đoán hướng đi và bắn cảnh báo đốn đầu mục tiêu.

----------------------------------------------------------------------
PHẦN II. ĐẶC TẢ CHI TIẾT LUỒNG LAN TRUYỀN CẢNH BÁO (THE PROPAGATION LOOP)
----------------------------------------------------------------------
Đây là "Trái tim" của toàn bộ nền tảng VHR-UAV. Luồng này biến lực lượng quần chúng nhân dân thành một mạng lưới "Radar sống" tự động cập nhật và lan truyền theo thời gian thực.

=== SƠ ĐỒ KHỐI VÒNG LẶP LAN TRUYỀN (MERMAID) ===
(Bạn có thể sử dụng các công cụ render Markdown/Mermaid để xem trực quan sơ đồ này)

```mermaid
graph TD
    %% Khai báo các Actor và Hệ thống
    UserA((Người dùng A\nPhát hiện Nhóm 1))
    Sys[Hệ thống Trung Tâm\nVHR-UAV Engine]
    UserGroupB((Nhóm Người dùng B\nTrong vùng nguy hiểm))
    UserGroupC((Nhóm Người dùng C\nTrong vùng tiếp theo))

    %% Bước 1: Phát hiện
    UserA -- "1. BÁO CÁO NHANH\n(Tọa độ X1, Hướng, Loại UAV)" --> Sys

    %% Bước 2: Xử lý và Dự đoán
    Sys -- "2. TẠO TRACK MỚI\nTính toán Vector bay" --> Sys
    Sys -- "3. DỰNG CORRIDOR\nKhoanh vùng nón cụt phía trước" --> Sys

    %% Bước 3: Cảnh báo lan truyền
    Sys -- "4. BẮN ALERT\n(Push Notification / Web Socket)" --> UserGroupB

    %% Bước 4: Phản hồi
    UserGroupB -- "5A. BẤM 'THẤY'\n(Có mục tiêu bay qua)" --> Sys
    UserGroupB -- "5B. BẤM 'KHÔNG THẤY'\n(Trời quang mây tạnh)" --> Sys

    %% Bước 5: Cập nhật & Lặp lại
    Sys -- "6. CẬP NHẬT TRACK\n(Chỉnh lại hướng, Tăng/Giảm Confidence)" --> Sys
    Sys -- "7. DỰNG CORRIDOR MỚI\n(Tiến về phía trước)" --> Sys
    Sys -- "8. BẮN ALERT\n(Vòng lặp tiếp tục)" --> UserGroupC
    
    %% Bước 6: Archive
    Sys -. "9. KẾT THÚC TRACK\n(Nếu quá nhiều 'Không Thấy')" .-> Archive[(Lưu trữ\nHồ sơ Track)]

    style UserA fill:#f9f,stroke:#333,stroke-width:2px
    style Sys fill:#bbf,stroke:#333,stroke-width:4px
    style UserGroupB fill:#dfd,stroke:#333,stroke-width:2px
    style UserGroupC fill:#dfd,stroke:#333,stroke-width:2px
```

=== GIẢI THÍCH CHI TIẾT 6 BƯỚC CỦA VÒNG LẶP ===

BƯỚC 1: PHÁT HIỆN BAN ĐẦU (THE SPARK)
- Hành động: Người dùng A (Citizen hoặc Operator) đang đứng gác, bất ngờ nghe tiếng động cơ hoặc nhìn thấy một chấm bay thấp.
- Input trên App: Kéo mở điện thoại -> Ứng dụng lấy ngay Tọa độ GPS -> Người dùng vuốt thanh la bàn chỉ về hướng mục tiêu -> Bấm gửi.
- Output: Server nhận được 1 `Report` (Chứa: lat, lng, bearing, timestamp).

BƯỚC 2: DỰNG HÀNH LANG DỰ ĐOÁN (THE CORRIDOR ENGINE)
- Logic Hệ Thống: 
  + Từ tọa độ của A, hệ thống vẽ một Đường thẳng theo hướng A chỉ (Bearing).
  + Thuật toán áp dụng Vận tốc dự kiến (Dựa vào loại vật thể A chọn, vd: UAV thường bay 100km/h).
  + Hệ thống tạo ra một hình Đa giác (Polygon) dạng nón cụt (Corridor) kéo dài về phía trước khoảng 10km (tương đương 6 phút bay). Bề rộng nón loe ra để bù trừ sai số mắt nhìn lờ mờ của A.

BƯỚC 3: CẢNH BÁO LAN TRUYỀN ĐÓN ĐẦU (THE WAVE)
- Truy vấn Không gian (Spatial Query): Database lập tức quét xem "Lúc này, trên cả nước, có bao nhiêu máy điện thoại đang mở App nằm BÊN TRONG cái vùng Corridor 10km kia?".
- Hành động: Giả sử tìm được 500 người dùng (Nhóm B). Hệ thống bắn Websocket / Push Notification khẩn cấp đến đúng 500 người này.
- UI hiển thị (Anti-chaos): Báo động Vàng. Thông điệp hiện lên: *"Khu vực của bạn nằm trong đường bay dự kiến của Vật thể lạ. Yêu cầu quan sát bầu trời hướng Tây-Nam. Bấm xác nhận ngay: BAO LÂU NỮA BẠN SẼ THẤY? HOẶC KHÔNG THẤY?"*

BƯỚC 4: BÁO CÁO TIẾP DIỄN TỪ NGƯỜI NHẬN LỆNH (THE ECHO)
- 500 người dùng B ngước lên trời. Trong đó:
  + 5 người dùng bấm: "TÔI THẤY! Nó vừa bay ngang qua đầu tôi". (Sinh ra 5 Report Thấy).
  + 495 người dùng bấm: "KHÔNG THẤY GÌ CẢ". (Sinh ra 495 Report Phủ định - Negative Report).

BƯỚC 5: CẬP NHẬT ĐƯỜNG BAY VÀ TIẾN HÓA (TRACK MATURATION)
- Toán học Hội Tụ: 
  + Hệ thống lấy tọa độ của 5 người "THẤY" nối với tọa độ gốc của A lúc nãy. Áp dụng thuật toán "Giao điểm đa hướng", hệ thống chốt được CHÍNH XÁC vận tốc thực tế của UAV là 120km/h và hướng bay hơi lệch đi 5 độ so với A báo.
- Nâng cấp độ tin cậy (Confidence Boost): Track này chuyển từ "Đang nghi ngờ" thành "Cực kỳ nguy hiểm (Độ chính xác 99%)" vì đã có người thứ 2 thấy nó ở một xã khác.
- Lặp lại Vòng Quay: Với quỹ đạo mới, hệ thống tiếp tục phóng ra một Corridor mới dài 15km nữa về phía trước. Và Nhóm Người dùng C nằm trong xã kế tiếp lập tức bị hú còi báo động. Cuộc rượt đuổi bằng thuật toán và con mắt con người diễn ra liên tục.

BƯỚC 6: TRIỆT TIÊU SỰ KIỆN (TRACK DEMISE)
- Nếu Track bay vào rừng rậm, không có ai ở đó để "Thấy". Hoặc UAV bị lực lượng PK bắn hạ rớt xuống ruộng.
- Lúc này, Corridor vẫn phóng tới xã D. Nhưng 100% người dùng xã D bấm nút "TÔI KHÔNG THẤY".
- Hệ thống nhận diện: "Đã quá thời gian dự kiến 10 phút, hàng loạt Negative Report báo về".
- Xử lý: Độ tin cậy (Confidence) giảm mạnh. Track tự động chuyển trạng thái từ `ACTIVE` sang `LOST` và cuối cùng là `ARCHIVED`. Chấm dứt cảnh báo toàn khu vực để người dân trở lại sinh hoạt bình thường.

----------------------------------------------------------------------
PHẦN III. SỰ KẾT HỢP CỰC ĐỈNH VỚI RBAC & STATE MACHINE
----------------------------------------------------------------------
Luồng Propagation Loop này không phải lúc nào cũng chạy tự do mà bị xích lại bởi 2 lõi hệ thống khác:

1. Bị khóa bởi State Machine:
- Ở trạng thái `PEACETIME` (Thời bình): Vòng lặp này CHẾT HOÀN TOÀN. App người dân tải về chỉ hiện cái màn hình giới thiệu.
- Ở trạng thái `NATIONAL_ALERT`: Vòng lặp này BUNG ĐA DẠNG. Cả triệu người dùng có thể kích hoạt Corridor.

2. Bị kiểm soát bởi RBAC (Phân quyền):
- Một công dân A ở Quận 1 TP.HCM tạo Report -> Corridor phóng tới Quận 3.
- Công dân ở Quận 3 nhận được Còi.
- Tuy nhiên, chỉ có Admin Thành Phố HCM (Province Admin) mới nhìn thấy TOÀN CẢNH cái Track vắt ngang bản đồ từ Q1 sang Q3. Công dân ở Q1 và Q3 MÃI MÃI KHÔNG BAO GIỜ được xem toàn bộ đường thẳng đó (Bảo mật quân sự). Họ chỉ biết việc góc trời của họ.

----------------------------------------------------------------------
KẾT LUẬN
----------------------------------------------------------------------
Luồng Lan Truyền Cảnh Báo (Propagation Loop) là minh chứng rõ nhất cho nguyên tắc "Progressive Accuracy" và "Human-in-the-loop". Nó sử dụng sức mạnh đám đông nhưng được kiểm duyệt qua lưới lọc giao điểm không gian, biến một mớ bòng bong thông tin trở thành một Quỹ đạo tên lửa chính xác, đập chết nhược điểm không có Radar.




