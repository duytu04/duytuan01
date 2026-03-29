import React from 'react';
import { Card, CardBody, CardHeader, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, Chip, Progress } from '@heroui/react';
import { Activity, Shield, TrendingUp, Users, Clock, AlertTriangle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const CommandCenter: React.FC = () => {
    // Mock Statistics for UAV/Objects
    const targetStats = [
        { name: 'UAV', value: 42, color: '#f43f5e' },
        { name: 'Civilian Drone', value: 85, color: '#06b6d4' },
        { name: 'Bird/Unknown', value: 24, color: '#71717a' },
    ];

    // Regional Reports
    const regionalStats = [
        { name: 'HÀ NỘI', count: 450, threat: 'MEDIUM' },
        { name: 'HẢI PHÒNG', count: 120, threat: 'LOW' },
        { name: 'ĐÀ NẴNG', count: 280, threat: 'HIGH' },
        { name: 'TP. HCM', count: 310, threat: 'MEDIUM' },
    ];

    // Live Event History
    const reports = [
        { id: '1024', targetType: 'UAV', locationName: 'Khu công nghệ cao Hòa Lạc', trustScore: 98, timestamp: Date.now() - 5000, bearing: 145 },
        { id: '1025', targetType: 'DRONE', locationName: 'Sân vận động Mỹ Đình', trustScore: 85, timestamp: Date.now() - 120000, bearing: 210 },
        { id: '1026', targetType: 'UNKNOWN', locationName: 'Cầu Nhật Tân', trustScore: 45, timestamp: Date.now() - 300000, bearing: 15 },
    ];

    return (
        <div className="p-6 max-w-7xl mx-auto space-y-6">
            <div className="flex justify-between items-center bg-content1 p-4 rounded-2xl border border-divider shadow-sm">
                <div>
                    <h1 className="text-2xl font-black tracking-tighter flex items-center gap-2">
                        <Shield className="text-primary" size={28} />
                        NATIONAL AIRSPACE CONTROL
                    </h1>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
                        </span>
                        <p className="text-default-500 text-[10px] font-mono uppercase font-bold tracking-widest">System Status: DEFCON 4 (Optimal)</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="text-right">
                        <p className="text-[10px] text-default-400 font-bold uppercase">Active Nodes</p>
                        <p className="text-xl font-black text-primary font-mono tabular-nums">1,248</p>
                    </div>
                    <div className="h-10 w-px bg-divider mx-2" />
                    <div className="text-right">
                        <p className="text-[10px] text-default-400 font-bold uppercase">System Uptime</p>
                        <p className="text-xl font-black text-secondary font-mono tabular-nums">99.98%</p>
                    </div>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-content1 border border-divider">
                    <CardBody className="flex flex-row items-center p-4">
                        <div className="p-3 rounded-lg bg-danger/10 text-danger mr-4">
                            <AlertTriangle size={24} />
                        </div>
                        <div>
                            <p className="text-xs text-default-500 font-bold uppercase tracking-wider">Total UAV Targets</p>
                            <p className="text-2xl font-black">2,481</p>
                        </div>
                    </CardBody>
                </Card>
                <Card className="bg-content1 border border-divider">
                    <CardBody className="flex flex-row items-center p-4">
                        <div className="p-3 rounded-lg bg-primary/10 text-primary mr-4">
                            <Activity size={24} />
                        </div>
                        <div>
                            <p className="text-xs text-default-500 font-bold uppercase tracking-wider">Detection Rate</p>
                            <p className="text-2xl font-black">94.2%</p>
                        </div>
                    </CardBody>
                </Card>
                <Card className="bg-content1 border border-divider">
                    <CardBody className="flex flex-row items-center p-4">
                        <div className="p-3 rounded-lg bg-success/10 text-success mr-4">
                            <Users size={24} />
                        </div>
                        <div>
                            <p className="text-xs text-default-500 font-bold uppercase tracking-wider">Citizens Monitoring</p>
                            <p className="text-2xl font-black">1.2K</p>
                        </div>
                    </CardBody>
                </Card>
                <Card className="bg-content1 border border-divider">
                    <CardBody className="flex flex-row items-center p-4">
                        <div className="p-3 rounded-lg bg-warning/10 text-warning mr-4">
                            <TrendingUp size={24} />
                        </div>
                        <div>
                            <p className="text-xs text-default-500 font-bold uppercase tracking-wider">Trust Score Avg</p>
                            <p className="text-2xl font-black">84%</p>
                        </div>
                    </CardBody>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Analytics Column */}
                <div className="lg:col-span-2 space-y-6">
                    <Card className="bg-content1 border border-divider">
                        <CardHeader className="border-b border-divider font-bold uppercase tracking-widest text-xs p-4 flex justify-between items-center">
                            TARGET CLASSIFICATION
                            <Clock size={14} className="text-default-400" />
                        </CardHeader>
                        <CardBody className="h-[300px] flex flex-row items-center bg-black/20">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={targetStats}
                                        innerRadius={60}
                                        outerRadius={100}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {targetStats.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46' }}
                                        itemStyle={{ fontWeight: 'bold' }}
                                    />
                                    <Legend verticalAlign="bottom" height={36} />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="w-1/3 pr-8 space-y-4">
                                {targetStats.map(stat => (
                                    <div key={stat.name} className="space-y-1">
                                        <div className="flex justify-between text-xs font-bold uppercase">
                                            <span>{stat.name}</span>
                                            <span>{Math.round((stat.value / reports.length) * 100)}%</span>
                                        </div>
                                        <Progress size="sm" color={stat.name === 'UAV' ? 'danger' : 'primary'} value={(stat.value / reports.length) * 100} />
                                    </div>
                                ))}
                            </div>
                        </CardBody>
                    </Card>

                    <Card className="bg-content1 border border-divider">
                        <CardHeader className="border-b border-divider font-bold uppercase tracking-widest text-xs p-4">
                            REGIONAL THREAT LEVEL
                        </CardHeader>
                        <CardBody className="p-0 overflow-hidden">
                            <Table aria-label="Regional Stats" removeWrapper className="bg-transparent">
                                <TableHeader>
                                    <TableColumn className="bg-content2 text-xs font-bold uppercase">Khu Vực</TableColumn>
                                    <TableColumn className="bg-content2 text-xs font-bold uppercase">Báo Cáo</TableColumn>
                                    <TableColumn className="bg-content2 text-xs font-bold uppercase text-center">Mức Độ Đe Dọa</TableColumn>
                                </TableHeader>
                                <TableBody>
                                    {regionalStats.map((reg) => (
                                        <TableRow key={reg.name} className="border-b border-divider/50 hover:bg-content2/50 transition-colors">
                                            <TableCell className="font-bold tracking-widest">{reg.name}</TableCell>
                                            <TableCell>{reg.count} Reports</TableCell>
                                            <TableCell className="text-center">
                                                <Chip
                                                    size="sm"
                                                    color={reg.threat === 'HIGH' ? 'danger' : reg.threat === 'MEDIUM' ? 'warning' : 'success'}
                                                    variant="dot"
                                                >
                                                    {reg.threat}
                                                </Chip>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardBody>
                    </Card>
                </div>

                {/* Live Timeline Column */}
                <Card className="bg-content1 border border-divider h-full">
                    <CardHeader className="border-b border-divider font-bold uppercase tracking-widest text-xs p-4 bg-danger/5 flex items-center gap-2">
                        <Activity size={16} className="text-danger animate-pulse" />
                        LIVE EVENT TIMELINE
                    </CardHeader>
                    <CardBody className="p-4 space-y-6 overflow-y-auto max-h-[700px] custom-scrollbar">
                        {reports.map((report, idx) => (
                            <div key={report.id} className="relative pl-6 border-l-2 border-divider">
                                <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 border-content1 ${idx % 3 === 0 ? 'bg-danger shadow-[0_0_8px_rgba(255,0,0,0.5)]' : 'bg-primary'}`} />
                                <div className="space-y-1">
                                    <div className="flex justify-between items-center text-[10px] text-default-400 font-mono">
                                        <span>{new Date(report.timestamp).toLocaleTimeString()}</span>
                                        <span className="font-bold text-danger text-[8px] uppercase tracking-tighter">Event #{report.id}</span>
                                    </div>
                                    <p className="text-sm font-bold text-foreground">
                                        {report.targetType === 'UAV' ? 'PHÁT HIỆN UAV' : 'VẬT THỂ LẠ'} tại {report.locationName}
                                    </p>
                                    <p className="text-[11px] text-default-500 font-medium">
                                        Trust Score: {report.trustScore}% | Bearing: {report.bearing}°
                                    </p>
                                </div>
                            </div>
                        ))}
                    </CardBody>
                </Card>
            </div>
        </div>
    );
};

export default CommandCenter;
