import { Image, Search, Target, UserRound } from 'lucide-react';
import type { LessonExercise } from '../../data/scene-content';
import { ExplainPaper, ExplainSteps } from './ExplainPrimitives';

export default function ActionPlanStory({ step, onStep, example, labels }: {
  step: number; onStep: (step: number) => void; example: LessonExercise['example']; labels: string[];
}) {
  return <div className="explain-scene"><div className="explain-frame explain-plan-map">
    <svg className="explain-plan-connections" viewBox="0 0 1000 440" aria-hidden="true">{step>=1&&<path data-draw d="M220 240H370" pathLength={1}/>} {step>=2&&<path data-draw d="M270 100H500V135" pathLength={1}/>} {step>=3&&<path data-draw d="M630 240H760" pathLength={1}/>}</svg>
    <ExplainPaper label="EXAMPLE PAGE" className={`explain-plan-page ${step===4?'is-improved':''}`}><h3>{example.page[0]}<br/>{example.page[1]}</h3>{step===4?<div className="explain-plan-upgrade" data-reveal><Image size={42}/><span>{example.improvement[0]}<br/>{example.improvement[1]}</span></div>:<span className="explain-faux-lines"><i/><i/><i/></span>}</ExplainPaper>
    {step>=1&&<div className={`explain-plan-person ${step===1?'is-active':''}`} data-reveal><span className="explain-person"><UserRound/></span><strong>{example.visitor}</strong><span>{example.situation}</span></div>}
    {step>=2&&<div className={`explain-plan-query ${step===2?'is-active':''}`} data-reveal>
      <Search size={24}/>
      <div>{example.queries.map(query => <strong key={query}>“{query}”</strong>)}</div>
      <span>{example.queries.length > 1 ? 'Example queries' : 'Possible query'}</span>
    </div>}
    {step>=3&&<div className={`explain-plan-need ${step===3?'is-active':''}`} data-reveal><Target size={48}/><strong>What they need</strong>{example.needs.map(need => <span key={need}>{need}</span>)}</div>}
  </div><ExplainSteps labels={labels} step={step} onStep={onStep}/></div>;
}
