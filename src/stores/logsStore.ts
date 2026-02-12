import { create } from 'zustand';
import { getTradeLogs } from '../api/endpoints';
import type { TradeLog } from '../types/models';

interface LogsState {
  filters: { symbol?: string; from?: string; to?: string; level?: string; side?: string };
  page: number;
  size: number;
  total: number;
  data: TradeLog[];
  loading: boolean;
  error?: string;
  setFilters: (filters: Partial<LogsState['filters']>) => void;
  fetch: () => Promise<void>;
  setPage: (page: number) => void;
}

export const useLogsStore = create<LogsState>((set, get) => ({
  filters: {},
  page: 1,
  size: 20,
  total: 0,
  data: [],
  loading: false,
  setFilters: (filters) => set((s) => ({ filters: { ...s.filters, ...filters }, page: 1 })),
  setPage: (page) => set({ page }),
  fetch: async () => {
    set({ loading: true, error: undefined });
    try {
      const { page, size, filters } = get();
      const res = await getTradeLogs({ page, size, ...filters });
      set({ data: res.items, total: res.total, loading: false });
    } catch (e) {
      set({ loading: false, error: (e as Error).message });
    }
  },
}));
