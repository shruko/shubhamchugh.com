import { useCallback, useEffect, useRef, useState } from 'react';
import { ChartNoAxesColumnIncreasing, BookOpen, MonitorPlay, Maximize, Minimize, RotateCcw, RotateCw, Play, Pause, ChevronLeft, ChevronRight, Video, Info, X, Keyboard, CheckCheck, ExternalLink, SlidersHorizontal, EyeOff, Sun, Moon } from 'lucide-react';
import type { LessonConfig } from '../../data/lessons';
import { lessons, sources } from '../../data/lessons';
import { courseYear } from '../../config';
import { coursePath, coursePlayerPath, lessonReadingPath, playerPath } from '../../paths';
import { Button } from '../ui/button';
import ThemeToggle from '../ThemeToggle';
import { usePresentationController } from './PresentationController';
import AnimatedScene from './AnimatedScene';
import { sceneComponents } from './scenes';
import { useRecordingCanvas } from './useRecordingCanvas';

function readLessonLocation() {
  const params = new URLSearchParams(location.search);
  const index = (name: string) => {
    const value = Number(params.get(name));
    return Number.isFinite(value) ? Math.trunc(value) - 1 : 0;
  };
  return {
    mode: params.get('mode') === 'teach' ? 'teach' as const : 'practice' as const,
    scene: index('scene'),
    step: index('step'),
  };
}

function readStudioTheme(): 'dark' | 'light' {
  try {
    return localStorage.getItem('seo-studio-recording-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function LessonPlayer() {
  const [lessonIndex] = useState(() => {
    const slug = new URLSearchParams(location.search).get('lesson');
    return Math.max(0, lessons.findIndex(lesson => lesson.slug === slug));
  });
  return <InteractiveLesson lesson={lessons[lessonIndex]} nextLesson={lessons[lessonIndex + 1]} />;
}

function InteractiveLesson({ lesson, nextLesson }: { lesson: LessonConfig; nextLesson?: LessonConfig }) {
  const courseHref = coursePath + '#lessons';
  const readingHref = lessonReadingPath(lesson.slug);
  const [initial] = useState(readLessonLocation);
  const { state, dispatch } = usePresentationController(lesson, initial);
  const [mode, setMode] = useState(initial.mode);
  const [facecam, setFacecam] = useState(false);
  const [notes, setNotes] = useState(false);
  const [help, setHelp] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [notice, setNotice] = useState('');
  const [finished, setFinished] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(false);
  const [studioTheme, setStudioTheme] = useState(readStudioTheme);
  const playerRef = useRef<HTMLDivElement>(null);
  const recordingViewport = useRef<HTMLDivElement>(null);
  useRecordingCanvas(recordingViewport,mode === 'teach');
  const scene = lesson.scenes[state.scene];
  const teachingTitle = scene.teachStepTitles?.[state.step] ?? scene.teachTitle;
  const teachingHighlight = scene.teachStepTitles ? scene.teachStepHighlights?.[state.step] : scene.teachHighlight;
  const SceneComponent = sceneComponents[scene.kind];
  const totalSteps = lesson.scenes.reduce((sum,item) => sum + item.steps.length, 0);
  const currentStep = lesson.scenes.slice(0,state.scene).reduce((sum,item) => sum + item.steps.length,0) + state.step + 1;
  const last = state.scene === lesson.scenes.length - 1 && state.step === scene.steps.length - 1;
  const first = state.scene === 0 && state.step === 0;
  const onStep = useCallback((value: number) => { dispatch({type:'step',value}); setFinished(false); },[dispatch]);
  const next = useCallback(() => { if (last) setFinished(true); else { dispatch({type:'next'}); setFinished(false); } },[last,dispatch]);
  const previous = useCallback(() => { setFinished(false); dispatch({type:'previous'}); },[dispatch]);
  const reset = useCallback(() => { setFinished(false); dispatch({type:'reset'}); },[dispatch]);
  const replay = useCallback(() => dispatch({type:'replay'}),[dispatch]);
  const toggle = useCallback(() => dispatch({type:'toggle'}),[dispatch]);
  const onComplete = useCallback(() => dispatch({type:'complete'}),[dispatch]);
  function toggleStudioTheme() {
    const value = studioTheme === 'dark' ? 'light' : 'dark';
    setStudioTheme(value);
    try { localStorage.setItem('seo-studio-recording-theme', value); } catch { /* persistence is optional */ }
  }
  useEffect(() => {
    function restore() {
      const { mode, scene, step } = readLessonLocation();
      setMode(mode);
      dispatch({ type: 'restore', scene, step });
      setFinished(false);
    }
    window.addEventListener('popstate',restore);
    return () => window.removeEventListener('popstate',restore);
  },[dispatch]);
  useEffect(() => {
    const url = new URL(location.href);
    url.pathname = coursePlayerPath;
    url.searchParams.set('lesson', lesson.slug);
    url.searchParams.set('mode', mode);
    url.searchParams.set('scene', String(state.scene + 1));
    url.searchParams.set('step', String(state.step + 1));
    history.replaceState({}, '', url);
  }, [lesson.slug, mode, state.scene, state.step]);
  useEffect(() => {
    const update = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange',update);
    return () => document.removeEventListener('fullscreenchange',update);
  },[]);
  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (playerRef.current?.requestFullscreen) await playerRef.current.requestFullscreen();
      else setNotice('Fullscreen is unavailable in this browser. Teach Mode still gives you a clean recording canvas.');
    } catch { setNotice('Fullscreen could not open. Use your browser’s fullscreen command to record Teach Mode.'); }
  },[]);
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target instanceof Element ? event.target as HTMLElement : null;
      if (event.key === 'Escape') {
        if (notes || help || finished) { setNotes(false); setHelp(false); setFinished(false); return; }
        if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
        else setMode('practice');
        return;
      }
      if (event.metaKey || event.ctrlKey || event.altKey || target?.closest('input, textarea, select, [contenteditable="true"], [role="tab"], [role="dialog"]')) return;
      if (event.key === ' ' && target?.closest('button, a')) return;
      if (notes || help || finished) return;
      const handlers: Record<string, () => void> = { ArrowRight: next, ArrowLeft: previous, ' ': toggle, r: replay, R: replay, h: () => setControlsVisible(value => !value), H: () => setControlsVisible(value => !value), f: () => void toggleFullscreen(), F: () => void toggleFullscreen() };
      if (handlers[event.key]) { event.preventDefault(); handlers[event.key](); }
    }
    window.addEventListener('keydown',onKey);
    return () => window.removeEventListener('keydown',onKey);
  },[next,previous,toggle,replay,toggleFullscreen,notes,help,finished]);
  function selectScene(value: number) { setFinished(false); dispatch({type:'scene',value}); }
  return <div ref={playerRef} data-studio-theme={studioTheme} className={`lesson-player ${mode} ${facecam ? 'facecam-enabled' : ''} ${controlsVisible ? 'controls-visible' : 'clean-capture'}`}>
    <header className="lesson-header"><a href={courseHref} className="brand" aria-label="Back to course lessons"><span className="brand-icon"><ChartNoAxesColumnIncreasing size={23}/></span><span>SEO <span className="brand-light">Visual Studio</span></span></a><div className="lesson-header-center"><span className="lesson-number">LESSON {lesson.number}</span><span>{lesson.shortTitle}</span></div><div className="lesson-header-actions"><div className="mode-switch" aria-label="Lesson mode"><Button variant="ghost" size="sm" aria-pressed={mode === 'teach'} onClick={() => setMode('teach')}><MonitorPlay size={16}/>Teach<span className="desktop-only"> Mode</span></Button><Button variant="ghost" size="sm" aria-pressed={mode === 'practice'} onClick={() => setMode('practice')}><BookOpen size={16}/>Practice<span className="desktop-only"> Mode</span></Button></div><ThemeToggle/></div></header>
    <div className="lesson-layout" ref={recordingViewport}>{mode === 'practice' && <aside className="lesson-sidebar"><a className="back-course" href={courseHref}><ChevronLeft size={16}/>The course</a><span className="eyebrow">LESSON {lesson.number}</span><h2>{lesson.shortTitle}</h2><p>{lesson.objective}</p><a className="text-link read-lesson-link" href={readingHref}>Read the lesson</a><nav aria-label="Lesson scenes">{lesson.scenes.map((item,index) => <button key={item.id} onClick={() => selectScene(index)} className={state.scene === index ? 'selected' : ''} aria-current={state.scene === index ? 'step' : undefined}><span>{String(index + 1).padStart(2,'0')}</span><span>{item.menuTitle}</span>{state.scene > index && <CheckCheck size={15}/>}</button>)}</nav><div className="sidebar-note"><MouseKeyboard/><span>Explore freely.<br/>You control the pace.</span></div></aside>}
      <main id="main" className="lesson-main"><div className="scene-navigation"><div className="scene-meta"><span className="eyebrow">SCENE {String(state.scene + 1).padStart(2,'0')} <span className="muted">/ {String(lesson.scenes.length).padStart(2,'0')}</span></span><span className="meta-divider"/><span>{scene.eyebrow}</span></div>{mode === 'teach' ? <div className="scene-dot-nav" aria-label="Jump to a scene">{lesson.scenes.map((item,index) => <button key={item.id} className={`${index === state.scene ? 'current' : ''} ${index < state.scene ? 'visited' : ''}`} onClick={() => selectScene(index)} aria-label={`Scene ${index+1}: ${item.eyebrow}`} aria-current={index === state.scene ? 'step' : undefined}><span/></button>)}</div> : <label className="scene-picker"><span className="sr-only">Jump to a scene</span><select value={state.scene} onChange={event => selectScene(Number(event.target.value))}>{lesson.scenes.map((item, index) => <option key={item.id} value={index}>{item.menuTitle}</option>)}</select></label>}</div>
        <div className="scene-heading" key={scene.id}><h1>{mode === 'teach' ? <TeachingTitle text={teachingTitle} highlight={teachingHighlight}/> : scene.title.split('\n').map((line,index) => <span key={index}>{index > 0 ? ' ' : ''}{line}</span>)}</h1>{mode === 'practice' && <p>{scene.description}</p>}</div>
        <section className="scene-container" data-scene={scene.kind} aria-label={`${scene.eyebrow}: interactive explanation`}><AnimatedScene animationKey={`${state.scene}-${state.step}-${state.replay}`} playback={state.playback} onComplete={onComplete}><SceneComponent key={scene.id} scene={scene} storageScope={`${courseYear}:${lesson.slug}`} step={state.step} onStep={onStep} resetKey={state.replay} mode={mode}/></AnimatedScene></section>
        <div className="lesson-bottom"><div className="takeaway"><span className="takeaway-label">THE TAKEAWAY</span><p>{scene.takeaway}</p></div><div className="step-strip" aria-label="Current scene steps">{scene.steps.map((label,index) => <button key={label} onClick={() => onStep(index)} className={index === state.step ? 'selected' : index < state.step ? 'visited' : ''} aria-label={`Step ${index + 1}: ${label}`} aria-current={index === state.step ? 'step' : undefined}><span>{index < state.step ? <CheckCheck size={13}/> : index + 1}</span><span>{label}</span></button>)}</div></div>
        {facecam && mode === 'teach' && <div className="facecam-safe-area" aria-label="Reserved OBS facecam area"><Video size={27}/><span>FACECAM SAFE AREA</span><small>Your OBS camera goes here</small></div>}
      </main>
    </div>
    {mode === 'teach' && <button className="show-presenter-controls" onClick={() => setControlsVisible(value => !value)} aria-label={controlsVisible ? 'Hide presenter controls' : 'Show presenter controls'} title="Toggle presenter controls (H)" aria-expanded={controlsVisible}><SlidersHorizontal size={17}/></button>}
    <footer className="presenter-toolbar" hidden={mode === 'teach' && !controlsVisible}><div className="toolbar-left"><Button variant="ghost" size="icon" onClick={reset} aria-label="Reset scene" title="Reset current scene"><RotateCcw size={19}/></Button><Button variant="ghost" size="icon" onClick={replay} aria-label="Replay current step" title="Replay current step (R)"><RotateCw size={19}/></Button><Button variant="ghost" size="icon" onClick={toggle} aria-label={state.playback === 'playing' ? 'Pause animation' : 'Play animation'} title="Play or pause current animation (Space)">{state.playback === 'playing' ? <Pause size={19}/> : <Play size={19}/>}</Button><span className="toolbar-divider"/><Button variant="ghost" size="icon" onClick={() => setNotes(!notes)} aria-label="Toggle explanatory notes" aria-expanded={notes} aria-controls="lesson-notes" title="Explanatory notes"><Info size={19}/></Button><Button variant="ghost" size="icon" onClick={() => setHelp(!help)} aria-label="Keyboard shortcuts" aria-expanded={help} aria-controls="shortcut-panel" title="Keyboard shortcuts"><Keyboard size={19}/></Button></div><div className="toolbar-progress"><span>STEP {state.step + 1} OF {scene.steps.length}</span><div role="progressbar" aria-label="Lesson progress" aria-valuemin={0} aria-valuemax={totalSteps} aria-valuenow={currentStep}><i style={{width:`${currentStep / totalSteps * 100}%`}}/></div><small>{state.scene + 1} / {lesson.scenes.length} scenes</small></div><div className="toolbar-right">{mode === 'teach' && <><Button variant="ghost" size="icon" onClick={toggleStudioTheme} aria-label={`Switch recording canvas to ${studioTheme === 'dark' ? 'light' : 'dark'} theme`} title="Recording canvas theme">{studioTheme === 'dark' ? <Sun size={19}/> : <Moon size={19}/>}</Button><Button variant="ghost" size="icon" onClick={() => setMode('practice')} aria-label="Exit to practice mode" title="Practice Mode"><BookOpen size={19}/></Button><Button variant="ghost" size="icon" onClick={() => { setControlsVisible(false); setNotes(false); setHelp(false); playerRef.current?.focus(); }} aria-label="Clean capture" title="Hide controls for recording (H)"><EyeOff size={19}/></Button></>}<Button variant="ghost" size="icon" className="facecam-toggle" onClick={() => setFacecam(!facecam)} aria-label="Toggle facecam safe area" aria-pressed={facecam} title="Facecam safe area"><Video size={19}/></Button><Button variant="ghost" size="icon" onClick={toggleFullscreen} aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'} title="Toggle fullscreen (F)">{fullscreen ? <Minimize size={19}/> : <Maximize size={19}/>}</Button><span className="toolbar-divider"/><Button variant="outline" onClick={previous} disabled={first} aria-label="Previous step"><ChevronLeft size={17}/><span className="desktop-only">Previous</span></Button><Button onClick={next}>{last ? 'Finish lesson' : 'Next step'}<ChevronRight size={17}/></Button></div></footer>
    <span className="sr-only" role="status" aria-live="polite">Scene {state.scene + 1}: {scene.eyebrow}. Step {state.step + 1}: {scene.steps[state.step]}.</span>
    {notes && <aside className="floating-panel notes-panel" id="lesson-notes" aria-label="Explanatory notes"><div className="panel-heading"><h2>Teaching notes</h2><Button variant="ghost" size="icon" onClick={() => setNotes(false)} aria-label="Close notes"><X size={18}/></Button></div><p>{scene.note}</p><h3>Read the source</h3>{sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={14}/></a>)}<small>Guidance reviewed 21 November 2026. Recheck sources before recording future updates.</small></aside>}
    {help && <aside className="floating-panel shortcut-panel" id="shortcut-panel" aria-label="Keyboard shortcuts"><div className="panel-heading"><h2>Stay in the flow.</h2><Button variant="ghost" size="icon" onClick={() => setHelp(false)} aria-label="Close shortcuts"><X size={18}/></Button></div>{[['→','Next step'],['←','Previous step'],['Space','Play / pause animation'],['R','Replay current step'],['F','Toggle fullscreen'],['H','Hide / show presenter controls'],['Esc','Exit presentation / close panels']].map(([key,label]) => <div className="shortcut-row" key={key}><span>{label}</span><kbd>{key}</kbd></div>)}<p>Text fields and tabs keep their native keys. Reset Scene returns to step 1 and keeps your saved exercise answers.</p></aside>}
    {notice && <div className="notice" role="status">{notice}<Button variant="ghost" size="icon" onClick={() => setNotice('')} aria-label="Dismiss message"><X size={16}/></Button></div>}
    {finished && <div className="completion-overlay"><section className="completion-panel" aria-label="Lesson complete"><span className="outline-icon"><CheckCheck size={32}/></span><div className="eyebrow">LESSON {lesson.number} COMPLETE</div><h2>{lesson.completion?.title ?? 'A clearer picture of search.'}</h2><p>{mode === 'teach' ? lesson.completion?.teachSummary ?? 'You explored how pages reach search and followed a practical example. Revisit any scene to explain it again.' : lesson.completion?.practiceSummary ?? 'You explored how pages reach search and built a practical starting point. Revisit any scene or copy your action plan before you go.'}</p><div className="completion-actions"><Button onClick={() => setFinished(false)}>{lesson.completion?.reviewLabel ?? (mode === 'teach' ? 'Review the example plan' : 'Review my action plan')}</Button><Button variant="outline" onClick={() => { setFinished(false); selectScene(0); }}>Replay lesson</Button></div>{nextLesson ? <a className="text-link" href={playerPath(nextLesson.slug, mode)}>Next lesson · {nextLesson.shortTitle}</a> : <p className="muted">You’ve reached the end of the available lessons.</p>}<a className="text-link" href={courseHref}>Return to course lessons</a></section></div>}
  </div>;
}
function MouseKeyboard() { return <Keyboard size={23}/>; }
function TeachingTitle({ text, highlight }: { text: string; highlight?: string }) {
  const index = highlight ? text.indexOf(highlight) : -1;
  if (index < 0 || !highlight) return <>{text}</>;
  return <>{text.slice(0,index)}<mark className={highlight === '≠' ? 'title-symbol' : ''}>{highlight}</mark>{text.slice(index + highlight.length)}</>;
}
