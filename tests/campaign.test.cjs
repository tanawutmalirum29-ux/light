const test=require('node:test'),assert=require('node:assert/strict');
const O=require('../src/optics.js'),R=require('../src/room-controls.js'),L=require('../src/levels.js');
const X=require('../src/campaign-replay.js'),C=require('../src/choreography.js'),F=require('../src/receiver-feedback.js');
const curriculum=require('../src/campaign-curriculum.js'),order=globalThis.LightCampaignOrder;
const inBoard=p=>p.x>=O.B.x-1e-5&&p.x<=O.B.x+O.B.w+1e-5&&p.y>=O.B.y-1e-5&&p.y<=O.B.y+O.B.h+1e-5;

test('216 new campaign IDs, 73 lessons and seven areas preserve every legacy ID',()=>{
 assert.equal(L.length,432);assert.equal(order.length,216);assert.equal(globalThis.LightLevelOrder.length,232);
 assert.deepEqual(order,Array.from({length:216},(_,i)=>216+i));
 assert.equal(new Set(order.map(id=>L[id].nameTh)).size,216);
 assert.equal(new Set(order.map(id=>L[id].lessonId)).size,73);
 assert.equal(curriculum.lessons.length,73);assert.equal(globalThis.LightCampaignAreas.length,7);
 assert.equal(globalThis.LightArchiveOrder.length,16);
 assert.ok(globalThis.LightArchiveOrder.every(id=>id<216));
 assert.ok(L.slice(0,216).every(l=>!l.revision),'original scene IDs keep original geometry');
 for(const lesson of curriculum.lessons){
  assert.ok([2,3].includes(lesson.end-lesson.start+1));
  for(let n=lesson.start;n<=lesson.end;n++)assert.equal(L[order[n-1]].lessonId,lesson.id);
 }
 for(const [n,id] of order.entries()){
  const l=L[id];assert.equal(l.displayNumber,n+1);assert.equal(l.nameTh,curriculum.levels[n].nameTh);
  assert.ok(l.objective&&l.success&&l.hints.length>=3);assert.equal(l.revision,'campaign-216-1');
 }
});

test('mechanisms appear in the intended lesson rather than arriving together',()=>{
 const first=kind=>order.findIndex(id=>L[id].controls?.some(c=>c.kind===kind))+1;
 assert.deepEqual(['gate','rail','latch','tunnel','weight','filter','source','dual'].map(first),[13,19,55,91,115,154,181,187]);
});

for(const [index,id] of order.entries()){
 const l=L[id],label=String(index+1).padStart(3,'0')+' · '+l.name;
 test(label+' starts with work remaining and is solved by physical actions',()=>{
  const start=X.initial(l),arrival=X.resolve(l,start);
  assert.ok(arrival.bundle.count<l.targets.length||start.tools.some(p=>!p.placed),'room must require a player action');
  const final=X.replay(l,{onStep(pose,action){
   assert.ok(R.valid(l,pose.room),'legal serialized mechanism state');
   assert.ok(pose.result.stable,'live gates settle');
   const walls=R.placementWalls(l,pose.room);
   for(const p of [...(l.fixed||[]),...pose.tools].filter(p=>p.placed)){
    assert.ok(O.toolFits(p,walls),p.id+' cannot occupy a wall or a closing doorway'+(action?' after '+action.kind:''));
    assert.ok(O.geom(p).every(inBoard),p.id+' stays within the board');
    assert.ok(p.x>=O.B.x+18&&p.x<=O.B.x+O.B.w-18&&p.y>=O.B.y+18&&p.y<=O.B.y+O.B.h-18,p.id+' is reachable through game placement');
   }
  }});
  assert.equal(final.result.bundle.count,l.targets.length,'all final receivers qualify');
  assert.ok(final.tools.every(p=>p.placed),'all tray optics are placed');
  assert.ok(C.durationFor(id)<l.limit-3,'reference demonstration fits the clock');
  const feedback=F.create(l.targets.length);feedback.sync(final.result.bundle.receivers,final.result.bundle.hits);
  feedback.advance(.29,.29);assert.ok(!feedback.hits().every(Boolean),'requires sustained illumination');
  feedback.advance(.02,.02);assert.ok(feedback.hits().every(Boolean),'all receivers lock together after 0.30 s');
  for(const target of l.targets)assert.ok(!final.result.walls.some(w=>!w.spectralFilter&&O.inWall(target,w,target.r+1)),'receiver is outside solid surfaces');
 });
 test(label+' needs each movable optic from a fresh start',()=>{
  for(const tool of l.solution){
   const omitted=X.replay(l,{omitTool:tool.id});
   assert.ok(omitted.result.bundle.count<l.targets.length,'removing '+tool.id+' must lose a receiver or prevent a required latch');
  }
 });
}

test('lighthouse finale requires its transient key and simultaneous red/green supply',()=>{
 const l=L[order[215]],final=X.replay(l);
 assert.ok(l.controls.some(c=>c.kind==='source'));
 assert.ok(l.controls.some(c=>c.kind==='latch'));
 assert.ok(l.controls.some(c=>c.kind==='weight'));
 assert.ok(l.controls.some(c=>c.kind==='filter'));
 assert.ok([...l.solution,...(l.fixed||[])].some(p=>p.type==='redDichroic'));
 const mixed=l.targets.findIndex(t=>t.mode==='mixed');assert.ok(mixed>=0);
 assert.ok(final.result.bundle.receivers[mixed].mixedCore.every(v=>v>0));
 const latch=l.controls.findIndex(c=>c.kind==='latch');assert.equal(final.room[latch],1);
 assert.ok(!final.result.sensors.find(s=>s.controlIndex===latch).lit,'the key may be dark in the final image');
 const reset=X.initial(l);assert.equal(reset.room[latch],0);
});
