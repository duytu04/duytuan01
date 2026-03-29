import React from 'react';
import {
    Modal, ModalContent, ModalHeader, ModalBody, ModalFooter,
    Button
} from '@heroui/react';
import { AlertTriangle } from 'lucide-react';

interface ConfirmDeleteModalProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onConfirm: () => void;
    isLoading?: boolean;
    title?: string;
    message?: string;
}

const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({
    isOpen,
    onOpenChange,
    onConfirm,
    isLoading = false,
    title = "Xác nhận xóa",
    message = "Bạn có chắc chắn muốn xóa bản ghi này? Hành động này không thể hoàn tác."
}) => {
    return (
        <Modal
            isOpen={isOpen}
            onOpenChange={onOpenChange}
            backdrop="blur"
            size="md"
            classNames={{
                base: "bg-content1 border border-divider shadow-2xl",
                header: "border-b border-divider p-6",
                footer: "border-t border-divider p-6"
            }}
        >
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">
                            <span className="text-xl font-black tracking-widest flex items-center gap-2 italic uppercase">
                                <AlertTriangle className="text-primary" size={24} />
                                {title}
                            </span>
                            <span className="text-xs font-mono opacity-60">
                                Confirm Record Deletion
                            </span>
                        </ModalHeader>
                        <ModalBody className="py-6">
                            <p className="text-default-600 font-medium">
                                {message}
                            </p>
                        </ModalBody>
                        <ModalFooter>
                            <Button
                                variant="light"
                                onPress={onClose}
                                isDisabled={isLoading}
                                className="font-bold uppercase tracking-widest"
                            >
                                HỦY BỎ
                            </Button>
                            <Button
                                color="primary"
                                onPress={onConfirm}
                                isLoading={isLoading}
                                className="font-bold shadow-lg shadow-primary/40 uppercase tracking-widest"
                            >
                                XÁC NHẬN XÓA
                            </Button>
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    );
};

export default ConfirmDeleteModal;
