import { create } from 'zustand';
import type { TradeMode } from '../types/models';

interface AppState {
  tradeMode: TradeMode;
  totalEquity: number;
  defaults: { orderSizePct: number; dailyTargetPct: number };
  activeSymbol: string;
  brokerStatus: { connected: boolean; brokerName?: string };
  setTradeMode: (mode: TradeMode) => void;
  setActiveSymbol: (symbol: string) => void;
  setBrokerStatus: (status: { connected: boolean; brokerName?: string }) => void;
  updateDefaults: (defaults: Partial<AppState['defaults']>) => void;
  setTotalEquity: (v: number) => void;
  hydrate: () => void;
}

const STORAGE_KEY = 'trading-app-settings';

export const useAppStore = create<AppState>((set, get) => ({
  tradeMode: 'SIMULATION',
  totalEquity: 100000,
  defaults: { orderSizePct: 10, dailyTargetPct: 2 },
  activeSymbol: '',
  brokerStatus: { connected: false },
  setTradeMode: (tradeMode) => {
    set({ tradeMode });
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...get(), tradeMode }));
  },
  setActiveSymbol: (activeSymbol) => set({ activeSymbol }),
  setBrokerStatus: (brokerStatus) => set({ brokerStatus }),
  updateDefaults: (defaults) => {
    set((state) => ({ defaults: { ...state.defaults, ...defaults } }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...get(), defaults: { ...get().defaults, ...defaults } }));
  },
  setTotalEquity: (totalEquity) => {
    set({ totalEquity });
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...get(), totalEquity }));
  },
  hydrate: () => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppState>;
      set({
        tradeMode: parsed.tradeMode ?? 'SIMULATION',
        totalEquity: parsed.totalEquity ?? 100000,
        defaults: parsed.defaults ?? { orderSizePct: 10, dailyTargetPct: 2 },
      });
    }
  },
}));
