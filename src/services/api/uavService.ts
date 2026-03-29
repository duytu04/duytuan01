import apiClient from './apiClient';

export interface Uav {
    id: number;
    name: string;
    model: string;
    serialNumber: string;
    status: 'STANDBY' | 'FLYING' | 'RETURNING' | 'MAINTENANCE' | 'OFFLINE';
    batteryLevel: number | null;
    firmwareVersion: string | null;
    registeredBy: number | null;
    createdAt: string;
    updatedAt: string;
}

export interface Mission {
    id: number;
    name: string;
    description: string;
    uavId: number | null;
    status: 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'ABORTED' | 'FAILED';
    missionType: string | null;
    startTime: string | null;
    endTime: string | null;
    createdBy: number | null;
    createdAt: string;
    updatedAt: string;
}

export interface UavCommand {
    id: number;
    uavId: number;
    missionId: number | null;
    commandType: 'TAKEOFF' | 'LAND' | 'MOVE_TO' | 'HOVER' | 'RETURN_HOME' | 'EMERGENCY_STOP';
    parameters: string | null;
    status: 'PENDING' | 'SENT' | 'EXECUTED' | 'FAILED';
    issuedBy: number | null;
    executedAt: string | null;
    createdAt: string;
}

const uavService = {
    listUavs: async (status?: string): Promise<Uav[]> => {
        const params = status ? { status } : {};
        const { data } = await apiClient.get('/api/uavs', { params });
        return data.data;
    },
    getUav: async (id: number): Promise<Uav> => {
        const { data } = await apiClient.get(`/api/uavs/${id}`);
        return data.data;
    },
    createUav: async (uav: Partial<Uav>): Promise<Uav> => {
        const { data } = await apiClient.post('/api/uavs', uav);
        return data.data;
    },
    updateUav: async (id: number, uav: Partial<Uav>): Promise<Uav> => {
        const { data } = await apiClient.put(`/api/uavs/${id}`, uav);
        return data.data;
    },
    deleteUav: async (id: number): Promise<void> => {
        await apiClient.delete(`/api/uavs/${id}`);
    },
    listMissions: async (status?: string, uavId?: number): Promise<Mission[]> => {
        const params: Record<string, string | number> = {};
        if (status) params.status = status;
        if (uavId) params.uavId = uavId;
        const { data } = await apiClient.get('/api/missions', { params });
        return data.data;
    },
    getMission: async (id: number): Promise<Mission> => {
        const { data } = await apiClient.get(`/api/missions/${id}`);
        return data.data;
    },
    createMission: async (mission: Partial<Mission>): Promise<Mission> => {
        const { data } = await apiClient.post('/api/missions', mission);
        return data.data;
    },
    updateMissionStatus: async (id: number, status: string): Promise<Mission> => {
        const { data } = await apiClient.patch(`/api/missions/${id}/status`, { status });
        return data.data;
    },
    issueCommand: async (command: Partial<UavCommand>): Promise<UavCommand> => {
        const { data } = await apiClient.post('/api/commands', command);
        return data.data;
    },
};

export default uavService;
