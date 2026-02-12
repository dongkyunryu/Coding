import { create } from 'zustand';
import { deleteStrategy, listStrategies, saveStrategy } from '../api/endpoints';
import type { Strategy } from '../types/models';
import { createGroup } from '../utils/conditionTree';
import { strategySchema } from '../types/schema';
import { useAppStore } from './appStore';

interface StrategyState {
  strategies: Strategy[];
  selectedStrategyId?: string;
  currentDraftStrategy: Strategy;
  validationErrors: string[];
  loading: boolean;
  setDraft: (patch: Partial<Strategy>) => void;
  fetchStrategies: () => Promise<void>;
  saveDraft: () => Promise<boolean>;
  removeStrategy: (id: string) => Promise<void>;
  selectStrategy: (id: string) => void;
}

const defaultStrategy = (): Strategy => {
  const app = useAppStore.getState();
  return {
    strategyName: '',
    symbol: app.activeSymbol,
    entry: createGroup('AND'),
    exit: createGroup('AND'),
    isEnabled: true,
    settings: {
      orderSizeType: 'percent',
      orderSizePct: app.defaults.orderSizePct,
      dailyTargetPct: app.defaults.dailyTargetPct,
      tradeMode: app.tradeMode,
    },
  };
};

export const useStrategyStore = create<StrategyState>((set, get) => ({
  strategies: [],
  selectedStrategyId: undefined,
  currentDraftStrategy: defaultStrategy(),
  validationErrors: [],
  loading: false,
  setDraft: (patch) => set((s) => ({ currentDraftStrategy: { ...s.currentDraftStrategy, ...patch } })),
  fetchStrategies: async () => {
    set({ loading: true });
    try {
      const strategies = await listStrategies();
      set({ strategies, loading: false });
    } catch {
      set({ loading: false });
    }
  },
  saveDraft: async () => {
    const draft = get().currentDraftStrategy;
    const validation = strategySchema.safeParse(draft);
    if (!validation.success) {
      set({ validationErrors: validation.error.issues.map((issue) => issue.message) });
      return false;
    }
    set({ loading: true, validationErrors: [] });
    const saved = await saveStrategy(draft);
    set((s) => ({
      strategies: [...s.strategies.filter((it) => it.id !== saved.id), saved],
      currentDraftStrategy: saved,
      selectedStrategyId: saved.id,
      loading: false,
    }));
    return true;
  },
  removeStrategy: async (id) => {
    await deleteStrategy(id);
    set((s) => ({ strategies: s.strategies.filter((strategy) => strategy.id !== id) }));
  },
  selectStrategy: (id) => {
    const strategy = get().strategies.find((it) => it.id === id);
    if (strategy) {
      set({ selectedStrategyId: id, currentDraftStrategy: strategy });
    }
  },
}));
