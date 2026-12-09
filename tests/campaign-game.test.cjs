const test=require('node:test'),assert=require('node:assert/strict'),{create}=require('./game-harness.cjs');
const h=create(),{g,get,set,step,pointer,screenPointer,tap,registration}=h;
const O=g.LightOptics,R=g.LightRoomControls,P=g.LightPortrait;
function selectLevel(id,bot=false){set('bot',bot);set('level',String(id));set('start');step();}
function manualAction(action,l){
 if(get().complete)return;
 if(action.kind==='wait'){step(Math.max(3,Math.ceil((action.duration||.5)/.24)));return;}
 if(action.kind==='control'){
  const i=l.controls.findIndex(c=>c.id===action.id),c=l.controls[i];assert.ok(R.isInteractive(c));
  if(c.stops){
   const from=get().room[i],a=R.center(c,from),b=R.center(c,action.value);pointer('pointerdown',a);
   for(let k=1;k<=15;k++)pointer('pointermove',R.center(c,from+(action.value-from)*k/15));
   pointer('pointerup',b);step();
  }else{let guard=R.count(c);while(get().room[i]!==action.value&&guard-->0)tap(R.anchor(c,get().room[i],l));}
  assert.equal(get().room[i],action.value,'manual control '+action.id);return;
 }
 const i=l.solution.findIndex(p=>p.id===action.id),goal={...l.solution[i],...action};let p=get().objects[i];
 if(p.placed)tap(p);
 if(action.placed===false){set('returnTool');step();return;}
 // Returning a prepared optic is a normal player action when a wall blocks
 // translation/rotation; use the tray to move it into the next chamber.
 if(p.placed&&(p.x!==goal.x||p.y!==goal.y)&&!O.toolFits({...p,x:goal.x,y:goal.y},R.placementWalls(l,get().room))){set('returnTool');step();p=get().objects[i];}
 if(!p.placed){
  screenPointer('pointerdown',P.toolTrayPos(i,get().objects));const held=get().objects[i],walls=R.placementWalls(l,get().room);let stage=null;
  const free=q=>get().objects.filter(o=>o.placed).every(o=>O.dist(o,q)>105)&&(l.controls||[]).every((c,ci)=>!R.isInteractive(c)||O.dist(R.anchor(c,get().room[ci],l),q)>60);
  for(let y=170;y<=530&&!stage;y+=20)for(let x=115;x<=845&&!stage;x+=20){const q={x,y};if(free(q)&&O.toolFits({...goal,...q,a:held.a},walls)&&O.toolFits({...goal,...q},walls))stage=q;}
  assert.ok(stage,'manual staging space for '+goal.id);
  pointer('pointermove',stage);pointer('pointerup',stage);step();
  assert.equal(get().selected,goal.id,'tray selects the intended optic');
  set('toola',O.angleDiff(0,goal.a+P.angleFor(get().level))*180/Math.PI);step();
  pointer('pointerdown',stage);pointer('pointermove',goal);pointer('pointerup',goal);step();
 }else{
  assert.equal(get().selected,goal.id,'the optic center is not covered by a room control');
  if(p.x!==goal.x||p.y!==goal.y){pointer('pointerdown',p);pointer('pointermove',goal);pointer('pointerup',goal);step();}
  set('toola',O.angleDiff(0,goal.a+P.angleFor(get().level))*180/Math.PI);step();
 }
 const actual=get().objects[i];assert.ok(actual.placed,'manual placement '+goal.id);
 assert.ok(O.dist(actual,goal)<.01,'manual position '+goal.id);assert.ok(Math.abs(O.angleDiff(actual.a,goal.a))<.001,'manual angle '+goal.id);
}

for(const id of g.LightCampaignOrder){
 const l=g.LightLevels[id];
 test(l.displayNumber+' · bot executes timed mechanism actions using the live game',()=>{
  selectLevel(id,true);step(Math.ceil(((get().openingRoute?.duration??g.LightChoreography.durationFor(id))+1)/.24));
  assert.equal(get().complete,true,l.name+' bot: '+get().phase);assert.equal(get().hits,l.targets.length);
  const snapshot=registration.snapshot.save();registration.snapshot.restore(snapshot);assert.ok(get().complete&&get().paused);
  assert.deepEqual(Array.from(get().room),Array.from(snapshot.room));
 });
 test(l.displayNumber+' · pointer/fine controls can execute its reference solution',()=>{
  selectLevel(id,false);
  for(const action of g.LightCampaignReplay.actionsFor(l))manualAction(action,l);
  step(3);assert.equal(get().complete,true,l.name+' manual');assert.equal(get().hits,l.targets.length);
 });
}

test('a dark latched key survives save/restore and undo restores the previous move',()=>{
 const archiveLatchId=275; // Fixed v3 storage ID, not the rolling campaign length.
 assert.ok(!g.LightCampaignOrder.includes(archiveLatchId));
 const id=archiveLatchId,l=g.LightLevels[id];selectLevel(id,false);
 const actions=g.LightCampaignReplay.actionsFor(l);manualAction(actions[0],l);step(3);
 const latch=l.controls.findIndex(c=>c.kind==='latch');assert.equal(get().room[latch],1);
 const keyTool=get().objects[0];tap(keyTool);set('toola',O.angleDiff(0,keyTool.a+.15+P.angleFor(id))*180/Math.PI);step();
 assert.equal(get().room[latch],1);assert.ok(!get().sensors.find(q=>q.controlIndex===latch).lit,'the saved key is already dark');
 const snapshot=registration.snapshot.save();set('start');assert.equal(get().room[latch],0);
 registration.snapshot.restore(snapshot);assert.equal(get().room[latch],1);set('pause',false);
 for(const action of actions.slice(1))manualAction(action,l);step(3);assert.ok(get().complete);
 selectLevel(228,false);const c=g.LightLevels[get().level].controls[0];tap(c.anchor);
 assert.equal(get().room[0],c.answer);set('undo');assert.equal(get().room[0],c.initial);
 assert.ok(!registration.scene.controls.some(c=>c.id==='hint'),'no instructional hint control is exposed');
});

test('puzzle navigation reaches 201 and stops at 278 without exposing legacy teaching scenes',()=>{
 selectLevel(g.LightCampaignOrder[199],true);step(Math.ceil(((get().openingRoute?.duration??g.LightChoreography.durationFor(g.LightCampaignOrder[199]))+1)/.24));
 set('next');assert.equal(get().level,g.LightCampaignOrder[200]);
 selectLevel(g.LightCampaignOrder.at(-1),true);step(Math.ceil(((get().openingRoute?.duration??g.LightChoreography.durationFor(g.LightCampaignOrder.at(-1)))+1)/.24));
 assert.ok(get().complete);set('next');assert.equal(get().level,g.LightCampaignOrder.at(-1));
 assert.equal(g.LightLevelOrder.length,278);assert.ok(!registration.scene.controls.some(c=>c.id==='area'));
 selectLevel(g.LightCampaignOrder[0],false);set('next');assert.equal(get().level,g.LightCampaignOrder[1],'recording navigation does not require solving');
});

test('rejected legacy or unknown-revision snapshots cannot change the current scene',()=>{
 selectLevel(0,false);const legacy=registration.snapshot.save();
 selectLevel(g.LightCampaignOrder[0],false);const modern=registration.snapshot.save();
 selectLevel(g.LightCampaignOrder[54],false);
 const before=JSON.stringify(registration.snapshot.save());
 for(const corrupt of [
  {...legacy,room:{corrupt:true}},
  {...modern,sceneRevision:'foreign-unknown',objects:null,elapsed:NaN,waiting:'corrupt'},
  {...modern,sceneRevision:'foreign-unknown'},
  {...modern,sceneRevision:undefined,objects:null},
  {...modern,room:[999]},
  {...modern,waiting:'corrupt'},
  {...modern,musicOffset:NaN}
 ]){
  assert.throws(()=>registration.snapshot.restore(corrupt));
  assert.equal(JSON.stringify(registration.snapshot.save()),before,'restore rejection is atomic');
 }
});

test('the visible rotate button on a tunnel is an actual touch target',()=>{
 const id=306,l=g.LightLevels[id];selectLevel(id,false); // Original tunnel control touch target.
 const i=l.controls.findIndex(c=>c.kind==='tunnel'),c=l.controls[i],value=get().room[i];
 const knob=O.add(c.anchor,O.rot(O.V(0,-(c.width||70)*.5-12),(c.a||0)+value*Math.PI/2));
 tap(knob);assert.equal(get().room[i],R.nextValue(c,value));step(2);assert.ok(get().complete);
});
