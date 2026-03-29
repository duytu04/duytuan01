import React, { useState, useRef } from 'react';
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, Spinner } from '@heroui/react';
import { Camera, UserCheck, ShieldCheck, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuthStore } from '../../store/authStore';

interface KYCModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const KYCModal: React.FC<KYCModalProps> = ({ isOpen, onClose }) => {
    const { verifyKYC } = useAuthStore();
    const [step, setStep] = useState<'INTRO' | 'PHOTO' | 'SCANNING' | 'SUCCESS'>('INTRO');
    const videoRef = useRef<HTMLVideoElement>(null);

    const startCamera = async () => {
        setStep('PHOTO');
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (err) {
            console.error("Error accessing camera:", err);
        }
    };

    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    };

    const handleTakePhoto = () => {
        setStep('SCANNING');
        // Simulate fake OCR/Processing
        setTimeout(() => {
            setStep('SUCCESS');
            verifyKYC();
            stopCamera();
        }, 3000);
    };

    const handleClose = () => {
        stopCamera();
        setStep('INTRO');
        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleClose}
            size="md"
            className="bg-background text-foreground"
            backdrop="blur"
        >
            <ModalContent>
                {() => (
                    <>
                        <ModalHeader className="flex flex-col gap-1 border-b border-divider">
                            <div className="flex items-center gap-2 text-primary font-black uppercase tracking-widest">
                                <ShieldCheck size={20} />
                                ĐỊNH DANH CÔNG DÂN (KYC)
                            </div>
                        </ModalHeader>
                        <ModalBody className="py-8">
                            {step === 'INTRO' && (
                                <div className="text-center space-y-4">
                                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary animate-pulse">
                                        <Camera size={40} />
                                    </div>
                                    <h3 className="text-xl font-bold">Xác thực tài khoản</h3>
                                    <p className="text-default-500 text-sm">
                                        Để đảm bảo tính xác thực của các báo cáo, bạn cần thực hiện định danh bằng khuôn mặt và CCCD. Quá trình này chỉ mất 1 phút.
                                    </p>
                                    <div className="bg-warning/10 p-3 rounded-lg flex gap-3 text-left">
                                        <AlertCircle className="text-warning shrink-0" size={20} />
                                        <p className="text-xs text-warning-600 font-medium">
                                            Dữ liệu của bạn được mã hóa và bảo mật theo tiêu chuẩn quốc gia VHR-UAV.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {step === 'PHOTO' && (
                                <div className="space-y-4">
                                    <div className="relative aspect-video bg-black rounded-xl overflow-hidden border-2 border-primary/50 shadow-lg group">
                                        <video
                                            ref={videoRef}
                                            autoPlay
                                            playsInline
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 border-[20px] border-black/40 pointer-events-none">
                                            <div className="w-full h-full border-2 border-dashed border-white/50 rounded-lg flex items-center justify-center">
                                                <div className="w-48 h-64 border-2 border-primary rounded-[30%] opacity-50" />
                                            </div>
                                        </div>
                                        <div className="absolute bottom-4 left-0 right-0 text-center">
                                            <span className="bg-black/60 text-white text-[10px] px-3 py-1 rounded-full uppercase tracking-tighter">
                                                Đặt khuôn mặt vào khung hình
                                            </span>
                                        </div>
                                    </div>
                                    <p className="text-center text-xs text-default-500 font-mono">
                                        [CAMERA_AUTH_STREAM_ACTIVE_V5]
                                    </p>
                                </div>
                            )}

                            {step === 'SCANNING' && (
                                <div className="text-center py-10 space-y-6">
                                    <div className="relative w-32 h-32 mx-auto">
                                        <Spinner size="lg" color="primary" className="absolute inset-0" />
                                        <div className="absolute inset-4 bg-primary/20 rounded-full flex items-center justify-center animate-pulse">
                                            <UserCheck size={40} className="text-primary" />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold animate-pulse uppercase">Đang phân tích sinh trắc học...</h3>
                                        <p className="text-xs text-default-500 font-mono mt-2 uppercase">Đang kiểm tra cơ sở dữ liệu định danh...</p>
                                    </div>
                                </div>
                            )}

                            {step === 'SUCCESS' && (
                                <div className="text-center py-6 space-y-4">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="w-20 h-20 bg-success/20 rounded-full flex items-center justify-center mx-auto text-success"
                                    >
                                        <ShieldCheck size={48} />
                                    </motion.div>
                                    <h3 className="text-2xl font-black text-success uppercase">XÁC THỰC THÀNH CÔNG</h3>
                                    <p className="text-default-500">
                                        Cảm ơn bạn đã hỗ trợ cộng đồng. Quyền báo cáo khẩn cấp của bạn đã được kích hoạt.
                                    </p>
                                </div>
                            )}
                        </ModalBody>
                        <ModalFooter className="border-t border-divider">
                            {step === 'INTRO' && (
                                <Button color="primary" className="w-full font-bold" onPress={startCamera}>
                                    BẮT ĐẦU XÁC THỰC
                                </Button>
                            )}
                            {step === 'PHOTO' && (
                                <Button color="danger" className="w-full font-bold h-12" onPress={handleTakePhoto}>
                                    CHỤP ẢNH & XÁC NHẬN
                                </Button>
                            )}
                            {step === 'SUCCESS' && (
                                <Button color="primary" variant="flat" className="w-full font-bold" onPress={handleClose}>
                                    HOÀN TẤT
                                </Button>
                            )}
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    );
};

export default KYCModal;
