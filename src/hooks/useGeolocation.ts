import { useState, useEffect } from 'react';

interface GeolocationState {
    latitude: number | null;
    longitude: number | null;
    accuracy: number | null;
    heading: number | null; // Hướng của thiết bị (so với Bắc)
    error: string | null;
    loading: boolean;
}

export const useGeolocation = () => {
    const [state, setState] = useState<GeolocationState>({
        latitude: null,
        longitude: null,
        accuracy: null,
        heading: null,
        error: null,
        loading: true,
    });

    useEffect(() => {
        let watchId: number;

        if (!navigator.geolocation) {
            setState((prev) => ({
                ...prev,
                error: 'Trình duyệt không hỗ trợ Geolocation API',
                loading: false,
            }));
            return;
        }

        const handleSuccess = (position: GeolocationPosition) => {
            setState({
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                accuracy: position.coords.accuracy,
                heading: position.coords.heading,
                error: null,
                loading: false,
            });
        };

        const handleError = (error: GeolocationPositionError) => {
            let errorMsg = 'Lỗi không xác định khi lấy vị trí.';
            switch (error.code) {
                case error.PERMISSION_DENIED:
                    errorMsg = 'Bị từ chối quyền truy cập vị trí. Vui lòng cấp quyền trong cài đặt.';
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMsg = 'Không có thông tin vị trí hiện tại.';
                    break;
                case error.TIMEOUT:
                    errorMsg = 'Quá thời gian yêu cầu vị trí.';
                    break;
            }
            setState((prev) => ({
                ...prev,
                error: errorMsg,
                loading: false,
            }));
        };

        // Yêu cầu lấy vị trí liên tục với độ chính xác cao
        watchId = navigator.geolocation.watchPosition(handleSuccess, handleError, {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0,
        });

        return () => {
            navigator.geolocation.clearWatch(watchId);
        };
    }, []);

    // Hỗ trợ DeviceOrientation API (La bàn cho di động) nếu có
    useEffect(() => {
        interface iOSDeviceOrientationEvent extends DeviceOrientationEvent {
            webkitCompassHeading?: number;
        }

        const handleOrientation = (event: iOSDeviceOrientationEvent) => {
            if (event.webkitCompassHeading !== undefined) {
                // Safari / iOS
                setState(prev => ({ ...prev, heading: event.webkitCompassHeading! }));
            } else if (event.alpha !== null) {
                // Android / Absolute Orientation
                // Lưu ý: absolute alpha không phải lúc nào cũng là compass heading, phụ thuộc browser
                // Cần tính toán dựa trên absolute hardware (chỉ mang tính tham khảo)
                setState(prev => ({ ...prev, heading: 360 - event.alpha! }));
            }
        };

        if (window.DeviceOrientationEvent) {
            // Cần hỏi quyền cho iOS 13+
            window.addEventListener('deviceorientationabsolute', handleOrientation as EventListener);
        }

        return () => {
            if (window.DeviceOrientationEvent) {
                window.removeEventListener('deviceorientationabsolute', handleOrientation as EventListener);
            }
        };
    }, []);

    return state;
};
