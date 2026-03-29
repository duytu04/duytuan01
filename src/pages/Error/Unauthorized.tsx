import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { Button } from '@heroui/react';

const Unauthorized: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-danger-50/20 via-background to-background px-4">
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:32px_32px] pointer-events-none"></div>

            <div className="z-10 flex flex-col items-center text-center max-w-lg p-8 rounded-2xl bg-content1/50 backdrop-blur-md border border-danger/20 shadow-2xl shadow-danger/10">
                <div className="w-24 h-24 bg-danger/10 rounded-full flex items-center justify-center mb-6 border border-danger/30 animate-pulse">
                    <ShieldAlert size={48} className="text-danger" />
                </div>

                <h1 className="text-4xl font-extrabold tracking-tight text-danger mb-2">403</h1>
                <h2 className="text-xl font-bold tracking-widest uppercase mb-4">Access Denied</h2>

                <p className="text-default-500 mb-8 border-l-2 border-danger/50 pl-4 text-left">
                    Hệ thống đang trong trạng thái <strong>Phong Tỏa Chuyên dụng</strong> hoặc bạn <strong>Không có Quyền Truy Cập</strong> vào phân hệ chiến thuật này.
                    Mọi hành vi xâm nhập trái phép đều được ghi log bởi Trung tâm Chỉ huy Quốc gia.
                </p>

                <Button
                    color="primary"
                    variant="flat"
                    startContent={<ArrowLeft size={18} />}
                    onPress={() => navigate('/login', { replace: true })}
                    className="font-semibold tracking-wider"
                >
                    QUAY LẠI TRẠM XÁC THỰC
                </Button>
            </div>

            <div className="absolute bottom-6 text-xs text-danger/50 font-mono tracking-widest text-center w-full pointer-events-none">
                SECURITY CLEARANCE FAILURE - VHR-UAV INCIDENT
            </div>
        </div>
    );
};

export default Unauthorized;
