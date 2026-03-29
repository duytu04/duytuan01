import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoute from './routes/PrivateRoute';
import Login from './pages/Login/Login';
import Home from './pages/Home/Home';
import MainLayout from './layouts/MainLayout';
import SystemConfig from './pages/Config/SystemConfig';
import AuditLogs from './pages/Admin/AuditLogs/AuditLogs';
import CommandCenter from './pages/Admin/CommandCenter/CommandCenter';
import Unauthorized from './pages/Error/Unauthorized';
import QuickReport from './pages/Report/QuickReport/QuickReport';
import ReportList from './pages/Report/ReportList/ReportList';
import ToastContainer from './components/ui/ToastContainer';
import GlobalAlertSystem from './components/ui/GlobalAlertSystem';
import UserManagement from './pages/Admin/UserManagement/UserManagement';
import CategoryManagement from './pages/Admin/CategoryManagement/CategoryManagement';
import RolePermissionManagement from './pages/Admin/RolePermissionManagement/RolePermissionManagement';
import FeatureManagement from './pages/Admin/FeatureManagement/FeatureManagement';
import { useTrackStore } from './store/trackStore';
import { useAuthStore } from './store/authStore';
import { useReportStore } from './store/reportStore';
import authService from './services/api/authService';
import { setAccessToken } from './services/api/apiClient';
import { Spinner } from '@heroui/react';

function App() {
  const { login, logout, isHydrating, setHydrating } = useAuthStore();

  useEffect(() => {
    let isMounted = true;
    const silentRefresh = async () => {
      const { token, user } = useAuthStore.getState();

      if (!token || !user) {
        setAccessToken(null);
        if (isMounted) {
          setHydrating(false);
        }
        return;
      }

      // Prime the API client with the persisted token immediately so initial page requests
      // do not race ahead of the refresh flow as anonymous requests.
      setAccessToken(token);

      try {
        const result = await authService.refreshToken();
        if (isMounted) {
          setAccessToken(result.accessToken);
          login(result.user, result.accessToken);
        }
      } catch (e) {
        if (isMounted) {
          setAccessToken(null);
          logout();
          setHydrating(false);
        }
      }
    };
    silentRefresh();
    return () => { isMounted = false; };
  }, [login, logout, setHydrating]);

  const { updateTracks, upsertTrack } = useTrackStore();
  const { setReports, reports } = useReportStore();

  useEffect(() => {
    upsertTrack({ id: 'UAV-ALPHA', lat: 21.05, lng: 105.85, heading: 120, speedKmS: 0.04 });
    upsertTrack({ id: 'UAV-BRAVO', lat: 21.00, lng: 105.82, heading: 270, speedKmS: 0.06 });

    if (reports.length === 0) {
      import('./utils/mockData').then(({ generateMockReports, clusterReports }) => {
        const rawData = generateMockReports(40);
        setReports(clusterReports(rawData));
      });
    }

    const interval = setInterval(() => {
      updateTracks();
    }, 1000);
    return () => clearInterval(interval);
  }, [updateTracks, upsertTrack, setReports, reports.length]);

  if (isHydrating) {
    return (
      <div className="flex flex-col h-screen w-full items-center justify-center bg-background text-primary tracking-widest gap-4 font-mono">
        <Spinner color="primary" size="lg" />
        <span className="animate-pulse">VERIFYING UPLINK...</span>
      </div>
    );
  }

  return (
    <>
      <ToastContainer />
      <GlobalAlertSystem />
      <Routes>
        <Route path="/" element={<Navigate to="/Login" replace />} />
        <Route path="/Login" element={<Login />} />

        <Route element={<PrivateRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/Home" element={<Home />} />
            <Route path="/QuickReport" element={<QuickReport />} />
            <Route path="/ReportList" element={<ReportList />} />
            <Route path="/media" element={<div className="p-8"><h1 className="text-2xl font-bold mb-4 font-mono uppercase">Thu vi?n �a phuong ti?n</h1><p className="text-default-500 italic uppercase tracking-widest animate-pulse font-mono">[SECURE_STORAGE: MOUNTED] ... Waiting for data stream</p></div>} />
            <Route path="/ai-analysis" element={<div className="p-8"><h1 className="text-2xl font-bold mb-4 font-mono uppercase">Ph�n t�ch AI</h1><p className="text-primary italic uppercase tracking-widest animate-pulse font-mono">[NEURAL_ENGINE: INITIALIZING] ... Scanning for objects</p></div>} />
            <Route path="/uav-tracking" element={<div className="p-8"><h1 className="text-2xl font-bold mb-4 font-mono uppercase">Gi�m s�t Thi?t b? UAV</h1><p className="text-warning italic uppercase tracking-widest animate-pulse font-mono">[TELEMETRY_UPLINK: SEARCHING] ... Linking to fleet</p></div>} />
            <Route path="/alerts" element={<div className="p-8 font-bold text-danger">Active Alerts</div>} />
          </Route>
        </Route>

        <Route element={<PrivateRoute allowedRoles={['NATIONAL_ADMIN', 'PROVINCE_ADMIN', 'WARD_ADMIN']} />}>
          <Route element={<MainLayout />}>
            <Route path="/CommandCenter" element={<CommandCenter />} />
            <Route path="/UserManagement" element={<UserManagement />} />
            <Route path="/FeatureManagement" element={<FeatureManagement />} />
            <Route path="/RolePermissionManagement" element={<RolePermissionManagement />} />
            <Route path="/organization" element={<div className="p-8"><h1 className="text-2xl font-bold mb-4">Cấu trúc Tổ chức</h1><p className="text-primary italic uppercase tracking-widest animate-pulse font-mono">Accessing National Database... [SECURE_NODE: ACTIVE]</p></div>} />
          </Route>
        </Route>

        <Route element={<PrivateRoute allowedRoles={['NATIONAL_ADMIN']} />}>
          <Route element={<MainLayout />}>
            <Route path="/SystemConfig" element={<SystemConfig />} />
            <Route path="/CategoryManagement" element={<CategoryManagement />} />
            <Route path="/AuditLogs" element={<AuditLogs />} />
            <Route path="/gis-config" element={<div className="p-8"><h1 className="text-2xl font-bold mb-4 font-mono uppercase">Qu?n l� B?n d? & GIS</h1><p className="text-primary italic uppercase tracking-widest animate-pulse font-mono">[GIS_SERVER: CONNECTED] ... Loading spatial layers</p></div>} />
            <Route path="/service-status" element={<div className="p-8"><h1 className="text-2xl font-bold mb-4 font-mono uppercase">Gi�m s�t Tr?ng th�i D?ch v?</h1><p className="text-success italic uppercase tracking-widest animate-pulse font-mono">[MICROSERVICES: STANDBY] ... Pinging nodes</p></div>} />
          </Route>
        </Route>

        <Route path="/Unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<Navigate to="/Login" replace />} />
      </Routes>
    </>
  );
}

export default App;
