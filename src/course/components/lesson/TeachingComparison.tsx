import { useEffect, useState } from 'react';
import { BookOpen, Link2, Megaphone, Search, Sparkles } from 'lucide-react';
import { ExplainConnector, ExplainPaper, ExplainSteps } from './ExplainPrimitives';

export default function TeachingComparison({variant,step,onStep,resetKey}:{variant:'organic-paid'|'traditional-ai';step:number;onStep:(step:number)=>void;resetKey:number}) {
  const [highlight,setHighlight]=useState(false);
  useEffect(()=>setHighlight(false),[step,resetKey]);
  const organic=variant==='organic-paid';
  return <div className="explain-scene explain-comparison-scene"><div className="explain-comparison-question"><Search size={26}/>{organic?'Instagram comment automation':'How to automate Instagram comment replies'}</div>
    <div className="explain-frame explain-two-lanes">
      <section className={`explain-lane ${step===0?'is-active':''}`}><button className="explain-lane-title" onClick={()=>onStep(0)} aria-pressed={step===0}><BookOpen/>{organic?'Organic':'Webpage links'}</button>
        {organic ? <><p className="explain-lane-context">Helpful, relevant pages</p><ExplainPaper label="ILLUSTRATIVE LISTING" className="explain-result-slip"><span className="explain-paper-domain">example.com / guide</span><h3>Set up Instagram<br/>comment replies</h3></ExplainPaper><strong className="explain-lane-verdict">Placement isn’t bought.</strong><span className="explain-lane-note">No ranking guarantee</span></>
          : <><div className="explain-link-stack" data-reveal>{['Setup guide','Account requirements','Workflow tutorial'].map(label=><span key={label}><Link2 size={23}/>{label}</span>)}</div><strong className="explain-lane-verdict">Choose a source.</strong></>}
      </section>
      <div className="explain-comparison-divider" aria-hidden="true">{organic?'≠':<ExplainConnector active={step===1}/>}</div>
      <section className={`explain-lane ${step===1?'is-active':''}`}><button className="explain-lane-title" onClick={()=>onStep(1)} aria-pressed={step===1}>{organic?<Megaphone/>:<Sparkles/>}{organic?'Paid':'AI answer'}</button>
        {organic ? <><p className="explain-lane-context">Campaign + bids</p><ExplainPaper label="ILLUSTRATIVE AD" className="explain-result-slip"><span className="explain-ad-label">Sponsored</span><h3>Instagram reply<br/>automation tool</h3></ExplainPaper><strong className="explain-lane-verdict">Advertising placement.</strong><span className="explain-lane-note">A separate system</span></>
          : <><ExplainPaper label="ILLUSTRATIVE AI ANSWER" className="explain-ai-paper"><div className="explain-ai-lines"><span>Connect an eligible account.</span><span>Choose a trigger.</span><span>Test the reply.</span></div></ExplainPaper><button className={`explain-source-pair ${highlight?'is-highlighted':''}`} onClick={()=>setHighlight(value=>!value)} aria-pressed={highlight} aria-label="Highlight example AI sources"><span><Link2/>Example guide</span><span><Link2/>Example tutorial</span></button><span className="explain-lane-note">Sources may be included.</span></>}
      </section>
    </div><ExplainSteps labels={organic?['Organic search','Paid advertising']:['Explore links','Explore an answer']} step={step} onStep={onStep}/></div>;
}
