import { EyeOff, Globe, ListOrdered, type LucideIcon } from 'lucide-react';
import { ExplainConnector, ExplainOrb, ExplainPaper, ExplainSteps } from './ExplainPrimitives';

export interface JourneyStage { title:string;icon:LucideIcon;short:string;detail:string;warning:string }
export default function WebsiteJourney({step,onStep,stages}:{step:number;onStep:(step:number)=>void;stages:JourneyStage[]}) {
  const current=stages[step];
  return <div className="explain-scene"><div className="explain-frame explain-website-story">
    <ExplainPaper label="YOUR WEBSITE"><Globe size={35}/><h3>A useful<br/>page.</h3><span className="explain-faux-lines"><i/><i/><i/></span><span className="explain-paper-stamp">Live</span></ExplainPaper>
    <ExplainConnector active={step>0}/>
    <div className="explain-current-stage" key={step} data-reveal><ExplainOrb icon={current.icon} active>{['Published','Discovered','Crawled','Possibly indexed','Relevant query'][step]}</ExplainOrb></div>
    <ExplainConnector active={step===4}/>
    <div className="explain-search-outcome" key={step===4?'possible':'unconfirmed'} data-reveal>{step===4 ? <ExplainPaper label="ILLUSTRATIVE RESULT"><ListOrdered size={33}/><h3>May<br/>appear.</h3><span className="explain-paper-domain">For a relevant search</span></ExplainPaper> : <ExplainOrb icon={EyeOff}>Not automatic.</ExplainOrb>}</div>
  </div><ExplainSteps labels={['Publish','Discover','Crawl','Possibly index','Could appear']} step={step} onStep={onStep}/></div>;
}
