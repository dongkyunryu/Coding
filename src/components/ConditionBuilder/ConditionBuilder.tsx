import type { ConditionNode, GroupNode } from '../../types/models';
import { indicatorCatalog } from '../../utils/indicatorCatalog';
import { addNodeToGroup, createCondition, createGroup, deleteNode, updateNode } from '../../utils/conditionTree';

interface Props {
  title: string;
  value: ConditionNode;
  onChange: (node: ConditionNode) => void;
}

const ConditionItem = ({ node, depth, root, onRootChange }: { node: ConditionNode; depth: number; root: ConditionNode; onRootChange: (n: ConditionNode) => void }) => {
  const pad = { marginLeft: `${depth * 16}px` };
  if (node.type === 'group') {
    return (
      <div style={pad} className="my-2 rounded border border-slate-300 p-2">
        <div className="mb-2 flex gap-2">
          <select
            value={node.op}
            onChange={(e) => onRootChange(updateNode(root, node.id, () => ({ ...node, op: e.target.value as GroupNode['op'] })))}
            className="rounded border px-2"
          >
            <option value="AND">AND</option><option value="OR">OR</option>
          </select>
          <button className="rounded bg-slate-800 px-2 py-1 text-white" onClick={() => onRootChange(addNodeToGroup(root, node.id, createCondition()))}>+Condition</button>
          <button className="rounded bg-slate-600 px-2 py-1 text-white" onClick={() => onRootChange(addNodeToGroup(root, node.id, createGroup('AND')))}>+Group</button>
          {depth > 0 && <button className="rounded bg-red-600 px-2 py-1 text-white" onClick={() => onRootChange(deleteNode(root, node.id))}>Delete</button>}
        </div>
        {node.items.length === 0 && <p className="text-xs text-slate-500">No items yet.</p>}
        {node.items.map((child) => <ConditionItem key={child.id} node={child} depth={depth + 1} root={root} onRootChange={onRootChange} />)}
      </div>
    );
  }

  const item = indicatorCatalog.find((it) => it.key === node.indicatorKey) ?? indicatorCatalog[0];
  return (
    <div style={pad} className="my-2 flex flex-wrap items-center gap-2 rounded border border-slate-200 bg-white p-2">
      <select value={node.indicatorKey} onChange={(e) => onRootChange(updateNode(root, node.id, () => ({ ...node, indicatorKey: e.target.value })))} className="rounded border px-2 py-1">
        {indicatorCatalog.map((it) => <option key={it.key} value={it.key}>{it.label}</option>)}
      </select>
      <select value={node.operator} onChange={(e) => onRootChange(updateNode(root, node.id, () => ({ ...node, operator: e.target.value as typeof node.operator })))} className="rounded border px-2 py-1">
        {item.operators.map((op) => <option key={op} value={op}>{op}</option>)}
      </select>
      <input type="text" className="rounded border px-2 py-1" value={Array.isArray(node.value) ? node.value.join(',') : String(node.value)} onChange={(e) => onRootChange(updateNode(root, node.id, () => ({ ...node, value: e.target.value.includes(',') ? (e.target.value.split(',').map(Number) as [number, number]) : Number.isNaN(Number(e.target.value)) ? e.target.value : Number(e.target.value) })))} />
      <button className="rounded bg-red-600 px-2 py-1 text-white" onClick={() => onRootChange(deleteNode(root, node.id))}>Delete</button>
    </div>
  );
};

export const ConditionBuilder = ({ title, value, onChange }: Props) => (
  <section className="rounded bg-white p-3 shadow">
    <h3 className="mb-2 text-lg font-semibold">{title}</h3>
    <ConditionItem node={value} depth={0} root={value} onRootChange={onChange} />
  </section>
);
