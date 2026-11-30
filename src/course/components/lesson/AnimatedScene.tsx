import { useEffect, useRef, type ReactNode } from 'react';
import { stagger, useAnimate, useReducedMotion } from 'motion/react';
import type { Playback } from './PresentationController';
interface Props { children: ReactNode; animationKey: string; playback: Playback; onComplete: () => void }
export default function AnimatedScene({ children, animationKey, playback, onComplete }: Props) {
  const [scope, animate] = useAnimate();
  const reduced = useReducedMotion();
  const controls = useRef<ReturnType<typeof animate>[]>([]);
  const callback = useRef(onComplete); callback.current = onComplete;
  const playbackRef = useRef(playback); playbackRef.current = playback;
  useEffect(() => {
    let current = true;
    const reduceMotion = reduced || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    controls.current.forEach(control => control.stop());
    const elements = scope.current?.querySelectorAll('[data-reveal]');
    if (!elements?.length) { callback.current(); return; }
    const animation = animate(elements, { opacity: [0, 1], transform: ['translateY(16px)', 'translateY(0px)'] }, { duration: reduceMotion ? 0 : .52, delay: reduceMotion ? 0 : stagger(.09), ease: [.22, 1, .36, 1] });
    const paths = scope.current?.querySelectorAll('[data-draw]');
    const drawing = paths?.length ? animate(paths, { strokeDashoffset: [1, 0] }, { duration: reduceMotion ? 0 : .75, delay: reduceMotion ? 0 : .15, ease: 'easeInOut' }) : null;
    controls.current = drawing ? [animation, drawing] : [animation];
    if (playbackRef.current === 'paused') controls.current.forEach(control => control.pause());
    Promise.all(controls.current).then(() => { if (current) callback.current(); });
    return () => {
      current = false;
      controls.current.forEach(control => control.stop());
      // A rapid next/back press must not leave a formerly active node half faded.
      elements.forEach((element: HTMLElement) => { element.style.removeProperty('opacity'); element.style.removeProperty('transform'); });
      paths?.forEach((path: SVGElement) => path.style.removeProperty('stroke-dashoffset'));
    };
  }, [animationKey, animate, reduced, scope]);
  useEffect(() => { if (playback === 'paused') controls.current.forEach(control => control.pause()); else if (playback === 'playing') controls.current.forEach(control => control.play()); }, [playback]);
  return <div ref={scope} className="animated-scene">{children}</div>;
}
export function StepReveal({ children, visible = true, className = '' }: { children: ReactNode; visible?: boolean; className?: string }) {
  return visible ? <div data-reveal className={className}>{children}</div> : null;
}
