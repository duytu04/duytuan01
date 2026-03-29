# Nhóm Chức năng 2: Nhật ký Hệ thống Bất biến (Sprint 4)

**Document ID:** `VHR-UAV-8-FEATURE-LOG-SP4-02`
**Version:** `1.0`
**Status:** `Hoàn thành (Sprint 4)`
**Date:** `2026-02-28`

## 1. Mục tiêu Bảo mật
Tính năng Audit Logs được thiết kế để đảm bảo tính minh bạch và trách nhiệm giải trình trong các hoạt động quản trị quốc gia. Hệ thống lưu vết mọi hành động nhạy cảm của Admin và Operator.

## 2. Cấu trúc Nhật ký (Log Structure)
Mỗi bản ghi Audit Log bao gồm:
- **Thời gian (Timestamp):** Thời điểm chính xác thực hiện hành động.
- **Người dùng (User):** Danh tính người thực hiện (Kèm Role).
- **Hành động (Action):** Loại thao tác (vd: `CHANGE_STATE`, `DELETE_REPORT`, `MERGE_TRACK`).
- **Chi tiết (Details):** Mô tả cụ thể về thay đổi dữ liệu.
- **Trạng thái (Status):** Kết quả thực hiện (Success/Failure).

## 3. Giao diện Giám sát Audit (AuditLogs.tsx)
- **Thiết kế chuyên nghiệp:** Sử dụng Table HeroUI với chế độ `hoverable` và `striped` để dễ dàng duyệt dữ liệu lớn.
- **Phân loại Role bằng Chip:** Hiển thị nhãn màu cho từng cấp bậc quản lý (National Admin: Danger, Province Admin: Warning, Operator: Primary).
- **Tính năng Read-only:** Giao diện được thiết kế không có nút Edit/Delete nhằm khẳng định tính bất biến của dữ liệu nhật ký.

## 4. Tích hợp Quản trị
Chỉ dành riêng cho quyền **National Admin**. Tích hợp trong Sidebar an ninh để rà soát toàn bộ biến cố hệ thống.
