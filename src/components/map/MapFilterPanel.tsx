import React from 'react';
import { Card, CardBody, CheckboxGroup, Checkbox, Slider, Divider, Switch } from '@heroui/react';
import { Layers, Thermometer, Shield, Globe, Moon, Mountain, Map } from 'lucide-react';

type MapLayerType = 'dark' | 'satellite' | 'terrain' | 'osm';

interface MapFilterPanelProps {
    onFilterChange: (filters: any) => void;
    mapLayer: MapLayerType;
    onMapLayerChange: (layer: MapLayerType) => void;
}

const MAP_LAYER_OPTIONS: {
    id: MapLayerType;
    label: string;
    sublabel: string;
    icon: React.ReactNode;
    preview: string;
}[] = [
    {
        id: 'dark',
        label: 'Tối (Chiến thuật)',
        sublabel: 'CARTO Dark',
        icon: <Moon size={14} />,
        preview: 'bg-gradient-to-br from-gray-900 to-gray-800',
    },
    {
        id: 'satellite',
        label: 'Vệ tinh',
        sublabel: 'Esri World Imagery',
        icon: <Globe size={14} />,
        preview: 'bg-gradient-to-br from-green-900 to-blue-900',
    },
    {
        id: 'terrain',
        label: 'Địa hình',
        sublabel: 'OpenTopoMap',
        icon: <Mountain size={14} />,
        preview: 'bg-gradient-to-br from-green-700 to-yellow-700',
    },
    {
        id: 'osm',
        label: 'Bản đồ thường',
        sublabel: 'OpenStreetMap',
        icon: <Map size={14} />,
        preview: 'bg-gradient-to-br from-slate-200 to-slate-400',
    },
];

const MapFilterPanel: React.FC<MapFilterPanelProps> = ({ onFilterChange, mapLayer, onMapLayerChange }) => {
    const [filters, setFilters] = React.useState({
        types: ['UAV', 'AIRCRAFT'],
        showHeatmap: true,
        showGrid: false,
        sensitivity: 0.7,
    });

    const updateFilters = (newFilters: any) => {
        const updated = { ...filters, ...newFilters };
        setFilters(updated);
        onFilterChange(updated);
    };

    return (
        <Card className="w-72 bg-content1/95 backdrop-blur-xl border border-divider shadow-2xl shadow-black/40">
            <CardBody className="p-4 space-y-5">

                {/* Header */}
                <div className="flex items-center gap-2 pb-2 border-b border-divider">
                    <Layers size={18} className="text-primary" />
                    <span className="text-sm font-black tracking-widest uppercase">Bộ lọc Bản đồ</span>
                </div>

                {/* Map Layer Selector */}
                <div className="space-y-2">
                    <label className="text-[10px] font-bold text-default-400 uppercase tracking-widest flex items-center gap-2">
                        <Globe size={12} /> Loại Bản Đồ (Tile Layer)
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                        {MAP_LAYER_OPTIONS.map((opt) => {
                            const isActive = mapLayer === opt.id;
                            return (
                                <button
                                    key={opt.id}
                                    onClick={() => onMapLayerChange(opt.id)}
                                    className={`
                                        group relative flex flex-col items-center gap-1.5 p-2.5 rounded-xl border-2 text-center
                                        transition-all duration-200 cursor-pointer
                                        ${isActive
                                            ? 'border-primary bg-primary/10 shadow-[0_0_12px_rgba(var(--heroui-primary)/0.4)]'
                                            : 'border-divider bg-content2/50 hover:border-primary/50 hover:bg-content2'
                                        }
                                    `}
                                >
                                    {/* Preview swatch */}
                                    <div className={`w-full h-8 rounded-lg ${opt.preview} flex items-center justify-center relative overflow-hidden`}>
                                        {/* dot grid overlay */}
                                        <div className="absolute inset-0 opacity-20"
                                            style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '6px 6px' }} />
                                        <span className={`relative z-10 ${isActive ? 'text-primary' : 'text-white/80'}`}>
                                            {opt.icon}
                                        </span>
                                        {isActive && (
                                            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-primary shadow-[0_0_6px_rgba(var(--heroui-primary)/0.8)]" />
                                        )}
                                    </div>
                                    <div>
                                        <p className={`text-[10px] font-bold leading-tight ${isActive ? 'text-primary' : 'text-foreground'}`}>
                                            {opt.label}
                                        </p>
                                        <p className="text-[9px] text-default-400 leading-tight">{opt.sublabel}</p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <Divider className="opacity-50" />

                {/* Target Type Filter */}
                <div className="space-y-3">
                    <label className="text-[10px] font-bold text-default-400 uppercase tracking-widest flex items-center gap-2">
                        <Shield size={12} /> Phân loại Mục tiêu
                    </label>
                    <CheckboxGroup
                        value={filters.types}
                        size="sm"
                        color="danger"
                        onChange={(vals) => updateFilters({ types: vals })}
                    >
                        <Checkbox value="UAV" className="text-xs">UAV / Drones</Checkbox>
                        <Checkbox value="AIRCRAFT">Máy bay có lái</Checkbox>
                        <Checkbox value="OTHER">Vật thể lạ</Checkbox>
                    </CheckboxGroup>
                </div>

                <Divider className="opacity-50" />

                {/* Heatmap Controls */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <label className="text-[10px] font-bold text-default-400 uppercase tracking-widest flex items-center gap-2">
                            <Thermometer size={12} /> Heatmap (Mật độ)
                        </label>
                        <Switch
                            size="sm"
                            color="danger"
                            isSelected={filters.showHeatmap}
                            onValueChange={(val) => updateFilters({ showHeatmap: val })}
                        />
                    </div>
                    <Slider
                        label="Độ nhạy"
                        size="sm"
                        step={0.1}
                        maxValue={1}
                        minValue={0}
                        value={filters.sensitivity}
                        onChange={(val) => updateFilters({ sensitivity: val })}
                        color="danger"
                        className="max-w-md"
                    />
                </div>

                {/* Grid Toggle */}
                <div className="pt-1">
                    <div className="flex items-center justify-between text-[10px] font-bold text-default-400 uppercase tracking-widest">
                        <span>Hiển thị Lưới tọa độ</span>
                        <Switch
                            size="sm"
                            isSelected={filters.showGrid}
                            onValueChange={(val) => updateFilters({ showGrid: val })}
                        />
                    </div>
                </div>

            </CardBody>
        </Card>
    );
};

export default MapFilterPanel;
