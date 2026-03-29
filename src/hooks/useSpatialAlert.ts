import { useState, useEffect } from 'react';
import { useGeolocation } from './useGeolocation';
import { isPointInPolygon } from '../utils/spatialUtils';

export interface SpatialAlert {
    active: boolean;
    targetId?: string;
}

/**
 * Hook giả lập việc lắng nghe Spatial Alert từ Server (qua WebSocket).
 * Trong Sprint 5 (Mock), client sẽ tự tính toán dựa trên Target Pos nhận được.
 */
export const useSpatialAlert = (corridor: [number, number][]) => {
    const geo = useGeolocation();
    const [alert, setAlert] = useState<SpatialAlert>({ active: false });

    useEffect(() => {
        if (!geo.latitude || !geo.longitude || corridor.length === 0) return;

        // Kiểm tra xem vị trí hiện tại của user có nằm trong chóp nón dự báo không
        const isInside = isPointInPolygon(geo.latitude, geo.longitude, corridor);

        if (isInside && !alert.active) {
            setAlert({ active: true, targetId: 'UAV-X' });
        } else if (!isInside && alert.active) {
            setAlert({ active: false });
        }
    }, [geo.latitude, geo.longitude, corridor, alert.active]);

    const resetAlert = () => setAlert({ active: false });

    return { alert, resetAlert };
};
