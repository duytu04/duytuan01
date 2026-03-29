import apiClient from './apiClient';

export interface UavCommand {
    id: number;
    uavId: number;
    missionId?: number;
    commandType: string;
    parameters?: string;
    status: 'PENDING' | 'SENT' | 'EXECUTED' | 'FAILED';
    issuedBy?: number;
    executedAt?: string;
    createdAt?: string;
}

const commandService = {
    issue: async (command: Partial<UavCommand>): Promise<UavCommand> => {
        const { data } = await apiClient.post('/api/commands', command);
        return data.data;
    },

    getByUav: async (uavId: number): Promise<UavCommand[]> => {
        const { data } = await apiClient.get(`/api/commands/uav/${uavId}`);
        return data.data ?? [];
    },

    getByMission: async (missionId: number): Promise<UavCommand[]> => {
        const { data } = await apiClient.get(`/api/commands/mission/${missionId}`);
        return data.data ?? [];
    },
};

export default commandService;
