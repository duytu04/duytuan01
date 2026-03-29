import React from 'react';
import { Card, CardBody, CardHeader, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, Chip, User } from '@heroui/react';
import { ShieldCheck, History, Download, Filter } from 'lucide-react';

const AuditLogs: React.FC = () => {
    // Mock Audit Logs
    const logs = [
        {
            id: 'AUD-001',
            action: 'STATE_TRANSITION',
            description: 'Trạng thái Quốc gia thay đổi: PEACETIME -> NATIONAL_ALERT',
            user: { name: 'Admin Quốc Gia', role: 'NATIONAL_ADMIN', avatar: 'https://i.pravatar.cc/150?u=1' },
            timestamp: '2026-02-28 14:20:15',
            status: 'SUCCESS'
        },
        {
            id: 'AUD-002',
            action: 'TRACK_VALIDATION',
            description: 'Xác nhận Track #TR-2495 tại Ba Vì',
            user: { name: 'Operator 04', role: 'OPERATOR', avatar: 'https://i.pravatar.cc/150?u=2' },
            timestamp: '2026-02-28 14:15:02',
            status: 'SUCCESS'
        },
        {
            id: 'AUD-003',
            action: 'USER_PERMISSION_UPDATE',
            description: 'Cấp quyền PROVINCE_ADMIN cho User ID: 5293',
            user: { name: 'Admin Quốc Gia', role: 'NATIONAL_ADMIN', avatar: 'https://i.pravatar.cc/150?u=1' },
            timestamp: '2026-02-28 13:55:40',
            status: 'SUCCESS'
        },
        {
            id: 'AUD-004',
            action: 'REPORT_REJECTION',
            description: 'Từ chối Báo cáo #REP-102 (Nghi vấn SPAM)',
            user: { name: 'Operator 01', role: 'OPERATOR', avatar: 'https://i.pravatar.cc/150?u=3' },
            timestamp: '2026-02-28 13:30:11',
            status: 'SUCCESS'
        },
        {
            id: 'AUD-005',
            action: 'SYSTEM_MAINTENANCE',
            description: 'Khởi động lại cụm nút Websocket HÀ NỘI',
            user: { name: 'DevOps Lead', role: 'NATIONAL_ADMIN', avatar: 'https://i.pravatar.cc/150?u=4' },
            timestamp: '2026-02-28 12:00:00',
            status: 'SUCCESS'
        }
    ];

    return (
        <div className="p-6 max-w-7xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-black tracking-widest flex items-center gap-3">
                        <ShieldCheck className="text-primary" size={28} />
                        AUDIT & COMPLIANCE LOGS
                    </h1>
                    <p className="text-default-500 text-sm font-mono mt-1">Hệ thống lưu trữ nhật ký bất biến tiêu chuẩn quân sự.</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 bg-content2 border border-divider rounded-lg hover:bg-content3 transition-all text-xs font-bold">
                        <Filter size={14} /> FILTERS
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all text-xs font-bold shadow-lg shadow-primary/20">
                        <Download size={14} /> EXPORT PDF/CSV
                    </button>
                </div>
            </div>

            <Card className="bg-content1 border border-divider shadow-md">
                <CardHeader className="bg-content2/50 border-b border-divider p-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest">
                        <History size={16} className="text-secondary" />
                        Lịch sử vận hành hệ thống
                    </div>
                    <Chip size="sm" color="default" variant="flat" className="font-mono">{logs.length} entries shown</Chip>
                </CardHeader>
                <CardBody className="p-0">
                    <Table aria-label="Audit Logs Table" removeWrapper>
                        <TableHeader>
                            <TableColumn className="bg-transparent text-xs font-bold uppercase">ID / Thời Gian</TableColumn>
                            <TableColumn className="bg-transparent text-xs font-bold uppercase">Người Thực Hiện</TableColumn>
                            <TableColumn className="bg-transparent text-xs font-bold uppercase">Hành Động</TableColumn>
                            <TableColumn className="bg-transparent text-xs font-bold uppercase">Chi Tiết Sự Kiện</TableColumn>
                            <TableColumn className="bg-transparent text-xs font-bold uppercase text-center">Trạng Thái</TableColumn>
                        </TableHeader>
                        <TableBody>
                            {logs.map((log) => (
                                <TableRow key={log.id} className="border-b border-divider/50 hover:bg-content2/30 transition-colors">
                                    <TableCell>
                                        <div className="flex flex-col">
                                            <span className="text-primary font-mono text-xs font-bold">{log.id}</span>
                                            <span className="text-default-400 text-[11px] font-medium">{log.timestamp}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <User
                                            name={log.user.name}
                                            description={log.user.role}
                                            avatarProps={{ size: 'sm', src: log.user.avatar }}
                                            className="font-bold"
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Chip size="sm" variant="flat" color="secondary" className="font-black text-[10px]">{log.action}</Chip>
                                    </TableCell>
                                    <TableCell>
                                        <p className="text-sm font-medium text-foreground max-w-sm">{log.description}</p>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <Chip size="sm" color="success" variant="flat" className="uppercase font-bold text-[10px]">{log.status}</Chip>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardBody>
            </Card>
        </div>
    );
};

export default AuditLogs;
