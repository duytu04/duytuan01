import React, { useEffect, useState, useRef } from 'react';
import { Modal, ModalContent, ModalBody, Button } from '@heroui/react';
import { AlertOctagon, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';

interface RedAlertModalProps {
    isOpen: boolean;
    onRespond: (sawIt: boolean) => void;
}

const RedAlertModal: React.FC<RedAlertModalProps> = ({ isOpen, onRespond }) => {
    const [timeLeft, setTimeLeft] = useState(60);
    const audioCtxRef = useRef<AudioContext | null>(null);

    // Phát âm thanh còi báo động bằng Web Audio API
    const playSiren = () => {
        try {
            if (!audioCtxRef.current) {
                audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
            }
            const ctx = audioCtxRef.current;
            if (ctx.state === 'suspended') ctx.resume();

            const osc = ctx.createOscillator();
            const gainNode = ctx.createGain();

            // Còi hụ High/Low (Wail)
            osc.type = 'square';
            osc.frequency.setValueAtTime(400, ctx.currentTime);
            osc.frequency.linearRampToValueAtTime(800, ctx.currentTime + 1);
            osc.frequency.linearRampToValueAtTime(400, ctx.currentTime + 2);

            gainNode.gain.setValueAtTime(0, ctx.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.1); // Volume 10%

            osc.connect(gainNode);
            gainNode.connect(ctx.destination);

            osc.start();
            osc.stop(ctx.currentTime + 2);

        } catch (e) {
            console.error("Audio API blocked", e);
        }
    };

    const stopSiren = () => {
        if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
            audioCtxRef.current.close().then(() => {
                audioCtxRef.current = null;
            }).catch(console.error);
        }
    };

    // Kích hoạt âm thanh và rung khi mở
    useEffect(() => {
        if (isOpen) {
            setTimeLeft(60); // Reset timer

            // Thử rung thiết bị nếu hỗ trợ
            if (navigator.vibrate) {
                navigator.vibrate([500, 200, 500, 200, 1000]);
            }

            playSiren(); // Lần đầu

            // Đếm ngược 60s
            const timer = setInterval(() => {
                playSiren(); // Hụ còi mỗi 1s
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        clearInterval(timer);
                        stopSiren();
                        onRespond(false); // Hết giờ = Không thấy
                        return 0;
                    }
                    return prev - 1;
                });
            }, 2000); // Đổi thành lặp mỗi 2s vì còi hụ 2s

            return () => {
                clearInterval(timer);
                stopSiren();
            };
        } else {
            stopSiren();
        }
    }, [isOpen, onRespond]);

    return (
        <Modal
            isOpen={isOpen}
            hideCloseButton
            isDismissable={false}
            backdrop="blur"
            size="full"
            classNames={{
                base: "bg-black/90 m-0 p-0", // Phủ toang màn hình đen với sọc đỏ
                backdrop: "bg-red-900/50 backdrop-blur-md"
            }}
        >
            <ModalContent className="h-full flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,rgba(255,0,0,0.1)_20px,rgba(255,0,0,0.1)_40px)] pointer-events-none" />

                <ModalBody className="flex flex-col items-center justify-center text-center p-6 z-10 w-full max-w-lg mx-auto">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: [1, 1.2, 1], opacity: 1 }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="mb-8 text-danger drop-shadow-[0_0_30px_rgba(255,0,0,0.8)]"
                    >
                        <AlertOctagon size={120} strokeWidth={1.5} />
                    </motion.div>

                    <h1 className="text-4xl md:text-5xl font-black text-danger tracking-widest mb-4 uppercase drop-shadow-md">
                        CẢNH BÁO KHẨN
                    </h1>

                    <p className="text-xl text-white font-medium mb-2">
                        Vật thể bay không xác định đang di chuyển tới gần khu vực của bạn.
                    </p>
                    <p className="text-lg text-default-400 font-mono mb-8">
                        Hướng quan sát: <span className="text-warning font-bold">ĐÔNG BẮC (45°)</span>
                    </p>

                    <div className="w-full flex flex-col gap-4 mb-8">
                        <Button
                            color="danger"
                            size="lg"
                            className="h-20 text-2xl font-black shadow-[0_0_40px_rgba(255,0,0,0.4)]"
                            startContent={<Eye size={28} />}
                            onPress={() => onRespond(true)}
                        >
                            TÔI NHÌN THẤY
                        </Button>
                        <Button
                            color="default"
                            variant="bordered"
                            size="lg"
                            className="h-16 text-lg font-bold border-2 border-default-500 text-default-300"
                            startContent={<EyeOff size={24} />}
                            onPress={() => onRespond(false)}
                        >
                            KHÔNG THẤY GÌ CẢ
                        </Button>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                        <span className="text-sm font-bold text-default-500 tracking-widest uppercase">
                            Tự động đóng sau
                        </span>
                        <div className="text-4xl font-mono font-black text-danger">
                            00:{timeLeft.toString().padStart(2, '0')}
                        </div>
                    </div>
                </ModalBody>
            </ModalContent>
        </Modal>
    );
};

export default RedAlertModal;
