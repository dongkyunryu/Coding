import { apiClient } from './client';
import type { BrokerStatusResponse, ScannerResult, Strategy, TradeLog } from '../types/models';

export const getBrokerStatus = async () => (await apiClient.get<BrokerStatusResponse>('/api/broker/status')).data;

export const searchSymbols = async (q: string) =>
  (await apiClient.get<string[]>('/api/symbol/search', { params: { q } })).data;

export const getMarketPrice = async (symbol: string) =>
  (await apiClient.get('/api/market/price', { params: { symbol } })).data;

export const getMarketHistory = async (symbol: string, tf: '1m' | '5m' | '1d') =>
  (await apiClient.get('/api/market/history', { params: { symbol, tf } })).data;

export const runScanner = async (config: unknown) =>
  (await apiClient.post<ScannerResult[]>('/api/scanner/run', config)).data;

export const listStrategies = async () => (await apiClient.get<Strategy[]>('/api/strategy/list')).data;

export const saveStrategy = async (strategy: Strategy) =>
  (await apiClient.post<Strategy>('/api/strategy/save', strategy)).data;

export const getStrategy = async (id: string) =>
  (await apiClient.get<Strategy>('/api/strategy/get', { params: { id } })).data;

export const deleteStrategy = async (id: string) =>
  (await apiClient.delete('/api/strategy/delete', { params: { id } })).data;

export const startTrade = async (payload: { strategyId: string; tradeMode: 'SIMULATION' | 'LIVE' }) =>
  (await apiClient.post('/api/trade/start', payload)).data;

export const stopTrade = async () => (await apiClient.post('/api/trade/stop')).data;

export const getTradeLogs = async (params: Record<string, string | number | undefined>) =>
  (await apiClient.get<{ items: TradeLog[]; total: number }>('/api/trade/logs', { params })).data;
