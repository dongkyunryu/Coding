import type { IndicatorCatalogItem } from '../types/models';

export const indicatorCatalog: IndicatorCatalogItem[] = [
  { key: 'PRICE', label: 'Price', operators: ['<', '>', '<=', '>=', 'crossAbove', 'crossBelow', 'touches'] },
  { key: 'RSI', label: 'RSI', operators: ['<', '>', '<=', '>=', 'between'], paramsSchema: { period: 'number' } },
  { key: 'MA', label: 'MA', operators: ['<', '>', 'crossAbove', 'crossBelow'], paramsSchema: { period: 'number' } },
  { key: 'EMA', label: 'EMA', operators: ['<', '>', 'crossAbove', 'crossBelow'], paramsSchema: { period: 'number' } },
  { key: 'MACD', label: 'MACD', operators: ['<', '>', 'crossAbove', 'crossBelow'] },
  { key: 'BBANDS', label: 'Bollinger Bands', operators: ['touches', '<', '>'] },
  { key: 'VOLUME', label: 'Volume', operators: ['<', '>', '<=', '>='] },
  { key: 'VWAP', label: 'VWAP', operators: ['<', '>', 'crossAbove', 'crossBelow'] },
  { key: 'ATR', label: 'ATR', operators: ['<', '>', '<=', '>='] },
  { key: 'TAKE_PROFIT_PCT', label: 'Take Profit %', operators: ['>='], uiHints: { unit: '%' } },
  { key: 'STOP_LOSS_PCT', label: 'Stop Loss %', operators: ['>='], uiHints: { unit: '%' } },
];
