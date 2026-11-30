import { useLayoutEffect, type RefObject } from 'react';

/** Fit the shared logical slide into the available recording viewport. */
export function useRecordingCanvas(viewport: RefObject<HTMLDivElement | null>, enabled: boolean) {
  useLayoutEffect(() => {
    const element=viewport.current;
    if (!element || !enabled) return;
    const update=() => {
      const style=getComputedStyle(element);
      const width=Number(style.getPropertyValue('--recording-width'));
      const height=Number(style.getPropertyValue('--recording-height'));
      if (!width || !height) return;
      const box=element.getBoundingClientRect();
      element.style.setProperty('--recording-scale',String(Math.min(box.width/width,box.height/height)));
    };
    update();
    const observer=new ResizeObserver(update);
    observer.observe(element);
    return () => { observer.disconnect(); element.style.removeProperty('--recording-scale'); };
  },[viewport,enabled]);
}
