const assert=require('node:assert/strict'), test=require('node:test'), crypto=require('node:crypto');
const O=require('../src/optics.js'), L=require('../src/levels.js'), R=require('../src/room-controls.js'), C=require('../src/choreography.js');
const order=globalThis.LightLevelOrder, at=n=>L[order[n-1]];
const answer=l=>(l.controls||[]).map(c=>c.answer);
function score(l,tools,positions,targets=l.targets){return O.spectralBundle(O.sourcesFor(l),[...(l.fixed||[]),...tools],targets,R.walls(l,positions));}
test('Harbor rooms append with new IDs while every later legacy room and archive stays unchanged',()=>{
 const original=crypto.createHash('sha256').update(JSON.stringify(L.slice(0,216))).digest('hex');
 assert.equal(original,'a30d559d1edbc3216327eeebd1fca9bab14b0904a58e9614f2fc014c49a003c3','all original optical layouts retain their persistent IDs');
 assert.deepEqual(order.slice(0,36),Array.from({length:36},(_,i)=>216+i));
 assert.deepEqual(globalThis.LightLegacyLevelOrder.slice(0,36),[16,17,36,37,38,39,40,41,18,42,19,43,44,45,46,47,20,48,21,49,50,51,52,53,54,22,55,56,57,58,59,60,61,62,63,64]);
 const hash=crypto.createHash('sha256').update(JSON.stringify(globalThis.LightLegacyLevelOrder.slice(36).map(id=>[id,L[id],globalThis.LightLevelLessons[id]]))).digest('hex');
 assert.equal(hash,'b8ff87c0fc226dd984db720d53fef31b948ca7355c9a89dc3d827d984f933d4e');
});
test('new devices and prisms arrive in separate tutorial groups',()=>{
 assert.ok(Array.from({length:12},(_,i)=>at(i+1)).every(l=>!l.controls));
 assert.ok(Array.from({length:6},(_,i)=>at(i+13)).every(l=>l.controls.every(c=>c.kind==='gate')));
 assert.equal(at(17).controls.length,2);
 assert.ok(Array.from({length:3},(_,i)=>at(i+19)).every(l=>l.controls.every(c=>c.kind==='rail')));
 assert.ok(Array.from({length:3},(_,i)=>at(i+22)).every(l=>l.controls.map(c=>c.kind).join(',')==='gate,rail'));
 assert.ok(Array.from({length:24},(_,i)=>at(i+1)).every(l=>[...l.solution,...(l.fixed||[])].every(t=>t.type==='mirror')));
 assert.ok(at(25).starts.p?.placed&&!at(27).starts);
});
for(let n=1;n<=36;n++){
 const l=at(n),id=order[n-1];
 test(n+' · '+l.name+' has a physical solution; each movable optic and device matters',()=>{
  const initial=R.initial(l), goal=answer(l), first=l.solution.filter(p=>l.starts?.[p.id]).map(p=>({...p,...l.starts[p.id]}));
  assert.ok(score(l,first,initial).count<l.targets.length,'not solved on arrival');
  const solved=score(l,l.solution,goal), walls=R.walls(l,goal), onArrival=R.walls(l,initial);
  assert.equal(solved.count,l.targets.length);
  for(const p of [...(l.fixed||[]),...first])assert.ok(O.toolFits(p,onArrival),p.id+' does not intersect the initial room');
  for(const [i,t] of l.targets.entries()){
   assert.ok(solved.receivers[i].nominalDistance<1e-5,'nominal beam reaches target '+i);
   assert.ok(!walls.some(w=>O.inWall(t,w,t.r+2)));
   for(const other of l.targets.slice(i+1))assert.ok(O.dist(t,other)>t.r+other.r+5,'separate receiver bodies');
  }
  for(const p of l.solution)assert.ok(score(l,l.solution.filter(q=>p!==q),goal,l.targets.map(t=>({...t,minReflections:0}))).count<l.targets.length,p.id);
  for(const [i,c] of (l.controls||[]).entries()){
   assert.notEqual(c.initial,c.answer);
   const wrong=goal.slice();wrong[i]=initial[i];
   assert.ok(score(l,l.solution,wrong).count<l.targets.length,c.id+' blocks one necessary path');
   if(c.kind==='gate')assert.equal(R.walls(l,wrong).filter(w=>w.id.startsWith(c.id+'-door-')).length,1);
   else{
    const midpoint=R.center(c,.5);assert.ok(Math.abs(R.progress(c,midpoint)-.5)<1e-8);
    assert.ok(O.inWall(midpoint,R.walls(l,wrong,{index:i,value:.5}).find(w=>w.id===c.id)));
   }
  }
 });
 test(n+' · '+l.name+' has continuous bot input, legal placement and enough time',()=>{
  let previous=C.sample(0,id), duration=C.durationFor(id);
  assert.ok(duration<l.limit-3);
  for(let t=.015;t<=duration;t+=.015){
   const pose=C.sample(t,id);
   assert.ok(O.dist(previous.cursor,pose.cursor)<15,'cursor jump at '+t);
   for(const p of pose.tools.filter(p=>p.placed))
    assert.ok(O.toolFits(p,R.walls(l,pose.room,pose.roomPreview)),p.id+' touches a wall at '+t);
   previous=pose;
  }
  const last=C.sample(duration,id);
  assert.ok(last.done);
  assert.deepEqual(last.room,answer(l));
  assert.equal(score(l,last.tools,last.room).count,l.targets.length);
 });
}
test('final rooms reflect only the needed edge of the dispersed fan',()=>{
 for(const n of [34,35,36]){
  const l=at(n);
  const scatter=O.sourcesFor(l)[0],solution=[...(l.fixed||[]),...l.solution],walls=R.walls(l,answer(l));
  const chosen=n===34?650:410;
  assert.ok(O.trace(scatter,solution,chosen,0,walls).segments.some(seg=>seg.endSurface.startsWith('optic:edge:')));
  for(const wavelength of n===34?[410]:n===35?[530]:[650,530]){
   assert.ok(!O.trace(scatter,solution,wavelength,0,walls).segments.some(seg=>seg.endSurface.startsWith('optic:edge:')));
  }
 }
});
