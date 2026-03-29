import { useState } from 'react';
import {
    Card, CardBody, Button, Input, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell,
    Modal, ModalContent, ModalHeader, ModalBody, ModalFooter,
    useDisclosure, Select, SelectItem, Chip
} from '@heroui/react';
import { Plus, Trash2, FileText } from 'lucide-react';
import { useToastStore } from '../../../store/toastStore';

export interface SysFeature {
    id: number;
    featureCode: string;
    featureName: string;
    parentId?: number;
    description: string;
}

const INITAL_FEATURES: SysFeature[] = [
    { id: 1, featureCode: 'MENU_ADMIN', featureName: 'Menu Quản Trị Hệ Thống', description: 'Hiển thị menu quản trị' },
    { id: 2, featureCode: 'MENU_USER_MGT', featureName: 'Quản lý người dùng', parentId: 1, description: 'Menu quản lý tài khoản' },
    { id: 3, featureCode: 'BTN_CREATE_USER', featureName: 'Thêm người dùng mới', parentId: 2, description: 'Nút thêm tạo người dùng' },
    { id: 4, featureCode: 'MENU_MAP', featureName: 'Bản đồ', description: 'Trang bản đồ chính' },
    { id: 5, featureCode: 'MAP_SATELLITE', featureName: 'Lớp Vệ Tinh', parentId: 4, description: 'Chế độ xem vệ tinh' },
];

export default function FeatureManagement() {
    const { addToast } = useToastStore();
    const [features, setFeatures] = useState<SysFeature[]>(INITAL_FEATURES);
    const { isOpen: isCreateOpen, onOpen: onOpenCreate, onClose: onCloseCreate } = useDisclosure();
    const [featureForm, setFeatureForm] = useState<Partial<SysFeature>>({ featureName: '', featureCode: '', description: '' });

    const rootFeatures = features.filter(f => !f.parentId);
    const getChildren = (parentId: number) => features.filter(f => f.parentId === parentId);

    const handleCreateFeature = () => {
        if (!featureForm.featureCode || !featureForm.featureName) {
            addToast({ title: 'Vui lòng nhập đầy đủ thông tin', type: 'warning' });
            return;
        }
        const newFeature: SysFeature = {
            id: features.length + 1,
            featureCode: featureForm.featureCode,
            featureName: featureForm.featureName,
            description: featureForm.description || '',
            parentId: featureForm.parentId
        };
        setFeatures([...features, newFeature]);
        addToast({ title: 'Thêm chức năng mới thành công', type: 'success' });
        setFeatureForm({ featureName: '', featureCode: '', description: '' });
        onCloseCreate();
    };

    const renderFeatureRows = (list: SysFeature[], depth = 0) => {
        let elements: any[] = [];
        list.forEach(f => {
            elements.push(
                <TableRow key={f.id.toString()}>
                    <TableCell>
                        <div style={{ paddingLeft: `${depth * 28}px` }} className="flex items-center py-2">
                            {depth > 0 && <div className="w-4 h-px bg-default-300 mr-2" />}
                            <span className={depth === 0 ? "font-bold text-foreground" : "text-default-700"}>{f.featureName}</span>
                        </div>
                    </TableCell>
                    <TableCell>
                        <Chip size="sm" variant="flat" color="primary" className="font-mono">{f.featureCode}</Chip>
                    </TableCell>
                    <TableCell><span className="text-default-500 text-sm">{f.description}</span></TableCell>
                    <TableCell>
                        <Button isIconOnly size="sm" variant="light" color="danger"><Trash2 size={16} /></Button>
                    </TableCell>
                </TableRow>
            );
            const children = getChildren(f.id);
            if(children.length > 0) {
                elements = elements.concat(renderFeatureRows(children, depth + 1));
            }
        });
        return elements;
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4">
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold font-mono uppercase tracking-tight flex items-center gap-2">
                        <FileText size={20} className="text-primary sm:w-6 sm:h-6" />
                        Quản lý Định nghĩa Sự kiện
                    </h1>
                    <p className="text-default-500 text-xs sm:text-sm mt-1">Khởi tạo và định nghĩa các chức năng chuẩn bị cho phân quyền</p>
                </div>
            </div>

            <Card className="shadow-lg border border-default-100 bg-background/50 backdrop-blur-md">
                <CardBody className="p-4 sm:p-6 space-y-4">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-2">
                        <div>
                            <h3 className="text-base sm:text-lg font-bold">Danh sách Màn hình & Tính năng (Feature Config)</h3>
                            <p className="text-xs sm:text-sm text-default-500">Mã (Feature Code) phải trùng khớp 100% với Code Frontend.</p>
                        </div>
                        <Button color="primary" startContent={<Plus size={18} />} onPress={onOpenCreate} className="w-full sm:w-auto">
                            Tạo Chức năng mới
                        </Button>
                    </div>
                    
                    <div className="border border-default-200 rounded-xl overflow-x-auto">
                        <Table aria-label="Feature dictionary" isStriped removeWrapper classNames={{ base: "min-w-[600px]" }}>
                            <TableHeader>
                                <TableColumn>TÊN CHỨC NĂNG / MÀN HÌNH</TableColumn>
                                <TableColumn>MÃ ĐỊNH DANH (CODE)</TableColumn>
                                <TableColumn>GHI CHÚ / MÔ TẢ</TableColumn>
                                <TableColumn>HÀNH ĐỘNG</TableColumn>
                            </TableHeader>
                            <TableBody emptyContent="Chưa có chức năng nào">
                                {renderFeatureRows(rootFeatures)}
                            </TableBody>
                        </Table>
                    </div>
                </CardBody>
            </Card>

            <Modal isOpen={isCreateOpen} onClose={onCloseCreate} size="lg">
                <ModalContent>
                    <ModalHeader className="bg-default-50 border-b border-divider font-bold">Thêm Chức năng / Tính năng / Widget</ModalHeader>
                    <ModalBody className="space-y-5 py-6">
                        <Input 
                            label="Tên hiển thị" 
                            placeholder="VD: Nút Gửi Cảnh báo SOS" 
                            variant="bordered"
                            value={featureForm.featureName} 
                            onValueChange={v => setFeatureForm({...featureForm, featureName: v})} 
                            isRequired 
                        />
                        <Input 
                            label="Feature Code (Tham chiếu của hệ thống)" 
                            placeholder="VD: BTN_SEND_SOS" 
                            variant="bordered"
                            value={featureForm.featureCode} 
                            onValueChange={v => setFeatureForm({...featureForm, featureCode: v})} 
                            isRequired 
                            description="Tên này bắt buộc lấy từ Dev để không bị sai. Viết hoa."
                        />
                        <Select
                            label="Tính năng phụ thuộc / Tính năng nằm trong"
                            variant="bordered"
                            selectedKeys={featureForm.parentId ? [featureForm.parentId.toString()] : []}
                            onSelectionChange={(keys) => setFeatureForm({...featureForm, parentId: parseInt(Array.from(keys)[0] as string) || undefined})}
                            description="Giúp chia cấp hiển thị trong bảng ví dụ: Tab -> Component -> Button."
                        >
                            {features.map((f) => (
                                <SelectItem key={f.id.toString()}>{f.featureName}</SelectItem>
                            ))}
                        </Select>
                        <Input 
                            label="Ghi chú thêm" 
                            placeholder="Tính năng này dùng làm gì..." 
                            variant="bordered"
                            value={featureForm.description} 
                            onValueChange={v => setFeatureForm({...featureForm, description: v})} 
                        />
                    </ModalBody>
                    <ModalFooter className="border-t border-divider">
                        <Button variant="light" onPress={onCloseCreate}>Hủy</Button>
                        <Button color="primary" onPress={handleCreateFeature}>Lưu chức năng</Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        </div>
    );
}
