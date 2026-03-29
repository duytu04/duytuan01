import React, { useState, useEffect } from 'react';
import TacticalMap from './TacticalMap';
import { Layers, Signal } from 'lucide-react';
import { Chip } from '@heroui/react';
import RedAlertModal from '../../components/ui/RedAlertModal';
import { useToastStore } from '../../store/toastStore';

const Home: React.FC = () => {
    const [isAlertOpen, setIsAlertOpen] = useState(false);
    const { addToast } = useToastStore();

    // Giả lập Trigger cảnh báo từ Server sau 5 giây (Geo-fencing AI trigger)
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsAlertOpen(true);
        }, 5000);
        return () => clearTimeout(timer);
    }, []);

    const handleRespond = (sawIt: boolean) => {
        setIsAlertOpen(false);
        if (!sawIt) {
            addToast({
                title: 'ĐÃ NHẬN PHẢN HỒI PHỦ ĐỊNH',
                description: 'Báo cáo KHÔNG THẤY đã được gửi. Độ tin cậy của mục tiêu đã tự động giảm.',
                type: 'warning'
            });
        } else {
            addToast({
                title: 'XÁC NHẬN MỤC TIÊU',
                description: 'Báo cáo CÓ THẤY đã được gửi. Mục tiêu đã được đánh dấu đỏ trên Radar.',
                type: 'danger'
            });
        }
    };

    return (
        <div className="relative w-full h-[calc(100vh-64px)] overflow-hidden bg-content1">
            {/* Lớp Bản Đồ Dưới Cùng */}
            <div className="absolute inset-0 z-0">
                <TacticalMap />
            </div>

            {/* Overlay UI (HUD) */}
            <div className="absolute top-4 left-4 z-10 pointer-events-none">
                <div className="backdrop-blur-md bg-black/40 border border-white/10 p-4 rounded-xl shadow-2xl pointer-events-auto">
                    <h1 className="text-xl font-black tracking-widest text-white flex items-center gap-2 uppercase">
                        <Layers size={20} className="text-primary" />
                        Tổng quan Tác chiến
                    </h1>
                    <div className="flex gap-2 mt-3">
                        <Chip size="sm" color="success" variant="dot" startContent={<Signal size={12} />}>
                            KẾT NỐI AN TOÀN
                        </Chip>
                        <Chip size="sm" color="warning" variant="flat">
                            DỮ LIỆU TRỰC TIẾP
                        </Chip>
                    </div>
                </div>
            </div>

            {/* Modal Cảnh báo Khẩn cấp Lan truyền */}
            <RedAlertModal isOpen={isAlertOpen} onRespond={handleRespond} />
        </div>
    );
};

export default Home;
