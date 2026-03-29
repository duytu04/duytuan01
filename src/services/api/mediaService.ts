import apiClient from './apiClient';

export interface MediaFile {
    id: number;
    fileName: string;
    originalName: string;
    fileType: 'IMAGE' | 'VIDEO' | 'THERMAL' | 'LIDAR';
    filePath: string;
    fileSize: number;
    mimeType: string;
    uavId: number | null;
    missionId: number | null;
    description: string | null;
    tags: string | null;
    uploadedBy: number | null;
    capturedAt: string | null;
    createdAt: string;
}

const mediaService = {
    list: async (uavId?: number, fileType?: string, missionId?: number): Promise<MediaFile[]> => {
        const params: Record<string, string | number> = {};
        if (uavId) params.uavId = uavId;
        if (fileType) params.fileType = fileType;
        if (missionId) params.missionId = missionId;
        const { data } = await apiClient.get('/api/media', { params });
        return data.data;
    },
    getById: async (id: number): Promise<MediaFile> => {
        const { data } = await apiClient.get(`/api/media/${id}`);
        return data.data;
    },
    create: async (media: Partial<MediaFile>): Promise<MediaFile> => {
        const { data } = await apiClient.post('/api/media', media);
        return data.data;
    },
    delete: async (id: number): Promise<void> => {
        await apiClient.delete(`/api/media/${id}`);
    },
};

export default mediaService;
