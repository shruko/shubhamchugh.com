import { lazy, Suspense, useEffect, useState } from 'react';
import { Globe, Search, ScanLine, Database, ListOrdered, Check, LockKeyhole, ExternalLink, Sparkles, BookOpen, MousePointer2, FileText, Code2, ChartNoAxesColumnIncreasing, PanelTop, Copy, CircleHelp, Link2, Target } from 'lucide-react';
import { Button } from '../ui/button';
import { TabsContent } from '../ui/tabs';
import { StepReveal } from './AnimatedScene';
import { concepts, type LessonScene, type SceneKind } from '../../data/lessons';
import type { ExerciseFieldKey, FlowStage, IntentCase, LessonExercise } from '../../data/scene-content';
import { teachingSearchStages } from '../../data/teaching';
import WebsiteJourney from './WebsiteJourney';
import ActionPlanStory from './ActionPlanStory';
import { ComparisonView, SearchResultMockup } from './SearchVisuals';
import TeachingComparison from './TeachingComparison';
import TeachingConcepts from './TeachingConcepts';
import TeachingIntent, { intentIcons } from './TeachingIntent';
import TeachingProcess from './TeachingProcess';
const FlowDiagram = lazy(() => import('./FlowDiagram'));
export interface SceneProps { scene: LessonScene; storageScope: string; step: number; onStep: (step: number) => void; resetKey: number; mode: 'teach' | 'practice' }
const visibilityStages = [
  { title: 'Website published', icon: Globe, short: 'Publicly accessible', detail: 'You publish a useful page. A visitor with the URL can open it, but search engines may not know it exists yet.', warning: 'Publishing does not guarantee discovery.' },
  { title: 'URL discovered', icon: Search, short: 'The URL becomes known', detail: 'Google may find a URL through a link from a known page or a submitted sitemap.', warning: 'Discovery does not guarantee crawling.' },
  { title: 'Page crawled', icon: ScanLine, short: 'Accessible content fetched', detail: 'Googlebot may visit the page and render accessible content to see what is there.', warning: 'Crawling does not guarantee indexing.' },
  { title: 'Potentially indexed', icon: Database, short: 'Content processed', detail: 'Google processes the page, considers duplicates and may store information about it in its index.', warning: 'Indexing does not guarantee ranking.' },
  { title: 'Considered for search', icon: ListOrdered, short: 'A query meets a page', detail: 'For a relevant query, search systems may consider the indexed page alongside other results.', warning: 'Visibility varies by query and context.' },
];
export function InteractiveFlow({ step, onStep, mode }: SceneProps) {
  const active = visibilityStages[step];
  if (mode === 'teach') return <WebsiteJourney step={step} onStep={onStep} stages={visibilityStages}/>;
  return <div className="visibility-scene"><div className="diagram-caption"><span><span className="tiny-dot"/>A PAGE’S POSSIBLE JOURNEY</span><span className="simulation-label">CONCEPTUAL SIMULATION</span></div><div className="journey-nodes">{visibilityStages.map((stage, i) => {const Icon = stage.icon; return <div className="journey-cell" key={stage.title}><button data-reveal={i === step ? true : undefined} className={`journey-node ${i === step ? 'current' : ''} ${i < step ? 'visited' : ''}`} onClick={() => onStep(i)} aria-pressed={i === step}><span className="node-step">{i < step ? <Check size={16}/> : `0${i + 1}`}</span><span className="journey-icon"><Icon size={32}/></span><strong>{stage.title}</strong><span>{stage.short}</span></button>{i < 4 && <svg className={`journey-connector ${i < step ? 'visited' : ''}`} viewBox="0 0 80 20" aria-hidden="true"><path d="M0 10H77M70 3l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeDasharray={i < step ? undefined : '4 4'}/></svg>}</div>;})}</div><StepReveal key={step} className="stage-explanation"><div><span className="eyebrow">STEP {step + 1} · {active.title.toUpperCase()}</span><h3>{active.detail}</h3></div><p><CircleHelp size={20}/>{active.warning}</p></StepReveal><div className="equation" data-reveal><span>Website live</span><b>≠</b><span>Search visibility</span></div></div>;
}
export function SearchResultsSimulator({ step, onStep, mode, resetKey }: SceneProps) {
  if (mode === 'teach') return <TeachingComparison variant="organic-paid" step={step} onStep={onStep} resetKey={resetKey}/>;
  return <ComparisonView value={String(step)} options={['Organic search', 'Paid search']} onChange={v => onStep(Number(v))}>{[0,1].map(index => <TabsContent key={index} value={String(index)}><div className="comparison-grid"><div className="search-simulator"><div className="simulator-heading"><span><Search size={18}/> SEARCH EXPLORER</span><span className="simulation-label">ILLUSTRATIVE RESULTS</span></div><div className="query-box"><Search size={21}/><span>Instagram comment automation</span></div><SearchResultMockup sponsored={index === 1} url="example.com / instagram-replies" title={index === 0 ? 'A practical guide to Instagram comment replies' : 'Explore an Instagram reply automation tool'} description={index === 0 ? 'Learn the requirements, setup process and limitations with a clear, useful walkthrough.' : 'An advertiser’s example message. Campaign settings, bids and auction systems influence ad placement.'}/><SearchResultMockup sponsored={index === 1} url="example.org / automation" title={index === 0 ? 'How comment-to-DM automation works' : 'Find a comment-to-DM solution'} description="A fictional listing to illustrate this search format. This is not a live search result."/></div><div className="comparison-explanation" data-reveal><span className="outline-icon">{index === 0 ? <BookOpen size={25}/> : <MousePointer2 size={25}/>}</span><h3>{index === 0 ? 'Useful pages, considered by search systems.' : 'Advertising, with a clear label.'}</h3><ul className="check-list">{(index === 0 ? ['No payment for organic listing placement', 'Visibility influenced by search systems', 'Relevant, helpful content matters', 'No ranking guarantee'] : ['Labeled as sponsored advertising', 'Bids and campaign settings matter', 'Placement uses advertising mechanisms', 'Billing depends on the ad product']).map(text => <li key={text}><Check size={18}/>{text}</li>)}</ul><div className="small-callout">{index === 0 ? 'SEO helps search engines and people understand your pages.' : 'Paying for ads does not buy higher organic rankings.'}</div></div></div></TabsContent>)}</ComparisonView>;
}
const searchStages: FlowStage[] = [
  { title: 'Discovery', subtitle: 'A URL becomes known', detail: 'First, the URL becomes known.', body: 'A useful page is linked from another page, or its URL appears in a sitemap.', takeaway: 'Discovery does not guarantee a crawl.', icon: 'search' },
  { title: 'Crawling', subtitle: 'Accessible content is fetched', detail: 'Then, Googlebot may visit.', body: 'The crawler fetches and renders accessible content. Server errors or access restrictions can get in the way.', takeaway: 'A crawl does not guarantee indexing.', icon: 'scan' },
  { title: 'Indexing', subtitle: 'Content is processed', detail: 'The content is processed.', body: 'Google tries to understand the page and select a canonical version. Information may be stored in the index.', takeaway: 'An indexed page is not guaranteed to appear.', icon: 'database' },
  { title: 'Serving', subtitle: 'Results fit a query', detail: 'A person asks a question.', body: 'Search systems consider relevant indexed content. Results vary by query, context and many signals.', takeaway: 'There is no single permanent ranking for a page.', icon: 'results' },
];
export function SearchProcess({ scene, step, onStep, mode }: SceneProps) {
  const stages = scene.flowStages ?? searchStages;
  const item = stages[step];
  const label = scene.flowStages ? 'EXAMPLE RESEARCH WORKFLOW' : 'SIMPLIFIED PROCESS';
  if (mode === 'teach') {
    const summary = scene.flowStages ? item.takeaway : teachingSearchStages[step].caveat;
    return <TeachingProcess stages={stages} step={step} onStep={onStep} label={label} summary={summary}/>;
  }
  return <div className="flow-scene">
    <div className="diagram-caption"><span>EXPLORE EACH STAGE</span><span className="simulation-label">{label}</span></div>
    <Suspense fallback={<div className="flow-loading">Loading interactive diagram…</div>}><FlowDiagram stages={stages} step={step} onStep={onStep}/></Suspense>
    <div className="flow-detail" data-reveal key={step}><span className="big-step">0{step + 1}</span><div><h3>{item.detail}</h3><p>{item.body}</p></div><div className="flow-caveat"><CircleHelp size={21}/><span>{item.takeaway}</span></div></div>
    {!scene.flowStages && <p className="diagram-footnote">Discovery is separated for learning. Google describes crawling, indexing and serving as its three main stages.</p>}
  </div>;
}
export function SearchComparison({ step, onStep, resetKey, mode }: SceneProps) {
  const [highlight, setHighlight] = useState(false);
  useEffect(() => setHighlight(false), [resetKey, step]);
  if (mode === 'teach') return <TeachingComparison variant="traditional-ai" step={step} onStep={onStep} resetKey={resetKey}/>;
  return <ComparisonView value={String(step)} options={['Traditional search', 'AI search']} onChange={v => onStep(Number(v))}>{[0,1].map(index => <TabsContent key={index} value={String(index)}><div className="comparison-grid ai-grid"><div className="search-simulator"><div className="simulator-heading"><span>{index === 0 ? <Search size={18}/> : <Sparkles size={18}/>} SEARCH EXPLORER</span><span className="simulation-label">ILLUSTRATIVE ONLY</span></div><div className="query-box"><Search size={20}/><span>How to automate Instagram comment replies</span></div>{index === 0 ? <><SearchResultMockup url="example.com / guide" title="Automating Instagram comment replies: a guide" description="Understand eligible accounts, connect a tool, choose a trigger and test your reply."/><SearchResultMockup url="example.org / tutorial" title="A beginner’s guide to comment-to-DM workflows" description="A fictional example of a helpful webpage listing, with a title and short description."/></> : <div className="ai-answer" data-reveal><span className="ai-answer-label"><Sparkles size={18}/>Example AI-generated answer</span><p>You can use an automation tool to reply when someone comments. A typical setup involves:</p><ol><li>Checking account and platform requirements.</li><li>Connecting a supported automation tool.</li><li>Choosing a comment trigger and reply.</li><li>Testing the workflow and respecting messaging rules.</li></ol><div className={`source-chips ${highlight ? 'highlighted' : ''}`}><span><Link2 size={15}/>Example guide</span><span><Link2 size={15}/>Example tutorial</span></div><small>Fictional source references, shown to explain the format.</small></div>}</div><div className="comparison-explanation" data-reveal><span className="outline-icon">{index === 0 ? <ListOrdered size={25}/> : <Sparkles size={25}/>}</span><h3>{index === 0 ? 'Explore pages and choose where to go.' : 'Explore a synthesized starting point.'}</h3><p>{index === 0 ? 'Webpage listings help people compare sources, open pages and explore the answers themselves.' : 'An AI answer may bring information together and show supporting links. The response and sources can vary.'}</p>{index === 1 && <Button variant="outline" onClick={() => setHighlight(!highlight)} aria-pressed={highlight}><Link2 size={17}/>{highlight ? 'Remove source highlight' : 'Highlight example sources'}</Button>}<div className="small-callout">{index === 0 ? 'Titles and descriptions here are fictional. This is not a Google result page.' : 'AI answers do not always include citations. Inclusion is never guaranteed.'}</div></div></div></TabsContent>)}</ComparisonView>;
}
const fundamentalsCases: IntentCase[] = [
  { name: 'WinkSend', domain: 'winksend.com', url: 'https://www.winksend.com', type: 'SAAS WEBSITE SEO', icon: 'message', query: 'How to automatically send Instagram DMs from comments', intent: 'Learn how to send a useful private reply when someone comments.', page: 'A step-by-step guide + a clear product explanation', benefit: 'Understand setup, requirements and what the tool can do.', goal: 'Help the right visitor understand and try a relevant workflow.', measure: 'Relevant query impressions and clicks; qualified sign-ups and completed setups.', caveat: 'Keyword rankings are still developing. No ranking or traffic achievements are claimed.', teach: { type: 'SAAS', query: 'Automate Instagram replies', need: 'Learn the setup', page: 'Guide + product page', status: 'Rankings still developing' } },
  { name: 'TechnoFizi', domain: 'technofizi.net', url: 'https://technofizi.net', type: 'INFORMATIONAL BLOG SEO', icon: 'book', query: 'How to troubleshoot a slow laptop', intent: 'Find a practical explanation and safe troubleshooting steps.', page: 'A focused how-to article with original examples', benefit: 'Understand possible causes and try suitable next steps.', goal: 'Answer the question clearly and help readers explore related guidance.', measure: 'Relevant search queries and clicks; reader engagement and useful next actions.', caveat: 'Conceptual article idea only. Not a verified published page or performance claim.', teach: { type: 'BLOG', query: 'Fix a slow laptop', need: 'Solve a problem', page: 'How-to article', status: 'Conceptual article example' } },
];
export function SearchIntentExplorer({ scene, step, onStep, mode }: SceneProps) {
  const examples = scene.intentCases ?? fundamentalsCases;
  const example = examples[step];
  const Icon = intentIcons[example.icon];
  if (mode === 'teach') return <TeachingIntent step={step} onStep={onStep} cases={examples} labels={scene.steps}/>;
  return <div className="intent-scene"><div className="website-switcher">{examples.map((item, index) => { const CaseIcon = intentIcons[item.icon]; return <button key={item.name} onClick={() => onStep(index)} className={`website-option ${step === index ? 'selected' : ''}`} aria-pressed={step === index}><CaseIcon size={24}/><span><strong>{item.name}</strong><small>{item.type}</small></span><span className="radio-marker">{step === index && <Check size={13}/>}</span></button>; })}</div><div className="intent-content" data-reveal key={step}><div className="intent-query"><span className="eyebrow"><Search size={16}/> START WITH A QUESTION</span><blockquote>“{example.query}”</blockquote><span className="simulation-label">CONCEPTUAL SEARCH QUERY</span></div><div className="intent-details">{[['User intent',example.intent],['Suitable page',example.page],['User benefit',example.benefit],['Website goal',example.goal]].map(([label,value]) => <div key={label}><span>{label}</span><p>{value}</p></div>)}</div><div className="intent-measure"><ChartNoAxesColumnIncreasing size={21}/><p><strong>What to measure</strong>{example.measure}</p></div><div className="website-context"><a href={example.url} target="_blank" rel="noreferrer"><Icon size={18}/>{example.domain}<ExternalLink size={14}/></a><span>{example.caveat}</span></div></div></div>;
}
const conceptIcons = [Search, FileText, PanelTop, Code2, ChartNoAxesColumnIncreasing];
export function ConceptCard({ title, index, active, onClick }: { title: string; index: number; active: boolean; onClick: () => void }) {
  const Icon = conceptIcons[index];
  return <button className={`concept-card ${active ? 'selected' : ''}`} onClick={onClick} aria-pressed={active}><Icon size={27}/><span>{title}</span><span className="concept-number">0{index + 1}</span></button>;
}
export function ConceptExplorer({ step, onStep, mode, resetKey }: SceneProps) {
  const concept = concepts[step]; const Icon = conceptIcons[step];
  if (mode === 'teach') return <TeachingConcepts step={step} onStep={onStep} resetKey={resetKey}/>;
  return <div className="concept-explorer"><div className="concept-rail">{concepts.map((item,i) => <ConceptCard key={item.title} title={item.title} index={i} active={i === step} onClick={() => onStep(i)}/>)}</div><div className="concept-detail" key={step}><StepReveal className="concept-intro"><span className="outline-icon"><Icon size={28}/></span><div><span className="eyebrow">FOUNDATION 0{step + 1}</span><h3>{concept.title}</h3></div><p>{concept.explanation}</p></StepReveal><div className="concept-examples"><StepReveal><span className="detail-label"><Check size={17}/> IN PRACTICE</span><p>{concept.example}</p></StepReveal><StepReveal><span className="detail-label"><CircleHelp size={17}/> BEGINNER MISTAKE</span><p>{concept.mistake}</p></StepReveal></div><StepReveal className="first-action"><Target size={23}/><div><span className="detail-label">YOUR FIRST ACTION</span><p>{concept.action}</p></div></StepReveal></div><p className="diagram-footnote">A practical learning framework. Not Google’s official list of ranking factors.</p></div>;
}
const fundamentalsExercise: LessonExercise = {
  storageKey: 'seo-studio-plan-v1',
  title: 'Your SEO action plan',
  summaryTitle: 'My first SEO action plan',
  fields: [
    { key: 'page', shortLabel: 'Page', label: 'Which page will you work on?', placeholder: 'e.g. mywebsite.com/instagram-automation', hint: 'Choose one existing page or a page you plan to create.' },
    { key: 'visitor', shortLabel: 'Visitor', label: 'Who is the target visitor?', placeholder: 'e.g. A creator who gets repeated questions in comments', hint: 'Describe a person and their situation, rather than “everyone”.' },
    { key: 'query', shortLabel: 'Search query', label: 'What might they search for?', placeholder: 'e.g. How to send a link automatically from Instagram comments', hint: 'Use their natural language. This is an idea to research, not verified search demand.' },
    { key: 'need', shortLabel: 'Visitor’s goal', label: 'What do they want to achieve?', placeholder: 'e.g. Understand the setup and whether their account is eligible', hint: 'Think about the answer or action they would find useful.' },
    { key: 'improvement', shortLabel: 'Improvement', label: 'What is one useful improvement?', placeholder: 'e.g. Add a tested setup walkthrough with screenshots', hint: 'Choose something specific, achievable and helpful.' },
  ],
  example: {
    page: ['Instagram', 'reply guide'],
    visitor: 'A creator',
    situation: 'Repeated questions',
    queries: ['Automate Instagram replies?'],
    needs: ['Setup', 'Requirements', 'Limits'],
    improvement: ['Tested', 'walkthrough'],
  },
};
const fundamentalsExampleLabels = ['Page', 'Visitor', 'Query', 'Need', 'Improve'];

type Answers = Record<ExerciseFieldKey, string>;
const emptyAnswers: Answers = { page: '', visitor: '', query: '', need: '', improvement: '' };
const unavailable = 'Storage unavailable · Copy your plan before leaving';

export function PracticeExercise({ scene, storageScope, step, onStep, resetKey, mode }: SceneProps) {
  const exercise = scene.exercise ?? fundamentalsExercise;
  const labels = scene.exercise ? scene.steps : fundamentalsExampleLabels;
  const storageKey = `seo-course:${storageScope}:${exercise.storageKey}`;
  return mode === 'teach'
    ? <ActionPlanStory step={step} onStep={onStep} example={exercise.example} labels={labels}/>
    : <StudentPracticeExercise key={storageKey} storageKey={storageKey} step={step} onStep={onStep} resetKey={resetKey} exercise={exercise}/>;
}

function StudentPracticeExercise({ step, onStep, resetKey, exercise, storageKey }: Pick<SceneProps, 'step' | 'onStep' | 'resetKey'> & { exercise: LessonExercise; storageKey: string }) {
  const { fields, title } = exercise;
  const [answers, setAnswers] = useState<Answers>(emptyAnswers);
  const [storage, setStorage] = useState('Saved only in this browser');
  const [copyStatus, setCopyStatus] = useState('Copy summary');
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '{}') ?? {};
      setAnswers(Object.fromEntries(fields.map(({ key }) => [key, typeof saved[key] === 'string' ? saved[key].slice(0, 2000) : ''])) as Answers);
    } catch {
      setStorage(unavailable);
    }
  }, [storageKey, fields]);
  useEffect(() => { setFallback(false); setCopyStatus('Copy summary'); }, [resetKey, answers]);

  function save(next: Answers) {
    setAnswers(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setStorage('Saved only in this browser');
    } catch {
      setStorage(unavailable);
    }
  }

  const summaryTitle = (exercise.summaryTitle ?? title).toUpperCase();
  const summary = [summaryTitle, ...fields.map(({ key, label }) => label + '\n' + (answers[key] || '(not completed)')), 'Educational guidance only. No predicted rankings.'].join('\n\n');
  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus('Summary copied');
    } catch {
      setFallback(true);
      setCopyStatus('Select and copy below');
    }
  }

  const field = fields[step];
  const complete = fields.filter(item => answers[item.key].trim()).length;
  return <div className="practice-exercise">
    <div className="exercise-form">
      <div className="exercise-progress"><span className="eyebrow">{title.toUpperCase()}</span><span>{complete}/{fields.length} completed</span></div>
      <div className="exercise-step-tabs" aria-label={title + ' fields'}>{fields.map((item, index) =>
        <button key={item.key} onClick={() => onStep(index)} className={step === index ? 'selected' : ''} aria-label={item.label} aria-pressed={step === index}>
          {answers[item.key].trim() ? <Check size={17}/> : index + 1}
        </button>
      )}</div>
      <div key={step} data-reveal>
        <label htmlFor={`exercise-${field.key}`}>{field.label}</label>
        <p className="field-hint" id="exercise-hint">{field.hint}</p>
        <textarea id={`exercise-${field.key}`} aria-describedby="exercise-hint" maxLength={2000} value={answers[field.key]} placeholder={field.placeholder} onChange={event => save({ ...answers, [field.key]: event.target.value })} rows={3}/>
      </div>
      <div className="exercise-form-bottom"><span><LockKeyhole size={15}/>{storage}</span>{step < fields.length - 1 && <Button variant="outline" size="sm" onClick={() => onStep(step + 1)}>Next question</Button>}</div>
    </div>
    <div className="plan-preview">
      <span className="eyebrow"><FileText size={17}/> THE PLAN YOU’RE BUILDING</span>
      <dl>{fields.map((item, index) => <div key={item.key} className={index === step ? 'active' : ''}><dt>{item.shortLabel}</dt><dd>{answers[item.key] || 'Your answer will appear here'}</dd></div>)}</dl>
      <div className="plan-actions">
        <Button onClick={copy} disabled={complete === 0}><Copy size={17}/>{copyStatus}</Button>
        <Button variant="ghost" size="sm" onClick={() => { save(emptyAnswers); onStep(0); }}>Clear answers</Button>
      </div>
      <p className="guidance-label">Educational guidance. No predicted Google rankings.</p>
      {fallback && <label className="copy-fallback">Copy your summary<textarea readOnly value={summary} onFocus={event => event.target.select()} rows={5}/></label>}
    </div>
  </div>;
}
export const sceneComponents: Record<SceneKind, React.ComponentType<SceneProps>> = {
  visibility: InteractiveFlow, organic: SearchResultsSimulator, flow: SearchProcess, ai: SearchComparison, intent: SearchIntentExplorer, concepts: ConceptExplorer, exercise: PracticeExercise,
};
