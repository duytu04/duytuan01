import apiClient from './apiClient';

export interface UserProfile {
    id: number;
    userId: number;
    fullName: string | null;
    phoneNumber: string | null;
    department: string | null;
    position: string | null;
    avatarUrl: string | null;
    bio: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface UpdateProfileRequest {
    fullName?: string;
    phoneNumber?: string;
    department?: string;
    position?: string;
    bio?: string;
}

const profileService = {
    getMyProfile: async (): Promise<UserProfile> => {
        const { data } = await apiClient.get('/api/profiles/me');
        return data.data;
    },
    updateMyProfile: async (req: UpdateProfileRequest): Promise<UserProfile> => {
        const { data } = await apiClient.put('/api/profiles/me', req);
        return data.data;
    },
    getAllProfiles: async (): Promise<UserProfile[]> => {
        const { data } = await apiClient.get('/api/profiles');
        return data.data;
    },
    getProfileByUserId: async (userId: number): Promise<UserProfile> => {
        const { data } = await apiClient.get(`/api/profiles/${userId}`);
        return data.data;
    },
};

export default profileService;
