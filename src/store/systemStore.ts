import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type SystemStateStatus = 'PEACETIME' | 'NATIONAL_ALERT' | 'LOCKDOWN';

interface SystemState {
    currentState: SystemStateStatus;
    lastChangedAt: string;
    changeReason: string | null;
    setSystemState: (state: SystemStateStatus, reason?: string) => void;
}

export const useSystemStore = create<SystemState>()(
    persist(
        (set) => ({
            currentState: 'PEACETIME', // Mặc định là thời bình
            lastChangedAt: new Date().toISOString(),
            changeReason: null,

            setSystemState: (state, reason) =>
                set({
                    currentState: state,
                    lastChangedAt: new Date().toISOString(),
                    changeReason: reason || null,
                }),
        }),
        {
            name: 'vhr-system-state', // Lưu vào localStorage để không mất khi F5
        }
    )
);
