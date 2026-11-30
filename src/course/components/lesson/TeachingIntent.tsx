import { BookOpen, FileText, MessageCircle, Search } from 'lucide-react';
import type { IntentCase } from '../../data/scene-content';
import { ExplainConnector, ExplainPaper, ExplainSteps } from './ExplainPrimitives';
export const intentIcons = { message: MessageCircle, book: BookOpen };

export default function TeachingIntent({ step, onStep, cases, labels }: {
  step: number; onStep: (step: number) => void; cases: IntentCase[]; labels: string[];
}) {
  return <div className="explain-scene explain-owner-examples">
    <div className="explain-frame explain-owner-paths">
      {cases.map(({ name, domain, icon, teach }, index) => {
        const Icon = intentIcons[icon];
        const active = step === index;
        return <section key={name} className={`explain-owner-path ${active ? 'is-active' : ''}`}>
          <button className="explain-owner-name" onClick={() => onStep(index)} aria-pressed={active}><Icon/><strong>{name}</strong><span>{teach.type}</span></button>
          <div className="explain-owner-query"><Search size={25}/><strong>{teach.query}</strong></div>
          <ExplainConnector active={active}/>
          <div className="explain-owner-intent"><strong>{teach.need}</strong></div>
          <ExplainConnector active={active}/>
          <ExplainPaper label="SUITABLE PAGE" className="explain-owner-page"><FileText size={31}/><h3>{teach.page}</h3></ExplainPaper>
          <span className="explain-owner-status">{domain} · {teach.status}</span>
        </section>;
      })}
    </div>
    <ExplainSteps labels={labels} step={step} onStep={onStep}/>
  </div>;
}
