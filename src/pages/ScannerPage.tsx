import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { runScanner } from '../api/endpoints';
import { useAppStore } from '../stores/appStore';
import type { ScannerResult } from '../types/models';

export const ScannerPage = () => {
  const [filter, setFilter] = useState('volume_surge');
  const [rows, setRows] = useState<ScannerResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const setActiveSymbol = useAppStore((s) => s.setActiveSymbol);
  const navigate = useNavigate();

  const scan = async () => {
    setLoading(true);
    setError('');
    try {
      setRows(await runScanner({ preset: filter }));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Today's Recommendations</h2>
      <div className="flex gap-2">
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded border px-2 py-1">
          <option value="volume_surge">Volume Surge</option><option value="value_top">Value Top N</option><option value="volatility_breakout">Volatility Breakout</option>
        </select>
        <button onClick={scan} disabled={loading} className="rounded bg-sky-600 px-3 py-1 text-white">{loading ? 'Scanning...' : 'Run Scanner'}</button>
      </div>
      {error && <p className="text-red-600">{error}</p>}
      {!loading && rows.length === 0 && <p className="text-slate-500">No scanner results yet.</p>}
      <table className="w-full bg-white text-sm shadow">
        <thead><tr><th>Symbol</th><th>Name</th><th>Price</th><th>Change%</th><th>Volume/Value</th><th>Tags</th></tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.symbol} className="cursor-pointer hover:bg-slate-100" onClick={() => { setActiveSymbol(row.symbol); navigate('/strategy'); }}>
              <td>{row.symbol}</td><td>{row.name}</td><td>{row.price}</td><td>{row.changePct}</td><td>{row.volume ?? '-'} / {row.value ?? '-'}</td><td>{row.tags.join(', ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
