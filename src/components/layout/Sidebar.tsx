import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
    Crosshair, Map, FileText, Settings, Users,
    ArrowRightToLine, Activity, History as LucideHistory,
    LayoutDashboard, ChevronDown,
    Database, HardDrive, ShieldAlert, Layers, X, Shield
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '../../store/authStore';
import { Button } from '@heroui/react';

interface SidebarProps {
    className?: string;
    isMobile?: boolean;
    onClose?: () => void;
    showLogo?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ className, isMobile, onClose, showLogo = true }) => {
    const { user } = useAuthStore();
    const { pathname } = useLocation();
    const role = user?.role;

    // State for nested menu
    const [isAdminOpen, setIsAdminOpen] = useState(
        pathname.startsWith('/organisation') ||
        pathname.startsWith('/CategoryManagement') ||
        pathname.startsWith('/gis-config') ||
        pathname.startsWith('/service-status')
    );

    const [isCategoryOpen, setIsCategoryOpen] = useState(
        pathname.startsWith('/CategoryManagement')
    );

    const isAdmin = role === 'NATIONAL_ADMIN' || role === 'PROVINCE_ADMIN' || role === 'WARD_ADMIN';

    // Link styles - Refined for premium look
    const baseLinkClass = "flex items-center px-4 py-3 rounded-xl transition-all duration-300 group relative";
    const activeLinkClass = "bg-primary/15 text-primary border border-primary/20 shadow-[0_0_20px_rgba(var(--primary-rgb),0.15)]";
    const inactiveLinkClass = "text-default-500 hover:bg-white/5 hover:text-foreground";

    const subLinkClass = "flex items-center pl-12 pr-4 py-2.5 rounded-lg text-sm transition-all duration-200";
    const subActiveLinkClass = "text-primary font-semibold bg-primary/5";
    const subInactiveLinkClass = "text-default-400 hover:text-foreground hover:bg-white/5";

    const handleLinkClick = () => {
        if (isMobile && onClose) {
            onClose();
        }
    };

    return (
        <aside className={`${isMobile ? 'w-full h-full' : 'w-72 border-r'} bg-content1/80 backdrop-blur-xl border-white/5 flex-col flex shadow-2xl relative z-50 ${className}`}>
            {/* Logo Section */}
            {showLogo && (
                <div className="h-20 flex items-center justify-between px-6 border-b border-divider/20 shrink-0">
                    <div className="flex items-center">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="flex items-center justify-center p-2.5 rounded-xl bg-gradient-to-br from-primary to-primary-600 text-white shadow-lg shadow-primary/20 mr-3"
                        >
                            <Crosshair size={24} strokeWidth={2.5} />
                        </motion.div>
                        <div className="flex flex-col">
                            <span className="font-black text-xl tracking-tighter text-foreground leading-none italic">VHR-UAV</span>
                            <span className="text-[9px] uppercase text-primary font-bold tracking-[0.2em] mt-1 opacity-80">Nền tảng v2.0</span>
                        </div>
                    </div>
                    {isMobile && (
                        <Button isIconOnly variant="light" size="sm" onPress={onClose}>
                            <X size={20} />
                        </Button>
                    )}
                </div>
            )}

            {/* Navigation Section */}
            <nav className="flex-1 py-8 px-4 space-y-1.5 overflow-y-auto custom-scrollbar">
                {/* --- PHÂN HỆ TÁC CHIẾN --- */}
                <div className="px-3 text-[10px] font-black text-default-400 mb-2 uppercase tracking-[0.2em] opacity-50">Phân hệ tác chiến</div>

                <NavLink 
                    to="/QuickReport" 
                    onClick={handleLinkClick}
                    className={({ isActive }) => `${baseLinkClass} ${isActive ? 'bg-danger/10 text-danger border border-danger/20 shadow-lg shadow-danger/10' : inactiveLinkClass}`}
                >
                    <ShieldAlert size={20} className="mr-3.5" />
                    <span className="font-bold tracking-tight text-xs uppercase">Báo cáo Nhanh</span>
                    <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute right-4 w-1.5 h-1.5 rounded-full bg-danger shadow-[0_0_8px_red]"
                    />
                </NavLink>

                <NavLink 
                    to="/Home" 
                    onClick={handleLinkClick}
                    className={({ isActive }) => `${baseLinkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`}
                >
                    <Map size={20} className="mr-3.5 opacity-80" />
                    <span className="font-semibold text-sm">Bản đồ Tổng hợp</span>
                </NavLink>

                {/* --- TRUNG TÂM ĐIỀU HÀNH (Chỉ cho Admin/Operator) --- */}
                {(isAdmin || role === 'OPERATOR') && (
                    <NavLink 
                        to="/CommandCenter" 
                        onClick={handleLinkClick}
                        className={({ isActive }) => `${baseLinkClass} ${isActive ? 'bg-primary/20 text-primary border border-primary/30 shadow-xl' : inactiveLinkClass}`}
                    >
                        <Activity size={20} className="mr-3.5 text-primary" />
                        <span className="font-black tracking-widest text-xs uppercase">Trung tâm Điều hành</span>
                    </NavLink>
                )}

                <NavLink 
                    to="/uav-tracking" 
                    onClick={handleLinkClick}
                    className={({ isActive }) => `${baseLinkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`}
                >
                    <Crosshair size={20} className="mr-3.5 opacity-80" />
                    <span className="font-semibold text-sm">Giám sát Thiết bị UAV</span>
                </NavLink>

                {/* --- PHÂN HỆ DỮ LIỆU --- */}
                <div className="pt-6 px-3 text-[10px] font-black text-default-400 mb-2 uppercase tracking-[0.2em] opacity-50">Phân hệ dữ liệu</div>

                <NavLink 
                    to="/media" 
                    onClick={handleLinkClick}
                    className={({ isActive }) => `${baseLinkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`}
                >
                    <FileText size={20} className="mr-3.5 opacity-80" />
                    <span className="font-semibold text-sm">Thư viện Đa phương tiện</span>
                </NavLink>

                <NavLink 
                    to="/ai-analysis" 
                    onClick={handleLinkClick}
                    className={({ isActive }) => `${baseLinkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`}
                >
                    <Activity size={20} className="mr-3.5 opacity-80" />
                    <span className="font-semibold text-sm">Phân tích AI</span>
                </NavLink>

                <NavLink 
                    to="/ReportList" 
                    onClick={handleLinkClick}
                    className={({ isActive }) => `${baseLinkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`}
                >
                    <LayoutDashboard size={20} className="mr-3.5 opacity-80" />
                    <span className="font-semibold text-sm">Báo cáo & Thống kê</span>
                </NavLink>

                {/* --- QUẢN TRỊ HỆ THỐNG (NESTED) --- */}
                {isAdmin && (
                    <div className="pt-4">
                        <button
                            onClick={() => setIsAdminOpen(!isAdminOpen)}
                            className={`${baseLinkClass} w-full justify-between ${isAdminOpen ? 'text-primary' : inactiveLinkClass}`}
                        >
                            <div className="flex items-center">
                                <Settings size={20} className="mr-3.5" />
                                <span className="font-bold tracking-tight text-sm">Quản trị Hệ thống</span>
                            </div>
                            <ChevronDown
                                size={16}
                                className={`transition-transform duration-300 ${isAdminOpen ? 'rotate-180' : ''}`}
                            />
                        </button>

                        <AnimatePresence>
                            {isAdminOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                    className="overflow-hidden bg-black/5 rounded-2xl mt-1 space-y-0.5"
                                >
                                    <NavLink 
                                        to="/UserManagement" 
                                        onClick={handleLinkClick}
                                        className={({ isActive }) => `${subLinkClass} ${isActive ? subActiveLinkClass : subInactiveLinkClass}`}
                                    >
                                        <Users size={16} className="mr-3" />
                                        <span>Quản lý Người dùng</span>
                                    </NavLink>

                                    <NavLink 
                                        to="/FeatureManagement" 
                                        onClick={handleLinkClick}
                                        className={({ isActive }) => `${subLinkClass} ${isActive ? subActiveLinkClass : subInactiveLinkClass}`}
                                    >
                                        <FileText size={16} className="mr-3" />
                                        <span>Khởi tạo Mã chức năng</span>
                                    </NavLink>

                                    <NavLink 
                                        to="/RolePermissionManagement" 
                                        onClick={handleLinkClick}
                                        className={({ isActive }) => `${subLinkClass} ${isActive ? subActiveLinkClass : subInactiveLinkClass}`}
                                    >
                                        <Shield size={16} className="mr-3" />
                                        <span>Cấu hình Phân quyền</span>
                                    </NavLink>

                                    <NavLink 
                                        to="/organization" 
                                        onClick={handleLinkClick}
                                        className={({ isActive }) => `${subLinkClass} ${isActive ? subActiveLinkClass : subInactiveLinkClass}`}
                                    >
                                        <Database size={16} className="mr-3" />
                                        <span>Cơ cấu Tổ chức & Đơn vị</span>
                                    </NavLink>

                                    <NavLink 
                                        to="/AuditLogs" 
                                        onClick={handleLinkClick}
                                        className={({ isActive }) => `${subLinkClass} ${isActive ? subActiveLinkClass : subInactiveLinkClass}`}
                                    >
                                        <LucideHistory size={16} className="mr-3" />
                                        <span>Nhật ký Hệ thống (Audit)</span>
                                    </NavLink>

                                    <NavLink 
                                        to="/SystemConfig" 
                                        onClick={handleLinkClick}
                                        className={({ isActive }) => `${subLinkClass} ${isActive ? subActiveLinkClass : subInactiveLinkClass}`}
                                    >
                                        <HardDrive size={16} className="mr-3" />
                                        <span>Cấu hình Tham số</span>
                                    </NavLink>

                                    <div className="pt-0.5">
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setIsCategoryOpen(!isCategoryOpen);
                                            }}
                                            className={`${subLinkClass} w-full justify-between transition-colors duration-200 ${isCategoryOpen ? 'text-primary bg-primary/5' : subInactiveLinkClass}`}
                                        >
                                            <div className="flex items-center">
                                                <Layers size={16} className="mr-3" />
                                                <span className="font-medium">Quản lý Danh mục</span>
                                            </div>
                                            <ChevronDown
                                                size={14}
                                                className={`transition-transform duration-300 ${isCategoryOpen ? 'rotate-180' : ''}`}
                                            />
                                        </button>

                                        <AnimatePresence>
                                            {isCategoryOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.2, ease: "easeInOut" }}
                                                    className="overflow-hidden space-y-0.5"
                                                >
                                                    <NavLink 
                                                        to="/CategoryManagement" 
                                                        onClick={handleLinkClick}
                                                        className={({ isActive }) => `flex items-center pl-20 pr-4 py-2 rounded-lg text-xs transition-all duration-200 ${isActive ? 'text-primary font-bold bg-primary/10' : 'text-default-400 hover:text-foreground hover:bg-white/5'}`}
                                                    >
                                                        <div className={`w-1 h-1 rounded-full mr-3 ${pathname === '/CategoryManagement' ? 'bg-primary' : 'bg-default-400'}`} />
                                                        <span>Danh mục chính</span>
                                                    </NavLink>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    <NavLink 
                                        to="/gis-config" 
                                        onClick={handleLinkClick}
                                        className={({ isActive }) => `${subLinkClass} ${isActive ? subActiveLinkClass : subInactiveLinkClass}`}
                                    >
                                        <Map size={16} className="mr-3" />
                                        <span>Quản lý Bản đồ & GIS</span>
                                    </NavLink>

                                    <NavLink 
                                        to="/service-status" 
                                        onClick={handleLinkClick}
                                        className={({ isActive }) => `${subLinkClass} ${isActive ? subActiveLinkClass : subInactiveLinkClass}`}
                                    >
                                        <Activity size={16} className="mr-3" />
                                        <span>Trạng thái Dịch vụ</span>
                                    </NavLink>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )}
            </nav>

            {/* Profile Section */}
            {!isMobile && (
                <div className="p-4 bg-gradient-to-t from-black/20 to-transparent">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center shadow-lg group hover:bg-white/10 transition-colors cursor-pointer">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mr-3 border border-primary/30 group-hover:scale-110 transition-transform">
                            <Users size={20} className="text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-foreground truncate">{user?.fullName || 'KHÁCH'}</p>
                            <p className="text-[10px] text-primary/80 uppercase tracking-widest font-black truncate">{role?.replace('_', ' ') || 'KHÔNG CÓ QUYỀN'}</p>
                        </div>
                        <ArrowRightToLine size={18} className="text-default-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                </div>
            )}
        </aside>
    );
};

export default Sidebar;
