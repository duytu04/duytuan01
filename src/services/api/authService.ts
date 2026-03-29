import apiClient, { requestRefresh, type RefreshPayload } from './apiClient';

import type { User, UserRole } from '../../store/authStore';

export interface LoginRequest {
    username: string;
    password: string;
}

export interface RegisterRequest {
    username: string;
    email: string;
    fullName?: string;
    password: string;
    confirmPassword: string;
    role?: UserRole;
    provinceCode?: string;
    wardCode?: string;
}

export interface UpdateUserRequest {
    email?: string;
    fullName?: string;
    role?: UserRole;
    provinceCode?: string;
    wardCode?: string;
    isKYCVerified?: boolean;
}

export interface LoginResult {
    accessToken: string;
    tokenType: string;
    expiresIn: number;
    user: User;
}

export interface RefreshResult {
    accessToken: string;
    expiresIn: number;
    user: User;
}

export interface PagedUsers {
    content: User[];
    totalElements: number;
    totalPages: number;
}

const authService = {
    login: async (credentials: LoginRequest): Promise<LoginResult> => {
        // Mock login for development bypass
        let role: UserRole = 'NATIONAL_ADMIN';
        const un = (credentials.username || '').toLowerCase();
        if (un.includes('province')) role = 'PROVINCE_ADMIN';
        else if (un.includes('ward')) role = 'WARD_ADMIN';
        else if (un.includes('operator')) role = 'OPERATOR';
        else if (un.includes('citizen')) role = 'CITIZEN';

        return {
            accessToken: 'fake-jwt-token',
            tokenType: 'Bearer',
            expiresIn: 3600,
            user: {
                id: Math.floor(Math.random() * 1000) + 1,
                username: credentials.username || 'admin',
                email: `${credentials.username || 'admin'}@example.com`,
                fullName: `Mock ${role}`,
                role: role,
                isKYCVerified: true,
                active: true,
            }
        };
        // const { data } = await apiClient.post('/api/auth/login', credentials);
        // return data.data;
    },

    register: async (req: RegisterRequest): Promise<{ username: string; role: string }> => {
        const { data } = await apiClient.post('/api/auth/register', req);
        return data.data;
    },

    createUser: async (req: RegisterRequest): Promise<User> => {
        const { data } = await apiClient.post('/api/auth/users', req);
        return data.data;
    },

    getUsers: async (page = 0, size = 10, search?: string, role?: string, active?: boolean): Promise<PagedUsers> => {
        const params = { page, size, ...(search && { search }), ...(role && { role }), ...(active !== undefined && { active }) };
        const { data } = await apiClient.get('/api/auth/users', { params });
        if (Array.isArray(data.data)) {
            return { content: data.data, totalElements: data.data.length, totalPages: 1 };
        }
        return data.data;
    },

    refreshToken: async (): Promise<RefreshResult> => {
        return requestRefresh() as Promise<RefreshResult & RefreshPayload>;
    },

    updateUser: async (id: number, req: UpdateUserRequest): Promise<User> => {
        const { data } = await apiClient.put(`/api/auth/users/${id}`, req);
        return data.data;
    },

    lockUser: async (id: number, durationMinutes: number): Promise<void> => {
        await apiClient.post(`/api/auth/users/${id}/lock`, { durationMinutes });
    },

    unlockUser: async (id: number): Promise<void> => {
        await apiClient.post(`/api/auth/users/${id}/unlock`);
    },

    getUserById: async (id: number): Promise<User> => {
        const { data } = await apiClient.get(`/api/auth/users/${id}`);
        return data.data;
    },

    deleteUser: async (id: number): Promise<void> => {
        await apiClient.delete(`/api/auth/users/${id}`);
    },

    logout: async (): Promise<void> => {
        await apiClient.post('/api/auth/logout');
    },
};

export default authService;
