import { useEffect } from 'react';
import { useAppStore } from '../stores/appStore';
import { useStrategyStore } from '../stores/strategyStore';
import { useTradeStore } from '../stores/tradeStore';
import { toHumanReadable } from '../utils/conditionTree';

export const TradePage = () => {
  const { strategies, selectedStrategyId, selectStrategy, fetchStrategies } = useStrategyStore();
  const { status, start, stop, loading, dailyTargetReached, dailyPnL, updateDailyPnL } = useTradeStore();
  const { tradeMode, brokerStatus } = useAppStore();
  const selected = strategies.find((s) => s.id === selectedStrategyId);

  useEffect(() => { void fetchStrategies(); }, [fetchStrategies]);
  useEffect(() => {
    if (selected) {
      void updateDailyPnL(dailyPnL, selected.settings.dailyTargetPct);
    }
  }, [dailyPnL, selected, updateDailyPnL]);
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Run / Stop Control</h2>
      {dailyTargetReached && <p className="rounded bg-amber-100 p-2 text-amber-800">Daily target reached: trading stopped</p>}
      <select value={selectedStrategyId} onChange={(e) => selectStrategy(e.target.value)} className="rounded border px-2 py-1">
        <option value="">Select strategy</option>
        {strategies.map((s) => <option key={s.id} value={s.id}>{s.strategyName}</option>)}
      </select>
      {selected && <div className="rounded bg-white p-3 shadow"><p>Symbol: {selected.symbol}</p><p>Entry: {toHumanReadable(selected.entry)}</p><p>Exit: {toHumanReadable(selected.exit)}</p></div>}
      <div className="flex gap-2">
        <button disabled={!selected || !brokerStatus.connected || loading} className="rounded bg-green-700 px-3 py-1 text-white disabled:bg-slate-300" onClick={() => selected?.id && start(selected.id, tradeMode)}>Start</button>
        <button disabled={loading || status === 'STOPPED'} className="rounded bg-red-700 px-3 py-1 text-white disabled:bg-slate-300" onClick={() => void stop()}>Stop</button>
      </div>
      <div className="rounded bg-white p-3 shadow">
        <p>Status: {status}</p>
        <p>dailyPnL%: {dailyPnL}</p>
        <p>dailyTargetPct: {selected?.settings.dailyTargetPct ?? '-'}</p>
      </div>
    </div>
  );
};
