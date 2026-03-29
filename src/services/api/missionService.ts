import apiClient from './apiClient';

export interface Mission {
    id: number;
    name: string;
    description?: string;
    uavId: number;
    status: 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'ABORTED' | 'FAILED';
    startTime?: string;
    endTime?: string;
    createdBy?: number;
    createdAt?: string;
    updatedAt?: string;
}

const missionService = {
    list: async (status?: string, uavId?: number): Promise<Mission[]> => {
        const params: Record<string, string | number> = {};
        if (status) params.status = status;
        if (uavId) params.uavId = uavId;
        const { data } = await apiClient.get('/api/missions', { params });
        return data.data ?? [];
    },

    getById: async (id: number): Promise<Mission> => {
        const { data } = await apiClient.get(`/api/missions/${id}`);
        return data.data;
    },

    create: async (mission: Partial<Mission>): Promise<Mission> => {
        const { data } = await apiClient.post('/api/missions', mission);
        return data.data;
    },

    update: async (id: number, mission: Partial<Mission>): Promise<Mission> => {
        const { data } = await apiClient.put(`/api/missions/${id}`, mission);
        return data.data;
    },

    updateStatus: async (id: number, status: string): Promise<Mission> => {
        const { data } = await apiClient.patch(`/api/missions/${id}/status`, { status });
        return data.data;
    },
};

export default missionService;
