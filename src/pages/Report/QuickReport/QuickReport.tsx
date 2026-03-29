import React, { useState, useEffect } from 'react';
import { useGeolocation } from '../../../hooks/useGeolocation';
import { Button, Card, CardBody, CardHeader, Spinner, Alert } from '@heroui/react';
import { Crosshair, Plane, AlertTriangle, Navigation, UploadCloud, Clock } from 'lucide-react';
import { useRateLimitStore } from '../../../store/rateLimitStore';
import { useAuthStore } from '../../../store/authStore';
import KYCModal from '../../../components/ui/KYCModal';
import { useDisclosure } from '@heroui/react';

const QuickReport: React.FC = () => {
    const geo = useGeolocation();
    const { checkRateLimit, setLastReport, cooldownActive, remainingCooldown, updateCooldown } = useRateLimitStore();
    const { user } = useAuthStore();
    const { isOpen, onOpen, onClose } = useDisclosure();
    const [targetType, setTargetType] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Cooldown effect
    useEffect(() => {
        let interval: any;
        if (cooldownActive) {
            interval = setInterval(() => {
                updateCooldown();
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [cooldownActive, updateCooldown]);

    const handleSubmit = () => {
        if (!targetType) return;

        if (!checkRateLimit()) {
            return;
        }

        if (user && !user.isKYCVerified) {
            onOpen();
            return;
        }

        setIsSubmitting(true);
        // Giả lập call API
        setTimeout(() => {
            setIsSubmitting(false);
            setLastReport();
            alert('Đã gửi báo cáo khẩn cấp về Trung tâm Chỉ huy!');
            setTargetType(null);
        }, 1500);
    };

    return (
        <div className="flex flex-col h-[calc(100vh-4rem)] bg-background text-foreground p-4 max-w-md mx-auto relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-danger-50/10 via-background to-background pointer-events-none"></div>

            <div className="z-10 flex flex-col h-full space-y-4">
                <div className="text-center">
                    <h1 className="text-2xl font-black tracking-widest text-danger uppercase mb-1">
                        BÁO CÁO KHẨN CẤP
                    </h1>
                    <p className="text-xs text-default-500 font-mono">
                        VHR-UAV TACTICAL REPORTING
                    </p>
                </div>

                {cooldownActive && (
                    <Alert
                        color="warning"
                        variant="flat"
                        title="Đang trong thời gian chờ"
                        icon={<Clock size={16} />}
                        className="mb-2"
                    >
                        Vui lòng chờ {remainingCooldown} giây trước khi gửi báo cáo tiếp theo.
                    </Alert>
                )}

                <Card className="bg-content1/80 border border-divider shadow-md">
                    <CardHeader className="pb-0 pt-4 px-4 flex-col items-start">
                        <p className="text-tiny uppercase font-bold tracking-wider text-primary">Bước 1</p>
                        <h4 className="font-bold text-large">Xác định Mục tiêu</h4>
                    </CardHeader>
                    <CardBody className="py-4 gap-3">
                        <Button
                            color={targetType === 'UAV' ? 'danger' : 'default'}
                            variant={targetType === 'UAV' ? 'solid' : 'bordered'}
                            className="h-16 justify-start px-6 text-lg font-bold tracking-widest"
                            onPress={() => setTargetType('UAV')}
                            isDisabled={cooldownActive}
                        >
                            <Crosshair className="mr-4" size={24} />
                            [1] UAV / THIẾT BỊ BAY
                        </Button>
                        <Button
                            color={targetType === 'AIRCRAFT' ? 'warning' : 'default'}
                            variant={targetType === 'AIRCRAFT' ? 'solid' : 'bordered'}
                            className="h-16 justify-start px-6 text-lg font-bold tracking-widest"
                            onPress={() => setTargetType('AIRCRAFT')}
                            isDisabled={cooldownActive}
                        >
                            <Plane className="mr-4" size={24} />
                            [2] MÁY BAY CÓ LÁI
                        </Button>
                        <Button
                            color={targetType === 'OTHER' ? 'primary' : 'default'}
                            variant={targetType === 'OTHER' ? 'solid' : 'bordered'}
                            className="h-16 justify-start px-6 text-lg font-bold tracking-widest"
                            onPress={() => setTargetType('OTHER')}
                            isDisabled={cooldownActive}
                        >
                            <AlertTriangle className="mr-4" size={24} />
                            [3] VẬT THỂ LẠ KHÁC
                        </Button>
                    </CardBody>
                </Card>

                <Card className="bg-content1/80 border border-divider shadow-md flex-1">
                    <CardHeader className="pb-0 pt-4 px-4 flex-col items-start">
                        <p className="text-tiny uppercase font-bold tracking-wider text-primary">Bước 2</p>
                        <h4 className="font-bold text-large">Định hướng & Gửi</h4>
                    </CardHeader>
                    <CardBody className="py-4 flex flex-col items-center justify-center relative">
                        {geo.loading ? (
                            <div className="flex flex-col items-center text-default-500">
                                <Spinner color="primary" className="mb-4" />
                                <p className="font-mono text-sm uppercase">Đang kết nối vệ tinh...</p>
                            </div>
                        ) : geo.error ? (
                            <div className="flex flex-col items-center gap-4">
                                <p className="text-danger text-center text-sm font-semibold p-4 bg-danger/10 rounded-lg">{geo.error}</p>
                                {geo.error.includes('HTTPS') && (
                                    <p className="text-xs text-default-400 italic text-center">Lưu ý: Geolocation yêu cầu kết nối HTTPS bảo mật.</p>
                                )}
                            </div>
                        ) : (
                            <>
                                <div className="relative w-48 h-48 rounded-full border-4 border-primary/30 bg-background flex flex-col items-center justify-center shadow-[0_0_30px_rgba(0,240,255,0.1)] mb-4">
                                    <div className="absolute top-2 text-xs font-bold text-primary">BẮC</div>
                                    <div className="absolute bottom-2 text-xs font-bold text-default-500">NAM</div>
                                    <div className="absolute left-2 text-xs font-bold text-default-500">TÂY</div>
                                    <div className="absolute right-2 text-xs font-bold text-default-500">ĐÔNG</div>

                                    {/* Mũi tên la bàn */}
                                    <div
                                        className="absolute transition-transform duration-300 ease-out"
                                        style={{ transform: `rotate(${geo.heading || 0}deg)` }}
                                    >
                                        <Navigation size={40} className="text-danger fill-danger" style={{ transform: 'rotate(45deg) translateY(-2px)' }} />
                                    </div>

                                    <div className="z-10 mt-12 bg-background/80 px-2 py-1 rounded text-center">
                                        <p className="text-xs text-primary font-mono">{geo.heading ? `${Math.round(geo.heading)}°` : 'N/A'}</p>
                                    </div>
                                </div>
                                <div className="text-center w-full bg-content2 p-2 rounded-lg font-mono text-xs text-default-600 mb-6">
                                    <p>VĨ ĐỘ: <span className="text-primary">{geo.latitude?.toFixed(6) || '---'}</span></p>
                                    <p>KINH ĐỘ: <span className="text-primary">{geo.longitude?.toFixed(6) || '---'}</span></p>
                                    <p>ĐỘ CHÍNH XÁC: <span className="text-success">&plusmn;{geo.accuracy ? Math.round(geo.accuracy) : '--'}m</span></p>
                                </div>

                                <Button
                                    color="danger"
                                    size="lg"
                                    className="w-full h-16 text-xl font-black tracking-widest uppercase shadow-lg shadow-danger/40 animate-pulse"
                                    isDisabled={!targetType || !geo.latitude || isSubmitting || cooldownActive}
                                    onPress={handleSubmit}
                                    isLoading={isSubmitting}
                                >
                                    {isSubmitting ? 'ĐANG ĐỒNG BỘ...' : 'GỬI TỌA ĐỘ NGAY'}
                                    {!isSubmitting && <UploadCloud size={24} className="ml-2" />}
                                </Button>
                            </>
                        )}
                    </CardBody>
                </Card>
            </div>

            <KYCModal isOpen={isOpen} onClose={onClose} />
        </div>
    );
};

export default QuickReport;
