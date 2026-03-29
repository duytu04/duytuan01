import React from 'react';
import {
    Modal, ModalContent, ModalHeader, ModalBody, ModalFooter,
    Button, Chip, Divider
} from '@heroui/react';
import { ShieldCheck, XCircle, Crosshair, MapPin, User, Clock } from 'lucide-react';
import type { Report } from '../../../../utils/mockData';

interface TrackDetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
    report: Report | null;
    onValidate: (id: string) => void;
    onReject: (id: string) => void;
}

const TrackDetailsModal: React.FC<TrackDetailsModalProps> = ({ isOpen, onClose, report, onValidate, onReject }) => {
    if (!report) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg" backdrop="blur" classNames={{
            base: "bg-content1 border border-divider shadow-2xl",
            header: "border-b border-divider/50",
            footer: "border-t border-divider/50"
        }}>
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">
                            <div className="flex justify-between items-center w-full">
                                <span className="font-bold tracking-widest text-lg">CHI TIẾT BÁO CÁO</span>
                                <Chip color="primary" variant="flat">{report.id}</Chip>
                            </div>
                        </ModalHeader>
                        <ModalBody className="py-6">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 rounded-xl bg-danger/10 text-danger border border-danger/20">
                                    <Crosshair size={32} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black uppercase text-foreground">
                                        PHÂN LOẠI: <span className={report.targetType === 'UAV' ? 'text-danger' : report.targetType === 'AIRCRAFT' ? 'text-warning' : 'text-primary'}>{report.targetType}</span>
                                    </h3>
                                    <p className="text-sm font-mono text-default-500">
                                        Trạng thái AI: <span className="text-secondary">{report.status === 'CLUSTERED' ? `GOM CỤM (${report.clusterId})` : report.status}</span>
                                    </p>
                                </div>
                            </div>

                            <Divider className="my-2 opacity-50" />

                            <div className="grid grid-cols-2 gap-4 my-2">
                                <div className="space-y-1">
                                    <p className="text-xs uppercase font-bold text-default-400 flex items-center gap-1"><MapPin size={12} /> Tọa độ / Hướng</p>
                                    <p className="font-mono text-sm">{report.lat.toFixed(5)}, {report.lng.toFixed(5)}</p>
                                    <p className="font-mono text-sm text-primary">Góc bay: {report.heading}°</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-xs uppercase font-bold text-default-400 flex items-center gap-1"><User size={12} /> Tình báo viên</p>
                                    <p className="font-mono text-sm">{report.reporterId}</p>
                                    <Chip size="sm" variant="dot" color="default" className="mt-1">{report.reporterRole}</Chip>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-2">
                                <div className="space-y-1">
                                    <p className="text-xs uppercase font-bold text-default-400 flex items-center gap-1"><Clock size={12} /> Thời gian ghi nhận</p>
                                    <p className="font-mono text-sm">{new Date(report.timestamp).toLocaleString('vi-VN')}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-xs uppercase font-bold text-default-400">Độ tin cậy</p>
                                    <div className="flex items-center gap-2">
                                        <div className="w-full bg-content2 h-2 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full ${report.trustScore >= 80 ? 'bg-success' : report.trustScore > 40 ? 'bg-warning' : 'bg-danger'}`}
                                                style={{ width: `${report.trustScore}%` }}
                                            />
                                        </div>
                                        <span className="font-bold text-sm">{report.trustScore}%</span>
                                    </div>
                                </div>
                            </div>
                        </ModalBody>
                        <ModalFooter>
                            <Button
                                color="default"
                                variant="light"
                                onPress={onClose}
                                className="font-bold"
                            >
                                ĐÓNG
                            </Button>
                            {(report.status === 'NEW' || report.status === 'CLUSTERED') && (
                                <>
                                    <Button
                                        color="danger"
                                        variant="flat"
                                        startContent={<XCircle size={18} />}
                                        onPress={() => { onReject(report.id); onClose(); }}
                                        className="font-bold tracking-wide"
                                    >
                                        TỪ CHỐI BÁO CÁO
                                    </Button>
                                    <Button
                                        color="success"
                                        startContent={<ShieldCheck size={18} />}
                                        onPress={() => { onValidate(report.id); onClose(); }}
                                        className="font-bold tracking-wide shadow-lg shadow-success/30"
                                    >
                                        XÁC NHẬN (VALIDATE)
                                    </Button>
                                </>
                            )}
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    );
};

export default TrackDetailsModal;
