import { useEffect, useState } from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { getBrokerStatus, getTradeLogs } from '../api/endpoints';
import type { TradeLog } from '../types/models';
import { useAppStore } from '../stores/appStore';

export const DashboardPage = () => {
  const { brokerStatus, setBrokerStatus, activeSymbol } = useAppStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [logs, setLogs] = useState<TradeLog[]>([]);
  const [chartMode, setChartMode] = useState<'daily' | 'cumulative'>('daily');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const broker = await getBrokerStatus();
        setBrokerStatus({ connected: broker.connected, brokerName: broker.brokerName });
        const data = await getTradeLogs({ page: 1, size: 20 });
        setLogs(data.items);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, [setBrokerStatus]);

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div className="space-y-4">
      <div className="rounded bg-white p-3 shadow">Broker: <span className={brokerStatus.connected ? 'text-green-600' : 'text-red-600'}>{brokerStatus.connected ? 'Connected' : 'Disconnected'}</span></div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded bg-white p-3 shadow">Active Symbol: {activeSymbol || '-'}</div>
        <div className="rounded bg-white p-3 shadow">Portfolio summary available via backend feed.</div>
        <div className="rounded bg-white p-3 shadow">Recent trades: {logs.length}</div>
      </div>
      <div className="rounded bg-white p-3 shadow">
        <button className="mr-2 rounded border px-2" onClick={() => setChartMode('daily')}>Daily</button>
        <button className="rounded border px-2" onClick={() => setChartMode('cumulative')}>Cumulative</button>
        <div className="h-60">
          <ResponsiveContainer>
            <AreaChart data={logs.map((l, i) => ({ idx: i + 1, daily: l.resultPnL ?? 0, cumulative: logs.slice(0, i + 1).reduce((a, c) => a + (c.resultPnL ?? 0), 0) }))}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="idx" /><YAxis /><Tooltip />
              <Area type="monotone" dataKey={chartMode} stroke="#0284c7" fill="#bae6fd" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
