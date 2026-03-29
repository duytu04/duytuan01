import React, { useState, useEffect } from 'react';
import { generateMockReports, clusterReports } from '../../../utils/mockData';
import type { Report } from '../../../utils/mockData';
import { Card, Chip, Button, Input, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, useDisclosure } from '@heroui/react';
import { Search, Filter, Crosshair, MapPin, RefreshCcw } from 'lucide-react';
import { useToastStore } from '../../../store/toastStore';
import { useReportStore } from '../../../store/reportStore';
import TrackDetailsModal from './components/TrackDetailsModal';


const ReportList: React.FC = () => {
    const { reports, setReports, updateReportStatus } = useReportStore();
    const [filter, setFilter] = useState('');
    const { isOpen, onOpen, onClose } = useDisclosure();
    const [selectedReport, setSelectedReport] = useState<Report | null>(null);
    const { addToast } = useToastStore();
    const [isRefreshing, setIsRefreshing] = useState(false);

    useEffect(() => {
        if (reports.length === 0) {
            handleRefresh();
        }
    }, [reports.length, setReports]);

    const handleRefresh = () => {
        setIsRefreshing(true);
        setTimeout(() => {
            const rawData = generateMockReports(50);
            const processedData = clusterReports(rawData);
            setReports(processedData);
            setIsRefreshing(false);
            addToast({
                title: 'SIGNAL REFRESHED',
                description: 'Đã cập nhật danh sách báo cáo mới nhất từ Intel-Link.',
                type: 'success'
            });
        }, 800);
    };

    const filteredReports = reports.filter((r: Report) =>
        r.id.toLowerCase().includes(filter.toLowerCase()) || 
        r.targetType.toLowerCase().includes(filter.toLowerCase()) || 
        r.reporterRole.toLowerCase().includes(filter.toLowerCase())
    );

    const handleOpenModal = (report: Report) => {
        setSelectedReport(report);
        onOpen();
    };

    const handleValidate = (id: string) => {
        updateReportStatus(id, 'VALIDATED');
        addToast({
            title: 'VALIDATION SUCCESS',
            description: `Báo cáo ${id} đã được xác thực an toàn.`,
            type: 'success'
        });
    };

    const handleReject = (id: string) => {
        updateReportStatus(id, 'REJECTED');
        addToast({
            title: 'REPORT REJECTED',
            description: `Báo cáo ${id} đã bị đánh dấu là False Positive.`,
            type: 'warning'
        });
    };

    const renderCell = (report: Report, columnKey: React.Key) => {
        switch (columnKey) {
            case 'id':
                return (
                    <div className="flex flex-col">
                        <span className="font-mono font-bold text-primary text-xs md:text-sm">{report.id}</span>
                        <span className="text-[10px] text-default-400 font-medium">{new Date(report.timestamp).toLocaleTimeString('vi-VN')}</span>
                    </div>
                );
            case 'type':
                return (
                    <Chip size="sm" color={report.targetType === 'UAV' ? 'danger' : report.targetType === 'AIRCRAFT' ? 'warning' : 'default'} variant="flat" className="font-bold">
                        {report.targetType}
                    </Chip>
                );
            case 'location':
                return (
                    <div className="flex items-center text-[10px] md:text-xs font-mono text-default-600">
                        <MapPin size={12} className="mr-1 text-primary opacity-70" />
                        <span>{report.lat.toFixed(3)}, {report.lng.toFixed(3)}</span>
                    </div>
                );
            case 'trust':
                const trustColor = report.trustScore >= 80 ? 'text-success' : report.trustScore > 40 ? 'text-warning' : 'text-danger';
                const trustBg = report.trustScore >= 80 ? 'bg-success/10' : report.trustScore > 40 ? 'bg-warning/10' : 'bg-danger/10';
                return (
                    <div className={`${trustBg} ${trustColor} w-7 h-7 md:w-8 md:h-8 rounded-lg flex items-center justify-center text-[10px] md:text-xs font-black shadow-inner`}>
                        {report.trustScore}%
                    </div>
                );
            case 'status':
                return (
                    <Chip 
                        size="sm" 
                        color={report.status === 'VALIDATED' ? 'success' : report.status === 'REJECTED' ? 'danger' : report.status === 'CLUSTERED' ? 'secondary' : 'primary'} 
                        variant={report.status === 'NEW' ? 'dot' : 'flat'}
                        className="text-[10px] md:text-xs"
                    >
                        {report.status === 'CLUSTERED' ? `CLUSTER ${report.clusterId?.slice(0, 4)}` : report.status}
                    </Chip>
                );
            case 'actions':
                return (
                    <div className="flex gap-2">
                        <Button isIconOnly size="sm" color="primary" variant="light" onPress={() => handleOpenModal(report)}>
                            <Crosshair size={16} />
                        </Button>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="p-4 md:p-8 h-full flex flex-col space-y-6 max-w-[1400px] mx-auto">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-8 bg-primary rounded-full" />
                        <h1 className="text-xl md:text-3xl font-black tracking-tighter uppercase italic">Incoming Intel Feed</h1>
                    </div>
                    <p className="text-default-500 text-xs md:text-sm font-medium pl-4 border-l border-divider ml-1">
                        Mạng lưới cảnh báo sớm UAV và mục tiêu bay tầm thấp.
                    </p>
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                    <Button 
                        isIconOnly={isRefreshing}
                        variant="flat" 
                        color="default" 
                        onPress={handleRefresh}
                        className="bg-content1/50 border border-white/5 flex-1 md:flex-none"
                    >
                        <RefreshCcw size={16} className={isRefreshing ? 'animate-spin' : ''} />
                        {!isRefreshing && <span className="ml-2">Làm mới</span>}
                    </Button>
                    <Button color="primary" variant="shadow" startContent={<Filter size={16} />} className="flex-1 md:flex-none">
                        Tác vụ
                    </Button>
                </div>
            </div>

            {/* Stats & Search */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                <Card className="lg:col-span-2 p-1.5 flex flex-row gap-2 bg-content1/30 border border-white/5 backdrop-blur-md">
                    <Input
                        placeholder="ID, Loại, Vai trò..."
                        startContent={<Search size={18} className="text-default-400" />}
                        value={filter}
                        onValueChange={setFilter}
                        variant="flat"
                        size="sm"
                        classNames={{
                            inputWrapper: "bg-transparent shadow-none",
                        }}
                        className="flex-1"
                    />
                </Card>
                <div className="grid grid-cols-3 gap-2 lg:col-span-2">
                    <Card className="p-2 md:p-3 bg-danger/5 border border-danger/20 flex flex-col items-center justify-center">
                        <span className="text-[10px] font-bold text-danger/80 uppercase">UAV Detect</span>
                        <span className="text-lg md:text-xl font-black text-danger">{reports.filter((r: Report) => r.targetType === 'UAV').length}</span>
                    </Card>
                    <Card className="p-2 md:p-3 bg-success/5 border border-success/20 flex flex-col items-center justify-center">
                        <span className="text-[10px] font-bold text-success/80 uppercase">Validated</span>
                        <span className="text-lg md:text-xl font-black text-success">{reports.filter((r: Report) => r.status === 'VALIDATED').length}</span>
                    </Card>
                    <Card className="p-2 md:p-3 bg-secondary/5 border border-secondary/20 flex flex-col items-center justify-center">
                        <span className="text-[10px] font-bold text-secondary/80 uppercase">Clusters</span>
                        <span className="text-lg md:text-xl font-black text-secondary">{new Set(reports.map((r: Report) => r.clusterId).filter(Boolean)).size}</span>
                    </Card>
                </div>
            </div>

            {/* Table Container */}
            <Card className="flex-1 overflow-hidden border border-white/10 bg-content1/20 backdrop-blur-md shadow-2xl">
                <Table
                    aria-label="Reports Table"
                    isHeaderSticky
                    removeWrapper
                    classNames={{
                        base: "max-h-[calc(100vh-380px)] overflow-auto custom-scrollbar",
                        thead: "z-20",
                        th: "bg-content1/80 backdrop-blur-md text-default-400 font-black text-[10px] uppercase tracking-widest py-4 border-b border-white/10",
                        td: "py-4 border-b border-white/5 transition-colors group-hover:bg-white/5"
                    }}
                >
                    <TableHeader>
                        <TableColumn key="id">MÃ TÍN HIỆU</TableColumn>
                        <TableColumn key="type">LOẠI MỤC TIÊU</TableColumn>
                        <TableColumn key="location" className="hidden sm:table-cell">TỌA ĐỘ GPS</TableColumn>
                        <TableColumn key="trust">ĐỘ TIN CẬY</TableColumn>
                        <TableColumn key="status" className="hidden md:table-cell">TRẠNG THÁI</TableColumn>
                        <TableColumn key="actions" align="center">NAV</TableColumn>
                    </TableHeader>
                    <TableBody 
                        items={filteredReports}
                        emptyContent={"Không có tín hiệu mục tiêu nào được phát hiện."}
                    >
                        {(item: Report) => (
                            <TableRow key={item.id} className="group cursor-pointer hover:bg-white/5 transition-all">
                                {(columnKey) => <TableCell>{renderCell(item, columnKey)}</TableCell>}
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </Card>

            <TrackDetailsModal
                isOpen={isOpen}
                onClose={onClose}
                report={selectedReport}
                onValidate={handleValidate}
                onReject={handleReject}
            />
        </div>
    );
};

export default ReportList;
