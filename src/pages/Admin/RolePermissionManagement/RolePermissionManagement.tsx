import { useState } from 'react';
import {
    Card, CardBody, Button, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell,
    Select, SelectItem, Switch, Chip
} from '@heroui/react';
import { Check, Shield } from 'lucide-react';
import { useToastStore } from '../../../store/toastStore';
import type { UserRole } from '../../../store/authStore';

interface SysFeature { id: number; featureCode: string; featureName: string; parentId?: number; description: string; }
interface RoleFeature { role: UserRole; featureCode: string; isEnabled: boolean; }

// Use same mock data
const INITAL_FEATURES: SysFeature[] = [
    { id: 1, featureCode: 'MENU_ADMIN', featureName: 'Menu Quản Trị Hệ Thống', description: 'Hiển thị menu quản trị' },
    { id: 2, featureCode: 'MENU_USER_MGT', featureName: 'Quản lý người dùng', parentId: 1, description: 'Menu quản lý tài khoản' },
    { id: 3, featureCode: 'BTN_CREATE_USER', featureName: 'Thêm người dùng mới', parentId: 2, description: 'Nút thêm tạo người dùng' },
    { id: 4, featureCode: 'MENU_MAP', featureName: 'Bản đồ', description: 'Trang bản đồ chính' },
    { id: 5, featureCode: 'MAP_SATELLITE', featureName: 'Lớp Vệ Tinh', parentId: 4, description: 'Chế độ xem vệ tinh' },
];

const ROLES: { key: UserRole; label: string }[] = [
    { key: 'NATIONAL_ADMIN', label: 'Quản trị Quốc gia' },
    { key: 'PROVINCE_ADMIN', label: 'Quản trị Tỉnh' },
    { key: 'WARD_ADMIN', label: 'Quản trị Phường/Xã' },
    { key: 'OPERATOR', label: 'Điều hành viên' },
    { key: 'CITIZEN', label: 'Công dân' },
];

let rolePermissionsDB: RoleFeature[] = [
    { role: 'NATIONAL_ADMIN', featureCode: 'MENU_ADMIN', isEnabled: true },
    { role: 'NATIONAL_ADMIN', featureCode: 'MENU_USER_MGT', isEnabled: true },
    { role: 'NATIONAL_ADMIN', featureCode: 'BTN_CREATE_USER', isEnabled: true },
    { role: 'NATIONAL_ADMIN', featureCode: 'MENU_MAP', isEnabled: true },
    { role: 'NATIONAL_ADMIN', featureCode: 'MAP_SATELLITE', isEnabled: true },
    { role: 'CITIZEN', featureCode: 'MENU_MAP', isEnabled: true },
    { role: 'CITIZEN', featureCode: 'MAP_SATELLITE', isEnabled: false },
];

export default function RolePermissionManagement() {
    const { addToast } = useToastStore();
    
    const [selectedRole, setSelectedRole] = useState<UserRole>('CITIZEN');
    const [permissions, setPermissions] = useState<RoleFeature[]>(rolePermissionsDB);
    const [isSaving, setIsSaving] = useState(false);

    const rootFeatures = INITAL_FEATURES.filter(f => !f.parentId);
    const getChildren = (parentId: number) => INITAL_FEATURES.filter(f => f.parentId === parentId);

    const isFeatureEnabled = (role: UserRole, code: string) => {
        const p = permissions.find(x => x.role === role && x.featureCode === code);
        return p ? p.isEnabled : false;
    };

    const togglePermission = (role: UserRole, code: string, enabled: boolean) => {
        setPermissions(prev => {
            const existing = prev.find(x => x.role === role && x.featureCode === code);
            if (existing) {
                return prev.map(x => (x.role === role && x.featureCode === code) ? { ...x, isEnabled: enabled } : x);
            }
            return [...prev, { role, featureCode: code, isEnabled: enabled }];
        });
    };

    const handleSavePermissions = () => {
        setIsSaving(true);
        setTimeout(() => {
            rolePermissionsDB = [...permissions];
            setIsSaving(false);
            addToast({ title: `Đã lưu cấu hình phân quyền cho role: ${ROLES.find(r => r.key === selectedRole)?.label}`, type: 'success' });
        }, 800);
    };

    const renderFeatureRows = (list: SysFeature[], depth = 0) => {
        let elements: any[] = [];
        list.forEach(f => {
            elements.push(
                <TableRow key={f.id.toString()}>
                    <TableCell>
                        <div style={{ paddingLeft: `${depth * 28}px` }} className="flex items-center py-2.5">
                            {depth > 0 && <div className="w-4 h-px bg-default-300 mr-2" />}
                            <span className={depth === 0 ? "font-bold text-foreground text-sm" : "text-default-700 font-medium text-sm"}>{f.featureName}</span>
                        </div>
                    </TableCell>
                    <TableCell>
                        <Chip size="sm" variant="flat" color="primary" className="font-mono shadow-sm">{f.featureCode}</Chip>
                    </TableCell>
                    <TableCell>
                        <Switch 
                            size="sm" 
                            isSelected={isFeatureEnabled(selectedRole, f.featureCode)}
                            onValueChange={(val) => togglePermission(selectedRole, f.featureCode, val)}
                            color="success"
                        />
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
            <div>
                <h1 className="text-xl sm:text-2xl font-bold font-mono uppercase tracking-tight flex items-center gap-2">
                    <Shield size={20} className="text-warning sm:w-6 sm:h-6" />
                    Phân Quyền Chức Năng
                </h1>
                <p className="text-default-500 text-xs sm:text-sm mt-1">Lựa chọn Vai trò (Role) tương ứng và quản lý bật/tắt các màn hình hiển thị hoặc thao tác</p>
            </div>

            <Card className="shadow-lg border border-default-100 bg-background/50 backdrop-blur-md">
                <CardBody className="p-4 sm:p-6 space-y-6">
                    <div className="flex flex-col md:flex-row md:items-end gap-4 sm:gap-6 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-warning/10 to-transparent border border-warning/10">
                        <Select
                            label="Lựa chọn Vai trò (Role) muốn cấp quyền"
                            className="bg-white w-full md:max-w-[400px]"
                            selectedKeys={[selectedRole]}
                            onSelectionChange={(keys) => setSelectedRole(Array.from(keys)[0] as UserRole)}
                            size="lg"
                        >
                            {ROLES.map((r) => (
                                <SelectItem key={r.key}>{r.label}</SelectItem>
                            ))}
                        </Select>
                        <div className="pb-1 sm:pb-2 flex-1">
                            <p className="text-sm font-medium text-warning-700">Quyền áp dụng:</p>
                            <p className="text-xs sm:text-sm text-default-600">Những tính năng đang bật (Công tắc ON) sẽ được cấp cho người dùng thuộc nhóm <strong className="text-warning-600 uppercase mx-1">{ROLES.find(r=>r.key === selectedRole)?.label}</strong>.</p>
                        </div>
                    </div>

                    <div className="border border-default-200 rounded-xl overflow-x-auto shadow-sm">
                        <Table aria-label="Permissions Grid" isStriped removeWrapper classNames={{ base: "min-w-[500px]" }}>
                            <TableHeader>
                                <TableColumn>MÀN HÌNH / TÍNH NĂNG</TableColumn>
                                <TableColumn>MÃ CHỨC NĂNG</TableColumn>
                                <TableColumn>TRẠNG THÁI UI</TableColumn>
                            </TableHeader>
                            <TableBody emptyContent="Không có dữ liệu">
                                {renderFeatureRows(rootFeatures)}
                            </TableBody>
                        </Table>
                    </div>

                    <div className="flex justify-end pt-4 border-t border-divider">
                        <Button color="primary" onPress={handleSavePermissions} isLoading={isSaving} size="lg" startContent={!isSaving && <Check size={20}/>}>
                            Lưu cấu hình phân quyền
                        </Button>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
}
