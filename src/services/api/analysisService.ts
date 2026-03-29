import apiClient from './apiClient';

export interface AnalysisTask {
    id: number;
    mediaId?: number;
    analysisType: 'OBJECT_DETECTION' | 'TERRAIN_MAPPING' | 'ANOMALY_DETECTION' | 'DAMAGE_ASSESSMENT';
    status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
    resultData?: string;
    confidence?: number;
    requestedBy?: number;
    createdAt?: string;
    completedAt?: string;
}

const analysisService = {
    listTasks: async (status?: string, type?: string): Promise<AnalysisTask[]> => {
        const params: Record<string, string> = {};
        if (status) params.status = status;
        if (type) params.type = type;
        const { data } = await apiClient.get('/api/analysis/tasks', { params });
        return data.data ?? [];
    },

    getTask: async (id: number): Promise<AnalysisTask> => {
        const { data } = await apiClient.get(`/api/analysis/tasks/${id}`);
        return data.data;
    },

    createTask: async (task: Partial<AnalysisTask>): Promise<AnalysisTask> => {
        const { data } = await apiClient.post('/api/analysis/tasks', task);
        return data.data;
    },
};

export default analysisService;
