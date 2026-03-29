import apiClient from './apiClient';

export interface UavLocation {
    id: number;
    uavId: number;
    latitude: number;
    longitude: number;
    altitude: number | null;
    heading: number | null;
    speed: number | null;
    recordedAt: string;
}

const locationService = {
    getLatest: async (uavId: number): Promise<UavLocation> => {
        const { data } = await apiClient.get(`/api/locations/uav/${uavId}/latest`);
        return data.data;
    },
    getAllLatest: async (): Promise<UavLocation[]> => {
        const { data } = await apiClient.get('/api/locations/active');
        return data.data;
    },
    getHistory: async (uavId: number, from?: string, to?: string): Promise<UavLocation[]> => {
        const params: Record<string, string> = {};
        if (from) params.from = from;
        if (to) params.to = to;
        const { data } = await apiClient.get(`/api/locations/uav/${uavId}/history`, { params });
        return data.data;
    },
    record: async (location: Partial<UavLocation>): Promise<UavLocation> => {
        const { data } = await apiClient.post('/api/locations', location);
        return data.data;
    },
};

export default locationService;
