'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const O=require('../src/optics.js'),R=require('../src/room-controls.js'),L=require('../src/levels.js');
const digest=value=>crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');
const legacyDigest=digest(L.slice(0,432));
const catalog=require('../src/puzzle-catalog.js'),X=require('../src/campaign-replay.js'),C=require('../src/choreography.js');
function suppressed(level,id){
 const l=JSON.parse(JSON.stringify(level));l.actions=X.actionsFor(l).filter(a=>a.kind!=='control'||a.id!==id);
 const c=(l.controls||[]).find(c=>c.id===id);
 if(c&&!R.isInteractive(c)){
  c.initial=0;
  const dark=s=>({...s,...(s.mode==='mixed'?{components:s.components.map(b=>({...b,minEnergy:1e12}))}:{}),
   precision:{...(s.precision||{}),minEnergy:1e12,minBandEnergy:1e12}});
  if(c.sensor)c.sensor=dark(c.sensor);
  if(c.sensors)c.sensors=c.sensors.map(dark);
 }
 return X.replay(l).result.bundle.count;
}
const inside=p=>p.x>=O.B.x-1e-6&&p.x<=O.B.x+O.B.w+1e-6&&p.y>=O.B.y-1e-6&&p.y<=O.B.y+O.B.h+1e-6;

test('the cinematic collection exposes 289 rooms and preserves all earlier storage identities',()=>{
 assert.equal(L.length,721);assert.equal(digest(L.slice(0,432)),legacyDigest);
 assert.deepEqual(catalog.order.filter(id=>id<648),Array.from({length:216},(_,i)=>432+i));
 assert.deepEqual(catalog.order.filter(id=>id>=648),[652,648,667,669,663,691,713,706,676,718,678,649,653,683,657,666,675,686,707,690,708,710,692,709,695,704,711,714,687,655,719,701,720,703,658,697,717,665,705,712,673,702,661,699,716,650,679,670,689,685,698,654,684,715,660,680,693,664,696,668,672,659,681,682,677,656,674,688,694,700,671,662,651]);
 assert.equal(globalThis.LightCampaignLength,289);assert.deepEqual(globalThis.LightLevelOrder,catalog.order);
 assert.equal(new Set(catalog.order.map(id=>L[id].puzzle.sourceNumber)).size,289);
 assert.equal(new Set(catalog.order.map(id=>L[id].nameTh)).size,289);
 assert.equal(catalog.packs.length,12);assert.equal(catalog.families.length,18);
 for(const family of catalog.families)assert.ok(catalog.order.some(id=>L[id].puzzle.category===family.id),family.id+' is a real represented puzzle family');
 for(const pack of catalog.packs){
  const ids=catalog.filter({packId:pack.id});assert.equal(ids.length,pack.count);
  assert.deepEqual(ids.map(id=>L[id].displayNumber),Array.from({length:pack.count},(_,i)=>pack.start+i));
 }
});

test('public puzzle records have no lesson, guide or hint ladder and all short rooms are authored diagnoses',()=>{
 let redesigned=0;
 for(const id of catalog.order){
  const l=L[id],p=catalog.forLevel(id);assert.equal(p,l.puzzle);assert.equal(p.levelId,id);
  assert.equal(l.revision,'cinematic-216-1');assert.equal(l.training,false);
  for(const key of ['lesson','lessonId','hints','guides','introduces'])assert.equal(Object.hasOwn(l,key),false,l.nameTh+' '+key);
  assert.ok(!/practice|tutorial|ฝึก|ซ้อม|บทเรียน/i.test(l.name+' '+l.nameTh));
  const actions=l.actions.filter(a=>a.kind!=='wait');
  if(actions.length<3)assert.equal(p.category,'diagnosis','only intentional one-fault diagnoses may have fewer than 3 actions');
  if(p.designChanges.some(c=>/^(fold|feed|release|aimable-source):/.test(c)))redesigned++;
 }
 assert.ok(redesigned>=150,'the old drills need physical changes, not renamed lessons');
 assert.equal(catalog.forLevel(216),null,'legacy scenes do not masquerade as public puzzle catalog entries');
});

test('creator filters compose and include physically relevant secondary categories',()=>{
 for(const id of catalog.order){const p=catalog.forLevel(id);
  assert.ok(catalog.filter({packId:p.packId,category:p.category,difficulty:p.difficulty,durationClass:p.durationClass}).includes(id));
  for(const category of p.secondaryCategories)assert.ok(catalog.filter({category}).includes(id));
 }
 assert.deepEqual(catalog.filter({category:'nonexistent'}),[]);
 assert.deepEqual(catalog.filter({packId:'all',category:'all',difficulty:'all',durationClass:'all'}),catalog.order);
});

test('clip duration metadata follows the actual choreography and final hold',()=>{
 for(const id of catalog.order){const l=L[id],p=catalog.forLevel(id),seconds=C.openingFrom(id,{x:320,y:717},false,'concise','upright').duration+l.cinematic.finalHold+C.firstLookSeconds;
  assert.ok(Math.abs(p.estimatedSeconds-seconds)<.051,l.nameTh);
  assert.equal(p.durationClass,seconds<12?'quick':seconds<20?'standard':seconds<35?'complex':'epic');
  assert.ok(p.estimatedSeconds>0&&Number.isFinite(p.estimatedSeconds));
 }
});

for(const id of catalog.order){const l=L[id];
 test(String(l.displayNumber).padStart(3,'0')+' '+l.nameTh+' has a legal physical solve and no disposable mandatory optics',()=>{
  const start=X.initial(l);X.resolve(l,start);
  assert.ok(start.result.bundle.count<l.targets.length||start.tools.some(p=>!p.placed));
  const final=X.replay(l,{onStep(pose){
   assert.ok(pose.result.stable);assert.ok(R.valid(l,pose.room));
   const walls=R.placementWalls(l,pose.room);
   for(const p of [...(l.fixed||[]),...pose.tools].filter(p=>p.placed)){
    assert.ok(O.toolFits(p,walls),p.id+' fits the complete mechanism footprint');
    assert.ok(O.geom(p).every(inside),p.id+' stays within the board');
   }
  }});
  assert.equal(final.result.bundle.count,l.targets.length);
  assert.ok(final.tools.every(p=>p.placed));
  for(const tool of l.solution){
   const without=X.replay(l,{omitTool:tool.id});
   assert.ok(without.result.bundle.count<l.targets.length,'the reference must need '+tool.id);
  }
  const original=l.puzzle.sourceNumber<=216?L[215+l.puzzle.sourceNumber]:null;
  for(const control of original?.controls||[])if(suppressed(original,control.id)<original.targets.length){
   assert.ok(suppressed(l,control.id)<l.targets.length,'redesign preserves the causal dependency on '+control.id);
  }
  for(const controlId of l.requiredControlIds||[])assert.ok(suppressed(l,controlId)<l.targets.length,'every authored physical control is needed: '+controlId);
  for(const t of l.targets)assert.ok(!final.result.walls.some(w=>!w.spectralFilter&&O.inWall(t,w,t.r+1)),'a final receiver is not hidden inside a wall');
 });
}

test('the sixty-nine additions sit between their intended neighboring puzzles and preserve stable IDs',()=>{
 const neighbors=[[119,720,270,146],[117,719,224,270],[63,718,245,247],[134,717,50,234],[163,716,155,168],[183,715,253,20],[111,714,280,125],[59,713,260,275],[137,712,274,242],[110,711,273,283],[93,710,277,63],[106,709,261,147],[92,708,259,279],[90,707,255,259],[60,706,282,130],[136,705,234,281],[109,704,264,280],[122,703,124,151],[139,702,242,38],[118,701,288,289],[255,700,263,137],[153,699,163,156],[178,698,95,13],[130,697,41,47],[17,652,192,72],[25,648,16,2],[32,667,8,14],[34,669,14,4],[57,663,29,260],[58,691,232,282],[62,676,130,287],[64,678,287,218],[65,649,247,222],[66,653,218,252],[67,683,222,226],[68,657,252,235],[69,666,226,33],[73,675,73,64],[89,686,59,276],[91,690,276,277],[105,692,189,278],[108,695,147,273],[113,687,125,150],[116,655,129,288],[127,658,37,52],[135,665,286,274],[138,673,281,271],[150,661,51,45],[167,650,157,248],[168,679,219,171],[170,670,171,165],[181,654,115,253],[182,684,223,284],[173,689,158,166],[175,685,166,164],[185,660,20,92],[190,680,22,96],[194,693,91,98],[196,664,98,265],[197,696,233,19],[202,668,188,241],[203,672,237,23],[207,659,107,250],[208,681,228,82],[212,682,99,85],[215,677,172,103],[217,656,103,86],[224,674,177,104],[249,688,142,110],[254,694,119,269],[276,671,197,198],[283,662,206,210],[288,651,215,216]];
 for(const [n,id,previous,next] of neighbors){
  assert.equal(catalog.order[n-1],id);assert.equal(L[id].displayNumber,n);
  assert.equal(L[catalog.order[n-2]].puzzle.sourceNumber,previous);
  assert.equal(L[catalog.order[n]].puzzle.sourceNumber,next);
  assert.equal(L[id].puzzle.packId,L[catalog.order[n-2]].puzzle.packId);
  assert.equal(L[id].puzzle.packId,L[catalog.order[n]].puzzle.packId);
 }
 assert.equal(catalog.order.at(-1),647);assert.equal(L[647].puzzle.sourceNumber,216);
 assert.equal(new Set(catalog.order.map(id=>L[id].puzzle.id)).size,289);
});
test('the machinery pack contains actual moving controls in every room',()=>{
 const ids=catalog.filter({packId:'machinery'}),kinds=new Set();
 for(const id of ids){const controls=L[id].controls.filter(c=>R.isInteractive(c));assert.ok(controls.length);controls.forEach(c=>kinds.add(c.kind));}
 assert.ok(kinds.has('rail')&&kinds.has('gate')&&kinds.has('weight')&&kinds.has('tunnel'));
});

test('new multi-source direction controls have separate accessible handles',()=>{
 for(const sourceNumber of [39,49]){const l=L[catalog.order.find(id=>L[id].puzzle.sourceNumber===sourceNumber)];const controls=l.controls.filter(c=>c.id.startsWith('feed-direction-'));
  assert.equal(controls.length,2);assert.ok(O.dist(controls[0].anchor,controls[1].anchor)>80);
  for(const c of controls){assert.ok(inside(c.anchor));assert.ok(!l.walls.some(w=>O.inWall(c.anchor,w,30)));assert.ok(O.dist(c.anchor,O.sourcesFor(l)[c.sourceIndex])>80);}
 }
});

test('The Broken Rainbow reveals two colors before its final physical shutter releases the third',()=>{
 const l=L[catalog.order[0]],counts=[];assert.equal(l.puzzle.sourceNumber,36);assert.equal(l.targets.length,3);
 X.replay(l,{onStep(pose,action){if(action)counts.push(pose.result.bundle.count);}});
 assert.deepEqual(counts,[2,2,3]);
 const last=l.actions.at(-1);assert.equal(last.kind,'control');assert.equal(l.controls.find(c=>c.id===last.id).kind,'gate');
});

test('the collection finale still needs a real latched key that can be dark in the final picture',()=>{
 const l=L[catalog.order.at(-1)],final=X.replay(l);assert.equal(l.puzzle.sourceNumber,216);
 const latch=l.controls.findIndex(c=>c.kind==='latch');assert.equal(final.room[latch],1);
 assert.equal(final.result.sensors.find(s=>s.controlIndex===latch).lit,false);
 assert.ok(final.result.bundle.receivers.some(r=>r.mixedCore?.every(v=>v>0)));
});

test('The Gate Remembers has four necessary actions and an independently measured dark-key handoff',()=>{
 const room=L[652],trace=[];
 assert.equal(room.name,'The Gate Remembers');
 X.replay(room,{onStep(pose){trace.push([pose.room[0],pose.room[1],pose.result.sensors[0].lit,pose.result.bundle.count]);}});
 assert.deepEqual(trace,[[0,0,false,0],[1,1,true,0],[0,1,false,0],[0,1,false,0],[0,1,false,1]]);
 room.actions.forEach((_,i)=>{
  const actions=room.actions.filter((_,j)=>i!==j);
  assert.equal(X.replay({...room,actions}).result.bundle.count,0,'cannot omit action '+i);
 });
});

test('Two Colors Open the Door needs each live color eye and an independent white beam path',()=>{
 const room=L[653],trace=[];
 assert.equal(room.name,'Two Colors Open the Door');
 X.replay(room,{onStep(p){
  trace.push([p.room[0],p.room[1],...p.result.sensors.map(s=>s.lit),p.result.bundle.count]);
 }});
 assert.deepEqual(trace,[[0,0,false,false,0],[0,0,false,false,0],[0,1,true,true,0],[1,1,true,true,0],[1,1,true,true,1]]);
 for(const i of [0,1]){
  const altered=structuredClone(room);
  altered.controls[1].sensors[i].precision.minEnergy=1e12;
  const final=X.replay(altered).result;
  assert.equal(final.state[1],0);assert.equal(final.bundle.count,0);
 }
 room.actions.forEach((_,i)=>{
  const actions=room.actions.filter((_,j)=>i!==j);
  assert.equal(X.replay({...room,actions}).result.bundle.count,0,'cannot omit action '+i);
 });
});

test('One Plate, Two Doors needs one shared plate and both separately routed colors',()=>{
 const room=L[654],trace=[];
 assert.equal(room.name,'One Plate, Two Doors');
 X.replay(room,{onStep(p){trace.push([p.room[0],p.result.bundle.hits,
  p.result.walls.filter(w=>['red-door','blue-door'].includes(w.id)).length]);}});
 assert.deepEqual(trace,[[0,[false,false],2],[1,[false,false],0],[1,[true,false],0],[1,[true,true],0]]);
 room.actions.forEach((_,i)=>{
  const actions=room.actions.filter((_,j)=>i!==j);
  assert.ok(X.replay({...room,actions}).result.bundle.count<2,'cannot omit action '+i);
 });
 const released=X.replay({...room,actions:[...room.actions,{kind:'control',id:'shared-plate',value:0}]}).result;
 assert.equal(released.bundle.count,0);assert.equal(released.walls.filter(w=>['red-door','blue-door'].includes(w.id)).length,2);
});

test('The Staggered Skylights requires a diagonal branch through misaligned slots',()=>{
 const room=L[655],old=L[517],trace=[];
 assert.equal(room.name,'The Staggered Skylights');
 X.replay(room,{onStep(p){trace.push(p.result.bundle.hits);}});
 assert.deepEqual(trace,[[false,true,false],[false,true,false],[false,true,true],[true,true,true]]);
 assert.deepEqual(X.replay({...room,actions:old.actions}).result.bundle.hits,[false,true,true]);
 const upper=room.walls.find(w=>w.id==='awning-upper-east'),lower=room.walls.find(w=>w.id==='awning-lower-west');
 assert.ok(upper.x<lower.x+lower.w,'slot openings have no vertical overlap');
 for(const x of [590,615,635,675]){
  const actions=room.actions.map(a=>a.id==='work-return'?{...a,x,a:-Math.PI/4}:a);
  assert.equal(X.replay({...room,actions}).result.bundle.hits[0],false,'vertical beam at '+x);
 }
 for(const tool of room.solution)assert.equal(X.replay(room,{omitTool:tool.id}).result.bundle.count,2);
});

test('Turn the Shared Tunnel uses a remembered red key to keep the blue route live',()=>{
 const room=L[656],trace=[];
 X.replay(room,{onStep(p){trace.push([p.room.slice(),p.result.sensors[0].lit,p.result.bundle.hits]);}});
 assert.deepEqual(trace,[
  [[0,0],false,[false,false]],[[1,0],false,[false,false]],[[1,1],true,[false,false]],
  [[1,1],true,[false,true]],[[1,1],false,[true,true]]
 ]);
 room.actions.forEach((_,i)=>{
  const actions=room.actions.filter((_,j)=>i!==j);
  assert.ok(X.replay({...room,actions}).result.bundle.count<2,'cannot omit authored action '+i);
 });
 const blind=structuredClone(room);blind.controls[1].sensor.precision.minEnergy=1e12;
 assert.deepEqual(X.replay(blind).result.bundle.hits,[true,false]);
 const shut=X.replay({...room,actions:[...room.actions,{kind:'control',id:'shared-tunnel',value:0}]}).result;
 assert.deepEqual(shut.bundle.hits,[false,false]);assert.equal(shut.state[1],1);
});

test('Clean the Red Signal rejects green leakage and all other wheel settings',()=>{
 const room=L[657],states=[];
 X.replay(room,{onStep(p){states.push([p.room.slice(),p.result.sensors.map(s=>s.lit),p.result.bundle.count]);}});
 assert.deepEqual(states,[
  [[2,0],[false,false],0],[[2,0],[false,false],0],[[2,0],[false,true],0],
  [[1,1],[true,true],0],[[1,1],[true,true],0],[[1,1],[true,true],1]
 ]);
 for(const value of [0,2,3]){
  const actions=room.actions.map(a=>a.kind==='control'?{...a,value}:a);
  const r=X.replay({...room,actions}).result;
  assert.deepEqual(r.sensors.map(s=>s.lit),[false,true]);assert.equal(r.bundle.count,0);
  if(value===0)assert.ok(r.sensors[0].receiver.purity<room.controls[1].sensors[0].precision.purity);
 }
 room.actions.forEach((_,i)=>assert.equal(
  X.replay({...room,actions:room.actions.filter((_,j)=>i!==j)}).result.bundle.count,0,'omit action '+i));
 const changed=X.replay({...room,actions:[...room.actions,{kind:'control',id:'color-wheel',value:2}]}).result;
 assert.equal(changed.state[1],0);assert.deepEqual(changed.sensors.map(s=>s.lit),[false,true]);assert.equal(changed.bundle.count,0);
});

test('Power Through Twin Windows needs the middle stop and the sum of two weak red signals',()=>{
 const room=L[658],band=[];assert.equal(room.name,'Power Through Twin Windows');
 X.replay(room,{onStep(p){band.push(p.result.bundle.receivers[0].guided[0]);}});
 assert.equal(band[0],0);assert.equal(band[1],band[2]);
 assert.ok(band[1]>0&&band[1]<room.targets[0].precision.minEnergy);
 assert.ok(band[3]>room.targets[0].precision.minEnergy);
 for(const [value,hits] of [[0,0],[1,1],[2,0]]){
  const actions=room.actions.map(a=>a.kind==='control'?{...a,value}:a);
  assert.equal(X.replay({...room,actions}).result.bundle.count,hits);
 }
 room.actions.forEach((_,i)=>assert.equal(
  X.replay({...room,actions:room.actions.filter((_,j)=>i!==j)}).result.bundle.count,0,'omit action '+i));
});

test('The Two Gate Relay uses the first door to feed the second and closes on signal loss',()=>{
 const room=L[659],states=[];
 X.replay(room,{onStep(p){states.push([p.room.slice(),p.result.bundle.count]);}});
 assert.deepEqual(states,[[[0,0],0],[[1,0],0],[[1,1],0],[[1,1],1]]);
 room.solution.forEach(tool=>assert.equal(X.replay(room,{omitTool:tool.id}).result.bundle.count,0));
 const alternate=[room.actions[1],room.actions[2],room.actions[0]],ordered=[];
 X.replay({...room,actions:alternate},{onStep(p){ordered.push(p.room.slice());}});
 assert.deepEqual(ordered,[[0,0],[0,0],[0,0],[1,1]]);
 for(const [tool,doors] of [[room.solution[0],[0,0]],[room.solution[1],[1,0]]]){
  const p=X.replay({...room,actions:[...room.actions,{kind:'optic',id:tool.id,placed:false}]});
  assert.deepEqual(p.room,doors);assert.equal(p.result.bundle.count,0);
 }
});

test('the shared test panel exposes one branch at either end and both at the middle',()=>{
 const l=L[719],p=X.replay(l);
 assert.equal(l.puzzle.sourceNumber,288);
 assert.deepEqual([0,1,2].map(v=>R.resolve(l,[v],p.tools).bundle.hits),[[true,false],[true,true],[false,true]]);
 for(const t of p.tools){
  assert.ok(O.toolFits(t,R.placementWalls(l,[1])));
  assert.ok(X.replay(l,{omitTool:t.id}).result.bundle.count<2);
 }
 for(const dx of [-2,0,2])for(const dy of [-2,0,2])for(const da of [-.005,0,.005]){
  const ts=p.tools.map((t,i)=>i===1?{...t,x:t.x+dx,y:t.y+dy,a:t.a+da}:t);
  assert.deepEqual(R.resolve(l,[1],ts).bundle.hits,[true,true]);
 }
 const alternate={...l,actions:[l.actions[5],l.actions[1],l.actions[0]]};
 assert.deepEqual(X.replay(alternate).result.bundle.hits,[true,true],'both windows can also be opened first');
});

test('opposite rays share the first mirror and the red wheel never dims the blue route',()=>{
 const l=L[720],p=X.replay(l);
 assert.equal(l.puzzle.sourceNumber,289);
 const wheel=[0,1,2,3].map(i=>R.resolve(l,[i],p.tools).bundle);
 assert.deepEqual(wheel.map(r=>r.hits),[[false,true],[true,true],[false,true],[false,true]]);
 assert.deepEqual(wheel.map(r=>r.receivers[1].energy),Array(4).fill(wheel[0].receivers[1].energy));
 assert.ok(wheel[0].receivers[0].purity<.6&&wheel[1].receivers[0].purity>.99);
 assert.deepEqual(X.replay(l,{omitTool:'shared-turn'}).result.bundle.hits,[false,false]);
 assert.deepEqual(X.replay(l,{omitTool:'blue-turn'}).result.bundle.hits,[true,false]);
 for(const dx of [-2,0,2])for(const dy of [-2,0,2])for(const da of [-.006,0,.006]){
  const ts=p.tools.map((t,i)=>i===0?{...t,x:t.x+dx,y:t.y+dy,a:t.a+da}:t);
  assert.deepEqual(R.resolve(l,[1],ts).bundle.hits,[true,true]);
 }
 const swapped=p.tools.map((t,i)=>{const {x,y,a}=p.tools[1-i];return {...t,x,y,a};});
 assert.deepEqual(R.resolve(l,[1],swapped).bundle.hits,[true,true],'the tray mirrors are interchangeable');
 const alternate={...l,actions:[l.actions[3],l.actions[1],l.actions[0]]};
 assert.deepEqual(X.replay(alternate).result.bundle.hits,[true,true]);
});
