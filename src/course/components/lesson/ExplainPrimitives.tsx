import type { ReactNode } from 'react';
import { Check, type LucideIcon } from 'lucide-react';

export function ExplainConnector({ active = true, vertical = false }: { active?: boolean; vertical?: boolean }) {
  return <svg className={`explain-connector ${active ? 'is-active' : ''} ${vertical ? 'is-vertical' : ''}`} viewBox="0 0 100 32" aria-hidden="true"><path className="explain-connector-track" d="M2 16H95"/><path data-draw={active ? true : undefined} className="explain-connector-draw" d="M2 16H95" pathLength={1}/><path className="explain-connector-head" d="m85 6 10 10-10 10"/></svg>;
}

export function ExplainOrb({ icon: Icon, active = false, children, className = '' }: { icon: LucideIcon; active?: boolean; children?: ReactNode; className?: string }) {
  return <div className={`explain-orb-group ${active ? 'is-active' : ''} ${className}`}><span className="explain-orb"><Icon strokeWidth={1.5}/></span>{children && <strong>{children}</strong>}</div>;
}

export function ExplainPaper({ children, label = 'EXAMPLE PAGE', className = '' }: { children: ReactNode; label?: string; className?: string }) {
  return <div className={`explain-paper ${className}`}><span className="explain-paper-label">{label}</span>{children}</div>;
}

export function ExplainSteps({ labels, step, onStep }: { labels: string[]; step: number; onStep: (step: number) => void }) {
  return <nav className="explain-steps" aria-label="Explanation steps">{labels.map((label,index) => <button key={label} onClick={() => onStep(index)} aria-current={index === step ? 'step' : undefined} className={`${index === step ? 'is-current' : ''} ${index < step ? 'is-complete' : ''}`}><span>{index < step ? <Check size={13}/> : index + 1}</span>{label}</button>)}</nav>;
}

export function ExplainQuery({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`explain-query ${className}`}>{children}</div>;
}
