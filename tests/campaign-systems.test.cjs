const test=require('node:test'),assert=require('node:assert/strict');
const levels=require('../src/campaign-systems.js'),R=require('../src/room-controls.js'),X=require('../src/campaign-replay.js');
const at=n=>levels.find(l=>l.displayNumber===n),copy=l=>structuredClone(l);
const omitSource=(l,index)=>{const scene=copy(l),sources=[scene.source,...scene.extraSources||[]];sources.splice(index,1);scene.source=sources.shift();scene.extraSources=sources;return scene;};

test('128 and139 require both real incident beams at each high-power focus',()=>{
 for(const n of [128,139]){
  const l=at(n),full=X.replay(l);assert.equal(full.result.bundle.count,l.targets.length);
  for(let i=0;i<2;i++){
   const one=X.replay(omitSource(l,i));
   assert.equal(one.result.bundle.hits[0],false,'one source cannot substitute for the focused pair');
   if(n===139)assert.deepEqual(one.result.bundle.hits,[false,false]);
  }
 }
});

test('143 reuses its prism after the violet key opens the white room',()=>{
 const l=at(143),final=X.replay(l),key=l.controls.findIndex(c=>c.kind==='latch');
 assert.equal(final.room[key],1);assert.equal(final.result.sensors[0].lit,false);
 assert.deepEqual(final.result.bundle.hits,[true,true]);
 const early=X.initial(l);X.apply(l,early,l.actions.at(-1));
 assert.equal(early.room[key],0);assert.equal(early.result.bundle.hits[0],false);
 X.apply(l,final,{kind:'control',id:'weight',value:0});
 assert.deepEqual(final.result.bundle.hits,[false,true],'the weight still holds the service door');
});

test('154 clear light and either wrong wheel color cannot qualify the green receiver',()=>{
 const l=at(154);
 for(const value of [0,1,3])assert.equal(R.resolve(l,[value],[]).bundle.count,0);
 assert.equal(R.resolve(l,[2],[]).bundle.count,1);
});

test('166 and167 use the split to meet distinct component ratios',()=>{
 for(const [n,wanted] of [[166,1],[167,2]]){
  const l=at(n),final=X.replay(l),wrong=R.resolve(l,[],[]);
  assert.ok(Math.abs(final.result.bundle.receivers[0].mixRatio-wanted)<.05);
  assert.equal(wrong.bundle.count,0);
 }
});

test('169 rejects incident blue even when red and green are both bright enough',()=>{
 const l=at(169),mixed=R.resolve(l,[],[]).bundle.receivers[0];
 assert.ok(mixed.mixedCore.every(e=>e>3));assert.equal(mixed.eligible,false);
 assert.equal(X.replay(l).result.bundle.count,1);
});

test('176 requires its parked coating during the earlier key step',()=>{
 const l=at(176),final=X.replay(l),without=X.replay(l,{omitTool:l.solution[0].id});
 assert.equal(final.result.bundle.count,1);assert.equal(final.result.sensors[0].lit,false);
 assert.equal(without.result.bundle.count,0);
 assert.equal(l.solution[0].type,'blueDichroic');
});

test('187 loses the live gate immediately when its second eye loses light',()=>{
 const l=at(187),pose=X.replay(l),dual=l.controls.findIndex(c=>c.kind==='dual');
 assert.equal(pose.room[dual],1);
 pose.tools[0].a+=.3;X.resolve(l,pose);
 assert.equal(pose.room[dual],0);assert.equal(pose.result.bundle.count,0);
 assert.deepEqual(pose.result.sensors.map(s=>s.lit),[true,false]);
});

test('188 and189 cannot substitute an eye beam for the service supply',()=>{
 for(const n of [188,189]){
  const l=at(n),pose=X.replay(l),p=pose.tools[0],target=l.targets[0];
  const source=n===188?l.extraSources[0]:l.fixed[0];
  // Compute the mirror normal that aims the control branch directly at the goal.
  const incoming=n===188?Math.atan2(p.y-source.y,p.x-source.x):0;
  const outgoing=Math.atan2(target.y-p.y,target.x-p.x);
  p.a=(incoming+outgoing-Math.PI)/2;
  X.resolve(l,pose);
  assert.equal(pose.result.bundle.count,0,'an unqualified eye beam must not replace the service source');
 }
});

test('lighthouse diagnostics201–203 keep a lit reference station on arrival',()=>{
 for(const n of [201,202,203]){
  const l=at(n),pose=X.initial(l);X.resolve(l,pose);
  assert.equal(pose.result.bundle.count,1,'a useful live comparison is visible');
  assert.ok(pose.result.bundle.count<l.targets.length);
  assert.equal(X.replay(l).result.bundle.count,l.targets.length);
 }
});

test('213 must visit the alternate lever position before returning to the initial position',()=>{
 const l=at(213),initial=X.initial(l);X.resolve(l,initial);
 assert.equal(initial.result.bundle.count,0);
 const final=X.replay(l),lever=l.controls.findIndex(c=>c.kind==='gate'),key=l.controls.findIndex(c=>c.kind==='latch');
 assert.equal(final.room[lever],initial.room[lever]);assert.equal(final.room[key],1);
 assert.equal(final.result.bundle.count,1);
});

test('216 reads the full green passband and fails when either final supply is missing',()=>{
 const l=at(216),full=X.replay(l),mixed=full.result.bundle.receivers[1];
 assert.deepEqual(full.result.bundle.hits,[true,true]);
 assert.ok(Math.abs(mixed.mixedCore[0]-60.48)<.01);assert.ok(Math.abs(mixed.mixedCore[1]-59)<.01);
 assert.ok(mixed.mixRatio>.95&&mixed.mixRatio<1.1);
 for(const [id,value] of [['green-wheel',1],['green-wheel',3],['weight',0]]){
  const pose=X.replay(l);X.apply(l,pose,{kind:'control',id,value});
  assert.equal(pose.result.bundle.hits[1],false);
  assert.equal(pose.result.bundle.hits[0],true,'the red buoy remains a visible diagnostic');
 }
});
