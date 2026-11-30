import test from 'node:test';
import assert from 'node:assert/strict';
import { createPresentationReducer, type PresentationState } from '../src/course/components/lesson/PresentationController.ts';
import { seoFundamentals } from '../src/course/data/lessons.ts';
const reduce = createPresentationReducer(seoFundamentals);
const initial: PresentationState = { scene:0, step:0, replay:0, playback:'playing' };
test('backward navigation restores the preceding scene’s final step', () => {
  let state = initial;
  for(let i=0;i<5;i++) state=reduce(state,{type:'next'});
  assert.equal(state.scene,1); assert.equal(state.step,0);
  state=reduce(state,{type:'previous'});
  assert.equal(state.scene,0); assert.equal(state.step,4);
});
test('replay preserves the current step while reset returns to step zero', () => {
  const current={...initial,scene:3,step:1};
  const replayed=reduce(current,{type:'replay'});
  assert.equal(replayed.step,1); assert.equal(replayed.scene,3); assert.equal(replayed.replay,1);
  const reset=reduce(replayed,{type:'reset'});
  assert.equal(reset.scene,3); assert.equal(reset.step,0); assert.equal(reset.replay,2);
});
test('rapid navigation stays within lesson bounds and never advances after completion', () => {
  let state=initial;
  assert.deepEqual(reduce(state,{type:'previous'}),initial);
  for(let i=0;i<100;i++)state=reduce(state,{type:'next'});
  assert.equal(state.scene,6); assert.equal(state.step,4);
  assert.deepEqual(reduce(state,{type:'next'}),state);
});
test('play and pause do not advance steps; play after completion replays', () => {
  let state=reduce(initial,{type:'toggle'}); assert.equal(state.playback,'paused');
  state=reduce(state,{type:'toggle'}); assert.equal(state.playback,'playing');
  state=reduce(state,{type:'complete'}); assert.equal(state.playback,'complete');
  state=reduce(state,{type:'toggle'}); assert.equal(state.playback,'playing'); assert.equal(state.replay,1); assert.equal(state.step,0);
});
test('restored links clamp invalid scene and step indexes', () => {
  const state=reduce(initial,{type:'restore',scene:100,step:100});
  assert.equal(state.scene,6); assert.equal(state.step,4);
  assert.equal(reduce(initial,{type:'scene',value:-5}).scene,0);
});
