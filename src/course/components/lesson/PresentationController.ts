import { useReducer } from 'react';
import type { LessonConfig } from '../../data/lessons';
export type Playback = 'playing' | 'paused' | 'complete';
export interface PresentationState { scene: number; step: number; replay: number; playback: Playback }
type Action = { type: 'next' | 'previous' | 'reset' | 'replay' | 'toggle' | 'complete' } | { type: 'scene'; value: number } | { type: 'step'; value: number } | { type: 'restore'; scene: number; step: number };
export function createPresentationReducer(lesson: LessonConfig) {
  return (state: PresentationState, action: Action): PresentationState => {
    const count = lesson.scenes[state.scene].steps.length;
    const fresh = { ...state, replay: state.replay + 1, playback: 'playing' as const };
    switch (action.type) {
      case 'next': return state.step < count - 1 ? { ...fresh, step: state.step + 1 } : state.scene < lesson.scenes.length - 1 ? { ...fresh, scene: state.scene + 1, step: 0 } : state;
      case 'previous': return state.step > 0 ? { ...fresh, step: state.step - 1 } : state.scene > 0 ? { ...fresh, scene: state.scene - 1, step: lesson.scenes[state.scene - 1].steps.length - 1 } : state;
      case 'scene': return { ...fresh, scene: Math.max(0, Math.min(action.value, lesson.scenes.length - 1)), step: 0 };
      case 'step': return { ...fresh, step: Math.max(0, Math.min(action.value, count - 1)) };
      case 'restore': { const scene = Math.max(0, Math.min(action.scene, lesson.scenes.length - 1)); return { ...fresh, scene, step: Math.max(0, Math.min(action.step, lesson.scenes[scene].steps.length - 1)) }; }
      case 'reset': return { ...fresh, step: 0 };
      case 'replay': return fresh;
      case 'toggle': return state.playback === 'complete' ? fresh : { ...state, playback: state.playback === 'playing' ? 'paused' : 'playing' };
      case 'complete': return { ...state, playback: 'complete' };
    }
  };
}
export function usePresentationController(lesson: LessonConfig, initial: Pick<PresentationState, 'scene' | 'step'>) {
  const reducer = createPresentationReducer(lesson);
  const [state, dispatch] = useReducer(reducer, initial, position =>
    reducer({ scene: 0, step: 0, replay: 0, playback: 'playing' }, { type: 'restore', ...position }));
  return { state, dispatch };
}
