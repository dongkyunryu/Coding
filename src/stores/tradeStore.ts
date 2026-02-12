import { create } from 'zustand';
import { startTrade, stopTrade } from '../api/endpoints';

interface TradeState {
  status: 'RUNNING' | 'STOPPED';
  startedAt?: string;
  dailyPnL: number;
  dailyTargetReached: boolean;
  loading: boolean;
  start: (strategyId: string, tradeMode: 'SIMULATION' | 'LIVE') => Promise<void>;
  stop: () => Promise<void>;
  updateDailyPnL: (pnl: number, target: number) => Promise<void>;
}

export const useTradeStore = create<TradeState>((set, get) => ({
  status: 'STOPPED',
  dailyPnL: 0,
  dailyTargetReached: false,
  loading: false,
  start: async (strategyId, tradeMode) => {
    set({ loading: true });
    await startTrade({ strategyId, tradeMode });
    set({ status: 'RUNNING', startedAt: new Date().toISOString(), loading: false });
  },
  stop: async () => {
    set({ loading: true });
    await stopTrade();
    set({ status: 'STOPPED', dailyTargetReached: false, loading: false });
  },
  updateDailyPnL: async (dailyPnL, target) => {
    set({ dailyPnL });
    if (dailyPnL >= target && get().status === 'RUNNING') {
      await stopTrade();
      set({ status: 'STOPPED', dailyTargetReached: true });
    }
  },
}));
