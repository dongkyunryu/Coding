import { useState } from 'react';
import { useAppStore } from '../stores/appStore';

export const SettingsPage = () => {
  const { tradeMode, setTradeMode, defaults, updateDefaults, totalEquity, setTotalEquity } = useAppStore();
  const [step, setStep] = useState(0);
  const [pendingMode, setPendingMode] = useState<'SIMULATION' | 'LIVE'>(tradeMode);

  const requestModeChange = (mode: 'SIMULATION' | 'LIVE') => {
    if (mode === 'LIVE') {
      setPendingMode(mode);
      setStep(1);
      return;
    }
    setTradeMode(mode);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Settings</h2>
      <div className="rounded bg-white p-3 shadow space-y-2">
        <p>Trade Mode: {tradeMode}</p>
        <div className="flex gap-2">
          <button className="rounded border px-2" onClick={() => requestModeChange('SIMULATION')}>SIMULATION</button>
          <button className="rounded border px-2" onClick={() => requestModeChange('LIVE')}>LIVE</button>
        </div>
      </div>
      <div className="grid gap-2 rounded bg-white p-3 shadow md:grid-cols-3">
        <label>Total Equity <input className="w-full rounded border px-2 py-1" type="number" value={totalEquity} onChange={(e) => setTotalEquity(Number(e.target.value))} /></label>
        <label>Order Size % <input className="w-full rounded border px-2 py-1" type="number" value={defaults.orderSizePct} onChange={(e) => updateDefaults({ orderSizePct: Number(e.target.value) })} /></label>
        <label>Daily Target % <input className="w-full rounded border px-2 py-1" type="number" value={defaults.dailyTargetPct} onChange={(e) => updateDefaults({ dailyTargetPct: Number(e.target.value) })} /></label>
      </div>
      {step > 0 && (
        <div className="fixed inset-0 grid place-items-center bg-black/40">
          <div className="space-y-2 rounded bg-white p-4">
            <p>{step === 1 ? 'Step 1: LIVE mode executes real orders. Continue?' : 'Step 2: Final confirmation to switch LIVE mode.'}</p>
            <div className="flex gap-2">
              <button className="rounded border px-2" onClick={() => setStep(0)}>Cancel</button>
              <button className="rounded bg-red-600 px-2 text-white" onClick={() => (step === 1 ? setStep(2) : (setTradeMode(pendingMode), setStep(0)))}>Confirm</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
