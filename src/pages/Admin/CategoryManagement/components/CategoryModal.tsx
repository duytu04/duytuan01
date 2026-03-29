import React, { useState, useEffect } from 'react';
import {
    Modal, ModalContent, ModalHeader, ModalBody, ModalFooter,
    Button, Input, Alert
} from '@heroui/react';
import { Layers, Tag, FileText } from 'lucide-react';
import type { CategoryGroup, CategoryValue } from '../../../../types/Category';
import categoryService from '../../../../services/api/categoryService';
import { useToastStore } from '../../../../store/toastStore';

interface CategoryModalProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onSuccess: (data: CategoryGroup | CategoryValue) => void;
    initialData?: CategoryGroup | CategoryValue | null;
    isReadOnly?: boolean;
    groupId?: string; // Only if creating/editing a CategoryValue
    isGroup?: boolean; // Whether the modal is for a Group or a Value
}

const CategoryModal: React.FC<CategoryModalProps> = ({
    isOpen, onOpenChange, onSuccess, initialData, isReadOnly = false, groupId, isGroup = true
}) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [formData, setFormData] = useState<{
        code: string;
        name: string;
        description: string;
        groupId?: string;
    }>({
        code: '',
        name: '',
        description: '',
        groupId: undefined
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                code: initialData.code,
                name: initialData.name,
                description: initialData.description || '',
                groupId: (initialData as CategoryValue).groupId
            });
        } else {
            setFormData({
                code: '',
                name: '',
                description: '',
                groupId: groupId
            });
        }
    }, [initialData, isOpen, groupId]);

    const { addToast } = useToastStore();

    const handleSubmit = async (onClose: () => void) => {
        setError(null);
        if (!formData.code || !formData.name) {
            setError("Vui lòng nhập đầy đủ thông tin.");
            return;
        }

        setLoading(true);
        try {
            let result: CategoryGroup | CategoryValue;
            if (isGroup) {
                if (initialData) {
                    result = await categoryService.updateGroup(initialData.id, formData);
                    addToast({
                        title: 'Cập nhật thành công',
                        description: 'Thông tin nhóm danh mục đã được cập nhật.',
                        type: 'success'
                    });
                } else {
                    result = await categoryService.createGroup(formData);
                    addToast({
                        title: 'Thêm mới thành công',
                        description: 'Nhóm danh mục mới đã được thêm.',
                        type: 'success'
                    });
                }
            } else {
                const valueData = { ...formData, groupId: groupId as string };
                if (initialData) {
                    result = await categoryService.updateValue(initialData.id, valueData);
                    addToast({
                        title: 'Cập nhật thành công',
                        description: 'Thông tin giá trị danh mục đã được cập nhật.',
                        type: 'success'
                    });
                } else {
                    result = await categoryService.createValue(valueData);
                    addToast({
                        title: 'Thêm mới thành công',
                        description: 'Giá trị danh mục mới đã được thêm.',
                        type: 'success'
                    });
                }
            }

            onSuccess(result);
            onClose();
        } catch (err: any) {
            console.error('API Error:', err);
            setError(err.response?.data?.message || "Có lỗi xảy ra. Vui lòng thử lại.");
        } finally {
            setLoading(false);
        }
    };

    const title = isReadOnly
        ? (isGroup ? 'Chi tiết nhóm danh mục' : 'Chi tiết giá trị danh mục')
        : initialData
            ? (isGroup ? 'Chỉnh sửa nhóm danh mục' : 'Chỉnh sửa giá trị danh mục')
            : (isGroup ? 'Thêm nhóm danh mục mới' : 'Thêm giá trị danh mục mới');

    const subTitle = isReadOnly
        ? 'View Details'
        : initialData
            ? 'Update Entry'
            : 'Create New Entry';

    return (
        <Modal
            isOpen={isOpen}
            onOpenChange={onOpenChange}
            backdrop="blur"
            size="lg"
            classNames={{
                base: "bg-content1/80 border border-divider shadow-2xl",
                header: "border-b border-divider p-6",
                footer: "border-t border-divider p-6"
            }}
        >
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">
                            <span className="text-xl font-black tracking-widest flex items-center gap-2 italic uppercase">
                                <Layers className="text-primary" size={24} />
                                {title}
                            </span>
                            <span className="text-xs font-mono opacity-60">
                                {subTitle}
                            </span>
                        </ModalHeader>
                        <ModalBody className="py-6 space-y-4">
                            {error && (
                                <Alert
                                    color="danger"
                                    variant="flat"
                                    title="LỖI"
                                    description={error}
                                />
                            )}

                            <Input
                                label="Mã"
                                placeholder="VD: GENDER_MALE"
                                variant="bordered"
                                value={formData.code}
                                onChange={(e) => !isReadOnly && setFormData({ ...formData, code: e.target.value })}
                                startContent={<Tag size={18} className="text-default-400" />}
                                className="font-bold"
                                isReadOnly={isReadOnly}
                            />

                            <Input
                                label="Tên"
                                placeholder="VD: Nam"
                                variant="bordered"
                                value={formData.name}
                                onChange={(e) => !isReadOnly && setFormData({ ...formData, name: e.target.value })}
                                startContent={<FileText size={18} className="text-default-400" />}
                                className="font-bold"
                                isReadOnly={isReadOnly}
                            />

                            <Input
                                label="Mô tả"
                                placeholder="Nhập mô tả (tùy chọn)"
                                variant="bordered"
                                value={formData.description}
                                onChange={(e) => !isReadOnly && setFormData({ ...formData, description: e.target.value })}
                                startContent={<FileText size={18} className="text-default-400" />}
                                className="font-bold"
                                isReadOnly={isReadOnly}
                            />
                        </ModalBody>
                        <ModalFooter>
                            <Button variant="light" onPress={onClose} isDisabled={loading}>
                                {isReadOnly ? 'ĐÓNG' : 'HỦY BỎ'}
                            </Button>
                            {!isReadOnly && (
                                <Button
                                    color="primary"
                                    onPress={() => handleSubmit(onClose)}
                                    isLoading={loading}
                                    className="font-bold shadow-lg shadow-primary/20"
                                >
                                    {initialData ? 'CẬP NHẬT' : 'XÁC NHẬN THÊM'}
                                </Button>
                            )}
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    );
};

export default CategoryModal;
