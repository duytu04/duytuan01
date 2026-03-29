import apiClient from './apiClient';

export interface Incident {
    id: number;
    title: string;
    description: string;
    severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    status: 'OPEN' | 'INVESTIGATING' | 'RESOLVED' | 'CLOSED';
    uavId: number | null;
    missionId: number | null;
    location: string | null;
    reportedBy: number | null;
    assignedTo: number | null;
    resolvedAt: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface IncidentComment {
    id: number;
    incidentId: number;
    content: string;
    createdBy: number | null;
    createdAt: string;
}

const incidentService = {
    list: async (status?: string, severity?: string): Promise<Incident[]> => {
        const params: Record<string, string> = {};
        if (status) params.status = status;
        if (severity) params.severity = severity;
        const { data } = await apiClient.get('/api/incidents', { params });
        return data.data;
    },
    getById: async (id: number): Promise<Incident> => {
        const { data } = await apiClient.get(`/api/incidents/${id}`);
        return data.data;
    },
    create: async (incident: Partial<Incident>): Promise<Incident> => {
        const { data } = await apiClient.post('/api/incidents', incident);
        return data.data;
    },
    updateStatus: async (id: number, status: string): Promise<Incident> => {
        const { data } = await apiClient.patch(`/api/incidents/${id}/status`, { status });
        return data.data;
    },
    getComments: async (id: number): Promise<IncidentComment[]> => {
        const { data } = await apiClient.get(`/api/incidents/${id}/comments`);
        return data.data;
    },
    addComment: async (id: number, content: string): Promise<IncidentComment> => {
        const { data } = await apiClient.post(`/api/incidents/${id}/comments`, { content });
        return data.data;
    },
};

export default incidentService;
