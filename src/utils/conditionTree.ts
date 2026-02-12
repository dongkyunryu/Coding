import type { ConditionLeaf, ConditionNode, GroupNode } from '../types/models';

export const uid = () => crypto.randomUUID();

export const createGroup = (op: 'AND' | 'OR' = 'AND'): GroupNode => ({
  id: uid(),
  type: 'group',
  op,
  items: [],
  collapsed: false,
});

export const createCondition = (indicatorKey = 'PRICE'): ConditionLeaf => ({
  id: uid(),
  type: 'condition',
  indicatorKey,
  params: {},
  operator: '>',
  value: 0,
});

export const updateNode = (node: ConditionNode, id: string, updater: (n: ConditionNode) => ConditionNode): ConditionNode => {
  if (node.id === id) return updater(node);
  if (node.type === 'group') {
    return { ...node, items: node.items.map((item) => updateNode(item, id, updater)) };
  }
  return node;
};

export const deleteNode = (node: ConditionNode, id: string): ConditionNode => {
  if (node.type === 'group') {
    return {
      ...node,
      items: node.items.filter((item) => item.id !== id).map((item) => deleteNode(item, id)),
    };
  }
  return node;
};

export const addNodeToGroup = (node: ConditionNode, groupId: string, child: ConditionNode): ConditionNode => {
  if (node.id === groupId && node.type === 'group') {
    return { ...node, items: [...node.items, child] };
  }
  if (node.type === 'group') {
    return { ...node, items: node.items.map((item) => addNodeToGroup(item, groupId, child)) };
  }
  return node;
};

export const toHumanReadable = (node: ConditionNode): string => {
  if (node.type === 'condition') {
    return `${node.indicatorKey} ${node.operator} ${Array.isArray(node.value) ? node.value.join(' to ') : node.value}`;
  }
  const children = node.items.map(toHumanReadable);
  return `(${children.join(` ${node.op} `)})`;
};
