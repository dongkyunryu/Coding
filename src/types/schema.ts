import { z } from 'zod';

const conditionLeafSchema = z.object({
  id: z.string().min(1),
  type: z.literal('condition'),
  indicatorKey: z.string().min(1),
  params: z.record(z.string(), z.union([z.string(), z.number()])),
  operator: z.enum([
    '<',
    '>',
    '<=',
    '>=',
    '==',
    '!=',
    'crossAbove',
    'crossBelow',
    'between',
    'touches',
  ]),
  value: z.union([z.number(), z.string(), z.tuple([z.number(), z.number()])]),
});

export const conditionNodeSchema: z.ZodType = z.lazy(() =>
  z.union([
    conditionLeafSchema,
    z.object({
      id: z.string().min(1),
      type: z.literal('group'),
      op: z.enum(['AND', 'OR']),
      collapsed: z.boolean().optional(),
      items: z.array(conditionNodeSchema),
    }),
  ]),
);

const strategySchemaBase = z.object({
  id: z.string().optional(),
  strategyName: z.string().min(2, 'Strategy name is required'),
  symbol: z.string().min(1, 'Symbol is required'),
  entry: conditionNodeSchema,
  exit: conditionNodeSchema,
  isEnabled: z.boolean(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
  settings: z.object({
    orderSizeType: z.literal('percent'),
    orderSizePct: z.number().gt(0).lte(100),
    dailyTargetPct: z.number().gt(0).lte(100),
    tradeMode: z.enum(['SIMULATION', 'LIVE']),
  }),
});

const hasIndicator = (node: unknown, key: string): boolean => {
  if (!node || typeof node !== 'object') return false;
  const nodeType = (node as { type?: string }).type;
  if (nodeType === 'condition') {
    return (node as { indicatorKey?: string }).indicatorKey === key;
  }
  const items = (node as { items?: unknown[] }).items;
  return Array.isArray(items) && items.some((item) => hasIndicator(item, key));
};

export const strategySchema = strategySchemaBase.superRefine((strategy, ctx) => {
  const hasTp = hasIndicator(strategy.exit, 'TAKE_PROFIT_PCT');
  const hasSl = hasIndicator(strategy.exit, 'STOP_LOSS_PCT');

  if (!hasTp) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['exit'],
      message: 'Exit tree must contain TAKE_PROFIT_PCT condition.',
    });
  }

  if (!hasSl) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['exit'],
      message: 'Exit tree must contain STOP_LOSS_PCT condition.',
    });
  }
});

export type StrategyValidation = z.infer<typeof strategySchema>;
