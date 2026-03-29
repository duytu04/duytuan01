import type { UserRole } from '../store/authStore';

/**
 * Tính toán Điểm tin cậy (Trust Score) cơ sở cho một Báo cáo (Report)
 * Dựa trên Role của người gửi. Mức độ cao nhất là 100.
 *
 * @param role Chức vụ của người báo cáo
 * @param hasVideoProof Đã đính kèm video/hình ảnh xác thực hay chưa (Tương lai)
 * @returns number (0-100)
 */
export const calculateBaseTrustScore = (role: UserRole | undefined, hasVideoProof: boolean = false): number => {
    let baseScore = 0;

    switch (role) {
        case 'NATIONAL_ADMIN':
            baseScore = 100; // Quyết định tuyệt đối
            break;
        case 'PROVINCE_ADMIN':
            baseScore = 95;
            break;
        case 'WARD_ADMIN':
            baseScore = 90;
            break;
        case 'OPERATOR':
            baseScore = 85; // Nhân viên radar/trực ban
            break;
        case 'CITIZEN':
            baseScore = 40; // Người dân bình thường (cần nhiều trạm xác nhận)
            break;
        default:
            baseScore = 20; // Vãng lai
    }

    // Nếu có bằng chứng video/hình ảnh, cộng thêm độ tin cậy
    if (hasVideoProof) {
        baseScore = Math.min(100, baseScore + 30);
    }

    return baseScore;
};
