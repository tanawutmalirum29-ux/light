'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const L=require('../src/levels.js'),catalog=require('../src/puzzle-catalog.js');
const C=require('../src/choreography.js'),D=require('../src/recording-director.js');
const order=catalog.order,origin={x:320,y:1028},routes=new Map();
function routeFor(id){if(!routes.has(id))routes.set(id,C.openingFrom(id,origin,false,'brisk','upright'));return routes.get(id);}
const make=(mode,startLevel=order[0],extra={})=>D.plan({mode,startLevel,order,levels:L,routeFor,...extra});
const close=(a,b,message='time mapping')=>assert.ok(Math.abs(a-b)<1e-8,`${message}: ${a} != ${b}`);

test('recording choices are deterministic and immutable, with no platform revenue assumptions',()=>{
 assert.equal(globalThis.LightRecordingDirector,D);
 assert.deepEqual(D.modes.map(mode=>mode.id),['short','challenge','series','episode','custom']);
 assert.equal(D.getMode('toString').id,'short');assert.equal(D.getMode(null).id,'short');
 assert.equal(D.isMode('short'),true);assert.equal(D.isMode('__proto__'),false);
 assert.ok(Object.isFrozen(D)&&Object.isFrozen(D.modes));
 for(const mode of D.modes){assert.ok(Object.isFrozen(mode));assert.equal(mode.finalHold,2);assert.equal(mode.outroSeconds,4.5);}
 assert.equal(D.getMode('series').targetSeconds,60);assert.equal(D.getMode('episode').targetSeconds,180);
 assert.equal(D.getMode('challenge').predictSeconds,2.4);
});

test('all 256 routes keep optical actions and dependency holds while retiming empty reaches',()=>{
 const authored=JSON.stringify(order.map(id=>L[id]));let shortened=0;
 for(const id of order){
  const route=routeFor(id),before=JSON.stringify(route),timing=D.pace(route,L[id],'short');
  assert.ok(Object.isFrozen(timing)&&Object.isFrozen(timing.segments));
  assert.equal(timing.segments.length,route.steps.length);close(timing.sourceDuration,route.duration);
  assert.ok(timing.duration<=route.duration+1e-8);
  for(const segment of timing.segments){
   const [kind,duration]=route.steps[segment.index],wall=segment.wallEnd-segment.wallStart;
   assert.ok(Object.isFrozen(segment));assert.equal(segment.kind,kind);
   close(segment.sourceEnd-segment.sourceStart,duration);
   if(kind==='move'){assert.ok(wall<=duration+1e-8);if(wall<duration-1e-8)shortened++;}
   else close(wall,duration,`${L[id].displayNumber}: ${kind} keeps its meaningful duration`);
   // Both clocks meet at every step boundary and at intermediate poses; a
   // boundary crossing cannot skip a mirror release or reorder a switch.
   for(const fraction of [0,.1,.5,.9,1]){
    const wallAt=segment.wallStart+wall*fraction,sourceAt=segment.sourceStart+duration*fraction;
    close(D.sourceTime(timing,wallAt),sourceAt);close(D.wallTime(timing,sourceAt),wallAt);
   }
  }
  close(D.sourceTime(timing,timing.duration+.3),timing.sourceDuration+.3,'receiver tail still advances');
  close(D.wallTime(timing,timing.sourceDuration+.3),timing.duration+.3);
  assert.equal(JSON.stringify(route),before,'authored route, poses and placement guards remain unchanged');
  const custom=D.pace(route,L[id],'custom');close(custom.duration,route.duration,'custom keeps the old playback clock');
 }
 assert.ok(shortened>256,'automatic clips shorten empty cursor travel across the campaign');
 assert.equal(JSON.stringify(order.map(id=>L[id])),authored,'recording cannot edit authored level data');
});

for(const mode of ['short','challenge','series','episode'])test(`${mode} plans every start level and ends on a complete consecutive puzzle`,()=>{
 for(const [index,id] of order.entries()){
  const before=JSON.stringify(routeFor(id)),plan=make(mode,id),profile=D.getMode(mode);
  assert.ok(Object.isFrozen(plan)&&Object.isFrozen(plan.ids)&&Object.isFrozen(plan.shots));
  assert.ok(plan.ids.length>0);assert.deepEqual(plan.ids,order.slice(index,index+plan.ids.length));
  assert.equal(new Set(plan.ids).size,plan.ids.length,'no repeated filler levels');
  assert.equal(plan.ids[0],id,'the selected puzzle always starts the take');
  assert.equal(plan.shots[0].openingSeconds,1);
  for(const shot of plan.shots.slice(1)){assert.equal(shot.openingSeconds,.45);assert.equal(shot.transitionSeconds,.35);}
  close(plan.contentSeconds,plan.shots.reduce((sum,shot)=>sum+shot.estimatedSeconds,0));
  close(plan.estimatedSeconds,plan.contentSeconds+profile.outroSeconds);
  assert.ok(plan.contentSeconds>0&&plan.contentSeconds<profile.maxSeconds);
  assert.equal(plan.overBudget,false);
  assert.equal(plan.endsAtCampaignEnd,plan.ids.at(-1)===order.at(-1));
  if(profile.single)assert.equal(plan.ids.length,1);
  else if(!plan.endsAtCampaignEnd){
   const nextId=order[index+plan.ids.length];
   const nextTiming=D.pace(routeFor(nextId),L[nextId],mode);
   const withNext=plan.contentSeconds+profile.nextOpeningSeconds+profile.predictSeconds+nextTiming.duration+profile.finalHold+profile.transitionSeconds;
   assert.ok(withNext>profile.maxSeconds||Math.abs(plan.contentSeconds-profile.targetSeconds)<=Math.abs(withNext-profile.targetSeconds)+1e-8,'choose the nearest whole-level boundary');
  }
  assert.equal(JSON.stringify(routeFor(id)),before);
  assert.deepEqual(make(mode,id),plan,'a repeated choice yields the same take');
 }
});

test('the last puzzle stays a short natural take rather than looping or padding to the target',()=>{
 const id=order.at(-1),short=make('short',id);
 for(const mode of ['series','episode']){
  const last=make(mode,id);assert.deepEqual(last.ids,[id]);assert.equal(last.endsAtCampaignEnd,true);
  close(last.estimatedSeconds,short.estimatedSeconds);assert.ok(last.contentSeconds<25);
 }
 const easy=order.find(id=>routeFor(id).duration<4);assert.ok(easy!==undefined);
 const natural=make('short',easy);assert.ok(natural.contentSeconds<10,'a quick puzzle is not stretched to an arbitrary minimum');
 const challenge=make('challenge',easy);close(challenge.estimatedSeconds-natural.estimatedSeconds,2.4);
});

test('custom counts clamp at the campaign end without changing its selected start',()=>{
 assert.deepEqual(make('custom',order[6],{clipCount:3}).ids,order.slice(6,9));
 assert.deepEqual(make('custom',order.at(-2),{clipCount:256}).ids,order.slice(-2));
 for(const count of [NaN,Infinity,-5,0])assert.deepEqual(make('custom',order[6],{clipCount:count}).ids,[order[6]]);
});

test('a very long future puzzle is completed instead of cutting at the nominal budget',()=>{
 const scene={puzzle:{difficulty:'mega'}},route={steps:[['hold',300,'Physical dependency']],duration:300};
 const p=D.plan({mode:'series',startLevel:0,order:[0,1],levels:[scene,scene],routeFor:()=>route});
 assert.deepEqual(p.ids,[0]);assert.equal(p.overBudget,true);assert.ok(p.estimatedSeconds>300);
 assert.equal(D.pace(route,scene,'short').duration,300,'a dependency cannot be accelerated to hit a video target');
});

test('an archived selected scene is recorded alone and invalid inputs fail before producing a take',()=>{
 const archived=D.plan({mode:'episode',startLevel:1,order:[2,3],levels:[{}, {},{},{}],routeFor:()=>({steps:[['hold',1]],duration:1})});
 assert.deepEqual(archived.ids,[1]);assert.equal(archived.endsAtCampaignEnd,false);
 assert.throws(()=>D.plan({mode:'series',startLevel:99999,order,levels:L,routeFor}),/Invalid recording plan/);
 for(const duration of [NaN,Infinity,0,-1])assert.throws(()=>D.pace({steps:[['move',duration]]},{},'short'),/Invalid recording action/);
 assert.throws(()=>D.pace({steps:[]},{},'short'),/nonempty/);
 assert.equal(D.sourceTime(null,2),2);assert.equal(D.wallTime(null,-3),0);
});

test('credit time cannot influence the nearest whole-puzzle content boundary',()=>{
 const scene={},durations=[48,15,20];
 const boundary=D.plan({mode:'series',startLevel:0,order:[0,1,2],levels:[scene,scene,scene],routeFor:id=>({steps:[['hold',durations[id]]],duration:durations[id]})});
 assert.deepEqual(boundary.ids,[0,1]);close(boundary.contentSeconds,68.8);close(boundary.estimatedSeconds,73.3);
 // First shot is 51 seconds; two shots are 68.8. Without credits the latter is closer to 60.
 assert.ok(Math.abs(boundary.contentSeconds-60)<Math.abs(51-60));
 assert.ok(Math.abs(boundary.estimatedSeconds-60)>Math.abs(51+4.5-60));
});

test('explicit creator speed retimes routes and budgets without stretching the mandatory credit',()=>{
 const D=require('../src/recording-director.js');
 const route={steps:[['hold',12],['move',4]],duration:16};
 const normal=D.pace(route,{},'short'),slow=D.pace(route,{},'short',.75);
 close(slow.duration*.75,normal.duration);close(slow.sourceDuration,normal.sourceDuration);
 const make=speed=>D.plan({mode:'short',startLevel:0,order:[0],levels:[{}],routeFor:()=>route,speed});
 const p=make(.75),q=make(1.5);
 assert.ok(p.contentSeconds>q.contentSeconds);assert.equal(p.outroSeconds,4.5);assert.equal(q.outroSeconds,4.5);
 close(D.sourceTime(slow,slow.duration),normal.sourceDuration);
 assert.throws(()=>D.pace(route,{},'short',0),/Invalid playback speed/);
});
