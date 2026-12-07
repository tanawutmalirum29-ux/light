const test=require('node:test');
const assert=require('node:assert/strict');
const {create}=require('./game-harness.cjs');

// Keep the real choreography, room solver, receiver qualification and controller.
// The harness supplies only a deterministic clock, DOM and paint surface.
const h=create(),{g,get,set,step,registration}=h;
const O=g.LightOptics,P=g.LightPortrait,R=g.LightRoomControls,C=g.LightChoreography;
const order=Array.from(g.LightCampaignOrder),origin={x:320,y:717};
const referencePoses=new Map();
// Geometry fixtures use storage IDs so catalog insertions cannot retarget them.
const stagedCompletionRegressions=new Set([518,550,557,571,582,606,637,642]);
const copy=value=>JSON.parse(JSON.stringify(value));
const close=(a,b,message,tolerance=1e-6)=>assert.ok(Math.abs(a-b)<=tolerance,`${message}: ${a} != ${b}`);
const sameAngle=(a,b,message)=>close(O.angleDiff(a,b),0,message);
const upright=(angle,id,message)=>sameAngle(angle+P.angleFor(id),0,message);
function beats(route){
 let start=0;
 return route.steps.map((step,index)=>{const beat={step,index,start,end:start+step[1]};start=beat.end;return beat;});
}
function sample(id,route,time){return C.sample(time,id,false,route);}
function routeFor(id,placement='upright',pacing='brisk',from=origin){return C.openingFrom(id,from,false,pacing,placement);}
function select(id,speed=1){
 set('shotPreset','classic');set('autoNext',false);set('clipCount',1);
 set('timer',false);set('cinematic',false);set('bot',true);set('speed',speed);
 set('level',String(id));set('start');step();
}
function currentRoute(){const r=get().openingRoute;return routeFor(get().level,r.placement,r.pacing,r.origin);}
function physical(state){
 return copy({level:state.level,objects:state.objects,room:state.room,elapsed:state.elapsed,
  pointer:state.pointer,selected:state.selected,finish:state.finish,hits:state.hits});
}
function placedFits(id,pose,label){
 const level=g.LightLevels[id],walls=R.placementWalls(level,pose.room,pose.roomPreview);
 for(const tool of pose.tools){
  if(!tool.placed)continue;
  assert.ok(O.toolFits(tool,walls),`${label}: ${tool.id} overlaps a wall or reserved doorway`);
  assert.ok(O.geom(tool).every(p=>p.x>=O.B.x-1e-6&&p.x<=O.B.x+O.B.w+1e-6&&p.y>=O.B.y-1e-6&&p.y<=O.B.y+O.B.h+1e-6),
   `${label}: ${tool.id} leaves the physical board`);
 }
}

test('upright creator plans leave authored data and the archived plans unchanged',()=>{
 const authored=JSON.stringify(order.map(id=>g.LightLevels[id]));
 const archive=JSON.stringify(order.map(id=>({id,steps:C.stepsFor(id),duration:C.durationFor(id),
  routes:['classic','thoughtful','concise','brisk'].map(pacing=>C.openingFrom(id,origin,false,pacing).steps)})));
 for(const id of order)for(const pacing of ['classic','thoughtful','concise','brisk']){
  const route=routeFor(id,'upright',pacing);
  assert.equal(route.placement,'upright');
  assert.ok(Number.isFinite(route.duration)&&route.duration>0);
  assert.ok(Array.isArray(route.placements));
  assert.ok(route.placements.every(p=>typeof p.id==='string'&&Number.isFinite(p.start)&&Number.isFinite(p.end)&&p.start<p.end));
  assert.equal(Object.hasOwn(C.openingFrom(id,origin,false,pacing),'placements'),false,
   'preserved legacy routes do not acquire a new completion gate');
 }
 assert.equal(JSON.stringify(order.map(id=>g.LightLevels[id])),authored);
 assert.equal(JSON.stringify(order.map(id=>({id,steps:C.stepsFor(id),duration:C.durationFor(id),
  routes:['classic','thoughtful','concise','brisk'].map(pacing=>C.openingFrom(id,origin,false,pacing).steps)}))),archive);
});

for(const id of order){
 const level=g.LightLevels[id],number=level.displayNumber;
 test(`${number} · fresh mirrors remain upright through release and use a separate handle rotation`,()=>{
  const route=routeFor(id),timeline=beats(route),legacy=routeFor(id,'legacy');
  const expected=new Map();
  for(const s of legacy.steps)if(s[0]==='lift'){
   const list=expected.get(s[3])||[];list.push(s);expected.set(s[3],list);
  }
  let freshMirrors=0;const insertedTurns=new Set();
  for(const beat of timeline){
   const s=beat.step;if(s[0]!=='lift')continue;
   const toolId=s[3],definition=level.solution.find(p=>p.id===toolId),old=expected.get(toolId)?.shift();
   assert.ok(old,`${number}: a fresh placement corresponds to an authored pickup`);
   if(!O.isMirror(definition.type)){
    for(const index of [3,6,7,8])assert.equal(s[index],old[index],'prism/lens pickup endpoints remain authored');
    continue;
   }
   freshMirrors++;
   for(const fraction of [.00001,.15,.35,.5,.75,.95,.99999]){
    const pose=sample(id,route,beat.start+s[1]*fraction),tool=pose.tools.find(p=>p.id===toolId);
    upright(tool.a,id,`${number}/${toolId}: pickup angle at ${fraction}`);
    assert.equal(tool.placed,false,'carried mirrors do not interact with the optical field');
    assert.equal(pose.cursor.down,true);
   }
   const before=sample(id,route,beat.end-1e-6),after=sample(id,route,beat.end+1e-6);
   const released=after.tools.find(p=>p.id===toolId),held=before.tools.find(p=>p.id===toolId);
   assert.equal(released.placed,true);
   upright(released.a,id,`${number}/${toolId}: upright on release`);
   close(released.x,s[6],'released x');close(released.y,s[7],'released y');
   assert.ok(O.dist(held,released)<.001,'placing the mirror cannot teleport it');
   sameAngle(held.a,released.a,'placing the mirror cannot snap its angle');
   if(Math.abs(O.angleDiff(released.a,old[8]))>1e-6){
    const turn=timeline.slice(beat.index+1).find(b=>['lift','drag','rotate','return'].includes(b.step[0])&&b.step[3]===toolId);
    assert.equal(turn?.step[0],'rotate',`${number}/${toolId}: rotate before carrying out further optical work`);
    insertedTurns.add(turn.index);
    assert.ok(turn.step[1]>=.25,'the separate rotation must occupy a visible interval');
    sameAngle(turn.step[6],released.a,'rotation starts at the released orientation');
    sameAngle(turn.step[7],old[8],'rotation ends at the authored optical orientation');
    const reach=timeline[turn.index-1].step;
    assert.equal(reach[0],'move','the cursor reaches the real handle before turning');
    close(reach[3],released.x+83*Math.cos(released.a),'handle reach x');
    close(reach[4],released.y+83*Math.sin(released.a),'handle reach y');
    const initial=sample(id,route,turn.start+1e-8);
    for(const [controlIndex,control] of (level.controls||[]).entries()){
     if(!R.isInteractive(control))continue;
     assert.ok(O.dist(initial.cursor,R.anchor(control,initial.room[controlIndex],level))>=29,
      `${number}/${toolId}: grabbing the mirror handle must not activate ${control.id}`);
     if(control.kind==='tunnel'){
      const knob=O.add(control.anchor,O.rot(O.V(0,-(control.width||70)*.5-12),
       (control.a||0)+Math.round(initial.room[controlIndex])*Math.PI/2));
      assert.ok(O.dist(initial.cursor,knob)>=18,`${number}/${toolId}: handle is outside the tunnel button`);
     }
    }
    for(const fraction of [.1,.5,.9]){
     const pose=sample(id,route,turn.start+turn.step[1]*fraction),tool=pose.tools.find(p=>p.id===toolId);
     assert.equal(tool.placed,true);assert.equal(pose.cursor.down,true);
     close(tool.x,released.x,'rotate in place x');close(tool.y,released.y,'rotate in place y');
     close(pose.cursor.x,tool.x+83*Math.cos(tool.a),'cursor follows handle x');
     close(pose.cursor.y,tool.y+83*Math.sin(tool.a),'cursor follows handle y');
    }
   }
  }
  assert.ok([...expected.values()].every(list=>list.length===0),'authored pickups are neither lost nor duplicated');
  const oldMirrors=legacy.steps.filter(s=>s[0]==='lift'&&O.isMirror(level.solution.find(p=>p.id===s[3]).type)).length;
  assert.equal(freshMirrors,oldMirrors);
  assert.equal(route.placements.length,freshMirrors,'each new mirror pickup has one complete placement interval');
  // Sample geometry along every moving optical/control action. Include the
  // whole rotation arc, since legal start and end angles do not imply a legal turn.
  for(const {step:s,index,start,end} of timeline){
   if(!['lift','drag','rotate','rail','switch'].includes(s[0]))continue;
   const intervals=s[0]==='rotate'?Math.max(24,Math.ceil(Math.abs(s[7]-s[6])/.02)):
    s[0]==='drag'?Math.max(20,Math.ceil(Math.hypot(s[6]-s[4],s[7]-s[5])/4)):20;
   for(let n=0;n<=intervals;n++){
    const pose=sample(id,route,start+(end-start)*n/intervals+1e-8);
    placedFits(id,pose,`${number}/${s[0]}/${n}`);
    if(insertedTurns.has(index))assert.ok(pose.cursor.x>=O.B.x+14-1e-6&&pose.cursor.x<=O.B.x+O.B.w-14+1e-6&&
     pose.cursor.y>=O.B.y+14-1e-6&&pose.cursor.y<=O.B.y+O.B.h-14+1e-6,
     `${number}/${s[3]}: the entire new handle rotation stays reachable inside the board`);
   }
  }
 });
}

for(const speed of [.5,1,4])for(const id of order){
 const level=g.LightLevels[id];
 test(`${level.displayNumber} · upright playback physically solves at ${speed}x`,t=>{
  select(id,speed);
  assert.equal(get().openingRoute.placement,'upright');
  const route=currentRoute(),maximum=Math.ceil((route.duration+1.5)/(.06*speed))+5;
  let solved=get();
  for(let frame=0;frame<maximum&&!solved.finish;frame++){
   step();
   solved=get();const walls=R.placementWalls(level,solved.room);
   for(const tool of solved.objects)if(tool.placed)assert.ok(O.toolFits(tool,walls),
    `${level.displayNumber}/${tool.id}: live controller admits an illegal pose`);
  }
  assert.equal(solved.finish?.reason,'solved',`${level.displayNumber}: ${solved.phase}`);
  assert.equal(solved.hits,level.targets.length);
  assert.ok(solved.receivers.every(receiver=>receiver.eligible&&receiver.status==='locked'));
  assert.ok(!route.placements.some(p=>solved.elapsed>=p.start&&solved.elapsed<p.end),
   'a valid temporary light path cannot cut off a fresh mirror placement');
  if(!referencePoses.has(id))referencePoses.set(id,g.LightCampaignReplay.replay(level).tools);
  const displaced=solved.objects.filter(p=>p.placed&&O.isMirror(p.type)).flatMap(p=>{
   const goal=referencePoses.get(id).find(q=>q.id===p.id),distance=O.dist(p,goal);
   return distance>.05?[{id:p.id,distance,x:p.x,y:p.y,goalX:goal.x,goalY:goal.y}]:[];
  });
  if(displaced.length)t.diagnostic('Solved before final mirror position: '+JSON.stringify({number:level.displayNumber,speed,
   elapsed:solved.elapsed,kind:sample(id,route,solved.elapsed).kind,displaced}));
  if(stagedCompletionRegressions.has(id))assert.equal(displaced.length,0,
   'the new staging position must be released at its authored destination before completion');
  const pendingTurns=[],timeline=beats(route);
  for(const beat of timeline){
   if(beat.step[0]!=='lift'||beat.end>solved.elapsed)continue;
   const tool=solved.objects.find(p=>p.id===beat.step[3]);
   if(!tool?.placed||!O.isMirror(tool.type)||Math.abs(O.angleDiff(tool.a+P.angleFor(id),0))>1e-6)continue;
   const next=timeline.slice(beat.index+1).find(b=>['lift','drag','rotate','return'].includes(b.step[0])&&b.step[3]===tool.id);
   if(next?.step[0]==='rotate'&&next.start>solved.elapsed&&Math.abs(O.angleDiff(next.step[6],next.step[7]))>1e-6)
    pendingTurns.push({id:tool.id,rotateAt:next.start,from:next.step[6],to:next.step[7]});
  }
  assert.deepEqual(pendingTurns,[],'a fresh mirror must perform its required visible turn before the take ends');
 });
}

test('qualified staged light remains live through save and restore until the mirror placement releases',()=>{
 const id=557;select(id,4); // The Vertical Pipe has a qualified staging window.
 const route=currentRoute();let window=null;
 for(let frame=0;frame<2000&&!get().finish;frame++){
  step();const s=get(),active=route.placements.find(p=>s.elapsed>=p.start&&s.elapsed<p.end);
  if(active&&s.hits===g.LightLevels[id].targets.length&&s.receivers.every(r=>r.eligible&&r.status==='locked')){window=active;break;}
 }
 assert.ok(window,'the regression fixture has a genuine qualified path at its temporary staging point');
 assert.equal(get().finish,null);
 const saved=registration.snapshot.save(),before=physical(get());
 registration.snapshot.restore(saved);
 assert.deepEqual(physical(get()),before);assert.equal(get().paused,true);
 step(20);assert.deepEqual(physical(get()),before);
 set('pause',false);
 for(let frame=0;frame<100&&!get().finish;frame++)step();
 assert.equal(get().finish?.reason,'solved');
 assert.ok(get().elapsed>=window.end);
 const expected=g.LightCampaignReplay.replay(g.LightLevels[id]).tools.find(p=>p.id===window.id);
 const actual=get().objects.find(p=>p.id===window.id);
 close(actual.x,expected.x,'staged mirror final x');close(actual.y,expected.y,'staged mirror final y');
});

test('each creator preset and a prepared recording select the upright route',()=>{
 for(const preset of ['classic','short','predict','relaxed']){
  set('shotPreset',preset);set('level',String(order[6]));set('start');
  assert.equal(get().openingRoute.placement,'upright');
  registration.recording.prepareRestart();
  const before=JSON.stringify(registration.snapshot.save());
  assert.equal(registration.snapshot.save().openingPlacement,'upright');
  step(60);
  assert.equal(JSON.stringify(registration.snapshot.save()),before);
  registration.recording.launch();
 }
 select(order[6],1);
 registration.recording.prepareRestart();registration.recording.launch();step(100);
 const first=physical(get());
 registration.recording.prepareRestart();registration.recording.launch();step(100);
 assert.deepEqual(physical(get()),first);
});

// Use the published room identities so inserting a puzzle cannot swap the
// intended mirror pickup fixture for a different room.
const snapshotMirrorFixtures = [432, 438, 440, 501, 557, 631, 642];

test('new snapshots resume pickup and handle-turn poses without changing the timeline',()=>{
 let checked=0;
 for(const id of snapshotMirrorFixtures)for(const kind of ['lift','rotate']){
  const number=order.indexOf(id)+1;select(id,1);
  const route=currentRoute(),beat=beats(route).find(b=>b.step[0]===kind&&O.isMirror(g.LightLevels[id].solution.find(p=>p.id===b.step[3])?.type));
  assert.ok(beat,`${number} has a mirror ${kind} fixture`);
  const target=beat.start+beat.step[1]*.45;
  for(let frame=0;get().elapsed<target&&!get().finish&&frame<2000;frame++)step();
  assert.equal(get().finish,null,'the take remains live for the requested motion');
  const before=physical(get()),saved=registration.snapshot.save();
  assert.equal(saved.openingPlacement,'upright');
  registration.snapshot.restore(saved);
  assert.equal(get().openingRoute.placement,'upright');
  assert.deepEqual(physical(get()),before);
  step(10);assert.deepEqual(physical(get()),before,'restored takes start paused');
  set('pause',false);step(8,30);const continued=physical(get());
  registration.snapshot.restore(saved);set('pause',false);step(8,30);
  assert.deepEqual(physical(get()),continued,'replaying the saved motion is deterministic');
  checked++;
 }
 assert.equal(checked,14);
});

test('unmarked older snapshots retain their exact legacy pickup and resave the legacy placement mode',()=>{
 for(const id of snapshotMirrorFixtures){
  const number=order.indexOf(id)+1;select(id,1);
  const saved=registration.snapshot.save(),route=C.openingFrom(id,saved.openingOrigin,false,saved.openingPace);
  const beat=beats(route).find(b=>b.step[0]==='lift'&&O.isMirror(g.LightLevels[id].solution.find(p=>p.id===b.step[3])?.type));
  assert.ok(beat);
  const elapsed=beat.start+beat.step[1]*.45,pose=sample(id,route,elapsed);
  // Reconstruct an old-format mid-pickup save using the preserved published
  // timeline. The new optional placement marker did not exist in that format.
  const old={...saved,elapsed,playTime:elapsed,openingLook:0,predictionLeft:0,
   objects:copy(pose.tools),room:copy(pose.room),selected:pose.selected,finish:null,
   receiverFeedback:undefined,winTime:0};
  delete old.openingPlacement;
  registration.snapshot.restore(old);
  assert.equal(get().openingRoute.placement,'legacy');
  assert.equal(registration.snapshot.save().openingPlacement,'legacy');
  for(const tool of pose.tools){
   const actual=get().objects.find(p=>p.id===tool.id);
   for(const key of ['x','y','a'])close(actual[key],tool[key],`legacy ${number}/${tool.id}/${key}`);
   assert.equal(actual.placed,tool.placed);
  }
  close(get().pointer.x,pose.cursor.x,'legacy cursor x');close(get().pointer.y,pose.cursor.y,'legacy cursor y');
  set('pause',false);step(4,10);
  const expected=sample(id,route,get().elapsed);
  for(const tool of expected.tools){const actual=get().objects.find(p=>p.id===tool.id);sameAngle(actual.a,tool.a,'legacy continuation angle');}
  const again=registration.snapshot.save();registration.snapshot.restore(again);
  assert.equal(get().openingRoute.placement,'legacy');
  set('start');assert.equal(get().openingRoute.placement,'upright','a new take uses the corrected placement');
 }
});

test('malformed snapshot placement modes reject atomically while both supported modes round-trip',()=>{
 select(order[6],1);step(15);
 const saved=registration.snapshot.save(),before=JSON.stringify(saved);
 for(const openingPlacement of ['aimed','current','UPRIGHT','',null,0,false,{},[]]){
  assert.throws(()=>registration.snapshot.restore({...saved,openingPlacement}));
  assert.equal(JSON.stringify(registration.snapshot.save()),before,'rejected placement mode cannot reset the current take');
 }
 for(const openingPlacement of ['upright','legacy']){
  registration.snapshot.restore({...saved,openingPlacement});
  assert.equal(get().openingRoute.placement,openingPlacement);
  assert.equal(registration.snapshot.save().openingPlacement,openingPlacement);
 }
});
