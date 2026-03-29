/**
 * Thuật toán Tính toán Tọa độ Giao điểm (Triangulation / Ray Intersection) trên Tọa độ Địa lý.
 * Sử dụng công thức Lượng giác Hình cầu (Spherical Trigonometry) để tìm điểm cắt nhau
 * giữa hai đường thẳng định hướng (Ray) phát xuất từ 2 điểm quan sát.
 */

const toRad = (degrees: number) => (degrees * Math.PI) / 180;
const toDeg = (radians: number) => (radians * 180) / Math.PI;

export interface Coordinates {
    lat: number;
    lng: number;
}

/**
 * Tính toán giao điểm của 2 tia (Ray Intersection)
 * @param lat1 Vĩ độ Điểm quan sát 1
 * @param lon1 Kinh độ Điểm quan sát 1
 * @param brng1 Hướng nhìn (Compass Bearing) từ Điểm 1 (Độ)
 * @param lat2 Vĩ độ Điểm quan sát 2
 * @param lon2 Kinh độ Điểm quan sát 2
 * @param brng2 Hướng nhìn (Compass Bearing) từ Điểm 2 (Độ)
 * @returns Coordinates | null (Null nếu 2 tia song song hoặc phân kỳ không cắt nhau)
 */
export const calculateIntersection = (
    lat1: number, lon1: number, brng1: number,
    lat2: number, lon2: number, brng2: number
): Coordinates | null => {
    const lat1R = toRad(lat1);
    const lon1R = toRad(lon1);
    const lat2R = toRad(lat2);
    const lon2R = toRad(lon2);
    const brng1R = toRad(brng1);
    const brng2R = toRad(brng2);

    const dLat = lat2R - lat1R;
    const dLon = lon2R - lon1R;

    const dist12 = 2 * Math.asin(Math.sqrt(Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1R) * Math.cos(lat2R) * Math.sin(dLon / 2) * Math.sin(dLon / 2)));

    if (dist12 === 0) return null; // Trùng điểm phát

    // Góc phần tư
    const brngA = Math.acos((Math.sin(lat2R) - Math.sin(lat1R) * Math.cos(dist12)) / (Math.sin(dist12) * Math.cos(lat1R)));
    const brngB = Math.acos((Math.sin(lat1R) - Math.sin(lat2R) * Math.cos(dist12)) / (Math.sin(dist12) * Math.cos(lat2R)));

    let brng12, brng21;
    if (Math.sin(lon2R - lon1R) > 0) {
        brng12 = brngA;
        brng21 = 2 * Math.PI - brngB;
    } else {
        brng12 = 2 * Math.PI - brngA;
        brng21 = brngB;
    }

    const alpha1 = (brng1R - brng12 + Math.PI) % (2 * Math.PI) - Math.PI;
    const alpha2 = (brng21 - brng2R + Math.PI) % (2 * Math.PI) - Math.PI;

    // Nếu tia song song (cùng hướng) hoặc phân kỳ (vuông góc ra xa nhau)
    if (Math.sin(alpha1) === 0 && Math.sin(alpha2) === 0) return null; // Cùng nằm trên 1 đường thẳng
    if (Math.sin(alpha1) * Math.sin(alpha2) < 0) return null; // Phân kỳ

    const alpha3 = Math.acos(-Math.cos(alpha1) * Math.cos(alpha2) + Math.sin(alpha1) * Math.sin(alpha2) * Math.cos(dist12));
    const dist13 = Math.atan2(Math.sin(dist12) * Math.sin(alpha1) * Math.sin(alpha2), Math.cos(alpha2) + Math.cos(alpha1) * Math.cos(alpha3));

    const lat3R = Math.asin(Math.sin(lat1R) * Math.cos(dist13) + Math.cos(lat1R) * Math.sin(dist13) * Math.cos(brng1R));
    const dLon13 = Math.atan2(Math.sin(brng1R) * Math.sin(dist13) * Math.cos(lat1R), Math.cos(dist13) - Math.sin(lat1R) * Math.sin(lat3R));

    let lon3R = lon1R + dLon13;

    // Chuẩn hóa Kinh độ về [-180, +180]
    lon3R = (lon3R + 3 * Math.PI) % (2 * Math.PI) - Math.PI;

    return {
        lat: toDeg(lat3R),
        lng: toDeg(lon3R)
    };
};
