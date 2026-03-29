// Utilities for generating live tracking data and geometric prediction corridors (PostGIS alternative)

export interface LiveTarget {
    id: string;
    type: 'UAV' | 'AIRCRAFT';
    lat: number;
    lng: number;
    heading: number; // 0-360 degrees
    speedKmh: number;
    history: [number, number][]; // Array of [lat, lng]
}

// Chuyển đổi độ sang radian
const toRad = (value: number) => (value * Math.PI) / 180;
const toDeg = (value: number) => (value * 180) / Math.PI;

// Bán kính trái đất (km)
const R = 6371;

/**
 * Tính tọa độ đích mới từ tọa độ ban đầu, khoảng cách, và góc phương vị
 */
export const calculateDestination = (lat: number, lng: number, distanceKm: number, bearing: number): [number, number] => {
    const brng = toRad(bearing);
    let lat1 = toRad(lat);
    let lon1 = toRad(lng);

    let lat2 = Math.asin(Math.sin(lat1) * Math.cos(distanceKm / R) +
        Math.cos(lat1) * Math.sin(distanceKm / R) * Math.cos(brng));

    let lon2 = lon1 + Math.atan2(Math.sin(brng) * Math.sin(distanceKm / R) * Math.cos(lat1),
        Math.cos(distanceKm / R) - Math.sin(lat1) * Math.sin(lat2));

    return [toDeg(lat2), toDeg(lon2)];
};

/**
 * Lõi Hình Học Hình Nón (Prediction Corridor Cone)
 * Trả về mảng các tọa độ [lat, lng] tạo thành đa giác (Polygon) đại diện cho vùng dự đoán.
 * @param lat Vị trí hiện tại
 * @param lng Vị trí hiện tại
 * @param heading Hướng di chuyển (độ)
 * @param distanceKm Chiều dài dự đoán
 * @param spreadAngle Góc chóp nón mở rộng (ví dụ: +/- 15 độ)
 */
export const calculatePredictionCorridor = (
    lat: number,
    lng: number,
    heading: number,
    distanceKm: number = 5,
    spreadAngle: number = 15
): [number, number][] => {
    // Đỉnh chóp nón (Vị trí hiện tại)
    const p0: [number, number] = [lat, lng];

    // Cạnh trái của nón
    const p1 = calculateDestination(lat, lng, distanceKm, heading - spreadAngle);

    // Đỉnh cung đường giữa
    const p2 = calculateDestination(lat, lng, distanceKm * 1.05, heading); // Hơi nhô lên xíu cho đẹp

    // Cạnh phải của nón
    const p3 = calculateDestination(lat, lng, distanceKm, heading + spreadAngle);

    return [p0, p1, p2, p3]; // Đa giác 4 điểm
};
