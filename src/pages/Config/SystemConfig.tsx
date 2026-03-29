import { useState } from 'react';
import { useSystemStore } from '../../store/systemStore';
import type { SystemStateStatus } from '../../store/systemStore';
import { ShieldAlert, Shield, ShieldCheck, AlertTriangle } from 'lucide-react';
import { Button, Input, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure } from '@heroui/react';

const SystemConfig = () => {
    const { currentState, setSystemState, lastChangedAt, changeReason } = useSystemStore();
    const { isOpen, onOpen, onOpenChange } = useDisclosure();

    const [targetState, setTargetState] = useState<SystemStateStatus>('PEACETIME');
    const [reasonInput, setReasonInput] = useState('');
    const [passcodeInput, setPasscodeInput] = useState('');
    const [errorLine, setErrorLine] = useState('');

    const handleOpenConfirm = (state: SystemStateStatus) => {
        setTargetState(state);
        setReasonInput('');
        setPasscodeInput('');
        setErrorLine('');
        onOpen();
    };

    const submitStateChange = (onClose: () => void) => {
        if (passcodeInput !== '123456') {
            setErrorLine('Mã xác thực 2FA không hợp lệ.');
            return;
        }
        if (reasonInput.trim().length < 10) {
            setErrorLine('Vui lòng nhập lý do cụ thể (ít nhất 10 ký tự).');
            return;
        }

        setSystemState(targetState, reasonInput);
        onClose();
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">System Configuration</h1>
                <p className="text-default-500">Khu vực tối mật dành cho Chỉ huy Quốc gia. Mọi thao tác đều được ghi lại.</p>
            </div>

            <div className="bg-content1 rounded-xl shadow-sm border border-divider p-6">
                <h2 className="text-lg font-semibold mb-4">Trạng thái Quốc gia Hiện tại</h2>

                <div className="flex flex-col md:flex-row gap-4 mb-8">
                    <div className={`flex-1 p-6 rounded-lg text-white ${currentState === 'PEACETIME' ? 'bg-success shadow-lg scale-105' : 'bg-default-200 text-default-600'}`}>
                        <ShieldCheck size={32} className="mb-2" />
                        <div className="font-bold text-xl">PEACETIME</div>
                        <div className="text-sm opacity-80 mt-1">Huấn luyện & Diễn tập. Dân thường không truy cập.</div>
                        {currentState !== 'PEACETIME' && (
                            <Button size="sm" color="default" className="mt-4 w-full" onClick={() => handleOpenConfirm('PEACETIME')}>
                                Chuyển sang Peacetime
                            </Button>
                        )}
                    </div>

                    <div className={`flex-1 p-6 rounded-lg text-white ${currentState === 'NATIONAL_ALERT' ? 'bg-danger shadow-lg shadow-danger/40 scale-105' : 'bg-default-200 text-default-600'}`}>
                        <ShieldAlert size={32} className="mb-2" />
                        <div className="font-bold text-xl">NATIONAL ALERT</div>
                        <div className="text-sm opacity-80 mt-1">Báo động Đỏ. Luồng báo cáo của quần chúng mở.</div>
                        {currentState !== 'NATIONAL_ALERT' && (
                            <Button size="sm" color="danger" variant="flat" className="mt-4 w-full" onClick={() => handleOpenConfirm('NATIONAL_ALERT')}>
                                Kích hoạt Báo Động
                            </Button>
                        )}
                    </div>

                    <div className={`flex-1 p-6 rounded-lg text-white ${currentState === 'LOCKDOWN' ? 'bg-warning shadow-lg shadow-warning/40 scale-105' : 'bg-default-200 text-default-600'}`}>
                        <Shield size={32} className="mb-2" />
                        <div className="font-bold text-xl">LOCKDOWN</div>
                        <div className="text-sm opacity-80 mt-1">Phong tỏa thông tin. Chỉ Admin quốc gia được xem.</div>
                        {currentState !== 'LOCKDOWN' && (
                            <Button size="sm" color="warning" variant="flat" className="mt-4 w-full" onClick={() => handleOpenConfirm('LOCKDOWN')}>
                                Lệnh Phong Tỏa
                            </Button>
                        )}
                    </div>
                </div>

                <div className="bg-default-100 p-4 rounded-lg flex gap-4 text-sm font-mono items-center border border-default-200">
                    <AlertTriangle className="text-warning flex-shrink-0" />
                    <div className="flex-1">
                        <span className="text-default-500 block">LAST STATE CHANGE</span>
                        <span>{new Date(lastChangedAt).toLocaleString('vi-VN')}</span>
                        <span className="ml-4 text-warning">REASON: {changeReason || 'N/A'}</span>
                    </div>
                </div>
            </div>

            <Modal isOpen={isOpen} onOpenChange={onOpenChange} backdrop="blur">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1 text-danger">XÁC NHẬN CHUYỂN TRẠNG THÁI</ModalHeader>
                            <ModalBody>
                                <p>Bạn sắp chuyển trạng thái hệ thống quốc gia sang <strong>{targetState}</strong>. Điều này ảnh hưởng đến hàng triệu người.</p>

                                {errorLine && <p className="text-danger text-sm">{errorLine}</p>}

                                <Input
                                    label="Lý do thay đổi (Bắt buộc)"
                                    placeholder="Nhập lý do lưu Audit Log"
                                    value={reasonInput}
                                    onChange={(e) => setReasonInput(e.target.value)}
                                    variant="bordered"
                                />
                                <Input
                                    type="password"
                                    label="Mã xác thực 2FA"
                                    placeholder="Nhập mã bí mật (123456)"
                                    value={passcodeInput}
                                    onChange={(e) => setPasscodeInput(e.target.value)}
                                    variant="bordered"
                                />
                            </ModalBody>
                            <ModalFooter>
                                <Button color="default" variant="light" onPress={onClose}>
                                    Hủy bỏ
                                </Button>
                                <Button color="danger" onPress={() => submitStateChange(onClose)}>
                                    XÁC NHẬN CHUYỂN
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

        </div>
    );
};

export default SystemConfig;
