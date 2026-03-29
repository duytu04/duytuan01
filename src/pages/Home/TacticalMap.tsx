import React, { useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, ZoomControl, Polyline, Polygon, CircleMarker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Icon, Map as LMap } from 'leaflet';

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { useTrackStore } from '../../store/trackStore';
import { useReportStore } from '../../store/reportStore';
import { Crosshair, Layers, Merge, Scissors, User, Target } from 'lucide-react';
import { Button, Card, Chip, Tooltip } from '@heroui/react';
import { motion, AnimatePresence } from 'framer-motion';

delete (Icon.Default.prototype as any)._getIconUrl;
Icon.Default.mergeOptions({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
});

import MapFilterPanel from '../../components/map/MapFilterPanel';

const TacticalMap: React.FC = () => {
    // HQ Command (Hà Nội, VN)
    const position: [number, number] = [21.028511, 105.804817];
    const mapRef = useRef<LMap>(null);
    const [showFilters, setShowFilters] = useState(false);
    const [mapLayer, setMapLayer] = useState<'dark' | 'satellite' | 'terrain' | 'osm'>('dark');
    const [mapFilters, setMapFilters] = useState({
        types: ['UAV', 'AIRCRAFT', 'OTHER'],
        showHeatmap: true,
        showGrid: false,
        sensitivity: 0.7
    });

    const MAP_LAYERS = {
        dark: {
            url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
            attribution: '&copy; OpenStreetMap &copy; CARTO',
        },
        satellite: {
            url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
            attribution: '&copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP',
        },
        terrain: {
            url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
            attribution: '&copy; OpenTopoMap contributors',
        },
        osm: {
            url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
            attribution: '&copy; OpenStreetMap contributors',
        },
    };

    const { tracks } = useTrackStore();
    const { reports } = useReportStore();

    const reportPoints = reports.filter(r =>
        (r.status === 'NEW' || r.status === 'CLUSTERED') &&
        mapFilters.types.includes(r.targetType)
    );

    const handleCenterMap = () => {
        if (mapRef.current) {
            mapRef.current.setView(position, 13, { animate: true });
        }
    };

    return (
        <div className="relative w-full h-full md:rounded-xl overflow-hidden shadow-2xl border border-white/5 bg-background">
            <MapContainer
                center={position}
                zoom={13}
                zoomControl={false}
                ref={mapRef}
                style={{ height: '100%', width: '100%', background: '#0a0a0a' }}
            >
                <TileLayer
                    key={mapLayer}
                    url={MAP_LAYERS[mapLayer].url}
                    attribution={MAP_LAYERS[mapLayer].attribution}
                    maxZoom={20}
                />

                <ZoomControl position="bottomright" />

                <Marker position={position}>
                    <Popup className="font-mono text-[10px] bg-content1 border-none shadow-2xl">
                        <div className="p-1">
                            <strong className="text-secondary uppercase">TRUNG TÂM CHỈ HUY</strong>
                            <p className="text-default-400 mt-1">Trạng thái: AN TOÀN</p>
                        </div>
                    </Popup>
                </ Marker>

                {reportPoints.map((report) => (
                    <CircleMarker
                        key={report.id}
                        center={[report.lat, report.lng]}
                        radius={5}
                        color={report.status === 'CLUSTERED' ? '#a855f7' : '#3b82f6'}
                        fillColor={report.status === 'CLUSTERED' ? '#a855f7' : '#3b82f6'}
                        fillOpacity={0.8}
                        className="animate-pulse"
                    >
                        <Popup className="font-mono text-[10px] rounded-lg overflow-hidden">
                            <div className="p-2 space-y-1 bg-content1">
                                <p className="font-black text-primary uppercase text-xs">TÍN HIỆU-{report.id}</p>
                                <p className="text-xs">Phát hiện: {report.targetType}</p>
                                <div className="h-px bg-divider my-1" />
                                <p className="flex items-center gap-1 opacity-70"><User size={10} /> {report.reporterRole}</p>
                                <Chip size="sm" variant="flat" color="primary" className="mt-1 h-5 text-[9px] uppercase">{report.status === 'NEW' ? 'MỚI' : report.status}</Chip>
                            </div>
                        </Popup>
                    </CircleMarker>
                ))}

                {mapFilters.showHeatmap && reports.map((r, idx) => (
                    <CircleMarker
                        key={`heat-${idx}`}
                        center={[r.lat, r.lng]}
                        radius={20 + (r.trustScore / 5)}
                        stroke={false}
                        fillColor="#ef4444"
                        fillOpacity={0.03 * mapFilters.sensitivity}
                        interactive={false}
                    />
                ))}

                {Object.values(tracks).map((target) => (
                    <React.Fragment key={target.id}>
                        <Polyline positions={target.history} color="#ef4444" weight={2} dashArray="4, 8" opacity={0.5} />
                        <Polygon
                            positions={target.corridor}
                            pathOptions={{
                                color: '#f5a524',
                                fillColor: '#f5a524',
                                fillOpacity: 0.1,
                                weight: 1,
                                dashArray: "8, 4"
                            }}
                        />
                        <CircleMarker center={[target.lat, target.lng]} radius={12} color="#ef4444" fillColor="#ef4444" fillOpacity={1}>
                            <Popup className="font-mono text-[10px]">
                                <div className="p-2 space-y-1">
                                    <p className="text-danger font-black uppercase"><Target size={12} className="inline mr-1" />MỤC TIÊU: {target.id}</p>
                                    <p>TỐC ĐỘ: {(target.speedKmS * 3600).toFixed(0)} KM/H</p>
                                    <p>ĐỘ TIN CẬY: {target.confidence}%</p>
                                </div>
                            </Popup>
                        </CircleMarker>
                    </React.Fragment>
                ))}
            </MapContainer>

            {/* Floating Controls Side */}
            <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
                <Tooltip content="Căn giữa bản đồ" placement="left">
                    <Button
                        isIconOnly
                        color="primary"
                        variant="shadow"
                        className="glass border-white/10 text-white shadow-primary/20"
                        onPress={handleCenterMap}
                    >
                        <Crosshair size={20} />
                    </Button>
                </Tooltip>
                <Tooltip content="Lớp bản đồ & Lọc" placement="left">
                    <Button
                        isIconOnly
                        color="default"
                        variant="shadow"
                        className={`glass border-white/10 ${showFilters ? 'bg-primary text-white' : 'text-white'}`}
                        onPress={() => setShowFilters(!showFilters)}
                    >
                        <Layers size={20} />
                    </Button>
                </Tooltip>
            </div>

            {/* Quick Tools (Bottom Right on Mobile, Top Left on Desktop) */}
            <div className="absolute bottom-16 md:bottom-auto md:top-4 left-4 z-[1000]">
                <Card className="glass border-white/10 p-1 flex flex-row gap-1 shadow-2xl">
                    <Tooltip content="Tách mục tiêu" placement="right">
                        <Button size="sm" variant="light" color="danger" isIconOnly>
                            <Scissors size={18} />
                        </Button>
                    </Tooltip>
                    <div className="w-px h-6 bg-white/10 self-center" />
                    <Tooltip content="Gộp mục tiêu" placement="right">
                        <Button size="sm" variant="light" color="primary" isIconOnly>
                            <Merge size={18} />
                        </Button>
                    </Tooltip>
                </Card>
            </div>

            {/* Filter Panel Transition */}
            <AnimatePresence>
                {showFilters && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="absolute top-20 right-4 z-[1001]"
                    >
                        <MapFilterPanel
                            onFilterChange={(f) => setMapFilters(f)}
                            mapLayer={mapLayer}
                            onMapLayerChange={setMapLayer}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default TacticalMap;
