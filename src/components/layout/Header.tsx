import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useSystemStore } from '../../store/systemStore';
import { LogOut, Bell, Shield, ShieldAlert, ShieldCheck, User, Menu } from 'lucide-react';
import { Chip, Badge, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Avatar, Button } from '@heroui/react';
import authService from '../../services/api/authService';

interface HeaderProps {
    onMenuClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
    const { user, logout } = useAuthStore();
    const { currentState } = useSystemStore();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await authService.logout();
        } catch (e) {
            console.error(e);
        } finally {
            logout();
            navigate('/Login');
        }
    };

    const getStateConfig = () => {
        switch (currentState) {
            case 'NATIONAL_ALERT': return { color: "danger" as const, icon: <ShieldAlert size={16} />, label: 'BÁO ĐỘNG QUỐC GIA' };
            case 'LOCKDOWN': return { color: "warning" as const, icon: <Shield size={16} />, label: 'CHẾ ĐỘ PHONG TỎA' };
            default: return { color: "success" as const, icon: <ShieldCheck size={16} />, label: 'TRẠNG THÁI BÌNH THƯỜNG' };
        }
    };

    const config = getStateConfig();

    return (
        <header className="h-16 bg-content1/80 backdrop-blur-md border-b border-divider flex items-center justify-between px-4 md:px-6 shrink-0 z-10 w-full shadow-sm">
            <div className="flex items-center gap-2 md:gap-4">
                <Button
                    isIconOnly
                    variant="light"
                    className="md:hidden"
                    onPress={onMenuClick}
                    size="sm"
                >
                    <Menu size={20} />
                </Button>
                <Chip
                    startContent={config.icon}
                    color={config.color}
                    variant="flat"
                    size="sm"
                    className="font-bold tracking-wider text-[10px] md:text-xs"
                >
                    {config.label}
                </Chip>
            </div>

            <div className="flex items-center gap-3 md:gap-6">
                <Badge content="3" color="danger" placement="top-right" size="sm" className="scale-85 md:scale-100">
                    <button className="p-1.5 md:p-2 rounded-full hover:bg-default-100 text-default-600 transition-colors">
                        <Bell size={18} className="md:size-[20px]" />
                    </button>
                </Badge>

                <Dropdown placement="bottom-end">
                    <DropdownTrigger>
                        <div className="flex items-center gap-2 md:gap-3 cursor-pointer transition-transform hover:scale-105">
                            <div className="hidden sm:flex flex-col text-right">
                                <span className="text-xs md:text-sm font-semibold text-foreground truncate max-w-[100px]">{user?.fullName || 'Khách'}</span>
                                <span className="text-[10px] text-default-500 uppercase">{user?.role?.replace('_', ' ') || 'CHƯA CÓ QUYỀN'}</span>
                            </div>
                            <Avatar isBordered color="primary" fallback={<User size={16} />} className="w-8 h-8 md:w-10 md:h-10 text-large" />
                        </div>
                    </DropdownTrigger>
                    <DropdownMenu aria-label="Hành động tài khoản" variant="flat">
                        <DropdownItem key="profile" className="h-14 gap-2">
                            <p className="font-semibold">Đã đăng nhập là</p>
                            <p className="font-semibold text-primary">{user?.fullName}</p>
                        </DropdownItem>
                        <DropdownItem key="settings">Cài đặt cá nhân</DropdownItem>
                        <DropdownItem key="help_and_feedback">Trợ giúp & Báo cáo</DropdownItem>
                        <DropdownItem key="logout" color="danger" startContent={<LogOut size={16} />} onPress={handleLogout}>
                            Ngắt kết nối / Đăng xuất
                        </DropdownItem>
                    </DropdownMenu>
                </Dropdown>
            </div>
        </header>
    );
};

export default Header;
