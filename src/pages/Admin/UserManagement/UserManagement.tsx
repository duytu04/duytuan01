import React, { useEffect, useState, useCallback, useRef, useMemo } from 'react';
import {
    Table, TableHeader, TableColumn, TableBody, TableRow, TableCell,
    Button, Input, Chip, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem,
    Modal, ModalContent, ModalHeader, ModalBody, ModalFooter,
    Select, SelectItem, Spinner, Pagination, Switch,
    useDisclosure
} from '@heroui/react';
import { Search, UserPlus, Lock, Unlock, Edit, MoreVertical, Trash2 } from 'lucide-react';
import type { User, UserRole } from '../../../store/authStore';
import { useAuthStore } from '../../../store/authStore';
import authService from '../../../services/api/authService';
import type { RegisterRequest, UpdateUserRequest } from '../../../services/api/authService';
import { useToastStore } from '../../../store/toastStore';
import type { AxiosError } from 'axios';

const ROLES: { key: UserRole; label: string }[] = [
    { key: 'NATIONAL_ADMIN', label: 'Quản trị Quốc gia' },
    { key: 'PROVINCE_ADMIN', label: 'Quản trị Tỉnh' },
    { key: 'WARD_ADMIN', label: 'Quản trị Phường/Xã' },
    { key: 'OPERATOR', label: 'Điều hành viên' },
    { key: 'CITIZEN', label: 'Công dân' },
];

const roleColor = (role: UserRole) => {
    switch (role) {
        case 'NATIONAL_ADMIN': return 'danger';
        case 'PROVINCE_ADMIN': return 'warning';
        case 'WARD_ADMIN': return 'secondary';
        case 'OPERATOR': return 'primary';
        default: return 'default';
    }
};

const roleLabelMap: Record<UserRole, string> = {
    NATIONAL_ADMIN: 'Qu\u1EA3n tr\u1ECB Qu\u1ED1c gia',
    PROVINCE_ADMIN: 'Qu\u1EA3n tr\u1ECB T\u1EC9nh',
    WARD_ADMIN: 'Qu\u1EA3n tr\u1ECB Ph\u01B0\u1EDDng/X\u00E3',
    OPERATOR: '\u0110i\u1EC1u h\u00E0nh vi\u00EAn',
    CITIZEN: 'C\u00F4ng d\u00E2n',
};

const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_#^()\-+=])[A-Za-z\d@$!%*?&_#^()\-+=]{8,}$/;

const validatePassword = (password: string): string[] => {
    const errors: string[] = [];
    if (password.length < 8) errors.push('Tối thiểu 8 ký tự');
    if (!/[a-z]/.test(password)) errors.push('\u00CDt nh\u1EA5t 1 ch\u1EEF th\u01B0\u1EDDng');
    if (!/[A-Z]/.test(password)) errors.push('\u00CDt nh\u1EA5t 1 ch\u1EEF hoa');
    if (!/\d/.test(password)) errors.push('\u00CDt nh\u1EA5t 1 ch\u1EEF s\u1ED1');
    if (!/[@$!%*?&_#^()\-+=]/.test(password)) errors.push('\u00CDt nh\u1EA5t 1 k\u00FD t\u1EF1 \u0111\u1EB7c bi\u1EC7t');
    return errors;
};

const needsProvinceCode = (role: UserRole | undefined): boolean =>
    role === 'PROVINCE_ADMIN' || role === 'WARD_ADMIN' || role === 'OPERATOR';

const needsWardCode = (role: UserRole | undefined): boolean =>
    role === 'WARD_ADMIN' || role === 'OPERATOR';

const ROLE_HIERARCHY: Record<UserRole, number> = {
    NATIONAL_ADMIN: 0,
    PROVINCE_ADMIN: 1,
    WARD_ADMIN: 2,
    OPERATOR: 3,
    CITIZEN: 4,
};

const getAssignableRoles = (currentRole: UserRole | undefined): { key: UserRole; label: string }[] => {
    if (!currentRole) return [];
    if (currentRole === 'NATIONAL_ADMIN') return ROLES;
    const currentLevel = ROLE_HIERARCHY[currentRole];
    return ROLES.filter((r) => ROLE_HIERARCHY[r.key] > currentLevel);
};

const extractApiError = (err: unknown): string => {
    const axiosErr = err as AxiosError<{ message?: string }>;
    return axiosErr?.response?.data?.message || '';
};

const UserManagement: React.FC = () => {
    const { user: currentUser } = useAuthStore();
    const { addToast } = useToastStore();

    const assignableRoles = useMemo(() => getAssignableRoles(currentUser?.role), [currentUser?.role]);

    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [filterRole, setFilterRole] = useState<string>('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const pageSize = 10;

    // Debounce search
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    useEffect(() => {
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            setDebouncedSearch(search);
            setPage(1);
        }, 400);
        return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
    }, [search]);

    // Create user modal
    const { isOpen: isCreateOpen, onOpen: onCreateOpen, onClose: onCreateClose } = useDisclosure();
    const [createForm, setCreateForm] = useState<RegisterRequest>({
        username: '', email: '', fullName: '', password: '123456aA@', confirmPassword: '123456aA@', role: 'CITIZEN',
        provinceCode: '', wardCode: '',
    });
    const [createLoading, setCreateLoading] = useState(false);

    // Edit user modal
    const { isOpen: isEditOpen, onOpen: onEditOpen, onClose: onEditClose } = useDisclosure();
    const [editUser, setEditUser] = useState<User | null>(null);
    const [editForm, setEditForm] = useState<UpdateUserRequest>({});
    const [editLoading, setEditLoading] = useState(false);

    // Confirm action modal
    const { isOpen: isConfirmOpen, onOpen: onConfirmOpen, onClose: onConfirmClose } = useDisclosure();
    const [confirmAction, setConfirmAction] = useState<{ type: 'lock' | 'unlock' | 'delete'; userId: number; userName: string } | null>(null);
    const [confirmLoading, setConfirmLoading] = useState(false);

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        try {
            const result = await authService.getUsers(
                page - 1, pageSize,
                debouncedSearch || undefined,
                filterRole || undefined,
                undefined
            );
            setUsers(result.content);
            setTotalPages(result.totalPages || 1);
        } catch (err) {
            const msg = extractApiError(err);
            addToast({ title: msg || 'Không thể tải danh sách người dùng', type: 'danger' });
        } finally {
            setLoading(false);
        }
    }, [page, debouncedSearch, filterRole, addToast]);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    // Password validation for create form
    const passwordErrors = useMemo(() => {
        if (!createForm.password) return [];
        return validatePassword(createForm.password);
    }, [createForm.password]);

    const isPasswordValid = createForm.password.length > 0 && PASSWORD_REGEX.test(createForm.password);
    const isPasswordMatch = createForm.password === createForm.confirmPassword;

    const handleCreateUser = async () => {
        if (!isPasswordValid) {
            addToast({ title: 'Mật khẩu không đáp ứng yêu cầu bảo mật', type: 'danger' });
            return;
        }
        if (!isPasswordMatch) {
            addToast({ title: 'Mật khẩu xác nhận không khớp', type: 'danger' });
            return;
        }
        setCreateLoading(true);
        try {
            await authService.createUser(createForm);
            addToast({ title: 'Tạo người dùng thành công', type: 'success' });
            onCreateClose();
            setCreateForm({ username: '', email: '', fullName: '', password: '123456aA@', confirmPassword: '123456aA@', role: 'CITIZEN', provinceCode: '', wardCode: '' });
            fetchUsers();
        } catch (err) {
            const msg = extractApiError(err);
            addToast({ title: msg || 'Tạo người dùng thất bại', type: 'danger' });
        } finally {
            setCreateLoading(false);
        }
    };

    const handleEditUser = async () => {
        if (!editUser) return;
        setEditLoading(true);
        try {
            await authService.updateUser(editUser.id, editForm);
            addToast({ title: 'Cập nhật thành công', type: 'success' });
            onEditClose();
            fetchUsers();
        } catch (err) {
            const msg = extractApiError(err);
            addToast({ title: msg || 'Cập nhật thất bại', type: 'danger' });
        } finally {
            setEditLoading(false);
        }
    };

    const openConfirm = (type: 'lock' | 'unlock' | 'delete', userId: number, userName: string) => {
        setConfirmAction({ type, userId, userName });
        onConfirmOpen();
    };

    const executeConfirmAction = async () => {
        if (!confirmAction) return;
        setConfirmLoading(true);
        try {
            switch (confirmAction.type) {
                case 'lock':
                    await authService.lockUser(confirmAction.userId, 60);
                    addToast({ title: 'Đã khóa tài khoản', type: 'success' });
                    break;
                case 'unlock':
                    await authService.unlockUser(confirmAction.userId);
                    addToast({ title: 'Đã mở khóa tài khoản', type: 'success' });
                    break;
                case 'delete':
                    await authService.deleteUser(confirmAction.userId);
                    addToast({ title: 'Đã xóa tài khoản', type: 'success' });
                    break;
            }
            onConfirmClose();
            fetchUsers();
        } catch (err) {
            const msg = extractApiError(err);
            const fallback = confirmAction.type === 'lock' ? 'Không thể khóa tài khoản'
                : confirmAction.type === 'unlock' ? 'Không thể mở khóa tài khoản'
                : 'Không thể xóa tài khoản';
            addToast({ title: msg || fallback, type: 'danger' });
        } finally {
            setConfirmLoading(false);
        }
    };

    const openEditModal = (user: User) => {
        setEditUser(user);
        setEditForm({
            email: user.email,
            fullName: user.fullName,
            role: user.role,
            provinceCode: user.provinceCode || '',
            wardCode: user.wardCode || '',
            isKYCVerified: user.isKYCVerified,
        });
        onEditOpen();
    };

    const confirmTitle = confirmAction?.type === 'lock' ? 'Kh\u00F3a t\u00E0i kho\u1EA3n'
        : confirmAction?.type === 'unlock' ? 'M\u1EDF kh\u00F3a t\u00E0i kho\u1EA3n'
        : 'X\u00F3a t\u00E0i kho\u1EA3n';

    const confirmMessage = confirmAction?.type === 'lock'
        ? `B\u1EA1n c\u00F3 ch\u1EAFc ch\u1EAFn mu\u1ED1n kh\u00F3a t\u00E0i kho\u1EA3n "${confirmAction?.userName}"?`
        : confirmAction?.type === 'unlock'
        ? `B\u1EA1n c\u00F3 ch\u1EAFc ch\u1EAFn mu\u1ED1n m\u1EDF kh\u00F3a t\u00E0i kho\u1EA3n "${confirmAction?.userName}"?`
        : `B\u1EA1n c\u00F3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\u00F3a t\u00E0i kho\u1EA3n "${confirmAction?.userName}"? H\u00E0nh \u0111\u1ED9ng n\u00E0y kh\u00F4ng th\u1EC3 ho\u00E0n t\u00E1c.`;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold font-mono uppercase tracking-tight">Quản lý Người dùng</h1>
                    <p className="text-default-500 text-sm mt-1">Quản lý tài khoản và phân quyền hệ thống</p>
                </div>
                <Button color="primary" startContent={<UserPlus size={18} />} onPress={onCreateOpen}>
                    Thêm Người dùng
                </Button>
            </div>

            {/* Filters */}
            <div className="flex gap-4 items-center">
                <Input
                    placeholder="Tìm kiếm theo tên, email..."
                    startContent={<Search size={16} className="text-default-400" />}
                    value={search}
                    onValueChange={setSearch}
                    className="max-w-xs"
                    size="sm"
                />
                <Select
                    placeholder="Lọc theo vai trò"
                    selectedKeys={filterRole ? [filterRole] : []}
                    onSelectionChange={(keys) => { setFilterRole(Array.from(keys)[0] as string || ''); setPage(1); }}
                    className="max-w-[200px]"
                    size="sm"
                >
                    {ROLES.map((r) => (
                        <SelectItem key={r.key}>{r.label}</SelectItem>
                    ))}
                </Select>
                {filterRole && (
                    <Button size="sm" variant="flat" onPress={() => setFilterRole('')}>Xóa bộ lọc</Button>
                )}
            </div>

            {/* Table */}
            {loading ? (
                <div className="flex justify-center py-12"><Spinner size="lg" /></div>
            ) : (
                <>
                    <Table aria-label="Danh sách người dùng" isStriped>
                        <TableHeader>
                            <TableColumn>ID</TableColumn>
                            <TableColumn>Họ tên</TableColumn>
                            <TableColumn>Username</TableColumn>
                            <TableColumn>Email</TableColumn>
                            <TableColumn>Vai trò</TableColumn>
                            <TableColumn>Khu vực</TableColumn>
                            <TableColumn>Trạng thái</TableColumn>
                            <TableColumn>KYC</TableColumn>
                            <TableColumn>Hành động</TableColumn>
                        </TableHeader>
                        <TableBody emptyContent="Không có dữ liệu">
                            {users.map((u) => (
                                <TableRow key={u.id}>
                                    <TableCell>{u.id}</TableCell>
                                    <TableCell className="font-semibold">{u.fullName || '—'}</TableCell>
                                    <TableCell>{u.username || '—'}</TableCell>
                                    <TableCell>{u.email || '—'}</TableCell>
                                    <TableCell>
                                        <Chip size="sm" color={roleColor(u.role)} variant="flat">
                                            {roleLabelMap[u.role] || u.role}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <div className="text-xs">
                                            {u.provinceCode && <div>Tỉnh: {u.provinceCode}</div>}
                                            {u.wardCode && <div>Xã: {u.wardCode}</div>}
                                            {!u.provinceCode && !u.wardCode && '—'}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        {u.active === false ? (
                                            <Chip size="sm" color="default" variant="flat">Vô hiệu</Chip>
                                        ) : u.locked ? (
                                            <Chip size="sm" color="danger" variant="flat">Đã khóa</Chip>
                                        ) : (
                                            <Chip size="sm" color="success" variant="flat">Hoạt động</Chip>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <Chip size="sm" color={u.isKYCVerified ? 'success' : 'warning'} variant="dot">
                                            {u.isKYCVerified ? 'Đã xác minh' : 'Chưa xác minh'}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        {currentUser?.id !== u.id && (
                                            <Dropdown>
                                                <DropdownTrigger>
                                                    <Button isIconOnly size="sm" variant="light"><MoreVertical size={16} /></Button>
                                                </DropdownTrigger>
                                                <DropdownMenu aria-label="User actions">
                                                    <DropdownItem key="edit" startContent={<Edit size={14} />} onPress={() => openEditModal(u)}>
                                                        Chỉnh sửa
                                                    </DropdownItem>
                                                    {u.locked ? (
                                                        <DropdownItem key="unlock" startContent={<Unlock size={14} />} onPress={() => openConfirm('unlock', u.id, u.fullName || u.username || '')}>
                                                            Mở khóa
                                                        </DropdownItem>
                                                    ) : (
                                                        <DropdownItem key="lock" startContent={<Lock size={14} />} color="warning" onPress={() => openConfirm('lock', u.id, u.fullName || u.username || '')}>
                                                            Khóa tài khoản
                                                        </DropdownItem>
                                                    )}
                                                    <DropdownItem key="delete" startContent={<Trash2 size={14} />} color="danger" className="text-danger" onPress={() => openConfirm('delete', u.id, u.fullName || u.username || '')}>
                                                        Xóa tài khoản
                                                    </DropdownItem>
                                                </DropdownMenu>
                                            </Dropdown>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    {totalPages > 1 && (
                        <div className="flex justify-center">
                            <Pagination total={totalPages} page={page} onChange={setPage} />
                        </div>
                    )}
                </>
            )}

            {/* Create User Modal */}
            <Modal isOpen={isCreateOpen} onClose={onCreateClose} size="lg" scrollBehavior="inside">
                <ModalContent>
                    <ModalHeader>Thêm Người dùng mới</ModalHeader>
                    <ModalBody className="space-y-4">
                        <Input label="Tên đăng nhập" value={createForm.username} onValueChange={(v) => setCreateForm({ ...createForm, username: v })} isRequired
                            description="3-50 ký tự, chỉ chữ cái, số và dấu gạch dưới" />
                        <Input label="Email" type="email" value={createForm.email} onValueChange={(v) => setCreateForm({ ...createForm, email: v })} isRequired />
                        <Input label="Họ và tên" value={createForm.fullName} onValueChange={(v) => setCreateForm({ ...createForm, fullName: v })} />
                        <Input
                            label="Mật khẩu"
                            type="password"
                            value={createForm.password}
                            onValueChange={(v) => setCreateForm({ ...createForm, password: v })}
                            isRequired
                            isInvalid={createForm.password.length > 0 && !isPasswordValid}
                            errorMessage={passwordErrors.length > 0 ? passwordErrors.join(', ') : undefined}
                            description="Tối thiểu 8 ký tự gồm chữ hoa, chữ thường, số và ký tự đặc biệt"
                        />
                        <Input
                            label="Xác nhận mật khẩu"
                            type="password"
                            value={createForm.confirmPassword}
                            onValueChange={(v) => setCreateForm({ ...createForm, confirmPassword: v })}
                            isRequired
                            isInvalid={createForm.confirmPassword.length > 0 && !isPasswordMatch}
                            errorMessage={createForm.confirmPassword.length > 0 && !isPasswordMatch ? 'Mật khẩu xác nhận không khớp' : undefined}
                        />
                        <Select
                            label="Vai trò"
                            selectedKeys={createForm.role ? [createForm.role] : []}
                            onSelectionChange={(keys) => {
                                const newRole = Array.from(keys)[0] as UserRole;
                                setCreateForm({ ...createForm, role: newRole, provinceCode: '', wardCode: '' });
                            }}
                            isRequired
                        >
                            {assignableRoles.map((r) => (
                                <SelectItem key={r.key}>{r.label}</SelectItem>
                            ))}
                        </Select>
                        {needsProvinceCode(createForm.role) && (
                            <Input
                                label="Mã Tỉnh/Thành phố"
                                value={createForm.provinceCode || ''}
                                onValueChange={(v) => setCreateForm({ ...createForm, provinceCode: v })}
                                isRequired
                                description="Mã tỉnh/thành phố theo phân vùng hành chính"
                            />
                        )}
                        {needsWardCode(createForm.role) && (
                            <Input
                                label="Mã Phường/Xã"
                                value={createForm.wardCode || ''}
                                onValueChange={(v) => setCreateForm({ ...createForm, wardCode: v })}
                                isRequired
                                description="Mã phường/xã theo phân vùng hành chính"
                            />
                        )}
                    </ModalBody>
                    <ModalFooter>
                        <Button variant="flat" onPress={onCreateClose}>Hủy</Button>
                        <Button color="primary" onPress={handleCreateUser} isLoading={createLoading}
                            isDisabled={!createForm.username || !createForm.email || !isPasswordValid || !isPasswordMatch}>
                            Tạo
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>

            {/* Edit User Modal */}
            <Modal isOpen={isEditOpen} onClose={onEditClose} size="lg" scrollBehavior="inside">
                <ModalContent>
                    <ModalHeader>Chỉnh sửa Người dùng — {editUser?.fullName || editUser?.username}</ModalHeader>
                    <ModalBody className="space-y-4">
                        <Input label="Email" type="email" value={editForm.email || ''} onValueChange={(v) => setEditForm({ ...editForm, email: v })} />
                        <Input label="Họ và tên" value={editForm.fullName || ''} onValueChange={(v) => setEditForm({ ...editForm, fullName: v })} />
                        <Select
                            label="Vai trò"
                            selectedKeys={editForm.role ? [editForm.role] : []}
                            onSelectionChange={(keys) => {
                                const newRole = Array.from(keys)[0] as UserRole;
                                setEditForm({ ...editForm, role: newRole });
                            }}
                        >
                            {assignableRoles.map((r) => (
                                <SelectItem key={r.key}>{r.label}</SelectItem>
                            ))}
                        </Select>
                        {needsProvinceCode(editForm.role) && (
                            <Input
                                label="Mã Tỉnh/Thành phố"
                                value={editForm.provinceCode || ''}
                                onValueChange={(v) => setEditForm({ ...editForm, provinceCode: v })}
                                description="Mã tỉnh/thành phố theo phân vùng hành chính"
                            />
                        )}
                        {needsWardCode(editForm.role) && (
                            <Input
                                label="Mã Phường/Xã"
                                value={editForm.wardCode || ''}
                                onValueChange={(v) => setEditForm({ ...editForm, wardCode: v })}
                                description="Mã phường/xã theo phân vùng hành chính"
                            />
                        )}
                        <div className="flex items-center justify-between py-2">
                            <span className="text-sm">Xác minh KYC</span>
                            <Switch
                                isSelected={editForm.isKYCVerified || false}
                                onValueChange={(v) => setEditForm({ ...editForm, isKYCVerified: v })}
                                size="sm"
                            />
                        </div>
                    </ModalBody>
                    <ModalFooter>
                        <Button variant="flat" onPress={onEditClose}>Hủy</Button>
                        <Button color="primary" onPress={handleEditUser} isLoading={editLoading}>Lưu</Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>

            {/* Confirm Action Modal */}
            <Modal isOpen={isConfirmOpen} onClose={onConfirmClose} size="sm">
                <ModalContent>
                    <ModalHeader>{confirmTitle}</ModalHeader>
                    <ModalBody>
                        <p className="text-sm text-default-600">{confirmMessage}</p>
                    </ModalBody>
                    <ModalFooter>
                        <Button variant="flat" onPress={onConfirmClose}>Hủy</Button>
                        <Button
                            color={confirmAction?.type === 'delete' ? 'danger' : confirmAction?.type === 'lock' ? 'warning' : 'primary'}
                            onPress={executeConfirmAction}
                            isLoading={confirmLoading}
                        >
                            Xác nhận
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        </div>
    );
};

export default UserManagement;
