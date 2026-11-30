import { lazy, Suspense } from 'react';
import type { FlowStage } from '../../data/scene-content';
import { ExplainSteps } from './ExplainPrimitives';
const FlowDiagram=lazy(()=>import('./FlowDiagram'));
export default function TeachingProcess({ step, onStep, stages, label, summary }: {
  step: number; onStep: (step: number) => void; stages: FlowStage[]; label: string; summary: string;
}) {
  return <div className="explain-scene explain-process-scene"><div className="explain-frame explain-process-frame"><span className="explain-process-label">{label}</span><Suspense fallback={<div className="flow-loading">Loading diagram…</div>}><FlowDiagram stages={stages} step={step} onStep={onStep}/></Suspense><div className="explain-process-summary" key={step} data-reveal><strong>{summary}</strong></div></div><ExplainSteps labels={stages.map(stage => stage.title)} step={step} onStep={onStep}/></div>;
}
