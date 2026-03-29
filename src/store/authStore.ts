import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'CITIZEN' | 'OPERATOR' | 'WARD_ADMIN' | 'PROVINCE_ADMIN' | 'NATIONAL_ADMIN';

export interface User {
    id: number;
    username?: string;
    email?: string;
    fullName: string;
    role: UserRole;
    provinceCode?: string;
    wardCode?: string;
    isKYCVerified: boolean;
    active?: boolean;
    locked?: boolean;
    lastLoginAt?: string | null;
}

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isHydrating: boolean;
    login: (user: User, token: string) => void;
    logout: () => void;
    setHydrating: (state: boolean) => void;
    verifyKYC: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,
            isHydrating: true,

            login: (user, token) =>
                set({
                    user,
                    token,
                    isAuthenticated: true,
                    isHydrating: false,
                }),

            logout: () =>
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false,
                    isHydrating: false,
                }),

            setHydrating: (state) => set({ isHydrating: state }),

            verifyKYC: () => set((state) => ({
                user: state.user ? { ...state.user, isKYCVerified: true } : null,
            })),
        }),
        {
            name: 'vhr-auth-storage',
        }
    )
);
