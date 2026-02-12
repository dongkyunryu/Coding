export type TradeMode = 'SIMULATION' | 'LIVE';

export type GroupOperator = 'AND' | 'OR';

export type ConditionOperator =
  | '<'
  | '>'
  | '<='
  | '>='
  | '=='
  | '!='
  | 'crossAbove'
  | 'crossBelow'
  | 'between'
  | 'touches';

export interface IndicatorCatalogItem {
  key: string;
  label: string;
  operators: ConditionOperator[];
  paramsSchema?: Record<string, 'number' | 'string'>;
  uiHints?: {
    unit?: string;
    valueType?: 'single' | 'range';
  };
}

export interface GroupNode {
  id: string;
  type: 'group';
  op: GroupOperator;
  items: ConditionNode[];
  collapsed?: boolean;
}

export interface ConditionLeaf {
  id: string;
  type: 'condition';
  indicatorKey: string;
  params: Record<string, string | number>;
  operator: ConditionOperator;
  value: number | string | [number, number];
}

export type ConditionNode = GroupNode | ConditionLeaf;

export interface StrategySettings {
  orderSizeType: 'percent';
  orderSizePct: number;
  dailyTargetPct: number;
  tradeMode: TradeMode;
}

export interface Strategy {
  id?: string;
  strategyName: string;
  symbol: string;
  entry: ConditionNode;
  exit: ConditionNode;
  isEnabled: boolean;
  createdAt?: string;
  updatedAt?: string;
  settings: StrategySettings;
}

export interface BrokerStatusResponse {
  connected: boolean;
  brokerName?: string;
  updatedAt?: string;
}

export interface ScannerResult {
  symbol: string;
  name: string;
  price: number;
  changePct: number;
  volume?: number;
  value?: number;
  tags: string[];
}

export interface TradeStatus {
  status: 'RUNNING' | 'STOPPED';
  startedAt?: string;
  activeSymbol?: string;
  dailyPnL: number;
  dailyTargetReached: boolean;
}

export interface TradeLog {
  id: string;
  time: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  qty: number;
  entryTarget: string;
  fillPrice: number;
  resultPnL: number;
  message: string;
  status: 'success' | 'fail';
  level?: string;
  payload?: unknown;
}
