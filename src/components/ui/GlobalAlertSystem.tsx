import React from 'react';
import { useTrackStore } from '../../store/trackStore';
import { useSpatialAlert } from '../../hooks/useSpatialAlert';
import RedAlertModal from './RedAlertModal';

const GlobalAlertSystem: React.FC = () => {
    const { tracks, processFeedback } = useTrackStore();

    // Tìm track nào đang di chuyển về phía user
    // Trong mock này ta chỉ theo dõi track mặc định 'UAV-X'
    const targetTrack = tracks['UAV-X'];

    const { alert, resetAlert } = useSpatialAlert(
        targetTrack ? targetTrack.corridor : []
    );

    const handleRespond = (sawIt: boolean) => {
        if (alert.targetId) {
            processFeedback(alert.targetId, sawIt);
        }
        resetAlert();
    };

    if (!targetTrack) return null;

    return (
        <RedAlertModal
            isOpen={alert.active}
            onRespond={handleRespond}
        />
    );
};

export default GlobalAlertSystem;
