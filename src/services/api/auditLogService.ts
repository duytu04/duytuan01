import apiClient from './apiClient';

export interface AuditLog {
    id: number;
    userId?: number;
    username?: string;
    action: string;
    entityType?: string;
    entityId?: string;
    details?: string;
    ipAddress?: string;
    createdAt?: string;
}

const auditLogService = {
    list: async (action?: string, entityType?: string): Promise<AuditLog[]> => {
        const params: Record<string, string> = {};
        if (action) params.action = action;
        if (entityType) params.entityType = entityType;
        const { data } = await apiClient.get('/api/audit-logs', { params });
        return data.data ?? [];
    },

    create: async (log: Partial<AuditLog>): Promise<AuditLog> => {
        const { data } = await apiClient.post('/api/audit-logs', log);
        return data.data;
    },
};

export default auditLogService;
