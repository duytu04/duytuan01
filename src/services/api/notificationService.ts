import apiClient from './apiClient';

export interface Notification {
    id: number;
    userId: number;
    title: string;
    message: string;
    type: 'INFO' | 'WARNING' | 'ALERT' | 'SYSTEM';
    isRead: boolean;
    relatedEntityType: string | null;
    relatedEntityId: string | null;
    createdAt: string;
    readAt: string | null;
}

const notificationService = {
    list: async (): Promise<Notification[]> => {
        const { data } = await apiClient.get('/api/notifications');
        return data.data;
    },
    getUnreadCount: async (): Promise<number> => {
        const { data } = await apiClient.get('/api/notifications/unread-count');
        return data.data.count;
    },
    markAsRead: async (id: number): Promise<Notification> => {
        const { data } = await apiClient.patch(`/api/notifications/${id}/read`);
        return data.data;
    },
    markAllAsRead: async (): Promise<void> => {
        await apiClient.patch('/api/notifications/read-all');
    },
};

export default notificationService;
