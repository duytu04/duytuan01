import { create } from 'zustand';
import type { Report } from '../utils/mockData';

interface ReportState {
    reports: Report[];
    setReports: (reports: Report[]) => void;
    addReport: (report: Report) => void;
    updateReportStatus: (id: string, status: Report['status']) => void;
}

export const useReportStore = create<ReportState>((set) => ({
    reports: [],
    setReports: (reports) => set({ reports }),
    addReport: (report) => set((state) => ({ reports: [report, ...state.reports] })),
    updateReportStatus: (id, status) => set((state) => ({
        reports: state.reports.map((r) => r.id === id ? { ...r, status } : r)
    })),
}));
