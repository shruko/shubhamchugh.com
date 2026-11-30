import { useState } from 'react';
import { BookOpen, Check, Code2, FileText, Image, Lightbulb, Link2, MousePointer2, Search, ShieldCheck, ShoppingCart, SlidersHorizontal, UserRound, Wrench, X } from 'lucide-react';
import { ExplainConnector, ExplainOrb, ExplainPaper, ExplainSteps } from './ExplainPrimitives';

function IntentDrawing() {
  const [selected,setSelected] = useState(0);
  const items = [{ query:'How to…', need:'Learn', icon:BookOpen },{ query:'Best…', need:'Compare', icon:SlidersHorizontal },{ query:'Buy…', need:'Purchase', icon:ShoppingCart }];
  return <div className="explain-intent-lesson"><div className="explain-lesson-side"><ExplainOrb icon={UserRound} active>One searcher</ExplainOrb></div><div className="explain-intent-pairs">{items.map((item,index) => <button key={item.need} className={`explain-intent-pair ${selected === index ? 'is-active' : ''}`} onClick={() => setSelected(index)} aria-pressed={selected === index}><span className="explain-query-word">{item.query}</span><ExplainConnector active={selected === index}/><span className="explain-need"><item.icon size={35}/>{item.need}</span></button>)}</div><span className="explain-drawing-caption">Example patterns, not fixed rules.</span></div>;
}

function ContentDrawing() {
  return <div className="explain-content-lesson"><div className="explain-unhelpful"><FileText size={66} strokeWidth={1.3}/><span className="explain-faux-lines"><i/><i/><i/><i/><i/></span><strong>Just more words?</strong><X size={28}/></div><ExplainConnector/><ExplainPaper label="A USEFUL ANSWER" className="explain-proof-paper"><h3>Show how.</h3><div className="explain-proof-steps" data-reveal><span><Check/>Tested steps</span><span><Check/>Clear requirements</span></div><div className="explain-proof-image" data-reveal><Image size={43}/><strong>Original screenshots</strong></div></ExplainPaper></div>;
}

function OnPageDrawing() {
  const [selected,setSelected] = useState(0);
  return <div className="explain-onpage-lesson"><div className="explain-annotation-side"><button onClick={() => setSelected(0)} className={selected === 0 ? 'is-active' : ''} aria-pressed={selected === 0}>Descriptive title<span/></button><button onClick={() => setSelected(1)} className={selected === 1 ? 'is-active' : ''} aria-pressed={selected === 1}>Clear heading<span/></button></div><ExplainPaper label="EXAMPLE PAGE" className="explain-onpage-paper"><div className={`explain-page-title ${selected === 0 ? 'is-active' : ''}`}>Instagram reply setup</div><h3 className={selected === 1 ? 'is-active' : ''}>Set up<br/>comment replies.</h3><span className="explain-faux-lines"><i/><i/></span><button onClick={() => setSelected(2)} className={`explain-page-link ${selected === 2 ? 'is-active' : ''}`}><Link2 size={21}/>Account requirements</button></ExplainPaper><button className={`explain-link-annotation ${selected === 2 ? 'is-active' : ''}`} onClick={() => setSelected(2)} aria-pressed={selected === 2}><span/>Useful internal link</button></div>;
}

function AccessDrawing() {
  const [accessible,setAccessible] = useState(true);
  return <div className="explain-access-lesson"><ExplainOrb icon={Search}>Search crawler</ExplainOrb><div className={`explain-access-path ${accessible ? 'is-open' : ''}`}><ExplainConnector active={accessible}/><button className="explain-access-gate" onClick={() => setAccessible(value => !value)} aria-pressed={accessible} aria-label="Toggle example page accessibility">{accessible ? <ShieldCheck/> : <X/>}<strong>{accessible ? 'Accessible' : 'Blocked'}</strong></button><ExplainConnector active={accessible}/></div><ExplainPaper label="YOUR PAGE" className={accessible ? '' : 'explain-muted-paper'}><Code2 size={56}/><h3>Useful<br/>content.</h3><span className="explain-faux-lines"><i/><i/></span></ExplainPaper><span className="explain-drawing-caption">{accessible ? 'Illustrative: access matters.' : 'Illustrative: crawling can be blocked.'}</span></div>;
}

function MeasurementDrawing() {
  const [selected,setSelected] = useState(0);
  const items=[{name:'Queries',icon:Search},{name:'Clicks',icon:MousePointer2},{name:'Useful actions',icon:Check}];
  return <div className="explain-measurement-lesson"><div className="explain-evidence">{items.map((item,index) => <button key={item.name} onClick={() => setSelected(index)} className={selected === index ? 'is-active' : ''} aria-pressed={selected === index}><item.icon/>{item.name}</button>)}</div><ExplainConnector/><ExplainOrb icon={Lightbulb} active>Learn</ExplainOrb><ExplainConnector/><ExplainOrb icon={Wrench}>Improve</ExplainOrb><span className="explain-drawing-caption">Use real evidence. Review what changes.</span></div>;
}

const drawings = [IntentDrawing,ContentDrawing,OnPageDrawing,AccessDrawing,MeasurementDrawing];
export default function TeachingConcepts({ step,onStep,resetKey }: { step:number;onStep:(step:number)=>void;resetKey:number }) {
  const Drawing=drawings[step];
  return <div className="explain-scene explain-concepts"><div className="explain-frame" data-reveal key={`${step}-${resetKey}`}><Drawing/></div><ExplainSteps labels={['Intent','Content','On-page','Technical','Measurement']} step={step} onStep={onStep}/></div>;
}
