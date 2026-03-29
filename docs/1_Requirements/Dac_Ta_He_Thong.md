# Dac_Ta_He_Thong

**Document ID:** `VHR-UAV-1-REQUIREMENTS-DAC-TA-HE-THONG`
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
TÀI LIỆU ĐẶC TẢ YÊU CẦU HỆ THỐNG CHI TIẾT (SOFTWARE REQUIREMENT SPECIFICATION)
DỰ ÁN: HỆ THỐNG XÁC ĐỊNH – THEO DÕI – TỔNG HỢP – CẢNH BÁO THIẾT BỊ BAY
(Community-based Aerial Object Detection & Tracking System)

Phiên bản: 1.0

====================================================================
PHẦN I – TỔNG QUAN CHIẾN LƯỢC
====================================================================

1. Bối cảnh & vấn đề cần giải quyết
Trong điều kiện chiến tranh công nghệ cao, các phương tiện tác chiến điện tử có thể dễ dàng xâm nhập và vô hiệu hóa mạng lưới radar và cảm biến kỹ thuật truyền thống thông qua việc chế áp, gây nhiễu, hoặc tấn công vật lý trực tiếp. Đặc biệt, sự ra đời của các thiết bị bay không người lái nhỏ gọn (UAV, drone cảm tử) với diện tích phản xạ radar vô cùng thấp, kết hợp với chiến thuật bay bám địa hình sát mặt đất khiến thế trận phòng không truyền thống gặp nhiều "điểm mù".
Tuy nhiên, yếu tố con người với khả năng quan sát bằng mắt thường, thính giác tinh nhạy và tư duy logic lại không thể bị "gây nhiễu" theo cách điện tử. Trong nhiều tình huống, quần chúng nhân dân có thể phát hiện mục tiêu bay thấp từ rất sớm.

➡️ Do đó, hệ thống này ra đời với phương châm cốt lõi:
- Huy động sức mạnh toàn dân (Crowdsourcing) kết hợp với lực lượng vũ trang địa phương.
- Cung cấp một nền tảng thu thập, hợp nhất và xác thực thông tin báo cáo một cách khoa học.
- Tự động tái dựng đường bay, vị trí dự kiến, hướng di chuyển dựa trên thuật toán hình học không gian.
- Phát đi cảnh báo lan truyền theo cả chiều không gian và thời gian thực, đi trước hướng di chuyển của mục tiêu.

2. Mục tiêu hệ thống
2.1 Mục tiêu nghiệp vụ
- Tình báo cộng đồng: Phát hiện sớm sự xuất hiện của các vật thể bay lạ, bất thường mà không cần chờ báo cáo từ tuyến trên.
- Tracking thời gian thực: Theo dõi và cập nhật liên tục quỹ đạo bay dự kiến nhờ vào mạng lưới "mắt thần" của người dùng.
- Cảnh báo chủ động: Khoanh vùng và phát đi tín hiệu cảnh báo khẩn cấp đến các khu vực (địa phương, đơn vị) nằm trên đường bay có nguy cơ bị ảnh hưởng.
- Hỗ trợ ra quyết định: Cung cấp bản đồ chiến thuật trực quan nhất cho cơ quan chỉ huy cấp cao để đưa ra mệnh lệnh đánh chặn hoặc phòng tránh.

2.2 Mục tiêu kỹ thuật
- Radar-less (Độc lập với Radar): Khả năng vận hành độc lập hoàn toàn bằng dữ liệu do con người cung cấp.
- Fault Tolerance (Chống chịu gián đoạn): Hoạt động ổn định ngay cả khi một số node mạng bị ngắt kết nối hoặc hạ tầng viễn thông suy yếu.
- Phân tán (Decentralized Input): Dữ liệu được đẩy lên từ hàng triệu thiết bị di động phân tán, xử lý bằng kiến trúc Microservices.
- Machine Learning / AI (Tương lai): Hệ thống có khả năng tự gạn lọc nhiễu, tự cải thiện độ chính xác (Progressive accuracy) khi khối lượng data báo cáo đủ lớn.

3. Nguyên tắc thiết kế cốt lõi (BẤT DI BẤT DỊCH)
- State-driven system: Toàn bộ nền tảng (Frontend, Backend, Database) bị chi phối tuyệt đối bởi "Trạng thái quốc gia". State đổi -> Hệ thống tự động thích ứng hành vi.
- Permission-driven UI & API: Bảo mật tuyệt đối. Nếu một tài khoản không có quyền, chức năng đó không những không gọi được API mà còn không hề được tải về hay hiển thị trên giao diện người dùng (Feature flags & Route Guards).
- Human-in-the-loop: AI và thuật toán chỉ mang tính hỗ trợ tính toán, con người (cả người báo cáo và người vận hành) luôn là nhân tố cảm biến (sensor) và quyết định (validator) cuối cùng.
- Progressive accuracy: Đi lên từ sự không chắc chắn. Một báo cáo ban đầu có sai số lớn, nhưng khi nhiều báo cáo hợp nhất, độ chính xác sẽ tiệm cận mức tuyệt đối.
- Fail-safe & anti-chaos:UX/UI thiết kế để dập tắt sự hoảng loạn. Nghiêm cấm hiển thị đồ họa hoặc từ ngữ kích động nếu thông tin chưa được kiểm chứng. Không lan truyền thông tin sai lệch gây hoang mang dư luận.

====================================================================
PHẦN II – TRẠNG THÁI HỆ THỐNG QUỐC GIA (NATIONAL STATE MACHINE)
====================================================================

4. Các trạng thái hoạt động (States)
Trái tim của hệ thống phân quyền.

4.1.1 THỜI BÌNH (PEACETIME)
- Đối tượng sử dụng: Giới hạn nghiêm ngặt chỉ cho tài khoản do cơ quan nhà nước cấp (Quân đội, Công an, Dân quân).
- Khóa toàn dân: Công dân bình thường tải app/vào web cũng không thể báo cáo hay xem bản đồ.
- Mục đích: Dùng để ban chỉ huy tiến hành các đợt huấn luyện, diễn tập phòng không nhân dân, kiểm tra giả lập tình huống trên hệ thống.

4.1.2 CẢNH BÁO QUỐC GIA (NATIONAL_ALERT)
- Đối tượng sử dụng: Mở cửa cho toàn dân tham gia.
- Yêu cầu tiên quyết: Bắt buộc tài khoản phải định danh điện tử xác minh tính chính danh (Qua CCCD gắn chip hoặc hệ thống VNeID).
- Chức năng kích hoạt: Toàn bộ các mô-đun Báo cáo (Reporting), Vòng lặp cảnh báo lan truyền (Propagation Loop) và Tái dựng đường bay (Tracking) được bật mức tối đa.

4.1.3 LOCKDOWN (KHẨN CẤP / PHONG TỎA)
- Quyền hạn: Chỉ có cấp Quốc gia (National Admin) mới được phép thao tác điều hành vĩ mô.
- Chức năng: Đóng băng tạm thời toàn bộ quyền báo cáo dân sự, hệ thống chỉ chạy luồng dữ liệu từ các đơn vị chủ chốt để tránh quá tải hoặc nhiễu loạn thông tin trong giờ G.

5. Quy tắc chuyển trạng thái
- Thẩm quyền: Chỉ duy nhất phân hệ tài khoản National Admin.
- An toàn bảo mật: Bắt buộc xác minh danh tính 2 bước (2FA + Hardware key/OTP) và mọi thao tác đổi state đều được lưu vào Audit Log vĩnh viễn không thể xóa.
- Phản ứng hệ thống: Ngay khoảnh khắc trạng thái chuyển đổi, Websocket lập tức đẩy sự kiện xuống mọi client; UI toàn quốc tự động thay đổi giao diện, Reload Policies từ Frontend tới Backend, các session không còn phù hợp quyền lập tức bị đăng xuất hoặc khóa chức năng (Graceful degradation).

====================================================================
PHẦN III – CẤU TRÚC TỔ CHỨC & TÀI KHOẢN (ORG & ACCOUNTS)
====================================================================

6. Phân cấp quản lý hành chính học (Hierarchical Tree)
Cấu trúc cây quyền lực:
[ National Admin ] (Bộ Chỉ huy Trung ương)
 └── [ Province/City Admin ] (Cấp Tỉnh/Thành phố)
      └── [ Ward / Unit Admin ] (Cấp Quận/Huyện/Xã hoặc Đơn vị Quân đội cụ thể)
           └── [ Operator ] (Người vận hành trực tiếp: CA, DQTV, Trực ban)

6.1 Quyền giới hạn theo không gian (Geofencing Visibility)
- Cấp dưới: Chỉ nhìn thấy Report, Track và Alert xuất phát hoặc nằm trong vùng quản lý địa lý của đơn vị mình.
- Không thể vượt cấp: Đơn vị cấp Xã A không thể xem tọa độ của Xã B. Tỉnh A không xem được Tỉnh B (trừ khi có lệnh chia sẻ từ cấp cao).
- Căn cứ: Áp dụng Row-Level Security trên Database kết hợp kiểm tra Boundary Box Polygon trên Frontend/Backend.

7. Khối Công dân (Citizen)
- Điều kiện tạo tài khoản: Đăng ký tự do nhưng chỉ được kích hoạt tính năng Báo cáo khi State = NATIONAL_ALERT. Bắt buộc KYC qua CCCD/VNeID để đảm bảo không có nick ảo phá hoại.
- Vùng cấm truy cập (Blind-spot UX): 
   + Không được xem danh sách chi tiết Track.
   + TUYỆT ĐỐI không được xem báo cáo của công dân khác (Tránh thiên kiến xác nhận - Confirmation Bias).
- Quyền hạn cốt lõi: 
   + Tạo báo cáo (Gửi tọa độ, hướng bay).
   + Nhận Alert nếu App phát hiện họ nằm trong hành lang nguy hiểm.
   + Phản hồi cực nhanh: "Thấy" hoặc "Không Thấy" vật thể như hệ thống thông báo.

====================================================================
PHẦN IV – PHÂN QUYỀN & CHỨC NĂNG (RBAC & FEATURE FLAGS)
====================================================================

8. Mô hình lai (Hybrid RBAC + Feature Flag)
8.1 Nguyên tắc tàng hình (Zero-Trust UI)
Nếu backend trả về user không có quyền xem Map, component <MapLayout /> sẽ hoàn toàn không được mount vào DOM. Mọi liên kết (Links) dẫn đến trang Map sẽ bị ẩn.

8.2 Quyền chức năng chi tiết (Quyền hạt nhân cụ thể)
- AUTH Group: login (Đăng nhập), register (Đăng ký mới).
- REPORT Group: create (Tạo báo cáo mới), attach (Đính kèm file hình ảnh âm thanh - dành cho Operator), priority (Đánh dấu báo cáo khẩn - Role cao).
- ALERT Group: receive (Bật notification nhận chuông), acknowledge (Xác nhận đã nhận lệnh/cảnh báo).
- TRACK Group: view (Xem đường bay), validate (Xác nhận tính chân thực), merge (Gộp 2 đường bay làm 1 do trùng lặp), split (Tách 1 đường bay thành 2 do nhiễu).
- MAP Group: points (Xem điểm báo cáo lẻ tẻ), track (Xem đường nối), corridor (Xem bóng mờ hành lang), heatmap (Xem điểm nóng theo mật độ).
- ADMIN Group: user (Quản lý nick), policy (Điều chỉnh luật), state (Đổi trạng thái quốc gia), audit (Xem lịch sử log hệ thống bất biến).

====================================================================
PHẦN V – LUỒNG NGHIỆP VỤ CỐT LÕI (TRÁI TIM HỆ THỐNG - PROPAGATION LOOP)
====================================================================

9. Định nghĩa các thực thể dữ liệu (Data Entities)
9.1 Report (Bản ghi điểm)
- Là một quan sát đơn lẻ trong không gian-thời gian của một cá nhân duy nhất. Nó chỉ là một chấm trên bản đồ kèm theo vector hướng mũi tên.

9.2 Track / Event (Luồng/Quỹ đạo sự kiện)
- Là chuỗi các Report được Thuật toán gộp chung lại với nhau. Nó đại diện cho ĐÚNG MỘT vật thể bay (hoặc một tốp vật thể bay chung) đang di chuyển có thực.

9.3 Alert (Cảnh báo vô hướng/có hướng)
- Thông báo kích hoạt khi Track chạm ngưỡng nguy hiểm, được khoanh vùng bắn theo không gian (Radius/Corridor) tới các thiết bị phù hợp.

10. Luồng lan truyền theo hướng bay (Propagation Loop – Chuẩn thực chiến)
Đây chính là "Mạng lưới nhện" của hệ thống bắt mục tiêu.

- BƯỚC 1: Phát hiện ban đầu (The Spark)
  Người dùng (Công dân/Operator) đứng dưới đất quan sát thấy UAV. Mở App, tạo Report: [Vị trí GPS tự động, Hướng nhìn (Compass/Kéo bản đồ), Loại (UAV/Máy bay), Bán kính ước lượng to/nhỏ, Timestamp đồng bộ server]. Tốc độ hoàn thành thao tác: Dưới 5 giây.

- BƯỚC 2: Dựng hành lang dự đoán (The Corridor Engine)
  Backend tiếp nhận Report. Hệ thống tạo một hình học bao quanh điểm đó (Circle R). Căn cứ theo Vector hướng (Bearing) mà người dùng nhập, hệ thống phóng ra một Hành Lang (Corridor) hình nón cụt về phía trước.
  Corridor có thông số: Hướng = Bearing, Chiều dài (L) = Tốc độ max dự kiến * Thời gian, Bề rộng (W) = Hệ số lệch góc (sai số của thiết bị người dùng).

- BƯỚC 3: Cảnh báo lan truyền (The Wave)
  Hệ thống Query cơ sở dữ liệu Geo-Spatial: Tìm toàn bộ người dùng đang online có vị trí thiết bị nằm BÊN TRONG cái Corridor vừa tạo. Gửi Notification đẩy tới ĐIỆN THOẠI HỌ cực nhanh (Yêu cầu nhìn lên trời và nhấn nút phản hồi).

- BƯỚC 4: Báo cáo tiếp diễn (The Echo)
  Người dân nằm trong đường bay dự kiến nhận tin nhắn. Ngước lên trời:
    + Thấy mục tiêu! Bấm nút "THẤY" -> Hệ thống sinh Report vị trí mới chuẩn xác.
    + Không thấy gì! Bấm nút "KHÔNG THẤY" -> Hệ thống ghi chuỗi Negative Report.

- BƯỚC 5: Cập nhật đường bay (Track Maturation)
  Hệ thống thuật toán lấy các Report "Thấy" ở Bước 4, nối vào cái Track ban đầu. Bắt đầu dùng tích phân tính toán lại chính xác: Hướng bay thật, Vận tốc (v = s/t), Nâng độ tin cậy (Confidence). Lại dựng một Corridor mới ở đầu track mới tạo. Trở về BƯỚC 3. Đi tiếp.

- BƯỚC 6: Kết thúc sự kiện (Track Demise)
  Nếu đến vùng không ai còn thấy (hoặc bị hạ gục), không có report mới. Lượng phản hồi "Không thấy" tăng vọt. Confidence của Track tụt về mức yếu. Hệ thống đóng băng Track lại (Archive) hoặc Admin bấm nút "Xác nhận kết thúc" trên bàn chỉ huy.

====================================================================
PHẦN VI – KHOA HỌC DỮ LIỆU: XÁC ĐỊNH VỊ TRÍ & ĐỘ CHÍNH XÁC
====================================================================

11. Thuật toán Giao điểm đa hướng (Multi-bearing Intersection)
Bản chất một người chỉ biết hướng mục tiêu chứ không biết mục tiêu cách xa bao nhiêu mét.
- Toán học: Mỗi Report là một Vector Tia (Ray) bắt đầu từ mốc GPS người đo kéo dài ra vô tận.
- Tình huống 1: Nếu có ≥ 2 tia báo cáo trong cùng 1 khoảng thời gian: Giao điểm hình học của 2 đường thẳng đó trên bản đồ chính là (X,Y) xấp xỉ của vật thể.
- Tình huống 2: Nếu có ≥ 3 tia: 3 tia sẽ không bao giờ cắt nhau đúng ở 1 chấm mà sẽ tạo thành 1 hình Tam giác (Tam giác hóa - Triangulation). Tâm của hình tam giác đó cho vị trí chính xác cực cao, thu dọn tối đa sai số của mắt người.

12. Tam giác hóa theo thời gian (Time-series Extrapolation)
Do mục tiêu bay di chuyển liên tục, Track lưu bộ 3: (x, y, t). Thuật toán bộ lọc Kalman (hoặc nội suy Spline) sẽ liên tục làm mượt đường nối các điểm để tính Vận tốc hiện tại và Dự báo vị trí sau N giây tiếp theo.

13. Trọng số (Weighting) & Loại bỏ nhiễu (Denoising)
13.1 Tính Điểm Trọng Số (Trust Score Matrix)
- Yếu tố Con người: Chuyên gia (Công an, Pháo thủ) > Công dân thường.
- Yếu tố Lịch sử: Nick thường xuyên báo đúng -> Trọng số cao. Nick mới tinh -> Trọng số thấp.
- Yếu tố Vật lý: Máy xịn có GPS chính xác + La bàn xịn (Compass Hardware) > Thiết bị cũ.

13.2 Loại bỏ nhiễu (Outlier Rejection / RANSAC Engine)
Nếu có 100 tia chỉ về hướng Bắc, tự nhiên có 1 tia kéo về hướng Nam -> Thuật toán ngay lập tức xem tia đó là Nhiễu (Outlier), loại bỏ khỏi phép tính trung bình gộp và tự động trừ Trust Score của tài khoản cố tình phá hoại.

====================================================================
PHẦN VII – TỐI ƯU TRẢI NGHIỆM NGƯỜI DÙNG CHỐNG SAI SỐ (UX CALIBRATION)
====================================================================

14. Chuẩn hóa quy trình nhập liệu (Anti-human-error Inputs)
- TUYỆT ĐỐI HẠN CHẾ bắt người dùng gõ số tọa độ hay góc độ ra bàn phím.
- Ưu tiên 1: Tự động móc API La bàn của điện thoại. Người dùng chĩa điện thoại lên trời đúng hướng vật thể -> Bấm nút. Hệ thống tự lấy Pitch/Yaw/Bearing.
- Ưu tiên 2: Trên màn hình Map, người dùng dùng tay Kéo một Vector (Kéo mũi tên) từ chấm xanh (vị trí bản thân) chỉ về hướng nhìn thấy vật thể.
- Kỹ thuật nâng cao: Cung cấp tính năng AR hoặc chọn Mốc địa hình (Nhìn qua đỉnh cột viễn thông A, tháp truyền hình B) để lấy góc tham chiếu tuyệt đối.

====================================================================
PHẦN VIII – PHÂN TÍCH & LỌC THÔNG MINH NHÂN TẠO
====================================================================

15. Giá trị của "Negative Report" (Không Thấy)
Một báo cáo "Tôi không thấy gì ở đây cả" có giá trị tình báo ngang bằng một báo cáo "Tôi thấy UAV". Nếu dự đoán UAV bay qua vùng Quận A, mà hàng loạt công dân sống tại Quận A báo lại "Trời trong xanh, làm gì có gì" -> Thuật toán ngay lập tức hạ độ tin cậy (Confidence) của cái Track hiện tại, cho thấy dự báo bị sai lệch hoặc UAV đã rớt giữa đường.

16. Phân loại hình thái chuyển động (Kinematic AI Classification)
Mọi Track đều được phân tích theo Vận tốc, Hình thái di chuyển và Bán kính lượn vòng:
- UAV chiến thuật: Bay đều, đường thẳng hoăc rẽ góc dứt khoát.
- Máy bay dân dụng: Vận tốc cực nhanh, độ cao ổn định, không thể lượn vòng hẹp.
- Chim chóc/Nhiễu sáng/Bóng bay: Bay chậm, lượn xoắn ốc thất thường, trôi theo chiều gió. 
-> Phân loại tự động để tô màu UI cảnh báo thích hợp.

====================================================================
PHẦN IX – MÀN HÌNH HIỂN THỊ & BẢNG ĐIỀU HÀNH (COMMAND UI)
====================================================================

17. Lõi Bản đồ Chiến thuật Đa Lớp (Multi-layer VHR-UAV Map)
- Lớp 1 (Points): Các chấm tròn xanh đỏ li ti là các Report đơn lẻ chưa xác thực.
- Lớp 2 (Track Polyline): Đường nối cứng vẽ ra quỹ đạo thực tế đã đi qua của mục tiêu.
- Lớp 3 (Corridor): Những vùng hình Nón sáng mờ mờ dự đoán chặn đầu đường bay (Rất quan trọng).
- Lớp 4 (Heatmap / Hotspot): Vùng màu nhiệt (đỏ rực) chỉ những nơi đang có mật độ Report khổng lồ báo cáo về, biểu hiện mấu chốt của sự hỗn loạn hoặc mục tiêu to lớn đang xuất hiện dồn dập.

18. Bàn Chỉ huy Tổng hợp (Command Dashboard)
- Live Feed Window: Bảng tin cuộn tự động (như Twitter dòng thời gian của chiến tranh), hiển thị báo cáo tới theo từng mili-giây.
- Time-Slider: Chức năng xem lại băng hình (Replay). Cầm thanh trượt kéo lùi thời gian để xem các điểm mù đã bị lọt lưới thế nào.
- Bộ lọc đa chiều: Cho phép Admin chỉ lọc [Track có độ nguy hiểm cao] + [Báo cáo từ CQĐP] + [Đã Verify].

====================================================================
PHẦN X – AN TOÀN HỆ THỐNG VÀ CHỐNG LẠM DỤNG TẤN CÔNG (SECURITY)
====================================================================

19. Kiểm soát truy cập và Tài nguyên
- Rate limit: Phòng chống DDOS từ bot mạng hoặc kẻ gian nháy API spam Report giả mạo. Mỗi user chỉ được gửi X report / phút. Vượt ngưỡng -> Ban tạm thời trên UI.
- Trust Score Logic: Phạt nặng điểm tín nhiệm những nick suốt ngày báo cáo sai. Điểm dưới ngưỡng -> Report nạp vào vào backend bị thả vào thùng rác ngay lập tức để tiết kiệm CPU tính toán.
- Audit Log Bất biến (Immutable Audit): Mọi thao tác đổi State quốc gia, xóa Track, hay thay quyền của Admin hệ thống đều được lưu vào bảng Audit (Sử dụng kiến trúc Append-Only Database). TUYỆT ĐỐI không ai có quyền UPDATE bảng log này.

====================================================================
PHẦN XI – ĐẶC TẢ MÔ HÌNH DỮ LIỆU CỐT LÕI (CORE DATA MODELS)
====================================================================

20. Thực thể Report (Tín hiệu sơ cấp)
- id (UUID): Định danh báo cáo.
- userId / role: Người báo cáo + Chức danh để tính Trọng số.
- lat / lng: Vĩ độ, Kinh độ của người báo cáo (X.XXXX / Y.YYYY).
- time (ISO Timestamp): Thời điểm chính xác nhìn thấy mục tiêu.
- bearing (Float 0-360): Hướng quay của mục tiêu (Vector cung độ).
- radius / objectType / observation: Thông tin phụ (UAV/Máy bay, To lớn ntn).
- trustScore (Float): Độ khả tín của báo cáo.

21. Thực thể Track (Tín hiệu đã qua xử lý - Quỹ đạo)
- id (UUID): Định danh Track duy nhất cho 1 mục tiêu UAV.
- status (Enum): ACTIVE / LOST / ARCHIVED / INTERCEPTED.
- polyline (GeoJSON LineString): Dữ liệu đường line để vẽ trên bản đồ.
- corridor (GeoJSON Polygon): Polygon vùng đa giác hình nón dự báo đường đi tiếp tới.
- confidence (Float 0-100%): Mức độ chắc chắn của hệ thống (Rất cao nếu có CA xác nhận).
- linkedReports (Array ID): Gói toàn bộ các Report IDs đã bị gộp vào Track này.

22. Thực thể Alert (Đẩy thông tin cảnh báo ra)
- id (UUID): Định danh.
- trackId (UUID Reference): Cảnh báo này khởi phát từ quỹ đạo của UAV nào đang bay.
- targetArea (GeoJSON Polygon): Vùng hành chính hoặc vùng tọa độ sẽ bị bấm còi trên App.
- severity (Enum): LOW / MODERATE / HIGH / CRITICAL.
- recipients (Condition Array): Gửi tới tất cả công dân, hay chỉ gửi tới thiết bị điện thoại của Quân khu 7.

====================================================================
PHẦN XII – GIÁ TRỊ CỐT LÕI & KẾT LUẬN CHIẾN LƯỢC
====================================================================

23. Lợi thế tác chiến (Giá trị đạt được)
- Trinh sát lưới diện rộng: Thay vì phụ thuộc vào một trạm Radar triệu đô dễ bị tên lửa hành trình tiêu diệt, hệ thống sử dụng hàng triệu con mắt nhân dân (Crowdsourcing Reconnaissance) có mặt ở mọi ngõ ngách, từ đô thị đông đúc tới rừng núi sâu xa. Không một thứ vũ khí hỏa lực nào có thể phá hủy hoàn toàn hạ tầng của nhân dân.
- Nâng cao tính cảnh giác quốc gia: Đây là một cuộc chiến tranh nhân dân không gian mạng. Không chỉ cảnh báo thụ động, hệ thống yêu cầu công dân phải tham gia gác cổng cùng nhà nước.
- Tính chính xác tăng cấp số nhân: Đường bay ban đầu có thể rối loạn, nhưng do tính chất tự sửa lỗi (Self-healing Tracks) của giao điểm đa phương, hệ thống càng hoạt động quỹ đạo lại càng sắt nét. Mức độ chính xác hoàn toàn vượt quá kỳ vọng của một hệ thống đóng kín. Phù hợp hoàn hảo với tư duy chiến tranh mạng phòng thủ hiện đại.

24. Lời Kết Luận Quan Trọng Cuối Cùng
Tài liệu này xác nhận mạnh mẽ dự án: ĐÂY KHÔNG PHẢI MỘT ỨNG DỤNG MOBILE ĐỂ NHẮN TIN BÁO CÁO HAY MẠNG XÃ HỘI CHIA SẺ VỊ TRÍ. 

Bản chất của VHR-UAV là một NỀN TẢNG TRINH SÁT, HỢP NHẤT DỮ LIỆU ĐA NGUỒN VÀ PHÁT LỆNH CẢNH BÁO TẦM CỠ QUỐC GIA. Nó lấy Con Người làm trung tâm và tận dụng thuật toán hình học/logic phân tán để đạt ưu thế tối thượng trên bàn cờ quân sự kỹ thuật số. Cấu trúc toàn diện của dự án sẵn sàng để cắm thêm module API AI / Machine Learning Tracking mạnh mẽ nhất của tương lai.

------ (KẾT THÚC TÀI LIỆU ĐẶC TẢ DOANH NGHIỆP VHR-UAV) ------




