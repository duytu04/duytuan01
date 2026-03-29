import React, { useState, useEffect, useMemo } from 'react';
import {
    Card, CardBody, CardHeader, Input, Button, Spinner,
    ScrollShadow, useDisclosure
} from '@heroui/react';
import {
    Layers, Search, RefreshCw,
    Plus, Trash2, Info, Eye, Edit
} from 'lucide-react';
import type { CategoryGroup, CategoryValue } from '../../../types/Category';
import categoryService from '../../../services/api/categoryService';
import { useToastStore } from '../../../store/toastStore';
import ConfirmDeleteModal from '../../../components/ui/ConfirmDeleteModal';
import CategoryModal from './components/CategoryModal';

const CategoryManagement: React.FC = () => {
    const [groups, setGroups] = useState<CategoryGroup[]>([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedGroup, setSelectedGroup] = useState<CategoryGroup | null>(null);

    const { isOpen: isConfirmOpen, onOpen: onConfirmOpen, onOpenChange: onConfirmOpenChange } = useDisclosure();
    const { isOpen: isModalOpen, onOpen: onModalOpen, onOpenChange: onModalOpenChange } = useDisclosure();
    const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('create');

    const [values, setValues] = useState<CategoryValue[]>([]);
    const [loadingValue, setLoadingValue] = useState(false);
    const [selectedValue, setSelectedValue] = useState<CategoryValue | null>(null);
    const [isValueModal, setIsValueModal] = useState(false);

    const { addToast } = useToastStore();

    const fetchGroups = async (keepSelection = true) => {
        setLoading(true);
        try {
            const data = await categoryService.getGroups();
            setGroups(Array.isArray(data) ? data : []);

            if (keepSelection && selectedGroup) {
                const updated = data.find(g => g.id === selectedGroup.id);
                if (updated) setSelectedGroup(updated);
            }
        } catch (err) {
            console.error('Failed to fetch groups:', err);
        } finally {
            setLoading(false);
        }
    };

    const fetchValues = async (groupId: string) => {
        setLoadingValue(true);
        try {
            const data = await categoryService.getValues(groupId);
            setValues(data);
        } catch (err) {
            console.error('Failed to fetch values:', err);
        } finally {
            setLoadingValue(false);
        }
    };

    useEffect(() => {
        fetchGroups();
    }, []);

    const filteredGroups = useMemo(() => {
        return groups.filter(g =>
            g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            g.code.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [groups, searchQuery]);

    const handleSelectGroup = (group: CategoryGroup) => {
        setSelectedGroup(group);
        fetchValues(group.id);
    };

    const handleAddNew = () => {
        setSelectedGroup(null);
        setIsValueModal(false);
        setModalMode('create');
        onModalOpen();
    };

    const handleAddValue = () => {
        setSelectedValue(null);
        setIsValueModal(true);
        setModalMode('create');
        onModalOpen();
    };

    const handleView = (group: CategoryGroup) => {
        setSelectedGroup(group);
        setIsValueModal(false);
        setModalMode('view');
        onModalOpen();
    };

    const handleEdit = (group: CategoryGroup) => {
        setSelectedGroup(group);
        setIsValueModal(false);
        setModalMode('edit');
        onModalOpen();
    };

    const handleViewValue = (val: CategoryValue) => {
        setSelectedValue(val);
        setIsValueModal(true);
        setModalMode('view');
        onModalOpen();
    };

    const handleEditValue = (val: CategoryValue) => {
        setSelectedValue(val);
        setIsValueModal(true);
        setModalMode('edit');
        onModalOpen();
    };

    const handleDeleteValue = (val: CategoryValue) => {
        setSelectedValue(val);
        setIsValueModal(true);
        onConfirmOpen();
    };

    const handleDelete = async () => {
        const itemToDelete = isValueModal ? selectedValue : selectedGroup;
        if (!itemToDelete) return;

        setActionLoading(true);
        try {
            if (isValueModal) {
                await categoryService.deleteValue(itemToDelete.id);
                addToast({ title: 'Thành công', description: 'Đã xóa giá trị danh mục.', type: 'success' });
                if (selectedGroup) fetchValues(selectedGroup.id);
                setSelectedValue(null);
            } else {
                await categoryService.deleteGroup(itemToDelete.id);
                addToast({ title: 'Thành công', description: 'Đã xóa nhóm danh mục.', type: 'success' });
                setSelectedGroup(null);
                setValues([]);
                await fetchGroups(false);
            }
            onConfirmOpenChange();
        } catch (err) {
            console.error('Delete error:', err);
            addToast({ title: 'Lỗi', description: 'Không thể xóa bản ghi.', type: 'danger' });
        } finally {
            setActionLoading(false);
        }
    };

    return (
        <div className="h-full flex flex-col gap-6 p-2 md:p-4 animate-in fade-in duration-700">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-black tracking-widest flex items-center gap-3 italic uppercase">
                        <Layers className="text-primary" size={28} />
                        QUẢN LÝ DANH MỤC HỆ THỐNG
                    </h1>
                    <p className="text-default-500 text-xs font-mono mt-1 opacity-70">
                        [MODE: GLOBAL_MANAGEMENT] ... Split View CRUD Terminal
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button
                        isIconOnly
                        variant="flat"
                        onClick={() => fetchGroups()}
                        aria-label="Lam moi danh sach nhom"
                        className="bg-content2 border border-divider"
                    >
                        <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
                    </Button>
                </div>
            </div>

            {/* Split Content */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden min-h-0">
                {/* Left Side: Group List (4/12 width) */}
                <Card className="lg:col-span-4 bg-content1/50 backdrop-blur-md border border-divider shadow-xl flex flex-col overflow-hidden">
                    <CardHeader className="flex flex-col gap-4 p-4 border-b border-divider bg-content2/10">
                        <div className="flex items-center justify-between w-full">
                            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider opacity-80">
                                <Search size={14} className="text-primary" />
                                Danh sách nhóm
                            </div>
                            <Button
                                size="sm"
                                color="primary"
                                variant="flat"
                                startContent={<Plus size={16} />}
                                onClick={handleAddNew}
                                className="font-bold h-8"
                            >
                                THÊM NHÓM
                            </Button>
                        </div>
                        <Input
                            placeholder="Tìm kiếm nhóm..."
                            variant="bordered"
                            value={searchQuery}
                            aria-label="Tim kiem nhom danh muc"
                            onValueChange={setSearchQuery}
                            startContent={<Search size={18} className="text-default-400" />}
                            isClearable
                            className="w-full"
                        />
                    </CardHeader>
                    <CardBody className="p-0 flex-1 overflow-hidden">
                        <ScrollShadow className="h-full p-2">
                            {loading ? (
                                <div className="flex justify-center items-center h-40">
                                    <Spinner label="Syncing dataset..." />
                                </div>
                            ) : filteredGroups.length > 0 ? (
                                <div className="space-y-1.5">
                                    {filteredGroups.map((g) => (
                                        <div
                                            key={g.id}
                                            onClick={() => handleSelectGroup(g)}
                                            className={`
                                                group flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all duration-300
                                                ${selectedGroup?.id === g.id
                                                    ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-[1.02] border border-primary/20'
                                                    : 'hover:bg-content2/50 text-foreground border border-transparent'}
                                            `}
                                        >
                                            <div className="flex flex-col gap-0.5 overflow-hidden flex-1">
                                                <span className={`text-[10px] font-mono font-bold opacity-60 ${selectedGroup?.id === g.id ? 'text-white/80' : ''}`}>
                                                    {g.code}
                                                </span>
                                                <span className="font-bold truncate text-sm">{g.name}</span>
                                            </div>
                                            <div className="flex items-center gap-1 opacity-100 transition-opacity">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    aria-label={`Xem chi tiet nhom ${g.name}`}
                                                    className={selectedGroup?.id === g.id ? "text-white" : "text-default-500 hover:text-success"}
                                                    onClick={(e) => { e.stopPropagation(); handleView(g); }}
                                                    title="Xem chi tiết"
                                                >
                                                    <Eye size={16} />
                                                </Button>
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    aria-label={`Sua nhom ${g.name}`}
                                                    className={selectedGroup?.id === g.id ? "text-white" : "text-default-500 hover:text-primary"}
                                                    onClick={(e) => { e.stopPropagation(); handleEdit(g); }}
                                                    title="Sửa bản ghi"
                                                >
                                                    <Edit size={16} />
                                                </Button>
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    aria-label={`Xoa nhom ${g.name}`}
                                                    className={selectedGroup?.id === g.id ? "text-white" : "text-default-500 hover:text-danger"}
                                                    onClick={(e) => { e.stopPropagation(); setSelectedGroup(g); setIsValueModal(false); onConfirmOpen(); }}
                                                    title="Xóa bản ghi"
                                                >
                                                    <Trash2 size={16} />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-40 text-default-400 italic gap-2">
                                    <Info size={24} />
                                    <span className="text-xs uppercase tracking-widest font-bold">No groups found</span>
                                </div>
                            )}
                        </ScrollShadow>
                    </CardBody>
                </Card>

                {/* Right Side: Value Management (8/12 width) */}
                <Card className="lg:col-span-8 bg-content1/80 backdrop-blur-xl border border-divider shadow-2xl overflow-hidden flex flex-col">
                    <CardHeader className="bg-content2/30 border-b border-divider p-4 flex justify-between items-center shrink-0">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest opacity-80">
                                <Layers size={16} className="text-primary" />
                                {selectedGroup ? `Giá trị cho: ${selectedGroup.name}` : 'Quản lý Giá trị Danh mục'}
                            </div>
                            {selectedGroup && (
                                <Button
                                    size="sm"
                                    color="primary"
                                    variant="flat"
                                    startContent={<Plus size={16} />}
                                    onClick={handleAddValue}
                                    className="font-bold h-7 text-[10px] px-3"
                                >
                                    THÊM GIÁ TRỊ
                                </Button>
                            )}
                        </div>
                    </CardHeader>
                    <CardBody className="p-0 flex-1 overflow-hidden">
                        {selectedGroup ? (
                            <div className="h-full flex flex-col p-4 gap-4 animate-in fade-in slide-in-from-right-4 duration-500">
                                <ScrollShadow className="flex-1">
                                    {loadingValue ? (
                                        <div className="flex justify-center items-center h-40">
                                            <Spinner label="Loading values..." />
                                        </div>
                                    ) : values.length > 0 ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                            {values.map((val) => (
                                                <div
                                                    key={val.id}
                                                    className="p-4 rounded-2xl bg-content2/10 border border-divider/50 flex items-center justify-between hover:bg-content2/20 transition-all group"
                                                >
                                                    <div className="flex flex-col gap-1 overflow-hidden">
                                                        <span className="text-[10px] font-mono font-bold text-primary">{val.code}</span>
                                                        <span className="font-bold text-sm truncate">{val.name}</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <Button isIconOnly size="sm" variant="light" aria-label={`Xem gia tri ${val.name}`} onClick={() => handleViewValue(val)} title="Xem">
                                                            <Eye size={16} className="text-success" />
                                                        </Button>
                                                        <Button isIconOnly size="sm" variant="light" aria-label={`Sua gia tri ${val.name}`} onClick={() => handleEditValue(val)} title="Sửa">
                                                            <Edit size={16} className="text-primary" />
                                                        </Button>
                                                        <Button isIconOnly size="sm" variant="light" aria-label={`Xoa gia tri ${val.name}`} onClick={() => handleDeleteValue(val)} title="Xóa">
                                                            <Trash2 size={16} className="text-danger" />
                                                        </Button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center h-40 text-default-400 italic gap-2">
                                            <Info size={24} />
                                            <span className="text-xs uppercase tracking-widest font-bold">Chưa có giá trị</span>
                                        </div>
                                    )}
                                </ScrollShadow>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center gap-6 opacity-40">
                                <div className="w-24 h-24 rounded-full bg-primary/5 border-2 border-dashed border-primary/20 flex items-center justify-center animate-pulse">
                                    <Layers size={48} className="text-primary/50" />
                                </div>
                                <div className="space-y-2 max-w-sm">
                                    <h3 className="text-xl font-black italic uppercase tracking-tighter">HỆ THỐNG SẴN SÀNG</h3>
                                    <p className="text-xs uppercase tracking-widest font-medium">Chọn một nhóm danh mục từ danh sách bên trái để quản lý các giá trị tương ứng.</p>
                                </div>
                            </div>
                        )}
                    </CardBody>
                </Card>
            </div>

            <ConfirmDeleteModal
                isOpen={isConfirmOpen}
                onOpenChange={onConfirmOpenChange}
                onConfirm={handleDelete}
                isLoading={actionLoading}
                title={isValueModal ? "Xác nhận xóa giá trị" : "Xác nhận xóa nhóm"}
                message={isValueModal
                    ? `Bạn có chắc chắn muốn xóa giá trị "${selectedValue?.name}"?`
                    : `Bạn có chắc chắn muốn xóa nhóm danh mục "${selectedGroup?.name}" và toàn bộ giá trị liên quan?`}
            />

            <CategoryModal
                isOpen={isModalOpen}
                onOpenChange={onModalOpenChange}
                onSuccess={(data) => {
                    if (isValueModal) {
                        if (selectedGroup) fetchValues(selectedGroup.id);
                    } else {
                        fetchGroups();
                        if (modalMode === 'create' && data) {
                            setSelectedGroup(data as CategoryGroup);
                            setValues([]);
                        }
                    }
                }}
                initialData={isValueModal ? selectedValue : selectedGroup}
                isReadOnly={modalMode === 'view'}
                groupId={isValueModal ? selectedGroup?.id : undefined}
                isGroup={!isValueModal}
            />
        </div>
    );
};

export default CategoryManagement;
