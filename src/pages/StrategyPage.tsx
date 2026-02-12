import { useEffect, useMemo, useState } from 'react';
import { ConditionBuilder } from '../components/ConditionBuilder/ConditionBuilder';
import { useAppStore } from '../stores/appStore';
import { useStrategyStore } from '../stores/strategyStore';
import { toHumanReadable } from '../utils/conditionTree';

export const StrategyPage = () => {
  const activeSymbol = useAppStore((s) => s.activeSymbol);
  const [jsonText, setJsonText] = useState('');
  const [saveMsg, setSaveMsg] = useState('');
  const { currentDraftStrategy, setDraft, saveDraft, validationErrors, fetchStrategies, strategies, selectStrategy, removeStrategy } = useStrategyStore();

  useEffect(() => {
    void fetchStrategies();
  }, [fetchStrategies]);

  useEffect(() => {
    if (activeSymbol && currentDraftStrategy.symbol !== activeSymbol) {
      const keep = window.confirm('Switch symbol and keep unsaved edits?');
      if (keep) setDraft({ symbol: activeSymbol });
    }
  }, [activeSymbol, currentDraftStrategy.symbol, setDraft]);

  const summary = useMemo(() => ({
    entry: toHumanReadable(currentDraftStrategy.entry),
    exit: toHumanReadable(currentDraftStrategy.exit),
  }), [currentDraftStrategy.entry, currentDraftStrategy.exit]);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Strategy Builder</h2>
      <div className="grid gap-3 md:grid-cols-3">
        <input className="rounded border px-2 py-1" placeholder="Strategy name" value={currentDraftStrategy.strategyName} onChange={(e) => setDraft({ strategyName: e.target.value })} />
        <input className="rounded border px-2 py-1" placeholder="Symbol" value={currentDraftStrategy.symbol} onChange={(e) => setDraft({ symbol: e.target.value })} />
        <label className="flex items-center gap-2"><input type="checkbox" checked={currentDraftStrategy.isEnabled} onChange={(e) => setDraft({ isEnabled: e.target.checked })} /> Enabled</label>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <ConditionBuilder title="BUY CONDITIONS (Entry)" value={currentDraftStrategy.entry} onChange={(entry) => setDraft({ entry })} />
        <ConditionBuilder title="SELL CONDITIONS (Exit)" value={currentDraftStrategy.exit} onChange={(exit) => setDraft({ exit })} />
      </div>
      <div className="rounded bg-white p-3 shadow">
        <h3 className="font-semibold">Strategy Summary</h3>
        <p>Entry: {summary.entry}</p>
        <p>Exit: {summary.exit}</p>
      </div>
      {validationErrors.length > 0 && <ul className="list-disc pl-5 text-red-600">{validationErrors.map((v) => <li key={v}>{v}</li>)}</ul>}
      <div className="flex flex-wrap gap-2">
        <button className="rounded bg-sky-700 px-3 py-1 text-white" onClick={async () => setSaveMsg((await saveDraft()) ? 'Saved!' : 'Validation failed')}>
          Save Strategy
        </button>
        <button className="rounded border px-3 py-1" onClick={() => setJsonText(JSON.stringify(currentDraftStrategy, null, 2))}>Serialize JSON</button>
        <button className="rounded border px-3 py-1" onClick={() => { try { setDraft(JSON.parse(jsonText)); } catch { setSaveMsg('Invalid JSON'); } }}>Load JSON</button>
      </div>
      <textarea className="h-48 w-full rounded border p-2 font-mono text-xs" value={jsonText} onChange={(e) => setJsonText(e.target.value)} />
      {saveMsg && <p>{saveMsg}</p>}
      <div className="rounded bg-white p-3 shadow">
        <h4 className="font-semibold">Saved Strategies</h4>
        {strategies.map((s) => (
          <div key={s.id} className="my-1 flex gap-2">
            <button className="rounded border px-2" onClick={() => s.id && selectStrategy(s.id)}>{s.strategyName || 'Untitled'}</button>
            <button className="rounded bg-red-600 px-2 text-white" onClick={() => s.id && removeStrategy(s.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};
