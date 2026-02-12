import { useEffect, useState } from 'react';
import { useLogsStore } from '../stores/logsStore';

export const LogsPage = () => {
  const { data, fetch, loading, error, filters, setFilters, page, setPage, total, size } = useLogsStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => { void fetch(); }, [fetch, page, filters]);

  const selected = data.find((row) => row.id === selectedId);

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">Trade Logs</h2>
      <div className="grid gap-2 md:grid-cols-4">
        <input className="rounded border px-2 py-1" placeholder="Symbol" onChange={(e) => setFilters({ symbol: e.target.value })} />
        <input type="date" className="rounded border px-2 py-1" onChange={(e) => setFilters({ from: e.target.value })} />
        <input type="date" className="rounded border px-2 py-1" onChange={(e) => setFilters({ to: e.target.value })} />
        <select className="rounded border px-2 py-1" onChange={(e) => setFilters({ level: e.target.value })}><option value="">All Levels</option><option value="info">info</option><option value="error">error</option></select>
      </div>
      {loading && <p>Loading logs...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {!loading && data.length === 0 && <p className="text-slate-500">No logs found.</p>}
      <table className="w-full bg-white text-sm shadow">
        <thead><tr><th>time</th><th>symbol</th><th>side</th><th>qty</th><th>entryTarget</th><th>fillPrice</th><th>resultPnL</th><th>message</th><th>status</th></tr></thead>
        <tbody>{data.map((row) => <tr key={row.id} className="cursor-pointer hover:bg-slate-100" onClick={() => setSelectedId(row.id)}><td>{row.time}</td><td>{row.symbol}</td><td>{row.side}</td><td>{row.qty}</td><td>{row.entryTarget}</td><td>{row.fillPrice}</td><td>{row.resultPnL}</td><td>{row.message}</td><td>{row.status}</td></tr>)}</tbody>
      </table>
      <div className="flex items-center gap-2"><button className="rounded border px-2" disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</button><span>{page} / {Math.ceil(total / size) || 1}</span><button className="rounded border px-2" onClick={() => setPage(page + 1)}>Next</button></div>
      {selected && <div className="fixed inset-0 grid place-items-center bg-black/40" onClick={() => setSelectedId(null)}><div className="max-h-[70vh] w-[90vw] overflow-auto rounded bg-white p-4" onClick={(e) => e.stopPropagation()}><pre>{JSON.stringify(selected.payload ?? selected, null, 2)}</pre></div></div>}
    </div>
  );
};
