import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface RateLimitState {
    lastReportTimestamp: number | null;
    cooldownActive: boolean;
    remainingCooldown: number; // in seconds

    setLastReport: () => void;
    checkRateLimit: () => boolean; // returns true if allowed, false if blocked
    updateCooldown: () => void;
}

export const useRateLimitStore = create<RateLimitState>()(
    persist(
        (set, get) => ({
            lastReportTimestamp: null,
            cooldownActive: false,
            remainingCooldown: 0,

            setLastReport: () => {
                const now = Date.now();
                set({
                    lastReportTimestamp: now,
                    cooldownActive: true,
                    remainingCooldown: 60 // 60 seconds cooldown
                });
            },

            checkRateLimit: () => {
                const { lastReportTimestamp } = get();
                if (!lastReportTimestamp) return true;

                const now = Date.now();
                const diff = (now - lastReportTimestamp) / 1000;

                if (diff < 60) {
                    return false;
                }

                set({ cooldownActive: false, remainingCooldown: 0 });
                return true;
            },

            updateCooldown: () => {
                const { lastReportTimestamp } = get();
                if (!lastReportTimestamp) return;

                const now = Date.now();
                const diff = Math.floor((now - lastReportTimestamp) / 1000);
                const remaining = Math.max(0, 60 - diff);

                set({
                    remainingCooldown: remaining,
                    cooldownActive: remaining > 0
                });
            }
        }),
        {
            name: 'vhr-uav-rate-limit',
        }
    )
);
