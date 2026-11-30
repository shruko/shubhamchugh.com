import { useMemo } from 'react';
import { ReactFlow, Background, Handle, Position, type NodeProps, type Node, type Edge } from '@xyflow/react';
import { Search, ScanLine, Database, ListOrdered, Check, Target, FileText } from 'lucide-react';
import type { FlowStage } from '../../data/scene-content';
import '@xyflow/react/dist/style.css';
type DiagramStage = Pick<FlowStage, 'title' | 'subtitle' | 'icon'>;
type StageNode = Node<DiagramStage & { index: number; active: number; onSelect: (step: number) => void }, 'stage'>;
const icons = { search: Search, scan: ScanLine, database: Database, results: ListOrdered, target: Target, file: FileText };
export function InteractiveNode({ data }: NodeProps<StageNode>) {
  const Icon = icons[data.icon]; const active = data.active === data.index; const complete = data.active > data.index;
  return <button className={`flow-node ${active ? 'current' : ''} ${complete ? 'visited' : ''}`} onClick={() => data.onSelect(data.index)} aria-pressed={active} aria-label={`Explore ${data.title}`}><Handle type="target" position={Position.Left}/><span className="node-step">{complete ? <Check size={16}/> : `0${data.index + 1}`}</span><Icon size={33}/><strong>{data.title}</strong><span>{data.subtitle}</span><Handle type="source" position={Position.Right}/></button>;
}
const nodeTypes = { stage: InteractiveNode };
export default function FlowDiagram({ step, onStep, stages }: { step: number; onStep: (step: number) => void; stages: DiagramStage[] }) {
  const nodes = useMemo<StageNode[]>(() => stages.map((stage, index) => ({
    id: String(index), type: 'stage', position: { x: index * 290, y: 40 }, draggable: false,
    data: { ...stage, index, active: step, onSelect: onStep },
  })), [stages, step, onStep]);
  const edges = useMemo<Edge[]>(() => stages.slice(1).map((_, index) => ({
    id: `e${index}`, source: String(index), target: String(index + 1), type: 'smoothstep',
    style: { stroke: index < step ? 'var(--accent)' : 'var(--line)', strokeWidth: 2, strokeDasharray: index < step ? '0' : '5 5' },
  })), [stages, step]);
  return <><div className="react-flow-canvas" aria-label="Interactive process. Use the stage buttons or the lesson step controls."><ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView fitViewOptions={{ padding: .08 }} panOnDrag={false} zoomOnScroll={false} zoomOnPinch={false} zoomOnDoubleClick={false} preventScrolling={false} nodesDraggable={false} nodesConnectable={false} elementsSelectable={false} minZoom={.2} maxZoom={1.2}><Background color="var(--line)" gap={24} size={1}/></ReactFlow></div><div className="flow-mobile-stages" aria-label="Process stages">{nodes.map((node,index) => { const Icon=icons[node.data.icon]; return <button key={node.id} onClick={() => onStep(index)} aria-pressed={step === index}><Icon size={23}/><strong>{node.data.title}</strong><span>{node.data.subtitle}</span></button>; })}</div></>;
}
