import axios from 'axios';
import type { AxiosInstance } from 'axios';

let _accessToken: string | null = null;

export const setAccessToken = (token: string | null): void => {
    _accessToken = token;
};

export const getAccessToken = (): string | null => _accessToken;

const apiClient: AxiosInstance = axios.create({
    baseURL: '',  // Dung Vite proxy, khong can base URL tuyet doi
    headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
        Accept: 'application/json',
    },
    withCredentials: true,
    timeout: 10000,
});

apiClient.interceptors.request.use((config) => {
    config.headers = config.headers || {};
    config.headers['X-Requested-With'] = 'XMLHttpRequest';
    config.headers.Accept = 'application/json';

    if (_accessToken) {
        config.headers.Authorization = `Bearer ${_accessToken}`;
    }
    return config;
});

let isRefreshing = false;
let pendingQueue: Array<{ resolve: (token: string) => void; reject: (err: unknown) => void }> = [];
export interface RefreshPayload {
    accessToken: string;
    expiresIn?: number;
    user?: unknown;
}

let refreshInFlight: Promise<RefreshPayload> | null = null;

const flushQueue = (token: string | null, error: unknown = null) => {
    pendingQueue.forEach((p) => (token ? p.resolve(token) : p.reject(error)));
    pendingQueue = [];
};

const isAuthEndpoint = (url: string): boolean => {
    return url.includes('/api/auth/login')
        || url.includes('/api/auth/refresh')
        || url.includes('/api/auth/register')
        || url.includes('/api/auth/logout');
};

export const requestRefresh = async (): Promise<RefreshPayload> => {
    if (refreshInFlight) {
        return refreshInFlight;
    }

    refreshInFlight = axios
        .post(
            '/api/auth/refresh',
            {},
            {
                withCredentials: true,
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    Accept: 'application/json',
                },
            }
        )
        .then(({ data }) => {
            const payload = data.data as RefreshPayload;
            setAccessToken(payload.accessToken);
            return payload;
        })
        .finally(() => {
            refreshInFlight = null;
        });

    return refreshInFlight;
};

apiClient.interceptors.response.use(
    (res) => res,
    async (error) => {
        const original = error.config || {};
        const requestUrl = String(original.url || '');

        if (error.response?.status === 401 && !original._retry && !isAuthEndpoint(requestUrl)) {
            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    pendingQueue.push({ resolve, reject });
                }).then((token) => {
                    original.headers = original.headers || {};
                    original.headers.Authorization = `Bearer ${token}`;
                    original.headers['X-Requested-With'] = 'XMLHttpRequest';
                    original.headers.Accept = 'application/json';
                    return apiClient(original);
                });
            }

            original._retry = true;
            isRefreshing = true;

            try {
                const { accessToken: newToken } = await requestRefresh();
                setAccessToken(newToken);
                flushQueue(newToken);
                original.headers = original.headers || {};
                original.headers.Authorization = `Bearer ${newToken}`;
                original.headers['X-Requested-With'] = 'XMLHttpRequest';
                original.headers.Accept = 'application/json';
                return apiClient(original);
            } catch (refreshError) {
                flushQueue(null, refreshError);
                setAccessToken(null);
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);

export default apiClient;
