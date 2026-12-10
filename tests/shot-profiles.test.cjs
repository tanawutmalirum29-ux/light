'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const L=require('../src/levels.js'),catalog=require('../src/puzzle-catalog.js'),X=require('../src/campaign-replay.js'),R=require('../src/room-controls.js');
const S=require('../src/shot-profiles.js'),O=require('../src/optics.js');
const sceneAt=display=>L[catalog.order[display-1]];
const sourceAt=source=>L[catalog.order.find(id=>L[id].puzzle.sourceNumber===source)];
const caption=(scene,pose,extra={})=>S.textForState({scene,room:pose.room,sensors:pose.result.sensors,hits:pose.result.bundle.hits,language:'en',...extra});

test('classic is opt-in presentation only; explicit presets are immutable and respect existing setting ranges',()=>{
 assert.equal(globalThis.LightShotProfiles,S);
 assert.equal(S.getPreset('not-a-preset'),S.presets.classic);
 assert.equal(S.getPreset('toString'),S.presets.classic);
 assert.equal(S.presets.classic.preserveSettings,true);
 for(const key of ['speed','endCard','finalHold','showStopwatch','clipCount','outroMode'])assert.equal(Object.hasOwn(S.presets.classic,key),false,'classic must preserve '+key);
 for(const p of S.presetList){
  assert.ok(Object.isFrozen(p));
  if(p.preserveSettings)continue;
  assert.ok(p.speed>=.25&&p.speed<=4);
  assert.ok(p.finalHold>=2&&p.finalHold<=10);
  assert.ok(p.openingSeconds>=0&&p.openingSeconds<=1.6);
  assert.ok(['compact','full','none'].includes(p.outroMode));
  assert.equal(p.captions,true);assert.equal(p.reactiveScene,true);
 }
 assert.ok(S.presets.predict.predictSeconds>0);
 assert.equal(S.presets.short.predictSeconds,0);
 assert.equal(S.presets.short.endCard,false);
});

test('all 289 rooms have English-only questions without modifying catalog or physical data',()=>{
 const before=JSON.stringify(L);
 for(const id of catalog.order){
  const scene=L[id];
  for(const language of ['th','en']){
   const text=S.forLevel(scene,language);
   for(const field of ['eyebrow','hook','question','success'])assert.ok(typeof text[field]==='string'&&text[field].length>0,scene.name+' '+field);
   assert.ok(text.question.endsWith('?'),scene.name+' has an opening question');
   assert.ok(Object.isFrozen(text));
   for(const value of Object.values(text))assert.doesNotMatch(value,/[\u0e00-\u0e7f]/);
  }
  assert.deepEqual(S.forLevel(scene,'unsupported'),S.forLevel(scene,'en'));
 }
 assert.equal(JSON.stringify(L),before);
 for(const preset of S.presetList)for(const value of [preset.label,preset.labelEn,preset.description])assert.doesNotMatch(value,/[\u0e00-\u0e7f]/);
 assert.ok(S.forLevel(null).hook);
 assert.ok(S.forLevel({category:'toString',puzzleSourceNumber:'toString'}).hook);
});

test('specific stories follow stable authored source numbers even if display order changes',()=>{
 const scene=sceneAt(7),copy={...scene,displayNumber:97,puzzle:{...scene.puzzle,displayNumber:97}};
 assert.equal(S.forLevel(scene).hook,S.forLevel(copy).hook);
 assert.equal(S.forLevel(copy,'en').eyebrow,'LEVEL 97');
 const other={...scene,puzzle:{...scene.puzzle,sourceNumber:1,category:'maze'}};
 assert.notEqual(S.forLevel(other).hook,S.forLevel(scene).hook);
 const pillar=sceneAt(10);
 assert.equal(pillar.extraSources.length,1,'the pillar room really has two emitters');
 assert.doesNotMatch(S.forLevel(pillar,'en').hook,/one (beam|source|emitter)/i);
});

test('level 7 captions distinguish live key illumination from a latch that remembers after the key goes dark',()=>{
 const scene=sceneAt(7),states=[];
 X.replay(scene,{onStep(pose){states.push(caption(scene,pose));}});
 assert.ok(states.some(s=>s.kind==='ready'&&s.lit===0));
 assert.ok(states.some(s=>s.kind==='gate'&&s.gateOpen));
 assert.ok(states.some(s=>s.kind==='memory'&&s.gateOpen&&s.text.includes('KEY DARK')));
 assert.ok(states.every(s=>s.kind!=='success'),'physical receiver counts alone are not round completion');
 const solved=X.replay(scene),finished=caption(scene,solved,{complete:true});
 assert.equal(finished.kind,'success');assert.equal(finished.targetLit,1);
});

test('level 8 reports its real 1/2 opening and 2/2 gate separately from the final receiver, and closes when one eye loses light',()=>{
 const scene=sceneAt(8),states=[];
 X.replay(scene,{onStep(pose){states.push(caption(scene,pose));}});
 assert.equal(states[0].lit,1,'the unobstructed first source already lights one eye');
 for(const lit of [1,2])assert.ok(states.some(s=>s.lit===lit&&s.total===2),'measured eye count '+lit);
 assert.ok(states.some(s=>s.lit===2&&s.gateOpen&&s.targetLit===0),'opening the gate does not falsely finish the puzzle');
 const final=X.replay(scene),dual=scene.controls.findIndex(c=>c.kind==='dual');
 const mirror=final.tools.find(p=>p.id==='second-eye');assert.ok(mirror);
 mirror.placed=false;
 const result=R.resolve(scene,final.room,final.tools);
 assert.equal(result.state[dual],0);
 const lost=caption(scene,{room:result.state,result});
 assert.equal(lost.gateOpen,false);assert.ok(lost.lit<lost.total);assert.equal(lost.kind,'sensors');
});

test('level 9 names a reached color only when its actual receiver is lit',()=>{
 const scene=sceneAt(9),states=[];
 X.replay(scene,{onStep(pose){states.push(caption(scene,pose));}});
 assert.ok(states.some(s=>s.kind==='color'&&s.text==='GREEN LIT · BLUE STILL DARK'&&s.targetLit===1));
 assert.equal(states.at(-1).targetLit,2);assert.notEqual(states.at(-1).kind,'success');
 const numeric=S.textForState({scene,hits:1,language:'en'});
 assert.equal(numeric.kind,'progress');assert.doesNotMatch(numeric.text,/GREEN|BLUE/);
 const measured=S.textForState({scene,hits:1,receivers:[{energy:100},{energy:0}],language:'en'});
 assert.equal(measured.targetLit,1);assert.notEqual(measured.kind,'color');
 const lingering=S.textForState({scene,receivers:[{status:'locked',qualifiesNow:false,glow:1},{status:'dark',qualifiesNow:false}],language:'en'});
 assert.equal(lingering.targetLit,0);assert.notEqual(lingering.kind,'color');
 const contradictory=S.textForState({scene,hits:[false,false],complete:true});
 assert.notEqual(contradictory.kind,'success');
});

test('sensor glow and duplicate readings cannot fabricate a live gate or completed challenge',()=>{
 const scene=sceneAt(8),index=scene.controls.findIndex(c=>c.kind==='dual'),room=R.initial(scene);
 const sensors=[{controlIndex:index,sensorIndex:0,lit:true},{controlIndex:index,sensorIndex:0,lit:true},{controlIndex:index,sensorIndex:1,lit:false,energy:100}];
 const one=S.textForState({scene,room,sensors,hits:0});
 assert.equal(one.lit,1);assert.equal(one.total,2);assert.equal(one.gateOpen,false);
 sensors[2].lit=true;
 const closed=S.textForState({scene,room,sensors,hits:0});
 assert.equal(closed.lit,2);assert.equal(closed.gateOpen,false,'actual room state also determines whether the gate is open');
});

test('level 15 completion describes matched spectra without assuming an RGB color name',()=>{
 const scene=sceneAt(15),pose=X.replay(scene);
 assert.ok(scene.targets.every(t=>t.mode==='mixed'));
 assert.equal(pose.result.bundle.count,2);
 // Equal spectral-band energy is not the same as equal display-RGB channels.
 // Report the measured target condition, not a hard-coded cyan/yellow picture.
 for(const language of ['th','en']){
  const text=caption(scene,pose,{complete:true,language});
  assert.equal(text.kind,'success');
  assert.doesNotMatch(text.text,/cyan|yellow|white|ฟ้า|เหลือง|ขาว/i);
 }
});

test('Color Paradox diagnoses sustained physical mix errors without replacing a valid lock',()=>{
 const X=require('../src/campaign-replay.js');
 for(const [source,action,expected] of [[160,1,'MORE RED NEEDED'],[167,0,'MORE BLUE NEEDED'],[167,1,'MIX LEANS TOO BLUE'],[170,0,'MORE GREEN NEEDED']]){
  const scene=L[catalog.order.find(id=>L[id].puzzle.sourceNumber===source)];
  const trace=[];const solved=X.replay(scene,{onStep(pose,_,index){trace[index]=pose.result.bundle.receivers;}});
  assert.equal(solved.result.bundle.count,1);
  const weak=[{status:'weak',qualifiesNow:false}];
  const candidate=S.mixHint(scene,trace[action],weak);assert.equal(candidate,expected);
  assert.equal(S.mixHint(scene,solved.result.bundle.receivers,[{status:'acquiring',qualifiesNow:true}]),'');
  const clock=S.createMixCue();clock.advance(candidate,.06);
  for(let i=0;i<5;i++)clock.advance(candidate,.06);
  assert.equal(clock.read(candidate),'');clock.advance(candidate,.06);
  assert.equal(S.textForState({scene,receiverCue:clock.read(candidate),hits:[false]}).text,expected);
  assert.equal(clock.read(''),'','corrected path immediately suppresses the old cue');
  assert.equal(S.textForState({scene,receiverCue:'',hits:[true],complete:true}).kind,'success');
 }
 const scene=L[catalog.order.find(id=>L[id].puzzle.sourceNumber===170)];
 let contamination;X.replay(scene,{onStep(pose,_,index){if(index===1)contamination=pose.result.bundle.receivers;}});
 assert.equal(S.mixHint(scene,contamination,[{status:'weak'}]),'','do not misdiagnose extra light as a ratio or missing component');
});

test('three revised rooms distinguish crossed colors, leakage, and an unbalanced two-receiver mix',()=>{
 const cases=[
  [156,0,'GREEN HITS THE RED RECEIVER'],
  [159,1,'RED LEAKS INTO GREEN SHAFT'],
  [168,-1,'MORE RED NEEDED'],
  [168,1,'MIX LEANS TOO BLUE']
 ];
 for(const [source,action,message] of cases){
  const scene=L[catalog.order.find(id=>L[id].puzzle.sourceNumber===source)];
  const poses=new Map();
  const end=X.replay(scene,{onStep(p,_,i){poses.set(i,p.result.bundle.receivers);}}).result;
  const weak=[{status:'weak'},{status:'weak'}];
  assert.equal(S.mixHint(scene,poses.get(action),weak),message);
  assert.equal(S.mixHint(scene,end.bundle.receivers,weak),'');
  assert.equal(S.textForState({scene,receiverCue:message,hits:[false,false]}).text,message);
 }
});

test('latch cues distinguish stored keys from illuminated receivers in three authored rooms',()=>{
 const cases=[
  [102,0,'RED KEY STORED · VIOLET STILL DARK','RECEIVERS 0/1'],
  [102,2,'RED KEY STORED · VIOLET STILL DARK','RED KEY DARK · DOOR STILL OPEN'],
  [107,2,'BOTH FLOORS STILL DARK','KEY DARK · GATE STILL OPEN'],
  [107,3,'UPPER FLOOR LIT · LOWER FLOOR DARK','KEY DARK · GATE STILL OPEN'],
  [108,0,'LOWER KEY STORED','UPPER KEY STILL NEEDED · RECEIVERS 0/2'],
  [108,5,'BOTH OBSERVATORY KEYS STORED','BOTH KEYS DARK · GATES STILL OPEN']
 ];
 for(const [source,action,text,detail] of cases){
  const scene=L[catalog.order.find(id=>L[id].puzzle.sourceNumber===source)];
  let state;
  const final=X.replay(scene,{onStep(p,_,i){if(i===action)state=caption(scene,p);}});
  assert.equal(state.text,text);assert.equal(state.detail,detail);
  assert.equal(caption(scene,final,{complete:true}).kind,'success');
 }
});

test('Crossfire captions identify missing branches by live receivers, not total count or glow',()=>{
 const cases=[
  [128,1,'SIDE PATHS LIT · CENTER STILL DARK','FOCUS THROUGH THE SLOT'],
  [129,1,'LOWER PATHS LIT · FAR RECEIVER DARK','RECEIVERS 2/3'],
  [224,1,'LOWER PATHS LIT · FAR RECEIVER DARK','FIND A LINE THROUGH BOTH SLOTS'],
  [151,0,'RED LIT','GREEN + BLUE STILL MISSING · RECEIVERS 1/3'],
  [151,1,'RED + GREEN LIT','BLUE STILL MISSING · RECEIVERS 2/3']
 ];
 for(const [source,action,text,detail] of cases){
  const scene=L[catalog.order.find(id=>L[id].puzzle.sourceNumber===source)];
  let state;
  const final=X.replay(scene,{onStep(p,_,i){if(i===action)state=caption(scene,p);}});
  assert.equal(state.text,text);assert.equal(state.detail,detail);
  assert.notEqual(S.textForState({scene,hits:state.targetLit}).text,text);
  assert.notEqual(S.textForState({scene,receivers:scene.targets.map(()=>({status:'locked',qualifiesNow:false,glow:1}))}).text,text);
  assert.equal(caption(scene,final,{complete:true}).kind,'success');
 }
 const scene=L[517];
 assert.notEqual(S.textForState({scene,hits:[true,true,false]}).text,'LOWER PATHS LIT · FAR RECEIVER DARK');
});

test('numbered gate cues distinguish specific dark eyes from an open door and a dark receiver',()=>{
 for(const [id,missing] of [[573,2],[606,2],[638,1]]){
  const scene=L[id],states=[],poses=[];
  X.replay(scene,{onStep(p,_,i){poses[i+1]=p.result;states[i+1]=caption(scene,p);}});
  assert.equal(states[1].text,'EYE '+missing+' STILL DARK');
  assert.equal(states[1].gateOpen,false);
  assert.equal(states[2].text,'GATE OPEN · RECEIVER STILL DARK');
  assert.equal(states[2].gateOpen,true);
  assert.equal(states[2].targetLit,0);
  const p=poses[1],dual=scene.controls.findIndex(c=>c.kind==='dual');
  const fake=p.sensors.map(s=>s.controlIndex===dual?{...s,lit:!s.lit}:s);
  assert.equal(S.textForState({scene,room:p.state,sensors:fake,hits:[false]}).text,'EYE '+(3-missing)+' STILL DARK');
 }
 const scene=L[638],pose=X.replay(scene);
 assert.equal(S.textForState({scene,room:pose.room,sensors:pose.result.sensors,hits:[false]}).kind,'memory');
 assert.equal(caption(scene,pose,{complete:true}).kind,'success');
});

test('Color diagnostics distinguish blue leakage, a third color, and excess red',()=>{
 const sceneFor=n=>L[catalog.order.find(id=>L[id].puzzle.sourceNumber===n)];
 const green=sceneFor(154);
 for(const [value,expected] of [[0,'BLUE MIXED INTO GREEN'],[1,''],[2,''],[3,'BLUE HITS THE GREEN RECEIVER']]){
  const actions=green.actions.map(a=>a.kind==='control'?{...a,value}:a);
  assert.equal(S.mixHint(green,X.replay({...green,actions}).result.bundle.receivers,[]),expected);
 }
 const cases=[[166,-1,'MORE RED NEEDED'],[166,1,'RED TOO STRONG · KEEP GREEN'],[171,1,'GREEN POLLUTES THE RED-BLUE MIX']];
 for(const [source,index,expected] of cases){
  const scene=sceneFor(source);let measurements;
  const final=X.replay(scene,{onStep(p,_,i){if(i===index)measurements=p.result.bundle.receivers;}});
  assert.equal(S.mixHint(scene,measurements,[]),expected);
  assert.equal(S.mixHint(scene,measurements,[{status:'locked'}]),'');
  assert.equal(S.mixHint(scene,final.result.bundle.receivers,[]),'');
 }
});

test('Power cues identify a centered correct-color route without mislabeling stray light',()=>{
 for(const [id,action,color] of [[607,1,'RED'],[615,1,'GREEN'],[621,0,'GREEN'],[658,0,'RED']]){
  const scene=L[id],expected=color+' SIGNAL TOO WEAK';let partial;
  const final=X.replay(scene,{onStep(p,_,i){if(i===action)partial=p.result.bundle;}});
  const q=partial.receivers[0],band=scene.targets[0].i;
  assert.ok(q.contact&&!q.eligible);
  assert.equal(S.mixHint(scene,partial.receivers,[]),expected);
  for(const changed of [{nominalDistance:Infinity},{purity:0},{centroidError:30},{focus:.4},{guided:q.guided.map((v,i)=>i===band?v*.1:v)}]){
   assert.equal(S.mixHint(scene,[{...q,...changed}],[]),'');
  }
  const timing=S.createMixCue();
  timing.advance(expected,.06);assert.equal(timing.read(expected),'');
  timing.advance(expected,.36);assert.equal(timing.read(expected),expected);
  assert.equal(S.mixHint(scene,partial.receivers,[{qualifiesNow:true}]),'');
  assert.equal(S.mixHint(scene,final.result.bundle.receivers,[]),'');
  const status=S.textForState({scene,hits:partial.hits,receiverCue:timing.read(expected)});
  assert.equal(status.kind,'power');
  if(id===615)assert.equal(status.detail,'SECOND RECEIVER LIT · RECEIVERS 1/2');
 }
});

test('live-door cues report stored keys and the separate relay doors',()=>{
 const cases=[
  [635,1,'KEY STORED · LIVE GATE CLOSED',false],
  [636,0,'LIVE GATE OPEN · KEY STILL NEEDED',true],
  [636,1,'KEY STORED · LIVE GATE OPEN',true],
  [637,-1,'LIVE GATE OPEN · KEY STILL NEEDED',true],
  [637,0,'KEY STORED · LIVE GATE CLOSED',false],
  [637,2,'KEY DARK · LIVE GATE OPEN',true],
  [659,-1,'BOTH GATES CLOSED',false],
  [659,0,'GATE 1 OPEN · GATE 2 CLOSED',false],
  [659,1,'BOTH GATES OPEN · WHITE STILL DARK',true]
 ];
 for(const [id,action,expected,gate] of cases){
  const scene=L[id];let observed,without;
  const final=X.replay(scene,{onStep(p,_,i){if(i===action){observed=caption(scene,p);without=caption(scene,p,{sensors:[]});}}});
  assert.equal(observed.text,expected);assert.equal(observed.gateOpen,gate);assert.equal(observed.targetLit,0);
  assert.notEqual(without.text,expected);
  assert.equal(caption(scene,final,{complete:true}).kind,'success');
 }
});

test('shutter swap requires both detents and distinguishes a live key from its stored latch',()=>{
 const l=L[660],states=[];
 const final=X.replay(l,{onStep(p){states.push({room:p.room.slice(),cue:caption(l,p).text,hits:p.result.bundle.count});}});
 assert.deepEqual(states.map(s=>s.room),[[0,0],[1,0],[1,1],[0,1],[0,1]]);
 assert.deepEqual(states.slice(0,4).map(s=>s.cue),[
  'KEY PATH BLOCKED','KEY PATH CLEAR · KEY STILL DARK','KEY STORED · OUTPUT PATH BLOCKED','KEY DARK · GATE STILL OPEN'
 ]);
 assert.equal(final.result.bundle.count,1);
 for(const step of [0,2])assert.equal(X.replay({...l,actions:l.actions.filter((_,i)=>i!==step)}).result.bundle.count,0);
 assert.equal(caption(l,final,{complete:true}).kind,'success');
});

test('separate the blue diagnoses contamination only at the guided red-green core',()=>{
 const l=sourceAt(169),dirty=X.replay(l,{omitTool:'remove-blue'}),clean=X.replay(l);
 const q=dirty.result.bundle.receivers[0];
 assert.equal(S.mixHint(l,[q]),'BLUE MIXED INTO RED + GREEN');
 assert.equal(S.mixHint(l,[{...q,guided:[0,0,0,0,0]}]),'');
 assert.equal(S.mixHint(l,clean.result.bundle.receivers),'');
});

test('crossing before the core names missing blue, but not while both routes are dark or locked',()=>{
 const l=sourceAt(162),states=[];
 X.replay(l,{onStep(p){states.push(p.result.bundle.receivers);}});
 assert.deepEqual(states.map(q=>S.mixHint(l,q)),['','','MORE BLUE NEEDED','']);
 assert.equal(S.mixHint(l,states[2],[{status:'locked'}]),'');
});

test('window by the well distinguishes red-only from red mixed into blue and clears on success',()=>{
 const l=sourceAt(155),expected=['RED MIXED INTO BLUE','RED HITS THE BLUE RECEIVER','',''];
 for(let value=0;value<4;value++){
  const trial={...l,actions:l.actions.map(a=>a.kind==='control'?{...a,value}:a)};
  const pose=X.replay(trial);
  assert.equal(S.mixHint(l,pose.result.bundle.receivers),expected[value]);
  assert.equal(pose.result.bundle.count,value===3?1:0);
 }
});

test('where the branches meet requires both returns to supply enough green power',()=>{
 const l=L[661],states=[];
 const final=X.replay(l,{onStep(p){const q=p.result.bundle.receivers[0];states.push([q.guided[2],S.mixHint(l,[q])]);}});
 const minimum=l.targets[0].precision.minEnergy;
 assert.ok(states[3][0]>0&&states[3][0]<minimum);
 assert.equal(states[3][1],'GREEN ARRIVES · MORE POWER NEEDED');
 assert.ok(states[5][0]>=minimum);assert.equal(states[5][1],'');
 assert.equal(final.result.bundle.count,1);
 for(const optic of l.solution)assert.equal(X.replay(l,{omitTool:optic.id}).result.bundle.count,0);
});

test('buoy diagnoses a focused guided green signal contaminated by extra colors',()=>{
 const l=sourceAt(193),cues=[];
 X.replay(l,{onStep(p){cues.push(S.mixHint(l,p.result.bundle.receivers));}});
 assert.deepEqual(cues,['','GREEN ARRIVES WITH EXTRA COLORS','','']);
});

test('overtaking lane reports the actual surviving receiver, even after green is switched away',()=>{
 const l=sourceAt(194),p=X.initial(l);X.resolve(l,p);
 assert.equal(caption(l,p).text,'GREEN LIT · RED STILL DARK');
 const solved=X.replay(l),changed=R.resolve(l,[3],solved.tools);
 assert.deepEqual(changed.bundle.hits,[true,false]);
 assert.equal(caption(l,{room:changed.state,result:changed}).text,'RED LIT · GREEN STILL DARK');
 assert.equal(caption(l,solved,{complete:true}).kind,'success');
});

test('the beacon reports red missing only while green really reaches the mix',()=>{
 const l=sourceAt(195),cues=[];
 X.replay(l,{onStep(p){cues.push(S.mixHint(l,p.result.bundle.receivers));}});
 assert.deepEqual(cues,['','MORE RED NEEDED','MORE RED NEEDED','']);
});

test('three-way lamp stores two distinct keys before both go dark for the final route',()=>{
 const l=L[662],states=[];
 const solved=X.replay(l,{onStep(p){states.push({room:p.room.slice(),eyes:p.result.sensors.map(s=>s.lit),text:caption(l,p).text});}});
 assert.deepEqual(states.map(x=>x.room),[[0,0,0],[1,0,0],[1,1,0],[2,1,0],[2,1,1],[0,1,1],[0,1,1]]);
 assert.deepEqual(states[5].eyes,[false,false]);assert.equal(states[5].text,'BOTH KEYS DARK · LOCKS STAY OPEN');
 assert.equal(states[3].text,'KEY A STORED · KEY B STILL NEEDED');
 assert.equal(caption(l,solved,{complete:true}).kind,'success');
 for(const id of l.solution.map(t=>t.id))assert.equal(X.replay(l,{omitTool:id}).result.bundle.count,0);
 const [turnA,placeA,turnB,placeB,turnExit,placeExit]=l.actions;
 assert.equal(X.replay({...l,actions:[placeA,placeB,turnA,turnB,turnExit,placeExit]}).result.bundle.count,1,'placing tools first is a valid alternate');
 assert.equal(X.replay({...l,actions:l.actions.filter(a=>a!==turnExit)}).result.bundle.count,0);
});

test('changing the watch identifies the backed-up receiver, not merely a count',()=>{
 const l=sourceAt(204),states=[];
 X.replay(l,{onStep(p){states.push(caption(l,p).text);}});
 assert.equal(states[2],'BACKUP LIT · FAR RECEIVER DARK');
 assert.equal(states[0],'RECEIVERS 0/2');
});

test('borrow light explains the bridge mix separately from the far green receiver',()=>{
 const l=sourceAt(205),states=[];
 X.replay(l,{onStep(p){states.push([S.mixHint(l,p.result.bundle.receivers),caption(l,p).text]);}});
 assert.equal(states[0][0],'MORE GREEN NEEDED');
 assert.deepEqual(states[2],['','BRIDGE MIX LIT · FAR GREEN DARK']);
});

test('one lamp separates a live eye door from the weight-operated door',()=>{
 const l=sourceAt(206),states=[];
 X.replay(l,{onStep(p){states.push(caption(l,p));}});
 assert.equal(states[0].text,'EYE DOOR OPEN · PLATE DOOR CLOSED');
 assert.equal(states[1].text,'EYE DOOR OPEN · PLATE DOOR OPEN');
 assert.equal(states[0].gateOpen,false);assert.equal(states[1].gateOpen,true);
});

test('three color forks pick off independent bands from one white trunk',()=>{
 const l=L[663],states=[];assert.equal(l.puzzle.category,'spectrum');
 X.replay(l,{onStep(p){states.push([p.result.bundle.hits,caption(l,p)]);}});
 assert.deepEqual(states.map(x=>x[0]),[[false,false,false],[true,false,false],[true,true,false],[true,true,true]]);
 assert.equal(states[1][1].text,'RED LIT');
 assert.match(states[1][1].detail,/GREEN \+ BLUE STILL DARK/);
 assert.match(states[2][1].detail,/BLUE STILL DARK/);
 l.solution.forEach((p,i)=>assert.deepEqual(X.replay(l,{omitTool:p.id}).result.bundle.hits,[0,1,2].map(j=>i!==j)));
});

test('send red upstairs distinguishes the completed color from the color still missing',()=>{
 const l=sourceAt(34),states=[];
 X.replay(l,{onStep(p){states.push(caption(l,p).text);}});
 assert.equal(states[2],'RED LIT · VIOLET STILL DARK');
});

test('missing spectrum describes real blue and violet spill without counting it as red',()=>{
 const l=sourceAt(25),cues=[];
 X.replay(l,{onStep(p){cues.push(S.mixHint(l,p.result.bundle.receivers));}});
 assert.deepEqual(cues,['BLUE AND VIOLET STRAY LIGHT','VIOLET STRAY LIGHT','VIOLET STRAY LIGHT','']);
});

test('white around the corner distinguishes the last white branch from two completed colors',()=>{
 const l=sourceAt(132),states=[];
 X.replay(l,{onStep(p){states.push(caption(l,p).text);}});
 assert.equal(states[2],'RED + GREEN LIT · WHITE STILL DARK');
});

test('the exchange tunnel must turn twice and stores its red key without live light',()=>{
 const l=L[664],states=[];
 const solved=X.replay(l,{onStep(p){states.push([p.room.slice(),p.result.sensors[0].lit,caption(l,p).text]);}});
 assert.deepEqual(states.map(x=>x.slice(0,2)),[[[0,0],false],[[1,0],false],[[1,1],true],[[0,1],false],[[0,1],false]]);
 assert.equal(states[2][2],'RED KEY STORED · BLUE ROUTE BLOCKED');
 assert.equal(states[3][2],'RED KEY DARK · DOOR STILL OPEN');
 assert.equal(caption(l,solved,{complete:true}).kind,'success');
 for(let i=0;i<l.actions.length;i++)assert.equal(X.replay({...l,actions:l.actions.filter((_,j)=>i!==j)}).result.bundle.count,0);
});

test('long slot window names missing receivers independently of the plate door',()=>{
 const l=sourceAt(127),states=[];
 X.replay(l,{onStep(p){states.push(caption(l,p));}});
 assert.equal(states[0].text,'FAR + LOWER RIGHT STILL DARK');
 assert.match(states[0].detail,/PLATE DOOR CLOSED/);
 assert.match(states[1].detail,/PLATE DOOR OPEN/);
 assert.equal(states[2].text,'LOWER RIGHT STILL DARK');
});

test('crane shadow identifies a centered yellow beam that falls below both power thresholds',()=>{
 const l=sourceAt(202),states=[];
 X.replay(l,{onStep(p){const receiverCue=S.mixHint(l,p.result.bundle.receivers);states.push([receiverCue,caption(l,p,{receiverCue})]);}});
 assert.equal(states[0][0],'YELLOW SIGNAL TOO WEAK');
 assert.match(states[0][1].detail,/GREEN RECEIVER LIT/);
 assert.equal(states[1][0],'');
});

test('opening in the fan points to the middle without claiming the side paths failed',()=>{
 const l=sourceAt(96),states=[];
 X.replay(l,{onStep(p){states.push(caption(l,p));}});
 assert.equal(states[2].text,'SIDE PATHS LIT · CENTER STILL DARK');
 assert.match(states[2].detail,/CHECK THE CENTER TUNNEL/);
});

test('focus twice sends both bundles through the slot before converging on the far core',()=>{
 const l=L[665],rows=[];
 X.replay(l,{onStep(p){rows.push([p.result.bundle.count,p.result.bundle.samples.filter(ray=>ray.segments.some(s=>s.b.x>379)).length,caption(l,p).text]);}});
 assert.deepEqual(rows.map(r=>r[0]),[0,0,0,1]);assert.deepEqual(rows.slice(0,2).map(r=>r[1]),[0,0]);
 assert.ok(rows[2][1]>0);assert.equal(rows[1][2],'WINDOW CENTERED · FAR RECEIVER DARK');
 for(let i=0;i<l.actions.length;i++)assert.equal(X.replay({...l,actions:l.actions.filter((_,j)=>i!==j)}).result.bundle.count,0);
});

for(const [id,label] of [[37,'sunken signal'],[47,'three streams']])test(label+' distinguishes low green power from a blocked route',()=>{
 const l=sourceAt(id),cues=[];
 X.replay(l,{onStep(p){cues.push(S.mixHint(l,p.result.bundle.receivers));}});
 assert.equal(cues[0],'');assert.equal(cues[2],'GREEN SIGNAL TOO WEAK');assert.equal(cues.at(-1),'');
});

test('twin halls names the physical route that still needs light',()=>{
 const l=sourceAt(54),cues=[],P=require('../src/portrait-layout.js');
 assert.ok(P.project(l.targets[0],l.puzzle.levelId).y<P.project(l.targets[1],l.puzzle.levelId).y);
 X.replay(l,{onStep(p){cues.push(caption(l,p).text);}});
 assert.equal(cues[2],'UPPER HALL LIT · LOWER HALL DARK');
 assert.equal(S.textForState({scene:l,hits:[false,true]}).text,'LOWER HALL LIT · UPPER HALL DARK');
});

test('the two-sided red junction needs both lamps before the white shutter can finish the room',()=>{
 const scene=sourceAt(235),stages=[];
 X.replay(scene,{onStep(p){stages.push(caption(scene,p));}});
 assert.equal(stages[2].text,'LOWER RED EYE LIT · UPPER DARK');
 assert.equal(stages[3].text,'BOTH RED EYES LIT · SHUTTER CLOSED');
 assert.equal(stages[3].targetLit,0);
 const done=X.replay(scene);
 assert.deepEqual(done.result.bundle.hits,[true]);
 for(const side of [0,1]){
  const dark=structuredClone(scene);
  // Remove the appropriate emitter from tracing, rather than masking the sensor.
  if(side===0)dark.source=dark.extraSources.shift();else dark.extraSources.shift();
  const one=X.replay(dark);
  assert.deepEqual(one.result.sensors.map(s=>s.lit),side===0?[false,true]:[true,false]);
  assert.equal(one.room[1],0);
  assert.deepEqual(one.result.bundle.hits,[false]);
 }
 assert.equal(caption(scene,done,{complete:true}).kind,'success');
});

test('red key room distinguishes the stored latch from the still-incomplete color mix',()=>{
 const scene=sourceAt(175),stages=[];
 X.replay(scene,{onStep(p){
  const cue=S.mixHint(scene,p.result.bundle.receivers);
  stages.push(caption(scene,p,{receiverCue:cue}));
 }});
 assert.equal(stages[0].text,'MORE RED NEEDED');
 assert.equal(stages[0].gateOpen,false);
 assert.equal(stages[2].text,'MORE RED NEEDED');
 assert.equal(stages[2].detail,'RED KEY STORED');
 assert.equal(stages[2].gateOpen,true);
 assert.equal(stages.at(-1).targetLit,1);
 assert.notEqual(stages.at(-1).text,'MORE RED NEEDED');
});

test('the two-tunnel room identifies the dark receiver in portrait without treating 1/2 as a position',()=>{
 const scene=sourceAt(99),P=require('../src/portrait-layout.js'),stages=[];
 assert.ok(P.project(scene.targets[0],scene.puzzle.levelId).y<P.project(scene.targets[1],scene.puzzle.levelId).y);
 X.replay(scene,{onStep(p){stages.push(caption(scene,p));}});
 assert.ok(stages.some(s=>s.text==='UPPER RECEIVER LIT · LOWER DARK'));
 assert.equal(S.textForState({scene,hits:[false,true]}).text,'LOWER RECEIVER LIT · UPPER DARK');
 assert.equal(S.textForState({scene,hits:1}).text,'RECEIVERS 1/2');
});

test('the crossing room distinguishes the stored key from the alignment of the exit tunnel',()=>{
 const scene=sourceAt(103),stages=[];
 X.replay(scene,{onStep(p){stages.push(caption(scene,p));}});
 assert.equal(stages[0].text,'RECEIVER ROUTE ALIGNED · DOOR LOCKED');
 assert.equal(stages[1].text,'KEY STORED · RECEIVER ROUTE BLOCKED');
 assert.equal(stages[3].text,'RECEIVER ROUTE OPEN · AIM THE BEAM');
 assert.equal(stages[3].detail,'KEY DARK · LATCH STILL OPEN');
 assert.equal(stages.at(-1).targetLit,1);
});

test('Cross Your Own Beam preserves the straight branch while the returned branch really crosses it',()=>{
 const scene=sourceAt(236),stages=[];
 const solved=X.replay(scene,{onStep(p){stages.push(caption(scene,p));}});
 assert.ok(stages.slice(0,-1).every(s=>s.text==='STRAIGHT PATH LIT · RETURN DARK'));
 assert.deepEqual(solved.result.bundle.hits,[true,true]);
 const rays=solved.result.bundle.samples.filter(s=>s.nm===530&&s.offset===0).flatMap(s=>s.segments);
 const incoming=rays.find(r=>r.startSurface==='source'),returned=rays.find(r=>r.endSurface==='receiver:1');
 assert.ok(returned.a.x>incoming.a.x&&returned.a.x<incoming.b.x&&incoming.a.y>returned.a.y&&incoming.a.y<returned.b.y);
 for(const tool of scene.solution)assert.deepEqual(X.replay(scene,{omitTool:tool.id}).result.bundle.hits,[true,false]);
});

test('both maze shutters distinguish a blocked passage from a dark receiver beyond an open passage',()=>{
 for(const [source,color] of [[18,'VIOLET'],[14,'AMBER']]){
  const scene=sourceAt(source),stages=[];
  X.replay(scene,{onStep(p){stages.push(caption(scene,p));}});
  assert.equal(stages[0].text,color+' PASSAGE BLOCKED');
  assert.ok(stages.some(s=>s.text===color+' PASSAGE OPEN · RECEIVER DARK'&&s.gateOpen));
  assert.equal(stages.at(-1).targetLit,1);
 }
});

test('a centered green beam touching the shadow-room receiver is not a qualified reflected path',()=>{
 const scene=sourceAt(1),p=X.initial(scene);
 X.resolve(scene,p);
 assert.equal(S.mixHint(scene,p.result.bundle.receivers),'GREEN ARRIVES · REFLECTED PATH NEEDED');
 assert.equal(S.mixHint(scene,p.result.bundle.receivers,[{status:'locked'}]),'');
 assert.equal(S.mixHint(scene,[{...p.result.bundle.receivers[0],contact:false}]),'');
 assert.equal(S.mixHint(scene,X.replay(scene).result.bundle.receivers),'');
});

test('the dual gate reports measured low green power and closes when the shutter cuts one source',()=>{
 const scene=sourceAt(237),stages=[];
 const final=X.replay(scene,{onStep(p){stages.push(caption(scene,p));}});
 assert.equal(stages[1].text,'GREEN EYE STILL DARK');
 assert.equal(stages[2].text,'GREEN EYE NEEDS MORE POWER');
 assert.equal(stages[2].gateOpen,false);
 assert.equal(stages[3].text,'BOTH EYES LIT · AMBER STILL DARK');
 assert.equal(stages[3].gateOpen,true);
 assert.deepEqual(final.result.bundle.hits,[true]);
 const closed=R.resolve(scene,[0,1],final.tools);
 assert.deepEqual(closed.state,[0,0]);
 assert.deepEqual(closed.sensors.map(s=>s.lit),[false,true]);
 assert.deepEqual(closed.bundle.hits,[false]);
 assert.equal(caption(scene,{room:closed.state,result:closed}).text,'GREEN EYE NEEDS MORE POWER');
 for(let j=0;j<scene.actions.length;j++){
  assert.deepEqual(X.replay({...scene,actions:scene.actions.filter((_,i)=>i!==j)}).result.bundle.hits,[false]);
 }
});

test('the rainbow names the confirmed colors and the missing color separately',()=>{
 const scene=sourceAt(36),stages=[];
 X.replay(scene,{onStep(p){stages.push(caption(scene,p));}});
 assert.ok(stages.some(s=>s.text==='RED + GREEN LIT'&&s.detail.startsWith('VIOLET STILL DARK')));
 assert.equal(S.textForState({scene,hits:[false,true,true]}).text,'GREEN + VIOLET LIT');
 assert.equal(S.textForState({scene,hits:2}).text,'RECEIVERS 2/3');
});

test('the two opening rooms label the dark side only from receiver flags and portrait positions',()=>{
 const P=require('../src/portrait-layout.js');
 for(const [source,color] of [[123,'RED'],[83,'GREEN']]){
  const scene=sourceAt(source),stages=[];
  assert.ok(P.project(scene.targets[0],scene.puzzle.levelId).x<P.project(scene.targets[1],scene.puzzle.levelId).x);
  X.replay(scene,{onStep(p){stages.push(caption(scene,p));}});
  assert.ok(stages.some(s=>s.text==='LEFT '+color+' LIT · RIGHT STILL DARK'));
  assert.equal(S.textForState({scene,hits:[false,true]}).text,'RIGHT '+color+' LIT · LEFT STILL DARK');
  assert.equal(S.textForState({scene,hits:1}).text,'RECEIVERS 1/2');
 }
});

test('the nominal blue beam crosses the same slot in both directions without merging at its center',()=>{
 const scene=sourceAt(238),states=[];
 const solved=X.replay(scene,{onStep(p){states.push(caption(scene,p));}});
 assert.equal(states[0].text,'RETURN SLOT BLOCKED');
 assert.equal(states[1].text,'RETURN SLOT OPEN · RECEIVER DARK');
 assert.deepEqual(solved.result.bundle.hits,[true]);
 const x=385,slot=scene.controls[0].doors[1].wall;
 const segments=solved.result.bundle.samples.filter(s=>s.nm===470&&s.offset===0).flatMap(s=>s.segments);
 const crossings=segments.filter(s=>(s.a.x-x)*(s.b.x-x)<0)
  .map(s=>[Math.sign(s.b.x-s.a.x),s.a.y+(s.b.y-s.a.y)*(x-s.a.x)/(s.b.x-s.a.x)]);
 assert.deepEqual(crossings.map(([direction])=>direction),[1,-1]);
 assert.ok(crossings.every(([,y])=>y>slot.y&&y<slot.y+slot.h));
 assert.ok(Math.abs(crossings[0][1]-crossings[1][1])>=15,'two visually separated strokes');
 const closed=R.resolve(scene,[0],solved.tools);
 assert.deepEqual(closed.bundle.hits,[false]);
 for(let j=0;j<scene.actions.length;j++){
  assert.deepEqual(X.replay({...scene,actions:scene.actions.filter((_,i)=>i!==j)}).result.bundle.hits,[false]);
 }
});

test('three Chain Reaction rooms identify the dark side in actual portrait coordinates during either partial solve',()=>{
 const P=require('../src/portrait-layout.js');
 const left='LEFT ROUTE LIT · RIGHT STILL DARK',right='RIGHT ROUTE LIT · LEFT STILL DARK';
 for(const [source,leftIndex,authored] of [[82,1,right],[85,0,left],[86,0,right]]){
  const scene=sourceAt(source),stages=[];
  assert.ok(P.project(scene.targets[leftIndex],scene.puzzle.levelId).x<P.project(scene.targets[1-leftIndex],scene.puzzle.levelId).x);
  X.replay(scene,{onStep(p){stages.push(caption(scene,p));}});
  assert.ok(stages.some(s=>s.text===authored));
  assert.equal(S.textForState({scene,hits:[leftIndex===0,leftIndex===1]}).text,left);
  assert.equal(S.textForState({scene,hits:[leftIndex===1,leftIndex===0]}).text,right);
  assert.equal(S.textForState({scene,hits:1}).text,'RECEIVERS 1/2');
  assert.equal(stages.at(-1).targetLit,2);
 }
});

test('blue diversion creates two working receivers and distinguishes missing green from contamination',()=>{
 const scene=sourceAt(239),stages=[],ratios=[];
 const solved=X.replay(scene,{onStep(p){
  stages.push(S.mixHint(scene,p.result.bundle.receivers));
  ratios.push(p.result.bundle.receivers[1].mixRatio);
 }});
 assert.deepEqual(stages,['','MORE GREEN NEEDED','BLUE IN THE RED-GREEN MIX','']);
 assert.equal(ratios[2],1);
 assert.deepEqual(solved.result.bundle.hits,[true,true]);
 assert.ok(solved.result.bundle.receivers[0].guided[3]>0);
 assert.equal(solved.result.bundle.receivers[1].guided[3],0);
 for(const tool of scene.solution)assert.ok(X.replay(scene,{omitTool:tool.id}).result.bundle.count<2);
});

test('single recipes name the missing measured component only until the mix qualifies',()=>{
 for(const [source,color] of [[161,'GREEN'],[165,'BLUE']]){
  const scene=sourceAt(source),stages=[];
  X.replay(scene,{onStep(p){stages.push(S.mixHint(scene,p.result.bundle.receivers));}});
  assert.deepEqual(stages,['','','MORE '+color+' NEEDED','']);
 }
});

test('the printworks separates missing blue from green contamination and preserves live first-recipe status',()=>{
 const scene=sourceAt(180),stages=[];
 X.replay(scene,{onStep(p){
  const q=p.result.bundle.receivers,cue=S.mixHint(scene,q);
  stages.push(caption(scene,p,{receiverCue:cue}));
  if(cue==='GREEN IN THE SECOND MIX'){
   assert.equal(S.mixHint(scene,[q[0],{...q[1],mixRatio:10}]),'');
   assert.equal(S.mixHint(scene,[q[0],{...q[1],focus:.12}]),'');
  }
 }});
 assert.equal(stages[1].text,'SECOND MIX NEEDS BLUE');
 assert.equal(stages[2].text,'GREEN IN THE SECOND MIX');
 assert.ok(stages[1].detail.startsWith('FIRST MIX LIT'));
 assert.ok(stages[2].detail.startsWith('FIRST MIX LIT'));
 assert.equal(stages.at(-1).targetLit,2);
});

test('the shutter closes the live gate without clearing the latched amber door',()=>{
 const scene=sourceAt(240),stages=[],sensorStates=[];
 const solved=X.replay(scene,{onStep(p){stages.push(caption(scene,p));sensorStates.push(p.result.sensors.map(s=>s.lit));}});
 assert.equal(stages[0].text,'BLUE EYE STILL DARK');
 assert.equal(stages[1].text,'LIVE GATE OPEN · RED KEY STORED');
 assert.equal(stages[2].text,'LIVE GATE CLOSED · LATCH STILL OPEN');
 assert.ok(stages[2].detail.startsWith('RED KEY DARK'));
 assert.deepEqual(sensorStates,[[true,false,false],[true,true,true],[false,true,false],[false,true,false]]);
 assert.deepEqual(solved.room,[1,0,1]);
 assert.deepEqual(solved.result.bundle.hits,[true]);
 for(let j=0;j<scene.actions.length;j++)assert.deepEqual(
  X.replay({...scene,actions:scene.actions.filter((_,i)=>i!==j)}).result.bundle.hits,[false]);
});

test('the lamp rooms distinguish the key aim and the exit aim without assuming mirror order',()=>{
 for(const source of [183,184,185]){
  const scene=sourceAt(source),pose=X.initial(scene);
  X.resolve(scene,pose);
  assert.equal(caption(scene,pose).text,'EXIT ROUTE AIMED · LATCH LOCKED');
  X.apply(scene,pose,{kind:'control',id:'emitter',value:0});
  assert.equal(caption(scene,pose).text,source===183?'KEY STORED · EXIT ROUTE NOT AIMED':'KEY ROUTE AIMED · KEY STILL DARK');
  if(source!==183)X.apply(scene,pose,scene.actions[0]);
  assert.equal(caption(scene,pose).text,'KEY STORED · EXIT ROUTE NOT AIMED');
  if(source!==183)pose.tools.forEach(t=>{t.placed=false;});
  X.apply(scene,pose,{kind:'control',id:'emitter',value:1});
  if(source===183)assert.equal(caption(scene,pose).text,'KEY STORED · EXIT STILL DARK');
  const done=X.replay(scene);
  assert.equal(caption(scene,done,{complete:true}).kind,'success');
 }
});

test('a diverging lens feeds the red eye first and the moving mask then admits blue',()=>{
 const scene=sourceAt(241),states=[];
 const solved=X.replay(scene,{onStep(p){states.push(caption(scene,p));}});
 assert.equal(states[1].text,'RED EYE LIT · BLUE STILL DARK');
 assert.equal(states[2].text,'BOTH EYES LIT · AMBER ROUTE OPEN');
 assert.deepEqual(solved.result.bundle.hits,[true]);
 const reversed=R.resolve(scene,[0,1],solved.tools);
 assert.deepEqual(reversed.sensors.map(s=>s.lit),[true,false]);
 assert.deepEqual(reversed.state,[0,0]);
 assert.deepEqual(reversed.bundle.hits,[false]);
 const wrongType={...scene,solution:scene.solution.map(t=>t.type==='concaveLens'?{...t,type:'convexLens'}:t)};
 assert.deepEqual(X.replay(wrongType).result.bundle.hits,[false]);
 for(let j=0;j<scene.actions.length;j++)
  assert.deepEqual(X.replay({...scene,actions:scene.actions.filter((_,i)=>i!==j)}).result.bundle.hits,[false]);
});

test('the older lens and tunnel rooms report which real path is still dark',()=>{
 for(const [source,expected,otherHits,other] of [
  [84,'CENTER LIT · BOTH OUTERS DARK',[true,false,true],'BOTH OUTERS LIT · CENTER DARK'],
  [88,'NEAR RECEIVER LIT · FAR RECEIVER DARK',[false,true],'FAR RECEIVER LIT · NEAR RECEIVER DARK'],
  [97,'OUTER ROUTE LIT · RETURN ROUTE DARK',[false,true],'RETURN ROUTE LIT · OUTER ROUTE DARK']
 ]){
  const scene=sourceAt(source),stages=[];
  X.replay(scene,{onStep(p){stages.push(caption(scene,p));}});
  assert.ok(stages.some(s=>s.text===expected));
  assert.equal(S.textForState({scene,hits:otherHits}).text,other);
  assert.equal(S.textForState({scene,hits:1}).text,'RECEIVERS 1/'+scene.targets.length);
  assert.equal(stages.at(-1).targetLit,scene.targets.length);
 }
});

test('Power Is Not Purity needs both red beams and a red filter in either order',()=>{
 const scene=sourceAt(242),[lens,filter,plate]=scene.actions;
 const weak='CLEAN RED · MORE POWER NEEDED',mixed='BRIGHT RED · GREEN STILL MIXED IN';
 function replay(actions){
  const states=[];
  const done=X.replay({...scene,actions},{onStep(p){
   const q=p.result.bundle.receivers[0],cue=S.mixHint(scene,[q]);
   states.push({cue,caption:caption(scene,p,{receiverCue:cue}),q});
  }});
  return {done,states};
 }
 const normal=replay([lens,filter,plate]),alternate=replay([lens,plate,filter]);
 assert.deepEqual(normal.states.slice(0,3).map(s=>s.cue),['','',weak]);
 assert.deepEqual(alternate.states.slice(0,3).map(s=>s.cue),['','',mixed]);
 for(const {done,states} of [normal,alternate]){
  assert.deepEqual(done.result.bundle.hits,[true]);
  assert.equal(states[2].caption.text,states[2].cue);
  assert.equal(states[3].cue,'');
 }
 const a=normal.states[2].q,b=alternate.states[2].q;
 assert.ok(a.purity>=a.thresholds.purity&&a.guided[0]<a.thresholds.minEnergy);
 assert.ok(b.purity<b.thresholds.purity&&b.guided[0]>=b.thresholds.minEnergy&&b.bands[2]>0);
 assert.equal(S.mixHint(scene,[b],[{status:'locked'}]),'');
 for(let skip=0;skip<3;skip++)
  assert.deepEqual(replay(scene.actions.filter((_,i)=>i!==skip)).done.result.bundle.hits,[false]);
 for(const filterValue of [0,2,3])
  assert.deepEqual(R.resolve(scene,[1,filterValue],normal.done.tools).bundle.hits,[false]);
 assert.deepEqual(R.resolve(scene,[0,1],normal.done.tools).bundle.hits,[false]);
});

test('Energy Core distinguishes weak aligned light, stray contact, and a bright rim',()=>{
 for(const [source,expected,seenAt] of [
  [39,'GREEN SIGNAL TOO WEAK',[1]],
  [40,'AMBER SIGNAL TOO WEAK',[-1,1]],
  [49,'GREEN ON THE RIM · WEAK AT CENTER',[1]]
 ]){
  const scene=sourceAt(source),seen=[];
  const finish=X.replay(scene,{onStep(p,_,i){
   const q=p.result.bundle.receivers[0],hint=S.mixHint(scene,[q]);
   if(hint){seen.push(i);const shown=caption(scene,p,{receiverCue:hint});
    assert.equal(shown.text,expected);assert.equal(shown.kind,'power');
    assert.equal(S.mixHint(scene,[q],[{qualifiesNow:true}]),'');
    assert.equal(S.mixHint(scene,[{...q,nominalDistance:null}]),'');
   }
  }});
  assert.deepEqual(seen,seenAt);
  assert.deepEqual(finish.result.bundle.hits,[true]);
 }
});

test('the mixed key requires red and green, then remembers the latch when green moves away',()=>{
 const scene=sourceAt(243),states=[];
 const done=X.replay(scene,{onStep(p){
  const q=p.result.sensors[0].receiver;
  states.push({caption:caption(scene,p),mix:q.mixedCore,gate:p.room[0],on:p.result.sensors[0].lit});
 }});
 assert.deepEqual(states.map(s=>s.gate),[0,1,1,1]);
 assert.deepEqual(states.map(s=>s.on),[false,true,false,false]);
 assert.equal(states[0].caption.text,'RED AT KEY · GREEN STILL NEEDED');
 assert.equal(states[1].caption.text,'RED + GREEN KEY STORED');
 assert.equal(states[2].caption.text,'KEY LOST GREEN · LATCH STILL OPEN');
 assert.equal(states[2].mix[1],0);
 assert.deepEqual(done.result.bundle.hits,[true]);
 assert.equal(caption(scene,done,{complete:true}).kind,'success');
 for(let skip=0;skip<3;skip++)
  assert.deepEqual(X.replay({...scene,actions:scene.actions.filter((_,i)=>i!==skip)}).result.bundle.hits,[false]);
 assert.deepEqual(X.replay({...scene,extraSources:[]}).result.bundle.hits,[false]);
 assert.deepEqual(X.replay({...scene,source:{...scene.source,power:0}}).result.bundle.hits,[false]);
 const disabled=structuredClone(scene);
 for(const b of disabled.controls[0].sensor.components)b.minEnergy=1e12;
 const locked=X.replay(disabled);
 assert.equal(locked.room[0],0);
 assert.deepEqual(locked.result.bundle.hits,[false]);
 assert.deepEqual(X.replay({...scene,actions:[scene.actions[2],...scene.actions.slice(0,2)]}).result.bundle.hits,[true]);
});

test('older mix-and-latch captions name the measured missing color without losing the remembered state',()=>{
 for(const [source,title,extra,indices] of [
  [176,'BLUE KEY STORED · MIX NEEDS BLUE','LATCH OPEN',[1,2]],
  [177,'GREEN KEY STORED · MIX NEEDS GREEN','LATCH OPEN',[0,1,2]],
  [216,'BALCONY MIX STILL NEEDS RED','KEY DARK · LATCH STILL OPEN',[3,4,5]]
 ]){
  const scene=sourceAt(source),seen=[];
  const final=X.replay(scene,{onStep(p,_,i){
   const cue=S.mixHint(scene,p.result.bundle.receivers),shown=caption(scene,p,{receiverCue:cue});
   if(shown.text===title){
    assert.ok(shown.detail.startsWith(extra));
    assert.equal(shown.gateOpen,true);
    if(source===216){assert.equal(shown.targetLit,1);assert.match(shown.detail,/RED RECEIVER LIT/);}
    seen.push(i);
    assert.notEqual(caption(scene,{...p,room:scene.controls.map(()=>0)},{receiverCue:cue}).text,title);
   }
  }});
  assert.deepEqual(seen,indices);
  assert.equal(S.mixHint(scene,final.result.bundle.receivers),'');
  assert.equal(caption(scene,final,{complete:true}).kind,'success');
 }
});

test('the curved mirror leaves blue lit while the red key switches to the exit',()=>{
 const scene=sourceAt(244),states=[];
 const done=X.replay(scene,{onStep(p){
  states.push({caption:caption(scene,p),hits:p.result.bundle.hits,blue:p.result.bundle.receivers[0].guided[3],
   key:p.result.sensors[0].lit,latch:p.room[1]});
 }});
 assert.deepEqual(states.map(s=>s.hits),[[false,false],[true,false],[true,false],[true,true]]);
 assert.deepEqual(states.map(s=>s.key),[false,true,false,false]);
 assert.deepEqual(states.map(s=>s.latch),[0,1,1,1]);
 assert.ok(states[1].blue>0);assert.equal(states[2].blue,states[1].blue);assert.equal(states[3].blue,states[1].blue);
 assert.equal(states[1].caption.text,'BLUE LIT · RED KEY STORED');
 assert.equal(states[2].caption.text,'BLUE STILL LIT · RED DOOR REMEMBERS');
 assert.equal(caption(scene,done,{complete:true}).kind,'success');
 const aimedBack=R.resolve(scene,[0,1],done.tools);
 assert.deepEqual(aimedBack.bundle.hits,[true,false]);assert.ok(aimedBack.sensors[0].lit);
 const flat={...scene,solution:scene.solution.map(t=>t.id==='curve'?{...t,type:'mirror'}:t)};
 assert.notDeepEqual(X.replay(flat).result.bundle.hits,[true,true]);
 for(let skip=0;skip<3;skip++)
  assert.notDeepEqual(X.replay({...scene,actions:scene.actions.filter((_,i)=>i!==skip)}).result.bundle.hits,[true,true]);
 const skippedKey=R.resolve(scene,[1,0],done.tools);
 assert.deepEqual(skippedKey.state,[1,0]);assert.deepEqual(skippedKey.bundle.hits,[true,false]);
});

test('receiver captions follow the actual partial solve in three curved-mirror rooms',()=>{
 const P=require('../src/portrait-layout.js');
 for(const [source,expected,flipped,alternate] of [
  [73,'LOWER RECEIVER LIT · UPPER RECEIVER DARK',[true,false],'UPPER RECEIVER LIT · LOWER RECEIVER DARK'],
  [81,'RIGHT RECEIVER STILL DARK',[false,true,true],'LEFT RECEIVER STILL DARK'],
  [98,'NEAR RECEIVER LIT · TUNNEL ROUTE DARK',[false,true],'TUNNEL ROUTE LIT · NEAR RECEIVER DARK']
 ]){
  const scene=sourceAt(source),states=[],id=catalog.order.find(i=>L[i]===scene);
  const points=scene.targets.map(t=>P.project(t,id));
  if(source===73)assert.ok(points[0].y<points[1].y,'positions reflect portrait projection');
  if(source===81)assert.ok(points[0].x<points[1].x&&points[1].x<points[2].x,'positions reflect portrait projection');
  const solved=X.replay(scene,{onStep(p){states.push(caption(scene,p));}});
  assert.ok(states.some(s=>s.text===expected));assert.equal(caption(scene,solved,{complete:true}).kind,'success');
  assert.equal(S.textForState({scene,hits:flipped}).text,alternate);
  const numeric=flipped.filter(Boolean).length;
  assert.equal(S.textForState({scene,hits:numeric}).text,'RECEIVERS '+numeric+'/'+scene.targets.length);
 }
});

test('white must be reflected to the key before separating the red and violet routes',()=>{
 const scene=sourceAt(245),states=[];
 const done=X.replay(scene,{onStep(p){
  const eye=p.result.sensors[0];
  states.push({caption:caption(scene,p),hits:p.result.bundle.hits,latch:p.room[0],on:eye.lit,bands:eye.receiver.whiteCore});
 }});
 assert.deepEqual(states.map(s=>s.hits),[[false,false],[false,false],[true,false],[true,true]]);
 assert.deepEqual(states.map(s=>s.latch),[0,1,1,1]);
 assert.deepEqual(states.map(s=>s.on),[false,true,false,false]);
 const key=scene.controls[0].sensor;
 assert.equal(states[1].bands.filter(x=>x>=key.precision.minBandEnergy).length,5);
 assert.equal(states[1].caption.text,'WHITE KEY STORED');
 assert.equal(states[2].caption.text,'RED LIT · VIOLET SHUTTER CLOSED');
 assert.equal(states[2].caption.detail,'WHITE KEY DARK · LATCH STILL OPEN');
 assert.equal(caption(scene,done,{complete:true}).kind,'success');
 for(let skip=0;skip<3;skip++)
  assert.notDeepEqual(X.replay({...scene,actions:scene.actions.filter((_,i)=>i!==skip)}).result.bundle.hits,[true,true]);
 for(const bandpass of [650,590,530,470,420]){
  const single=X.replay({...scene,source:{...scene.source,bandpass}});
  assert.equal(single.room[0],0);
 }
 const suppressed=structuredClone(scene);
 suppressed.controls[0].sensor.precision.minBandEnergy=1e12;
 assert.equal(X.replay(suppressed).room[0],0);
 assert.deepEqual(R.resolve(scene,[1,0],done.tools).bundle.hits,[true,false]);
 assert.deepEqual(X.replay({...scene,actions:[scene.actions[2],...scene.actions.slice(0,2)]}).result.bundle.hits,[true,true]);
});

test('three Spectrum rooms distinguish a remembered key from a dark receiver',()=>{
 for(const [source,title,detail,flipped,other] of [
  [68,'VIOLET KEY STORED · RED STILL DARK','LATCH OPEN',null,null],
  [70,'VIOLET LIT · RED STILL DARK','KEY DARK · LATCH STILL OPEN',[true,false],'RED LIT · VIOLET STILL DARK'],
  [143,'WHITE LIT · VIOLET STILL DARK','LATCH OPEN · PLATE DOOR OPEN',[false,true],'VIOLET LIT · WHITE STILL DARK']
 ]){
  const scene=sourceAt(source),states=[];
  const done=X.replay(scene,{onStep(p){
   const s=caption(scene,p);
   if(s.text===title){
    states.push(s);assert.equal(s.detail,detail);assert.equal(s.gateOpen,true);
    if(flipped)assert.equal(caption(scene,{...p,result:{...p.result,bundle:{...p.result.bundle,hits:flipped}}}).text,other);
   }
  }});
  assert.ok(states.length>0);assert.equal(caption(scene,done,{complete:true}).kind,'success');
 }
});

test('a crossing splitter sustains two identical mixes, but the far route needs the tunnel and fold',()=>{
 const scene=sourceAt(246),states=[];
 const final=X.replay(scene,{onStep(p){
  states.push({hits:p.result.bundle.hits,mix:p.result.bundle.receivers.map(q=>q.mixedCore),caption:caption(scene,p)});
 }});
 assert.deepEqual(states.map(s=>s.hits),[[false,false],[true,false],[true,false],[true,true]]);
 for(const s of states.slice(1))assert.deepEqual(s.mix[0],states[1].mix[0]);
 for(const [red,green] of final.result.bundle.receivers.map(q=>q.mixedCore))assert.ok(red>0&&Math.abs(red-green)<1e-9);
 assert.equal(states[1].caption.text,'NEAR MIX LIT · FAR STILL DARK');
 assert.equal(states[2].caption.text,'MIX PASSAGE OPEN · FAR STILL DARK');
 assert.equal(caption(scene,final,{complete:true}).kind,'success');
 for(let skip=0;skip<3;skip++)
  assert.notDeepEqual(X.replay({...scene,actions:scene.actions.filter((_,i)=>i!==skip)}).result.bundle.hits,[true,true]);
 assert.notDeepEqual(X.replay({...scene,extraSources:[]}).result.bundle.hits,[true,true]);
 assert.notDeepEqual(X.replay({...scene,source:{...scene.source,power:0}}).result.bundle.hits,[true,true]);
 assert.deepEqual(R.resolve(scene,[0],final.tools).bundle.hits,[true,false]);
});

test('shared-color feedback distinguishes excess, absence and a completed recipe',()=>{
 for(const [source,color] of [[172,'GREEN'],[173,'RED'],[174,'BLUE']]){
  const scene=sourceAt(source),seen=[];
  X.replay(scene,{onStep(p,_,i){
   const measurements=p.result.bundle.receivers,cue=S.mixHint(scene,measurements),shown=caption(scene,p,{receiverCue:cue});
   seen.push({i,shown,cue,measurements});
  }});
  const stage=seen.find(s=>s.shown.text==='FIRST MIX HAS TOO MUCH '+color);
  assert.ok(stage);assert.equal(stage.shown.detail,'SECOND MIX NEEDS '+color);
  const faint=stage.measurements.map((q,i)=>i===0?{...q,focus:.3}:q);
  assert.equal(S.mixHint(scene,faint),'');
  const reversed=stage.measurements.slice().reverse();
  assert.equal(S.mixHint(scene,reversed),'SECOND MIX HAS TOO MUCH '+color+'|FIRST MIX NEEDS '+color);
  if(source===173){
   const lit=seen.find(s=>s.shown.text==='SECOND MIX NEEDS RED');
   assert.ok(lit);assert.equal(lit.shown.detail,'FIRST MIX LIT');
  }
  assert.equal(seen.at(-1).cue,'');
 }
});

test('a reversed second prism straightens the spectrum but only the lens brings five bands to the core',()=>{
 const scene=sourceAt(247),states=[];
 const final=X.replay(scene,{onStep(p){
  const [q]=p.result.bundle.receivers,cue=S.mixHint(scene,[q]);
  const bands=q.whiteCore.filter(e=>e>=q.thresholds.minBandEnergy).length;
  states.push({hit:p.result.bundle.hits[0],cue,bands,q,caption:caption(scene,p,{receiverCue:cue})});
 }});
 assert.deepEqual(states.map(s=>s.hit),[false,false,false,true]);
 assert.deepEqual(states.map(s=>s.bands),[0,0,2,5]);
 assert.ok(states[2].q.coreEnergy>=states[2].q.thresholds.minEnergy);
 assert.equal(states[2].caption.text,'2 OF 5 BANDS AT CORE');
 assert.equal(states[2].caption.detail,'ALL FIVE BANDS NEEDED');
 assert.equal(states[3].cue,'');
 assert.equal(caption(scene,final,{complete:true}).kind,'success');
 assert.equal(S.mixHint(scene,[states[2].q],[{qualifiesNow:true}]),'');
 assert.equal(S.mixHint(scene,[{...states[2].q,coreEnergy:1}]),'');
 assert.equal(X.replay({...scene,actions:scene.actions.map((a,i)=>i===1?{...a,a:0}:a)}).result.bundle.count,0);
 for(const optic of scene.solution)
  assert.equal(X.replay(scene,{omitTool:optic.id}).result.bundle.count,0);
});

test('three existing rooms distinguish white, separated colors, and the independently stored red key',()=>{
 const a=sourceAt(130),b=sourceAt(218),c=sourceAt(186);
 for(const [scene,wanted] of [
  [a,[['WHITE LIT','RED + VIOLET STILL DARK'],['WHITE + RED LIT','VIOLET STILL DARK']]],
  [b,[['RED + VIOLET LIT','WHITE STILL DARK']]],
  [c,[['RED KEY STORED · WHITE EXIT DARK','LAMP AIMED AT THE PRISM']]]
 ]){
  const seen=[];
  const final=X.replay(scene,{onStep(p){const q=caption(scene,p);seen.push([q.text,q.detail]);}});
  for(const pair of wanted)assert.ok(seen.some(x=>x[0]===pair[0]&&x[1]===pair[1]),JSON.stringify(seen));
  assert.equal(caption(scene,final,{complete:true}).kind,'success');
 }
 const early=X.replay({...c,actions:c.actions.filter((_,i)=>i===1)});
 assert.equal(early.room[1],0);
 assert.equal(caption(c,early).text,'RED KEY STILL DARK');
 assert.equal(caption(c,early).detail,'PRISM LANE SCREEN CLOSED');
 const alternate=X.replay({...c,actions:[c.actions[1],c.actions[0],...c.actions.slice(2)]});
 assert.equal(alternate.result.bundle.count,1);
});

test('one filter cleans different extra colors in both directions, and the tunnel is independently needed',()=>{
 const l=sourceAt(248),steps=[];
 const final=X.replay(l,{onStep(p){
  const q=p.result.bundle.receivers,cue=S.mixHint(l,q);
  steps.push({hits:p.result.bundle.hits,caption:caption(l,p,{receiverCue:cue}),cue,q});
 }});
 assert.deepEqual(steps.map(s=>s.hits),[[false,false],[false,false],[true,false],[true,true]]);
 assert.equal(steps[1].cue,'GREEN IN FORWARD RED PATH');
 assert.equal(steps[2].caption.text,'FORWARD RED LIT · RETURN DARK');
 assert.equal(steps[3].cue,'');
 assert.equal(caption(l,final,{complete:true}).kind,'success');
 const clear=R.resolve(l,[0,1],final.tools);
 assert.deepEqual(clear.bundle.hits,[false,false]);
 assert.equal(S.mixHint(l,clear.bundle.receivers),'GREEN IN FORWARD RED PATH|BLUE IN RETURN RED PATH');
 for(const f of [2,3])assert.deepEqual(R.resolve(l,[f,1],final.tools).bundle.hits,[false,false]);
 assert.deepEqual(R.resolve(l,[1,0],final.tools).bundle.hits,[true,false]);
 for(let i=0;i<l.actions.length;i++)assert.notEqual(X.replay({...l,actions:l.actions.filter((_,j)=>i!==j)}).result.bundle.count,2);
 assert.equal(X.replay({...l,actions:[l.actions[2],...l.actions.slice(0,2)]}).result.bundle.count,2);
});

test('filter clues report an actual contaminating color and keep finished routes distinct',()=>{
 for(const [source,headline,detail,reverseHeadline,reverseDetail] of [
  [157,'RED IN BLUE PATH','RED LIT','BLUE IN RED PATH','BLUE LIT'],
  [158,'BLUE IN GREEN PATH','BLUE LIT','GREEN IN BLUE PATH','GREEN LIT'],
  [219,'RED IN BLUE PATH','GREEN + RED LIT','BLUE IN RED PATH','GREEN + BLUE LIT']
 ]){
  const l=sourceAt(source),steps=[];
  const replay=actions=>X.replay({...l,actions},{onStep(p){
   const q=p.result.bundle.receivers,cue=S.mixHint(l,q);
   steps.push({caption:caption(l,p,{receiverCue:cue}),q});
  }});
  const done=replay(l.actions),record=steps.at(-2);
  assert.deepEqual([record.caption.text,record.caption.detail],[headline,detail]);
  assert.equal(caption(l,done,{complete:true}).kind,'success');
  for(const transform of [q=>({...q,focus:.45}),q=>({...q,bandEnergy:0}),q=>({...q,centroidError:null})])
   assert.equal(S.mixHint(l,record.q.map(transform)),'');
  assert.equal(S.mixHint(l,record.q,record.q.map(()=>({qualifiesNow:true}))),'');
  const reordered=l.actions.slice(0,-2).concat(l.actions.slice(-2).reverse());
  replay(reordered);
  assert.deepEqual([steps.at(-2).caption.text,steps.at(-2).caption.detail],[reverseHeadline,reverseDetail]);
 }
});

test('two independent sliding windows clear opposing light without undoing each other',()=>{
 const l=sourceAt(249),states=[];
 const solved=X.replay(l,{onStep(p){states.push([p.result.bundle.hits,caption(l,p).text]);}});
 assert.deepEqual(states.slice(0,3),[
  [[false,false],'BOTH WINDOWS OFFSET'],
  [[true,false],'BLUE LIT · RED WINDOW OFFSET'],
  [[true,false],'BOTH WINDOWS ALIGNED · RED STILL DARK']
 ]);
 assert.deepEqual(states[3][0],[true,true]);
 assert.equal(caption(l,solved,{complete:true}).kind,'success');
 for(let i=0;i<3;i++)assert.notEqual(X.replay({...l,actions:l.actions.filter((_,j)=>i!==j)}).result.bundle.count,2);
 const rev=[];
 assert.deepEqual(X.replay({...l,actions:[l.actions[1],l.actions[2],l.actions[0]]},{onStep(p){
  rev.push(caption(l,p).text);
 }}).result.bundle.hits,[true,true]);
 assert.deepEqual(rev.slice(1,3),['RED ALIGNED · BLUE WINDOW OFFSET','RED LIT · BLUE WINDOW OFFSET']);
 assert.deepEqual(R.resolve(l,[0,1],solved.tools).bundle.hits,[false,true]);
 assert.deepEqual(R.resolve(l,[1,0],solved.tools).bundle.hits,[true,false]);
 const blocked=R.resolve(l,[0,0],solved.tools);
 for(const [i,wanted] of [[0,'red-panel'],[1,'blue-panel']]){
  const q=blocked.bundle.samples.find(s=>s.sourceIndex===i&&s.offset===0);
  assert.ok(q?.segments.some(s=>blocked.walls.some(w=>w.id?.startsWith(wanted)&&O.inWall(s.b,w,.001))));
 }
});

test('older slider rooms distinguish a blocked route from a parked panel and a receiver still dark',()=>{
 for(const [source,cues] of [
  [19,['SCREEN IN GREEN LANE','SCREEN PARKED · RECEIVER DARK']],
  [21,['PANEL IN RED LANE','PANEL PARKED · RED STILL DARK']],
  [22,['AMBER CHANGEOVER CLOSED','PANEL IN AMBER LANE','AMBER LANE CLEAR · RECEIVER DARK']]
 ]){
  const l=sourceAt(source),seen=[];
  const done=X.replay(l,{onStep(p){seen.push(caption(l,p).text);}});
  assert.deepEqual([...new Set(seen)].slice(0,cues.length),cues);
  assert.equal(caption(l,done,{complete:true}).kind,'success');
  if(source===22){
   const parked=X.replay({...l,actions:[l.actions[1]]});
   assert.deepEqual(parked.room,[1,1]);
   assert.equal(caption(l,parked).text,'AMBER CHANGEOVER CLOSED');
  }
  const inMotion=X.replay({...l,actions:[]});
  const rail=l.controls.findIndex(c=>c.id==='rail-a');inMotion.room[rail]=.5;
  if(source===22)inMotion.room[0]=0;
  assert.equal(caption(l,inMotion).text,'RECEIVERS 0/1');
 }
});

test('shared green powers two live gates that independently require red and blue',()=>{
 const l=sourceAt(250),f=[];
 const done=X.replay(l,{onStep(p){f.push([p.room.slice(),p.result.bundle.hits,caption(l,p).text]);}});
 assert.deepEqual(f,[
  [[0,0],[false,false],'AMBER GREEN EYE DARK'],
  [[0,0],[false,false],'BOTH GREEN EYES LIT'],
  [[1,0],[true,false],'AMBER OPEN · VIOLET CLOSED'],
  [[1,1],[true,true],'EYES LIT 4/4']
 ]);
 assert.equal(caption(l,done,{complete:true}).kind,'success');
 const rev=[];
 X.replay({...l,actions:[l.actions[0],l.actions[2],l.actions[1]]},{onStep(p){rev.push(caption(l,p).text);}});
 assert.equal(rev[2],'VIOLET OPEN · AMBER CLOSED');
 for(const [i,hits] of [[1,[false,true]],[2,[true,false]]]){
  assert.deepEqual(X.replay(l,{omitTool:l.solution[i].id}).result.bundle.hits,hits);
  assert.deepEqual(R.resolve(l,[1,1],done.tools.filter((_,j)=>j!==i)).bundle.hits,hits);
 }
 assert.deepEqual(X.replay(l,{omitTool:l.solution[0].id}).result.bundle.hits,[false,true]);
});

test('older dual gates name the dark eye and separate an open lane from an unlit exit',()=>{
 for(const [source,clues] of [
  [187,[['EYE 2 STILL DARK','GATE CLOSED · RECEIVERS 0/1'],['GATE OPEN · GREEN EXIT DARK','RECEIVERS 0/1']]],
  [192,[['BOTH EYES LIT · LAMP FEEDS GATE','GREEN EXIT STILL DARK']]],
  [222,[['RED + VIOLET EYES LIT','WHITE SHUTTER CLOSED'],['GATE OPEN · WHITE EXIT DARK','WHITE SHUTTER OPEN']]]
 ]){
  const l=sourceAt(source),seen=[];
  const final=X.replay(l,{onStep(p){const c=caption(l,p);seen.push([c.text,c.detail]);}});
  for(const [text,detail] of clues)assert.ok(seen.some(s=>s[0]===text&&s[1]===detail),JSON.stringify(seen));
  assert.equal(caption(l,final,{complete:true}).kind,'success');
  if(source===192){
   const early=X.replay({...l,actions:[l.actions[0],l.actions[2]]});
   assert.equal(caption(l,early).text,'EYE 2 STILL DARK');
  }
 }
});

test('opposing beams need both tunnels and the shared elbow mirror',()=>{
 const l=sourceAt(251),steps=[];
 const final=X.replay(l,{onStep(p){steps.push([p.result.bundle.hits,caption(l,p).text]);}});
 assert.deepEqual(steps.map(s=>s[0]),[[false,false],[false,false],[false,false],[true,true]]);
 assert.equal(steps[1][1],'SIDE ALIGNED · TOP ACROSS LANE');
 assert.equal(caption(l,final,{complete:true}).kind,'success');
 for(let i=0;i<3;i++)assert.deepEqual(X.replay({...l,actions:l.actions.filter((_,j)=>i!==j)}).result.bundle.hits,[false,false]);
 const reverse=[];
 const other=X.replay({...l,actions:[l.actions[2],l.actions[1],l.actions[0]]},{onStep(p){reverse.push(caption(l,p).text);}});
 assert.equal(reverse[1],'TOP ALIGNED · SIDE ACROSS LANE');
 assert.deepEqual(other.result.bundle.hits,[true,true]);
 for(const room of [[1,0],[0,1]])assert.deepEqual(R.resolve(l,room,final.tools).bundle.hits,[false,false]);
 const aligned=X.replay({...l,actions:[l.actions[0],l.actions[2]]});
 assert.equal(caption(l,aligned).text,'BOTH TUNNELS ALIGNED');
 assert.equal(caption(l,aligned).detail,'BOTH RECEIVERS STILL DARK');
});

test('existing tunnel cues distinguish a crossing obstruction and dark or partially lit exits',()=>{
 for(const [source,cues] of [
  [93,['TUNNEL ACROSS GREEN LANE']],
  [95,['TUNNEL ACROSS GREEN LANE','TUNNEL ALIGNED · BOTH RECEIVERS DARK']],
  [136,['TUNNEL ACROSS DIRECT LANE','DIRECT LIT · RETURN STILL DARK']]
 ]){
  const l=sourceAt(source),seen=[];
  const done=X.replay(l,{onStep(p){seen.push(caption(l,p).text);}});
  for(const cue of cues)assert.ok(seen.includes(cue),JSON.stringify(seen));
  assert.equal(caption(l,done,{complete:true}).kind,'success');
  if(source===136)assert.equal(caption(l,{...done,result:{...done.result,bundle:{...done.result.bundle,hits:[false,true]}}}).text,'RETURN LIT · DIRECT STILL DARK');
 }
});

test('opposing red and blue split into separate eyes that both hold one white gate open',()=>{
 const l=sourceAt(252),s=[];
 const final=X.replay(l,{onStep(p){s.push([p.room[0],p.result.bundle.hits[0],caption(l,p).text]);}});
 assert.deepEqual(s.map(p=>p.slice(0,2)),[[0,false],[0,false],[0,false],[1,true]]);
 assert.equal(s[2][2],'RED EYE LIT · BLUE STILL DARK');
 assert.equal(caption(l,final,{complete:true}).kind,'success');
 for(const [i,flags] of [[0,[false,false]],[1,[false,true]],[2,[true,false]]]){
  const p=X.replay(l,{omitTool:l.solution[i].id});
  assert.deepEqual(p.result.sensors.map(q=>q.lit),flags);
  assert.equal(p.result.bundle.count,0);
 }
 const reverse=[];
 assert.equal(X.replay({...l,actions:[l.actions[0],l.actions[2],l.actions[1]]},{onStep(p){
  reverse.push(caption(l,p).text);
 }}).result.bundle.count,1);
 assert.equal(reverse[2],'BLUE EYE LIT · RED STILL DARK');
});

test('three older latch rooms distinguish the color of a missing key and separate stored keys from exit state',()=>{
 for(const [source,clues] of [
  [61,[['GREEN KEY STORED','SHUTTERS STILL IN KEY POSITION'],['KEY DARK · LATCH STILL OPEN','GREEN EXIT STILL DARK']]],
  [67,[['RED KEY STILL DARK','BLUE EXIT LOCKED']]],
  [69,[['GREEN KEY STORED','AMBER EXIT STILL DARK'],['KEY DARK · LATCH STILL OPEN','AMBER EXIT STILL DARK']]]
 ]){
  const l=sourceAt(source),seen=[];
  const final=X.replay(l,{onStep(p){const c=caption(l,p);seen.push([c.text,c.detail]);}});
  for(const [text,detail] of clues)assert.ok(seen.some(s=>s[0]===text&&s[1]===detail),JSON.stringify(seen));
  assert.equal(caption(l,final,{complete:true}).kind,'success');
 }
});

test('each weight opens one local lane and both are required for shared green',()=>{
 const l=sourceAt(253),steps=[];
 const final=X.replay(l,{onStep(p){steps.push([p.result.bundle.hits,caption(l,p).text]);}});
 assert.deepEqual(steps.map(a=>a[0]),[[false,false,false],[true,false,false],[true,true,false],[true,true,true]]);
 assert.equal(steps[1][1],'RED LIT · BLUE DOOR CLOSED');
 assert.equal(steps[2][1],'RED + BLUE LIT · GREEN STILL DARK');
 assert.equal(caption(l,final,{complete:true}).kind,'success');
 for(const order of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]])
  assert.equal(X.replay({...l,actions:order.map(i=>l.actions[i])}).result.bundle.count,3);
 for(let i=0;i<3;i++)assert.notEqual(X.replay({...l,actions:l.actions.filter((_,j)=>i!==j)}).result.bundle.count,3);
 for(const [room,hits,expected] of [
  [[1,0],[true,false,false],'RED LIT · BLUE DOOR CLOSED'],
  [[0,1],[false,true,false],'BLUE LIT · RED DOOR CLOSED']
 ]){
  const result=R.resolve(l,room,final.tools);
  assert.deepEqual(result.bundle.hits,hits);
  assert.equal(caption(l,{room,result}).text,expected);
 }
});

test('older pressure plates explain the difference between an open door and light at its exit',()=>{
 for(const [source,clues,released] of [
  [115,['NEAR GREEN LIT · FAR DOOR CLOSED','DOOR OPEN · FAR GREEN DARK'],'NEAR GREEN LIT · FAR DOOR CLOSED'],
  [116,['LOWER GREEN LIT · OTHER ROUTE DARK'],'OTHER ROUTE LIT · LOWER DOOR CLOSED'],
  [117,['NEAR RED LIT · PLATE NOT PRESSED','PLATE PRESSED · FAR RED DARK'],'NEAR RED LIT · PLATE NOT PRESSED']
 ]){
  const l=sourceAt(source),seen=[];
  const f=X.replay(l,{onStep(p){seen.push(caption(l,p).text);}});
  for(const clue of clues)assert.ok(seen.includes(clue),JSON.stringify(seen));
  assert.equal(caption(l,f,{complete:true}).kind,'success');
  const room=[l.controls[0].initial],result=R.resolve(l,room,f.tools);
  assert.equal(caption(l,{room,result}).text,released);
 }
});

test('a red latch stays open without the splitter, but full-strength red then overpowers the blue',()=>{
 const l=sourceAt(254),stages=[];
 const done=X.replay(l,{onStep(p){
  const q=p.result.bundle.receivers, cue=S.mixHint(l,q);
  stages.push([p.room[0],p.result.bundle.hits[0],caption(l,p,{receiverCue:cue})]);
 }});
 assert.deepEqual(stages.map(s=>s.slice(0,2)),[[0,false],[1,false],[1,false],[1,true]]);
 assert.equal(stages[1][2].text,'MIX NEEDS BLUE');
 assert.equal(stages[1][2].detail,'RED KEY STORED');
 assert.equal(caption(l,done,{complete:true}).kind,'success');
 for(const o of l.solution)assert.equal(X.replay(l,{omitTool:o.id}).result.bundle.count,0);
 const result=R.resolve(l,done.room,done.tools.filter(o=>o.id!=='red-share'));
 assert.deepEqual(result.state,[1]);assert.equal(result.sensors[0].lit,false);
 assert.equal(result.bundle.count,0);
 const cue=S.mixHint(l,result.bundle.receivers);
 assert.equal(cue,'TOO MUCH RED IN MIX');
 assert.equal(caption(l,{room:result.state,result},{receiverCue:cue}).detail,'KEY DARK · LATCH STILL OPEN');
 const reversed=X.replay({...l,actions:[...l.actions.slice(1),l.actions[0]]});
 assert.equal(reversed.result.bundle.count,1);
});
test('focused but contaminated branches identify the wrong color without losing qualified output labels',()=>{
 for(const [source,text,detail] of [
  [150,'BLUE IN RED PATH','RECEIVERS 0/2'],
  [152,'GREEN IN RED PATH','BLUE LIT'],
  [153,'RED IN BLUE PATH','GREEN LIT']
 ]){
  const l=sourceAt(source),stages=[];
  const final=X.replay(l,{onStep(p){
   const q=p.result.bundle.receivers;stages.push([caption(l,p,{receiverCue:S.mixHint(l,q)}),q]);
  }});
  const match=stages.find(([c])=>c.text===text);assert.ok(match,JSON.stringify(stages.map(([c])=>c.text)));
  assert.equal(match[0].detail,detail);assert.equal(S.mixHint(l,match[1].map(q=>({...q,focus:.3}))),'');
  assert.equal(caption(l,final,{complete:true}).kind,'success');
 }
});

test('one filter stores two mutually exclusive keys and either filter order opens the amber path',()=>{
 const l=sourceAt(255),steps=[];
 const final=X.replay(l,{onStep(p){steps.push([p.room.slice(),p.result.sensors.map(q=>q.lit),p.result.bundle.hits,caption(l,p).text]);}});
 assert.deepEqual(steps.map(s=>s.slice(0,3)),[[[2,0,0],[false,false],[false]],[[1,0,0],[false,false],[false]],[[1,1,0],[true,false],[false]],[[3,1,1],[false,true],[true]]]);
 assert.equal(steps[2][3],'RED KEY STORED · BLUE STILL NEEDED');
 assert.equal(caption(l,final,{complete:true}).kind,'success');
 const reverse=[];
 const f=X.replay({...l,actions:[l.actions[2],l.actions[1],l.actions[0]]},{onStep(p){reverse.push(caption(l,p).text);}});
 assert.equal(reverse[2],'BLUE KEY STORED · RED STILL NEEDED');
 assert.deepEqual(f.result.bundle.hits,[true]);assert.deepEqual(f.result.sensors.map(q=>q.lit),[true,false]);
 for(let i=0;i<3;i++)assert.notEqual(X.replay({...l,actions:l.actions.filter((_,j)=>i!==j)}).result.bundle.count,1);
 const cleared=R.resolve(l,[0,1,1],final.tools);
 assert.deepEqual(cleared.state,[0,1,1]);assert.deepEqual(cleared.bundle.hits,[true]);
 assert.deepEqual(cleared.sensors.map(q=>q.lit),[false,false]);
});

test('three green-route rooms identify the physically dark receiver and preserve latch memory',()=>{
 for(const [source,a,b] of [[138,'LOWER','UPPER'],[139,'LEFT','RIGHT'],[140,'RIGHT','LEFT']]){
  const l=sourceAt(source),seen=[];
  const done=X.replay(l,{onStep(p){if(p.result.bundle.count===1)seen.push([p.result.bundle.hits.slice(),caption(l,p)]);}});
  const shade=seen.find(([flags])=>flags[0]);
  assert.equal(shade[1].text,a+' GREEN LIT · '+b+' STILL DARK');
  if(source===138)assert.equal(shade[1].detail,'KEY DARK · LATCH STILL OPEN');
  if(source===139)assert.ok(seen.some(([flags,c])=>flags[1]&&c.text===b+' GREEN LIT · '+a+' STILL DARK'));
  assert.equal(caption(l,done,{complete:true}).kind,'success');
 }
});

test('opposing beams preserve both straight receivers and need each reflected branch for the mix',()=>{
 const l=sourceAt(256),stages=[];
 const final=X.replay(l,{onStep(p){
  stages.push([p.result.bundle.hits,caption(l,p,{receiverCue:S.mixHint(l,p.result.bundle.receivers)})]);
 }});
 assert.deepEqual(stages.map(([flags])=>flags),[[true,true,false],[true,true,false],[true,true,false],[true,true,true]]);
 assert.equal(stages[1][1].text,'MIX RECEIVER STILL DARK');
 assert.equal(stages[2][1].text,'MIX NEEDS BLUE');
 assert.equal(stages[2][1].detail,'BOTH STRAIGHT ROUTES LIT');
 assert.equal(caption(l,final,{complete:true}).kind,'success');
 const reverse=[];const mirrorFirst=[l.actions[1],l.actions[2],l.actions[0]];
 assert.equal(X.replay({...l,actions:mirrorFirst}).result.bundle.count,3);
 assert.equal(X.replay({...l,actions:[l.actions[0],l.actions[2],l.actions[1]]},{onStep(p){
  reverse.push(S.mixHint(l,p.result.bundle.receivers));
 }}).result.bundle.count,3);
 assert.equal(reverse[2],'MIX NEEDS RED');
 for(const o of l.solution)assert.deepEqual(X.replay(l,{omitTool:o.id}).result.bundle.hits,[true,true,false]);
});

test('three branch rooms name the qualified and missing receivers by projected position',()=>{
 for(const [source,text,detail] of [
  [124,'MIDDLE STILL NEEDS GREEN','UPPER + LOWER LIT · RECEIVERS 2/3'],
  [125,'MIDDLE STILL NEEDS RED','UPPER + LOWER LIT · RECEIVERS 2/3'],
  [126,'UPPER STILL NEEDS BLUE','LOWER + MIDDLE LEFT LIT · RECEIVERS 2/3']
 ]){
  const l=sourceAt(source),seen=[];
  const done=X.replay(l,{onStep(p){seen.push(caption(l,p));}});
  assert.ok(seen.some(c=>c.text===text&&c.detail===detail),JSON.stringify(seen));
  assert.equal(caption(l,done,{complete:true}).kind,'success');
 }
});

test('the same screen needs both blue crossings; each single-slot detent blocks a different leg',()=>{
 const l=sourceAt(257),stages=[];
 const final=X.replay(l,{onStep(p){stages.push(p.result.bundle.hits[0]);}});
 assert.deepEqual(stages,[false,false,false,true]);
 const reversed=X.replay({...l,actions:[l.actions[2],l.actions[0],l.actions[1]]});
 assert.equal(reversed.result.bundle.count,1);
 for(const o of l.solution)assert.equal(X.replay(l,{omitTool:o.id}).result.bundle.count,0);
 for(const [index,expected,edge] of [[0,'RETURN SLOT BLOCKED','optic:return-bend:0'],[1,'OUTBOUND SLOT BLOCKED','source']]){
  const result=R.resolve(l,[index],final.tools),blue=result.bundle.samples.filter(s=>s.nm===470);
  assert.equal(result.bundle.count,0);assert.deepEqual(result.bundle.receivers[0].mixedCore,[21,0]);
  assert.ok(blue.every(r=>r.segments.at(-1).startSurface===edge&&r.segments.at(-1).endSurface.startsWith('wall:two-pass-screen')));
  assert.equal(caption(l,{room:[index],result}).text,expected);
 }
 assert.equal(caption(l,final,{complete:true}).kind,'success');
});

test('old routes distinguish unsplit amber, an open remembered key and which isolated color is missing',()=>{
 for(const [source,labels] of [
  [141,['AMBER ARRIVES · SPLIT PATH NEEDED','UPPER AMBER LIT · RETURN STILL DARK']],
  [142,['NEAR RED LIT · RETURN STILL DARK']],
  [148,['LOWER GREEN LIT · RED STILL DARK']]
 ]){
  const l=sourceAt(source),seen=[];
  const f=X.replay(l,{onStep(p){seen.push(caption(l,p,{receiverCue:S.mixHint(l,p.result.bundle.receivers)}));}});
  for(const label of labels)assert.ok(seen.some(c=>c.text===label),JSON.stringify(seen));
  if(source===142)assert.ok(seen.some(c=>c.text===labels[0]&&c.detail==='RED KEY STORED'));
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('one green feed shares two recipes and full-strength green would spoil either mix',()=>{
 const l=sourceAt(258),stages=[];
 const final=X.replay(l,{onStep(p){
  const q=p.result.bundle.receivers;
  stages.push([p.result.bundle.hits,caption(l,p,{receiverCue:S.mixHint(l,q)})]);
 }});
 assert.deepEqual(stages.map(([h])=>h),[[false,false],[false,false],[true,false],[true,true]]);
 assert.equal(stages[0][1].text,'BOTH MIXES NEED GREEN');
 assert.equal(stages[2][1].text,'BLUE + GREEN MIX NEEDS GREEN');
 assert.equal(stages[2][1].detail,'RED + GREEN MIX LIT');
 const reverse=[];assert.equal(X.replay({...l,actions:[l.actions[0],l.actions[2],l.actions[1]]},{onStep(p){reverse.push(S.mixHint(l,p.result.bundle.receivers))}}).result.bundle.count,2);
 assert.equal(reverse[2],'RED + GREEN MIX NEEDS GREEN');
 for(const [a,index,n] of [[-Math.PI/4,1,'BLUE'],[Math.PI/2,0,'RED']]){
  const result=R.resolve(l,[],final.tools.map(o=>o.id==='green-split'?{...o,type:'mirror',a}:o));
  assert.deepEqual(result.bundle.hits,[false,false]);
  const q=result.bundle.receivers;
  assert.ok(q[index].mixedCore[1]>19&&q[index].mixRatio<1.7);
  assert.equal(S.mixHint(l,q),n+' + GREEN MIX HAS TOO MUCH GREEN');
 }
 for(const [i,flags] of [[0,[false,false]],[1,[false,true]],[2,[true,false]]])
  assert.deepEqual(X.replay(l,{omitTool:l.solution[i].id}).result.bundle.hits,flags);
 assert.equal(caption(l,final,{complete:true}).kind,'success');
});

test('existing recipe rooms show measured missing colors and distinguish the route already qualified',()=>{
 for(const [source,labels] of [
  [178,['GREEN + BLUE MIX NEEDS BLUE','GREEN + BLUE MIX LIT']],
  [179,['GREEN + BLUE MIX NEEDS BLUE','GREEN + BLUE MIX LIT']],
  [203,['RED + GREEN MIX NEEDS GREEN']]
 ]){
  const l=sourceAt(source),seen=[];
  const f=X.replay(l,{onStep(p){seen.push(caption(l,p,{receiverCue:S.mixHint(l,p.result.bundle.receivers)}));}});
  for(const label of labels)assert.ok(seen.some(c=>c.text===label),JSON.stringify(seen));
  if(source===203)assert.ok(seen.some(c=>c.text===labels[0]&&c.detail==='STANDALONE RED LIT'));
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('one mirror hands off from a remembered red key to a live blue eye',()=>{
 const l=sourceAt(259),stages=[];
 const f=X.replay(l,{onStep(p){stages.push([p.room.slice(),p.result.sensors.map(q=>q.lit),caption(l,p)]);}});
 assert.deepEqual(stages.map(([room,eyes])=>[room,eyes]),[
  [[0,0,0],[false,false,false]],[[1,0,0],[true,false,true]],
  [[1,1,0],[false,true,true]],[[1,1,1],[false,true,true]]
 ]);
 assert.equal(stages[1][2].text,'RED KEY STORED');assert.equal(stages[1][2].detail,'BLUE EYE STILL DARK');
 assert.equal(stages[2][2].text,'BLUE + GREEN GATE OPEN');assert.equal(stages[2][2].detail,'AMBER SCREEN STILL CLOSED');
 assert.equal(caption(l,f,{complete:true}).kind,'success');
 for(let i=0;i<3;i++)assert.equal(X.replay({...l,actions:l.actions.filter((_,j)=>i!==j)}).result.bundle.count,0);
 const early=X.replay({...l,actions:[l.actions[2],l.actions[0],l.actions[1]]});assert.equal(early.result.bundle.count,1);
 const turnedAway=R.resolve(l,f.room,f.tools.map(o=>({...o,a:0})));
 assert.deepEqual(turnedAway.state,[1,0,1]);assert.equal(turnedAway.bundle.count,0);
 assert.equal(caption(l,{room:turnedAway.state,result:turnedAway}).text,'RED KEY DARK · LATCH STILL OPEN');
});

test('older green routes report actual dark locations or extra colors at the core',()=>{
 for(const [source,labels] of [
  [200,['MIDDLE GREEN ARRIVES WITH EXTRA COLORS','LOWER GREEN STILL DARK']],
  [201,['LOWER GREEN LIT · UPPER STILL DARK']],[214,['LOWER GREEN LIT · UPPER STILL DARK']]
 ]){
  const l=sourceAt(source),seen=[];
  const f=X.replay(l,{onStep(p){seen.push(caption(l,p,{receiverCue:S.mixHint(l,p.result.bundle.receivers)}).text);}});
  for(const label of labels)assert.ok(seen.includes(label),JSON.stringify(seen));
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('each beam passes the other coating and replacing either coating with a flat mirror blocks the opposite color',()=>{
 const l=sourceAt(260),stages=[];
 const f=X.replay(l,{onStep(p){stages.push([p.result.bundle.hits,caption(l,p)]);}});
 assert.deepEqual(stages.map(([h])=>h),[[false,false],[true,false],[true,false],[true,true]]);
 assert.equal(stages[1][1].text,'BLUE BRANCH LIT · RED RETURN DARK');
 const reverse=[];const other=X.replay({...l,actions:[l.actions[1],l.actions[2],l.actions[0]]},{onStep(p){reverse.push(caption(l,p).text);}});
 assert.equal(reverse[2],'RED RETURN LIT · BLUE BRANCH DARK');
 assert.equal(other.result.bundle.count,2);
 assert.deepEqual(R.resolve(l,[],f.tools.map(o=>o.id==='red-coat'?{...o,type:'mirror'}:o)).bundle.hits,[false,true]);
 assert.deepEqual(R.resolve(l,[],f.tools.map(o=>o.id==='blue-coat'?{...o,type:'mirror'}:o)).bundle.hits,[true,false]);
 for(const [id,flags] of [['blue-coat',[false,true]],['red-coat',[true,false]],['red-return',[true,false]]])
  assert.deepEqual(X.replay(l,{omitTool:id}).result.bundle.hits,flags);
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('older spectrum rooms separate missing routes, slot position, and blue contact without the required return',()=>{
 for(const [source,labels] of [
  [29,['BLUE ARRIVES · RETURN PATH NEEDED','RED LIT · BLUE RETURN STILL DARK']],
  [31,['RED LIT · GREEN STILL DARK']],
  [35,['GREEN LIT · VIOLET STILL DARK']]
 ]){
  const l=sourceAt(source),seen=[];
  const f=X.replay(l,{onStep(p){seen.push(caption(l,p,{receiverCue:S.mixHint(l,p.result.bundle.receivers)}));}});
  for(const label of labels)assert.ok(seen.some(c=>c.text===label),JSON.stringify(seen));
  if(source===35)for(const d of ['VIOLET SLOT OPEN','VIOLET SLOT CLOSED'])
   assert.ok(seen.some(c=>c.text===labels[0]&&c.detail===d));
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('two aimed lamps both feed straight receivers and keep separate live eyes lit',()=>{
 const l=sourceAt(261),stages=[];
 const f=X.replay(l,{onStep(p){stages.push([p.result.bundle.hits,p.result.sensors.map(q=>q.lit),caption(l,p)]);}});
 assert.deepEqual(stages.map(([h,e])=>[h,e]),[
  [[false,false,false],[false,false]],[[true,false,false],[false,false]],
  [[true,false,false],[true,false]],[[true,true,false],[true,false]],[[true,true,true],[true,true]]
 ]);
 assert.equal(stages[3][2].text,'RED + BLUE ROUTES LIT');assert.equal(stages[3][2].detail,'BLUE EYE DARK');
 function orders(items){return items.length?items.flatMap((v,i)=>orders(items.filter((_,j)=>i!==j)).map(t=>[v,...t])):[[]];}
 for(const actions of orders(l.actions))assert.equal(X.replay({...l,actions}).result.bundle.count,3);
 for(let i=0;i<4;i++)assert.notEqual(X.replay({...l,actions:l.actions.filter((_,j)=>j!==i)}).result.bundle.count,3);
 for(let i=0;i<2;i++){
  const flat=R.resolve(l,f.room,f.tools.map((o,j)=>i===j?{...o,type:'mirror'}:o));
  assert.deepEqual(flat.bundle.hits,i?[true,false,true]:[false,true,true]);
  const room=f.room.slice();room[i]=0;const dark=R.resolve(l,room,f.tools);
  assert.deepEqual(dark.bundle.hits,i?[true,false,false]:[false,true,false]);
  assert.equal(caption(l,{room:dark.state,result:dark}).detail,i?'BLUE EYE DARK':'RED EYE DARK');
 }
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('older lamp rooms explain changed aim separately from a measured exit or live eye',()=>{
 for(const [source,text] of [[181,'GREEN AIM CHANGED · RECEIVER DARK'],[182,'AMBER AIM CHANGED · RECEIVER DARK'],[189,'BOTH EYES LIT · EXIT DARK']]){
  const l=sourceAt(source),seen=[];
  const f=X.replay(l,{onStep(p){seen.push(caption(l,p).text);}});
  assert.ok(seen.includes(text),JSON.stringify(seen));
  if(source===189){
   const early=X.replay({...l,actions:[l.actions.find(x=>x.kind==='control')]});
   assert.equal(caption(l,early).text,'EYE 2 DARK · GATE CLOSED');
  }
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('independent tunnels route red and violet from one prism, with only violet needing a turn',()=>{
 const l=sourceAt(262),stages=[];
 const f=X.replay(l,{onStep(p){stages.push([p.result.bundle.hits,caption(l,p)]);}});
 assert.deepEqual(stages.map(([h])=>h),[[false,false],[true,false],[true,false],[true,true]]);
 assert.equal(stages[2][1].detail,'VIOLET TUNNEL ALIGNED');
 for(const indices of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]])
  assert.equal(X.replay({...l,actions:indices.map(i=>l.actions[i])}).result.bundle.count,2);
 for(let i=0;i<3;i++)assert.deepEqual(X.replay({...l,actions:l.actions.filter((_,j)=>i!==j)}).result.bundle.hits,i===0?[false,true]:[true,false]);
 assert.equal(R.resolve({...l,fixed:[]},f.room,f.tools).bundle.count,0);
 for(const dx of [-3,0,3])for(const dy of [-3,0,3])for(const da of [-.015,0,.015])
  assert.equal(R.resolve(l,f.room,f.tools.map(o=>({...o,x:o.x+dx,y:o.y+dy,a:o.a+da}))).bundle.count,2);
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('old tunnel rooms report a measured missing return, dark receiver, or contact without a valid reflected path',()=>{
 for(const [source,labels] of [[91,['GREEN ARRIVES · REFLECTED ROUTE REQUIRED','GREEN TUNNEL ALIGNED · RECEIVER DARK']],
  [92,['TUNNEL ALIGNED · FAR RECEIVER DARK']],[94,['TUNNEL ALIGNED · BOTH RECEIVERS DARK','DIRECT LIT · RETURN DARK']]]){
  const l=sourceAt(source),seen=[];
  const f=X.replay(l,{onStep(p){seen.push(caption(l,p,{receiverCue:S.mixHint(l,p.result.bundle.receivers)}).text);}});
  for(const label of labels)assert.ok(seen.includes(label),JSON.stringify(seen));
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('one weight stores red, then opens blue independently of the red window',()=>{
 const l=sourceAt(263),stages=[];
 const f=X.replay(l,{onStep(p){stages.push([p.room.slice(),p.result.bundle.hits,p.result.sensors.map(q=>q.lit),caption(l,p)]);}});
 assert.deepEqual(stages.map(([,h])=>h),[[false,false],[false,false],[false,false],[false,true],[true,true]]);
 assert.match(stages[2][3].text,/KEY STORED/);assert.equal(stages[3][3].detail,'KEY DARK · LATCH STILL OPEN');
 function perms(a){return a.length?a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(t=>[v,...t])):[[]];}
 assert.equal(perms(l.actions).filter(actions=>X.replay({...l,actions}).result.bundle.count===2).length,8);
 for(let i=0;i<4;i++)assert.notEqual(X.replay({...l,actions:l.actions.filter((_,j)=>i!==j)}).result.bundle.count,2);
 for(const dx of [-3,0,3])for(const dy of [-3,0,3])for(const da of [-.015,0,.015]){
  const actions=l.actions.map((a,i)=>i!==1?a:{...a,x:a.x+dx,y:a.y+dy,a:a.a+da});
  assert.equal(X.replay({...l,actions}).result.bundle.count,2);
 }
 assert.deepEqual(R.resolve(l,[1,1,1],f.tools).bundle.hits,[true,false]);
 assert.deepEqual(R.resolve(l,[2,1,0],f.tools).bundle.hits,[false,true]);
 assert.deepEqual(R.resolve(l,[2,1,1],[]).bundle.hits,[true,true]);
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('older weight handoffs distinguish red latch memory from the actual missing routes',()=>{
 for(const [source,labels] of [[118,['KEY STORED · EXIT DARK']],[119,['KEY STORED · BOTH ROUTES DARK','KEY STORED · RETURN STILL DARK']],[144,['TWO RED ROUTES LIT · THIRD DARK']]]){
  const l=sourceAt(source),seen=[];
  const f=X.replay(l,{onStep(p){seen.push(caption(l,p));}});
  for(const label of labels)assert.ok(seen.some(c=>c.text===label),JSON.stringify(seen));
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('blue and green coatings hold a live gate without consuming the other color',()=>{
 const l=sourceAt(264),stages=[];
 const f=X.replay(l,{onStep(p){stages.push([p.room.slice(),p.result.sensors.map(q=>q.lit),p.result.bundle.hits,caption(l,p)]);}});
 assert.deepEqual(stages.map(([r,e,h])=>[r,e,h]),[[[0],[false,false],[false]],[[0],[true,false],[false]],[[1],[true,true],[false]],[[1],[true,true],[true]]]);
 assert.equal(stages[1][3].text,'GREEN EYE STILL DARK');assert.equal(stages[2][3].text,'GATE OPEN · RED EXIT DARK');
 for(const a of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]])assert.equal(X.replay({...l,actions:a.map(i=>l.actions[i])}).result.bundle.count,1);
 for(let j=0;j<3;j++){
  assert.equal(X.replay({...l,actions:l.actions.filter((_,i)=>i!==j)}).result.bundle.count,0);
  for(const dx of [-3,0,3])for(const dy of [-3,0,3])for(const da of [-.015,0,.015]){
   const actions=l.actions.map((a,i)=>i!==j?a:{...a,x:a.x+dx,y:a.y+dy,a:a.a+da});
   assert.equal(X.replay({...l,actions}).result.bundle.count,1);
  }
 }
 for(let j=0;j<2;j++){
  const change=fn=>R.resolve(l,f.room,f.tools.map((o,i)=>i!==j?o:fn(o)));
  assert.equal(change(o=>({...o,type:'mirror'})).bundle.count,0);
  const off=change(o=>({...o,placed:false}));
  assert.deepEqual(off.state,[0]);assert.deepEqual(off.sensors.map(x=>x.lit),j===0?[false,true]:[true,false]);
  assert.equal(caption(l,{room:off.state,result:off}).text,j===0?'BLUE EYE STILL DARK':'GREEN EYE STILL DARK');
 }
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('guided edge contact differs from a dark receiver, and open sensors differ from a dark exit',()=>{
 function changed(l,id,d){return X.replay({...l,actions:l.actions.map(a=>a.id===id?{...a,a:a.a+d}:a)});}
 const cue=(l,p)=>caption(l,p,{receiverCue:S.mixHint(l,p.result.bundle.receivers)});
 for(const [source,id,delta,label,detail] of [
  [147,'coating',.02,'BLUE REACHES EDGE · CENTER STILL DARK','RECEIVERS 0/1'],
  [147,'coating',.026,'BLUE RECEIVER DARK','RECEIVERS 0/1'],
  [149,'route-1',-.09,'BLUE REACHES EDGE · CENTER STILL DARK','GREEN LIT'],
  [149,'coating',-.038,'GREEN REACHES EDGE · CENTER STILL DARK','BLUE LIT'],
 ]){
  const l=sourceAt(source),q=cue(l,changed(l,id,delta));
  assert.equal(q.text,label);assert.equal(q.detail,detail);
  const f=X.replay(l);assert.equal(S.mixHint(l,f.result.bundle.receivers),'');
 }
 const l=sourceAt(190),first=X.replay({...l,actions:[l.actions[1]]});
 assert.match(caption(l,first).text,/^EYE [12] STILL DARK$/);
 const open=X.replay({...l,actions:l.actions.slice(0,2)});
 assert.equal(caption(l,open).text,'GATE OPEN · EXIT STILL DARK');
 assert.equal(caption(l,X.replay(l),{complete:true}).kind,'success');
});

test('the vertical tunnel stores green, then the lens focuses both reds through the horizontal tunnel',()=>{
 const l=sourceAt(265),stages=[];
 const f=X.replay(l,{onStep(p){stages.push([p.room.slice(),p.result.sensors.map(q=>q.lit),p.result.bundle.hits,caption(l,p)]);}});
 assert.deepEqual(stages.map(([r,e,h])=>[r,e,h]),[[[0,0],[false],[false]],[[0,1],[true],[false]],[[1,1],[false],[false]],[[1,1],[false],[true]]]);
 assert.equal(stages[1][3].text,'GREEN KEY STORED · TUNNEL STILL UP');
 assert.equal(stages[2][3].detail,'KEY DARK · LATCH STILL OPEN');
 for(const ids of [[0,1,2],[0,2,1],[2,0,1]])assert.equal(X.replay({...l,actions:ids.map(i=>l.actions[i])}).result.bundle.count,1);
 for(let j=0;j<3;j++)assert.equal(X.replay({...l,actions:l.actions.filter((_,i)=>i!==j)}).result.bundle.count,0);
 const early=X.replay({...l,actions:[l.actions[1],l.actions[0],l.actions[2]]});
 assert.equal(early.result.bundle.count,0);assert.equal(caption(l,early).text,'GREEN KEY NOT STORED');
 const recovered=X.replay({...l,actions:[l.actions[1],l.actions[0],l.actions[2],{...l.actions[1],value:0},l.actions[1]]});
 assert.equal(recovered.result.bundle.count,1);
 for(const j of [0,2])for(const dx of [-3,0,3])for(const dy of [-3,0,3])for(const da of [-.015,0,.015]){
  const actions=l.actions.map((a,i)=>i!==j?a:{...a,x:a.x+dx,y:a.y+dy,a:a.a+da});
  assert.equal(X.replay({...l,actions}).result.bundle.count,1);
 }
 for(const one of [{...l,source:{...l.source,power:0}},{...l,extraSources:l.extraSources.slice(1)}]){
  const p=R.resolve(one,f.room,f.tools),q=p.bundle.receivers[0];
  assert.equal(p.bundle.count,0);assert.ok(q.coreEnergy>19&&q.coreEnergy<20);
 }
 assert.ok(f.result.bundle.receivers[0].coreEnergy>38);
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('older latch rooms distinguish a stored key from an unlit or underpowered exit',()=>{
 for(const [source,labels] of [[65,['KEY STORED · EXIT DARK']],[106,['KEY STORED · BOTH EXITS DARK']],[210,['KEY STORED · EXIT STILL DARK']]]){
  const l=sourceAt(source),seen=[];
  const f=X.replay(l,{onStep(p){seen.push(caption(l,p));}});
  for(const label of labels)assert.ok(seen.some(x=>x.text===label),JSON.stringify(seen));
  if(source===106)assert.ok(seen.some(x=>x.detail==='KEY DARK · LATCH STILL OPEN'&&x.text===labels[0]));
  if(source===210)assert.ok(seen.some(x=>x.detail==='TUNNEL ALREADY ALIGNED'&&x.text===labels[0]));
  if(source===65){
   const shifted=R.resolve(l,f.room,f.tools.map(o=>({...o,x:o.x-20,y:o.y+30,a:o.a+.176})));
   assert.equal(shifted.bundle.count,0);
   const text=S.mixHint(l,shifted.bundle.receivers);
   assert.equal(text,'GREEN CENTERED · NOT ENOUGH POWER');
   assert.equal(caption(l,{room:shifted.state,result:shifted},{receiverCue:text}).text,text);
  }
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('two blue beams power one live eye while the amber shutter controls the second',()=>{
 const l=sourceAt(266),stages=[];
 const f=X.replay(l,{onStep(p){stages.push([p.room.slice(),p.result.sensors.map(q=>q.lit),p.result.bundle.hits,caption(l,p)]);}});
 assert.deepEqual(stages.map(([r,e,h])=>[r,e,h]),[[[0,0],[false,false],[false]],[[0,0],[true,false],[false]],[[1,1],[true,true],[false]],[[1,1],[true,true],[true]]]);
 assert.equal(stages[1][3].text,'AMBER EYE STILL DARK');assert.equal(stages[2][3].text,'GATE OPEN · GREEN EXIT DARK');
 for(const a of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]])
  assert.equal(X.replay({...l,actions:a.map(i=>l.actions[i])}).result.bundle.count,1);
 for(let j=0;j<3;j++)assert.equal(X.replay({...l,actions:l.actions.filter((_,i)=>i!==j)}).result.bundle.count,0);
 for(const j of [0,2])for(const dx of [-3,0,3])for(const dy of [-3,0,3])for(const da of [-.015,0,.015]){
  const actions=l.actions.map((a,i)=>i!==j?a:{...a,x:a.x+dx,y:a.y+dy,a:a.a+da});
  assert.equal(X.replay({...l,actions}).result.bundle.count,1);
 }
 const straight=R.resolve(l,f.room,f.tools.map((o,i)=>i===0?{...o,type:'mirror'}:o));
 assert.deepEqual(straight.sensors.map(q=>q.lit),[false,true]);assert.equal(straight.bundle.count,0);
 assert.equal(R.resolve(l,[0,1],f.tools).bundle.count,0);
 for(const one of [{...l,source:l.extraSources[0],extraSources:l.extraSources.slice(1)},{...l,extraSources:l.extraSources.slice(1)}]){
  const r=R.resolve(one,f.room,f.tools),q=r.sensors[0].receiver;
  assert.equal(r.bundle.count,0);assert.ok(q.coreEnergy>20&&q.coreEnergy<21);
  assert.equal(caption(l,{room:r.state,result:r}).text,'BLUE EYE · POWER LOW');
 }
 const weak=R.resolve(l,[1,1],f.tools.map((o,i)=>i?o:{...o,x:o.x-20,y:o.y-15,a:o.a-.25}));
 assert.deepEqual(weak.sensors.map(q=>q.lit),[false,true]);assert.equal(weak.bundle.count,0);
 assert.equal(caption(l,{room:weak.state,result:weak}).text,'BLUE EYE · POWER LOW');
 assert.ok(f.result.sensors[0].receiver.coreEnergy>40);
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('older energy rooms distinguish centered low power from an off-center strong delivery',()=>{
 for(const source of [41,42]){
  const l=sourceAt(source),seen=[];
  const f=X.replay(l,{onStep(p){seen.push(S.mixHint(l,p.result.bundle.receivers));}});
  assert.ok(seen.includes('GREEN CENTERED · POWER LOW'),JSON.stringify(seen));
  assert.equal(S.mixHint(l,f.result.bundle.receivers),'');
 }
 const l=sourceAt(52);
 for(const [d,text] of [[.02,'GREEN OFF CENTER · POWER SPREAD'],[.025,'GREEN REACHES EDGE · CENTER DARK']]){
  const p=X.replay({...l,actions:l.actions.map(a=>a.id==='curve'?{...a,a:a.a+d}:a)});
  assert.equal(p.result.bundle.count,0);assert.equal(S.mixHint(l,p.result.bundle.receivers),text);
 }
 assert.equal(caption(l,X.replay(l),{complete:true}).kind,'success');
});

test('a spare slot keeps one red alive while the shared screen opens the other red return and blue',()=>{
 const l=sourceAt(267),stages=[];
 const f=X.replay(l,{onStep(p){stages.push([p.room.slice(),p.result.bundle.hits,caption(l,p)]);}});
 assert.deepEqual(stages.map(([r,h])=>[r,h]),[[[0],[false,false,false]],[[0],[true,false,false]],[[1],[true,true,false]],[[1],[true,true,true]]]);
 assert.equal(stages[1][2].text,'ONE RED PASSES · TWO ROUTES DARK');
 assert.equal(stages[2][2].text,'BOTH RED RETURNS LIT · BLUE DARK');
 for(const a of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]])
  assert.equal(X.replay({...l,actions:a.map(i=>l.actions[i])}).result.bundle.count,3);
 for(let j=0;j<3;j++)assert.notEqual(X.replay({...l,actions:l.actions.filter((_,i)=>i!==j)}).result.bundle.count,3);
 for(const j of [0,2])for(const dx of [-3,0,3])for(const dy of [-3,0,3])for(const da of [-.015,0,.015]){
  const actions=l.actions.map((a,i)=>i!==j?a:{...a,x:a.x+dx,y:a.y+dy,a:a.a+da});
  assert.equal(X.replay({...l,actions}).result.bundle.count,3);
 }
 const straight=R.resolve(l,f.room,f.tools.map((o,i)=>i===0?{...o,type:'mirror'}:o));
 assert.deepEqual(straight.bundle.hits,[false,false,true]);
 assert.deepEqual(R.resolve(l,[0],f.tools).bundle.hits,[true,false,false]);
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('old spreading paths report real receiver sides and distinguish the stored key from the exit',()=>{
 for(const [source,text,detail] of [
  [75,'LEFT GREEN LIT','MIDDLE + RIGHT STILL DARK'],[77,'LOWER GREEN LIT · UPPER DARK','RECEIVERS 1/2'],
  [101,'GREEN KEY STORED · EXIT DARK','RECEIVERS 0/1']
 ]){
  const l=sourceAt(source),seen=[];
  const f=X.replay(l,{onStep(p){seen.push(caption(l,p));}});
  assert.ok(seen.some(x=>x.text===text&&x.detail===detail),JSON.stringify(seen));
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('opposite recipes make equal red and blue insufficient even when both outputs are brighter',()=>{
 const l=sourceAt(268),stages=[];
 const f=X.replay(l,{onStep(p){
  const {receivers,hits}=p.result.bundle,cue=S.mixHint(l,receivers);
  stages.push({hits,core:receivers.map(r=>r.mixedCore.map(v=>+v.toFixed(2))),hint:caption(l,p,{receiverCue:cue})});
 }});
 assert.deepEqual(stages.map(p=>p.hits),[[false,false],[false,false],[true,false],[true,true]]);
 assert.deepEqual(stages[1].core,[[10.50,10.50],[10.50,10.50]]);
 assert.deepEqual(stages[3].core,[[10.50,5.25],[5.25,10.50]]);
 assert.equal(stages[1].hint.text,'SAME MIX · BOTH RATIOS OFF');
 assert.equal(stages[2].hint.text,'BLUE-RICH MIX LEANS TOO RED');
 assert.equal(stages[2].hint.detail,'RED-RICH RECIPE READY');
 for(const order of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]){
  assert.equal(X.replay({...l,actions:order.map(i=>l.actions[i])}).result.bundle.count,2);
 }
 for(let j=0;j<3;j++){
  const missing=X.replay({...l,actions:l.actions.filter((_,i)=>i!==j)});
  assert.deepEqual(missing.result.bundle.hits,j===0?[false,false]:j===1?[false,true]:[true,false]);
  assert.notEqual(R.resolve(l,f.room,f.tools.map((o,i)=>i===j?{...o,type:'mirror'}:o)).bundle.count,2);
  for(const dx of [-3,0,3])for(const dy of [-3,0,3])for(const da of [-.015,0,.015]){
   const actions=l.actions.map((a,i)=>i!==j?a:{...a,x:a.x+dx,y:a.y+dy,a:a.a+da});
   assert.equal(X.replay({...l,actions}).result.bundle.count,2);
  }
 }
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('older receivers distinguish guided edge light, an uncounted shortcut, and one mixed color off center',()=>{
 for(const [source,poses] of [
  [145,[['coating',.02,'RED TOUCHES EDGE · CORE DARK'],['coating',.05,'RED ARRIVES · RETURN PATH NOT COUNTED']]],
  [163,[['feed-1',-.014,'GREEN HITS OFF CENTER'],['route-1',-.07,'BOTH COLORS TOUCH EDGE · CORE DARK'],['feed-1',-.07,'']]],
  [164,[['green',.014,'GREEN HITS OFF CENTER'],['route-1',.07,'BOTH COLORS TOUCH EDGE · CORE DARK'],['green',.07,'']]]
 ]){
  const l=sourceAt(source),f=X.replay(l);
  for(const [id,d,text] of poses){
   const p=R.resolve(l,f.room.slice(),f.tools.map(a=>a.id===id?{...a,a:a.a+d}:a));
   const q=p.bundle.receivers;
   assert.equal(p.bundle.count,0);
   assert.equal(S.mixHint(l,q),text,'source '+source+', '+id+'/'+d);
   if(text)assert.equal(caption(l,{room:p.state,result:p},{receiverCue:text}).text,text);
   for(const v of [{qualifiesNow:true},{status:'locked'}])assert.equal(S.mixHint(l,q,[v]),'');
  }
  assert.equal(S.mixHint(l,f.result.bundle.receivers),'');
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('one live counterweight gives two spatially distinct real routes for the same mirror inventory',()=>{
 const l=sourceAt(269),moves=l.actions.slice(1),alt=moves.map((o,i)=>({...o,x:[583,583,169][i],y:[500,411,411][i],a:[-Math.PI/4,-Math.PI/4,Math.PI/4][i]}));
 const layouts=[[2,moves,[true,false]],[0,alt,[false,true]]];
 const permutations=items=>items.length===1?[items]:items.flatMap((o,i)=>permutations(items.filter((_,j)=>j!==i)).map(r=>[o,...r]));
 for(const [stop,mirrors,neutral] of layouts){
  const lever={...l.actions[0],value:stop},actions=[lever,...mirrors],seen=[];
  const f=X.replay({...l,actions},{onStep(p){seen.push(caption(l,p));}});
  assert.deepEqual(f.result.bundle.hits,[true,true]);
  assert.equal(seen[0].text,'BOTH DIRECT DOORS CLOSED');
  assert.equal(seen[1].text,stop===0?'RED LIT · BLUE STILL DARK':'BLUE LIT · RED STILL DARK');
  assert.equal(seen[1].detail,stop===0?'RED DOOR OPEN':'BLUE DOOR OPEN');
  assert.deepEqual(R.resolve(l,[1],f.tools).bundle.hits,neutral);
  assert.deepEqual(R.resolve(l,[2-stop],f.tools).bundle.hits,neutral);
  for(const p of permutations(actions))assert.equal(X.replay({...l,actions:p}).result.bundle.count,2);
  for(let j=0;j<4;j++)assert.equal(X.replay({...l,actions:actions.filter((_,i)=>i!==j)}).result.bundle.count,1);
  for(let j=0;j<3;j++)for(const dx of [-3,0,3])for(const dy of [-3,0,3])for(const da of [-.015,0,.015]){
   const tests=mirrors.map((a,i)=>i!==j?a:{...a,x:a.x+dx,y:a.y+dy,a:a.a+da});
   assert.ok(tests.every(o=>O.toolFits({...l.solution[0],...o},R.placementWalls(l,[stop]))));
   assert.equal(X.replay({...l,actions:[lever,...tests]}).result.bundle.count,2);
  }
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('weight handoffs show the missing portrait exit and separate red contamination from a dark blue path',()=>{
 for(const [source,expected] of [[120,'LOWER LEFT EXIT STILL DARK'],[215,'UPPER EXIT STILL DARK'],[220,'BLUE REACHES · RED STILL MIXED IN']]){
  const l=sourceAt(source),seen=[],cues=[];
  const f=X.replay(l,{onStep(p){
   const hint=S.mixHint(l,p.result.bundle.receivers);
   seen.push(caption(l,p,{receiverCue:hint}));cues.push(hint);
  }});
  if(source!==220)assert.ok(seen.some(p=>p.text==='KEY STORED · BOTH EXITS DARK'&&p.gateOpen));
  const label=seen.find(p=>p.text===expected);
  assert.ok(label,JSON.stringify(seen));
  assert.equal(label?.detail,source===215?'KEY STORED · TUNNEL NOT ALIGNED':'KEY DARK · LATCH STILL OPEN');
  if(source===220){assert.equal(cues.filter(Boolean).length,1);assert.equal(cues.at(-2),expected);}
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('the same mirror first mixes the key and then carries blue past the remembered gate',()=>{
 const l=sourceAt(270),seen=[];
 const f=X.replay(l,{onStep(p){seen.push({
  room:p.room.slice(),hits:p.result.bundle.hits,eye:p.result.sensors[0].lit,
  core:p.result.sensors[0].receiver.mixedCore,text:caption(l,p).text
 });}});
 assert.deepEqual(seen.map(p=>[p.room,p.hits,p.eye]),[
  [[0],[true,false],false],[[0],[true,false],false],[[0],[true,false],false],
  [[1],[true,false],true],[[1],[true,true],false]
 ]);
 assert.deepEqual(seen.slice(0,4).map(p=>p.text),['MIX KEY STILL DARK','KEY HAS RED · NEEDS BLUE','KEY HAS RED · NEEDS BLUE','MIX STORED · BLUE EXIT DARK']);
 assert.ok(seen[3].core.every(x=>x>9));assert.equal(seen[4].core[1],0);
 assert.equal(l.actions[2].id,l.actions[3].id);
 const withoutMemory=R.resolve(l,[0],f.tools);
 assert.deepEqual(withoutMemory.bundle.hits,[true,false]);
 const retained=R.resolve(l,[1],f.tools.map(t=>t.id==='blue-rise'?{...t,placed:false}:t));
 assert.equal(caption(l,{room:retained.state,result:retained}).text,'MIX NO LONGER MATCHES · LATCH OPEN');
 for(let j=0;j<4;j++)assert.deepEqual(X.replay({...l,actions:l.actions.filter((_,i)=>i!==j)}).result.bundle.hits,[true,false]);
 for(let j=0;j<4;j++)for(const dx of [-3,0,3])for(const dy of [-3,0,3])for(const da of [-.015,0,.015]){
  const actions=l.actions.map((a,i)=>i!==j?a:{...a,x:a.x+dx,y:a.y+dy,a:a.a+da});
  assert.equal(X.replay({...l,actions}).result.bundle.count,2);
 }
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('older rooms report lit receiver positions or whether one or both gates stored their keys',()=>{
 for(const [source,events] of [[74,['UPPER LEFT LIT · LOWER RIGHT DARK']],[131,['UPPER RED + VIOLET LIT']],[212,['FIRST KEY STORED · SECOND NOT STORED','BOTH KEYS STORED · EXITS NOT READY']]]){
  const l=sourceAt(source),seen=[];
  const f=X.replay(l,{onStep(p){seen.push(caption(l,p));}});
  for(const text of events)assert.ok(seen.some(x=>x.text===text),JSON.stringify(seen));
  if(source===131)assert.equal(seen.find(x=>x.text===events[0]).detail,'LOWER RED STILL DARK');
  if(source===212){
   assert.equal(seen.find(x=>x.text===events[0]).gateOpen,false);
   assert.equal(seen.find(x=>x.text===events[1]).detail,'BOTH EXITS DARK');
  }
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('a lens combines three feeds but the right mix needs some green routed to a separate receiver',()=>{
 const l=sourceAt(271),stages=[];
 const f=X.replay(l,{onStep(p){
  const {receivers,hits}=p.result.bundle,q=receivers[0],receiverCue=S.mixHint(l,receivers);
  stages.push({hits,core:q.mixedCore,ratio:q.mixRatio,caption:caption(l,p,{receiverCue})});
 }});
 assert.deepEqual(stages.map(p=>p.hits),[[false,false],[false,false],[true,false],[true,true]]);
 assert.equal(stages[1].caption.text,'MIX HAS TOO MUCH GREEN');
 assert.equal(stages[2].caption.text,'MIX READY · SPARE GREEN PATH DARK');
 assert.ok(stages[1].core[1]>37&&stages[2].core[1]>28&&stages[2].core[1]<30);
 assert.ok(Math.abs(stages[1].core[0]-stages[2].core[0])<.01);
 assert.ok(stages[1].ratio<.52&&stages[2].ratio>.64&&stages[2].ratio<.70);
 for(const order of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]])
  assert.equal(X.replay({...l,actions:order.map(i=>l.actions[i])}).result.bundle.count,2);
 for(let j=0;j<3;j++){
  assert.notEqual(X.replay({...l,actions:l.actions.filter((_,i)=>i!==j)}).result.bundle.count,2);
  for(const dx of [-3,0,3])for(const dy of [-3,0,3])for(const da of [-.015,0,.015]){
   const actions=l.actions.map((a,i)=>i!==j?a:{...a,x:a.x+dx,y:a.y+dy,a:a.a+da});
   assert.equal(X.replay({...l,actions}).result.bundle.count,2);
  }
 }
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('old optical paths distinguish real portrait exits from tunnel and key state',()=>{
 for(const [source,events] of [
  [76,['LOWER LEFT LIT · UPPER RIGHT DARK']],
  [137,['EXIT ALIGNED · KEY NOT STORED','KEY STORED · TUNNEL STILL ON KEY']],
  [211,['SCREEN CLOSED · KEY STILL DARK','KEY STORED · TUNNEL NOT ON EXIT']]
 ]){
  const l=sourceAt(source),seen=[];
  const f=X.replay(l,{onStep(p){seen.push(caption(l,p));}});
  for(const text of events)assert.ok(seen.some(x=>x.text===text),JSON.stringify(seen));
  if(source===211)assert.equal(seen.find(x=>x.text===events[1]).detail,'SCREEN OPEN');
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('a strong green branch opens one eye and two smaller branches supply the second eye and the exit',()=>{
 const l=sourceAt(272),seen=[];
 const f=X.replay(l,{onStep(p){seen.push([p.room.slice(),p.result.sensors.map(s=>s.lit),p.result.bundle.count,caption(l,p).text]);}});
 assert.deepEqual(seen.map(s=>s.slice(0,3)),[
  [[0,0],[false,false],0],[[0,0],[false,false],0],[[0,0],[true,false],0],[[0,0],[true,false],0],[[1,1],[true,true],1]
 ]);
 assert.equal(seen[2][3],'STRONG EYE LIT · SHUTTER CLOSED');
 const energy=f.result.sensors.map(s=>s.receiver.bandEnergy),exit=f.result.bundle.receivers[0].bandEnergy;
 assert.ok(energy[0]>1.8*energy[1]&&Math.abs(exit-energy[1])<.01);
 for(let j=0;j<4;j++)assert.equal(X.replay({...l,actions:l.actions.filter((_,i)=>i!==j)}).result.bundle.count,0);
 const reverse=X.replay({...l,actions:[3,0,2,1].map(i=>l.actions[i])},{onStep(p,a,i){
  if(i===2)assert.equal(caption(l,p).text,'SMALL EYE LIT · STRONG EYE DARK');
 }});
 assert.equal(reverse.result.bundle.count,1);
 for(const [closed,expected] of [[0,[true,false]],[1,[true,true]]]){
  const p=R.resolve(l,[closed,1],f.tools);
  assert.deepEqual(p.sensors.map(s=>s.lit),expected);
  assert.equal(p.bundle.count,closed);
  assert.equal(p.state[1],closed,'live gate follows the small eye instead of remembering it');
 }
 for(let j=0;j<3;j++)for(const dx of [-2,0,2])for(const dy of [-2,0,2])for(const da of [-.01,0,.01]){
  const actions=l.actions.map((a,i)=>i!==j?a:{...a,x:a.x+dx,y:a.y+dy,a:a.a+da});
  assert.equal(X.replay({...l,actions}).result.bundle.count,1,JSON.stringify({j,dx,dy,da}));
 }
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('the mezzanine names the unlit portrait receiver and two green focus rooms distinguish contact from meeting power',()=>{
 for(const [source,want] of [[80,'LOWER LEFT LIT · UPPER RIGHT DARK'],[38,'GREEN REACHES · MORE POWER NEEDED'],[53,'FOCUSED GREEN · NEEDS MORE POWER']]){
  const l=sourceAt(source),seen=[];
  const f=X.replay(l,{onStep(p){const cue=S.mixHint(l,p.result.bundle.receivers);seen.push(caption(l,p,{receiverCue:cue}).text);}});
  assert.equal(seen[0].includes(want),false);
  assert.ok(seen.includes(want),JSON.stringify([source,seen]));
  assert.equal(S.mixHint(l,f.result.bundle.receivers),'');
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
 const l=sourceAt(38),p=X.replay({...l,actions:l.actions.slice(0,1)}),q=p.result.bundle.receivers[0];
 assert.equal(S.mixHint(l,[q],[{status:'locked',qualifiesNow:true}]),'');
});

test('one live eye needs opposing red and blue while the other independently needs green',()=>{
 const l=sourceAt(273),trace=[];
 const final=X.replay(l,{onStep(p){trace.push([p.room.slice(),p.result.sensors.map(s=>s.lit),p.result.bundle.hits,caption(l,p).text]);}});
 assert.deepEqual(trace.map(s=>s.slice(0,3)),[
  [[0,0],[false,false],[false,false,false]], [[0,0],[false,false],[true,false,false]],
  [[0,0],[true,false],[true,true,false]], [[1,1],[true,true],[true,true,true]]
 ]);
 assert.equal(trace[1][3],'MIX EYE HAS RED · NEEDS BLUE');
 assert.equal(trace[2][3],'MIX EYE LIT · GREEN EYE DARK');
 assert.equal(final.result.sensors[0].receiver.mixRatio,1);
 const early=X.replay({...l,actions:[2,1,0].map(i=>l.actions[i])},{onStep(p,a,i){
  if(i===0)assert.equal(caption(l,p).text,'GREEN EYE LIT · MIX EYE NOT READY');
  if(i===1)assert.equal(caption(l,p).text,'MIX EYE HAS BLUE · NEEDS RED');
 }});
 assert.equal(early.result.bundle.count,3);
 const closed=R.resolve(l,[0,1],final.tools);
 assert.deepEqual(closed.state,[0,0]);assert.deepEqual(closed.bundle.hits,[true,true,false]);
 for(const t of final.tools){
  const broken=R.resolve(l,[1,1],final.tools.map(q=>q===t?{...q,placed:false}:q));
  assert.deepEqual(broken.sensors.map(s=>s.lit),[false,true]);
  assert.deepEqual(broken.state,[1,0]);assert.equal(broken.bundle.hits[2],false);
 }
 for(let j=0;j<2;j++)for(const dx of [-3,0,3])for(const dy of [-3,0,3])for(const da of [-.015,0,.015]){
  const actions=l.actions.map((a,i)=>i!==j?a:{...a,x:a.x+dx,y:a.y+dy,a:a.a+da});
  assert.equal(X.replay({...l,actions}).result.bundle.count,3,JSON.stringify({j,dx,dy,da}));
 }
 assert.equal(caption(l,final,{complete:true}).kind,'success');
});

test('older rooms show the aligned slot, the centered weak green signal, and which fork exit is still dark',()=>{
 for(const [source,want] of [[51,'SLOT ALIGNED · RECEIVER NOT READY'],[45,'GREEN CENTERED · POWER TOO LOW'],[110,'UPPER LEFT LIT · LOWER RIGHT DARK']]){
  const l=sourceAt(source),seen=[];
  const final=X.replay(l,{onStep(p){const cue=S.mixHint(l,p.result.bundle.receivers);seen.push(caption(l,p,{receiverCue:cue}).text);}});
  assert.notEqual(seen[0],want);
  assert.ok(seen.includes(want),JSON.stringify([source,seen]));
  assert.equal(S.mixHint(l,final.result.bundle.receivers),'');
  assert.equal(caption(l,final,{complete:true}).kind,'success');
 }
});

test('the first lens separates two blocked feeds before the second lens and a mirror combine them',()=>{
 const l=sourceAt(274),stages=[];
 const final=X.replay(l,{onStep(p){stages.push(p.result.bundle.count);}});
 assert.deepEqual(stages,[0,0,0,1]);
 assert.ok(final.result.bundle.receivers[0].mixedCore.every(n=>n>16));
 assert.equal(caption(l,final,{complete:true}).kind,'success');
 for(let j=0;j<3;j++){
  assert.equal(X.replay(l,{omitTool:l.solution[j].id}).result.bundle.count,0);
  for(const dx of [-2,0,2])for(const dy of [-2,0,2])for(const da of [-.01,0,.01]){
   const actions=l.actions.map((a,i)=>i!==j?a:{...a,x:a.x+dx,y:a.y+dy,a:a.a+da});
   assert.equal(X.replay({...l,actions}).result.bundle.count,1,JSON.stringify({j,dx,dy,da}));
  }
 }
 // Optical coordinates are independent of campaign size.
 const upperSlotBlockY=280,lowerSlotBlockY=360;
 for(const [y,cue] of [[upperSlotBlockY,'BLUE REACHES · RED STILL MISSING'],[lowerSlotBlockY,'RED REACHES · BLUE STILL MISSING']]){
  const p=R.resolve({...l,walls:[...l.walls,{id:'blocked-slot',x:377,y,w:15,h:27}]},final.room,final.tools);
  assert.equal(p.bundle.count,0);
  assert.equal(S.mixHint(l,p.bundle.receivers),cue);
 }
 const actions=l.actions.map((a,i)=>i===2?{...a,a:a.a+.15}:a),
   crooked=X.replay({...l,actions}).result.bundle;
 assert.equal(S.mixHint(l,crooked.receivers),'RED REACHES · BLUE STILL MISSING');
 assert.equal(S.mixHint(l,final.result.bundle.receivers),'');
});

test('the old handoffs show route readiness separately from a stored key, and the bay labels the dark exit',()=>{
 for(const source of [62,63,114]){
  const l=sourceAt(source),seen=[];
  const final=X.replay(l,{onStep(p){seen.push(caption(l,p));}});
  if(source===114)assert.ok(seen.some(s=>s.text==='UPPER BLUE LIT · LOWER DARK'));
  else {
   assert.ok(seen.some(s=>s.text==='KEY STORED · EXIT ROUTE CLOSED'));
   const open=seen.find(s=>s.text==='EXIT ROUTE READY · KEY STILL STORED');
   assert.ok(open);
   assert.equal(open.detail,source===63?'LENS CAN LEAVE THE KEY':'RECEIVER STILL DARK');
  }
  assert.equal(caption(l,final,{complete:true}).kind,'success');
 }
});

test('coatings clean the green path while the removed red and blue meet back at a different detector',()=>{
 const l=sourceAt(275),stages=[];
 const final=X.replay(l,{onStep(p){const receiverCue=S.mixHint(l,p.result.bundle.receivers);stages.push([p.result.bundle.hits,receiverCue,caption(l,p,{receiverCue}).text]);}});
 assert.deepEqual(stages.map(s=>s[0]),[[false,false],[false,false],[true,false],[true,false],[true,true]]);
 assert.deepEqual(stages.map(s=>s[1]),['RED + BLUE STILL IN GREEN','BLUE STILL MIXED INTO GREEN','','','']);
 assert.equal(stages[2][2],'CLEAN GREEN LIT · MIX NOT READY');
 assert.equal(final.result.bundle.receivers[0].purity,1);
 assert.ok(final.result.bundle.receivers[1].mixedCore.every(n=>n>20));
 const alternate=X.replay({...l,actions:[1,0,3,2].map(i=>l.actions[i])},{onStep(p,a,i){
  if(i===0)assert.equal(S.mixHint(l,p.result.bundle.receivers),'RED STILL MIXED INTO GREEN');
 }});
 assert.equal(alternate.result.bundle.count,2);
 for(let j=0;j<4;j++){
  assert.notEqual(X.replay(l,{omitTool:l.solution[j].id}).result.bundle.count,2);
  for(const dx of [-2,0,2])for(const dy of [-2,0,2])for(const da of [-.01,0,.01]){
   const actions=l.actions.map((a,i)=>i!==j?a:{...a,x:a.x+dx,y:a.y+dy,a:a.a+da});
   assert.equal(X.replay({...l,actions}).result.bundle.count,2,JSON.stringify({j,dx,dy,da}));
  }
 }
 assert.equal(caption(l,final,{complete:true}).kind,'success');
});

test('older Spectrum rooms distinguish a prepared slot, live eye positions, and the still-closed violet shutter',()=>{
 for(const [source,want] of [
  [33,['SLOT OPEN · THREE COLORS STILL DARK']],
  [235,['LOWER RED EYE LIT · UPPER DARK','BOTH RED EYES LIT · SHUTTER CLOSED']],
  [245,['RED LIT · VIOLET SHUTTER CLOSED']]
 ]){
  const l=sourceAt(source),seen=[];
  const f=X.replay(l,{onStep(p){seen.push(caption(l,p));}});
  for(const label of want)assert.ok(seen.some(s=>s.text===label),JSON.stringify([source,seen]));
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('one relocated mirror stores two independently ordered colors before turning a third through both doors',()=>{
 const l=sourceAt(276),stages=[];
 const f=X.replay(l,{onStep(p){stages.push([p.room.slice(),p.result.sensors.map(s=>s.lit),p.result.bundle.hits,caption(l,p).text]);}});
 assert.deepEqual(stages.map(s=>s.slice(0,3)),[
  [[0,0],[false,false],[false]],[[1,0],[true,false],[false]],[[1,1],[false,true],[false]],[[1,1],[false,false],[true]]
 ]);
 assert.equal(stages[1][3],'RED KEY STORED · BLUE KEY MISSING');
 assert.equal(stages[2][3],'BOTH KEYS STORED · GREEN EXIT DARK');
 assert.equal(l.solution.length,1);
 assert.equal(new Set(l.actions.map(a=>a.id)).size,1);
 assert.equal(new Set(l.actions.map(a=>a.x+','+a.y)).size,3);
 const alternate=X.replay({...l,actions:[l.actions[1],l.actions[0],l.actions[2]]},{onStep(p,a,i){
  if(i===0)assert.equal(caption(l,p).text,'BLUE KEY STORED · RED KEY MISSING');
 }});
 assert.deepEqual(alternate.result.bundle.hits,[true]);
 for(let j=0;j<3;j++){
  assert.deepEqual(X.replay({...l,actions:l.actions.filter((_,i)=>i!==j)}).result.bundle.hits,[false]);
  for(const dx of [-3,0,3])for(const dy of [-3,0,3])for(const da of [-.015,0,.015]){
   const actions=l.actions.map((a,i)=>i!==j?a:{...a,x:a.x+dx,y:a.y+dy,a:a.a+da});
   assert.equal(X.replay({...l,actions}).result.bundle.count,1,JSON.stringify({j,dx,dy,da}));
  }
 }
 for(const room of [[0,0],[1,0],[0,1]])assert.deepEqual(R.resolve(l,room,f.tools).bundle.hits,[false]);
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('older layouts identify the dark upper or lower exit, or a screen still facing the key',()=>{
 for(const [source,want] of [[71,'UPPER EXIT LIT · LOWER EXIT DARK'],[100,'KEY STORED · SCREEN STILL ON KEY ROUTE'],[112,'LOWER EXIT LIT · UPPER EXIT DARK']]){
  const l=sourceAt(source),seen=[];
  const f=X.replay(l,{onStep(p){seen.push(caption(l,p));}});
  const match=seen.find(s=>s.text===want);
  assert.ok(match,JSON.stringify([source,seen]));
  if(source===71)assert.equal(match.detail,'KEY STILL STORED');
  if(source===100)assert.equal(match.detail,'LATCH STILL OPEN');
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('one green coating reflects the latch color and transmits the returning red beam twice',()=>{
 const l=sourceAt(277),stages=[];
 const f=X.replay(l,{onStep(p){stages.push([p.room.slice(),p.result.bundle.hits,caption(l,p).text]);}});
 assert.deepEqual(stages.map(t=>t.slice(0,2)),[[[0],[false]],[[1],[false]],[[1],[false]],[[1],[true]]]);
 assert.equal(stages[1][2],'GREEN KEY STORED · RED RETURN DARK');
 const [coating,out,back]=l.actions;
 const late=X.replay({...l,actions:[out,back,coating]},{onStep(p,a,i){
  if(i===1){
   assert.deepEqual(p.result.bundle.hits,[false]);
   const blocked=O.traceTree(l.source,p.tools,650,0,p.result.walls);
   assert.equal(blocked.blockedBy,'return-door');
  }
 }});
 assert.deepEqual(late.result.bundle.hits,[true]);
 const trace=O.traceTree(l.source,f.tools,650,0,f.result.walls);
 assert.deepEqual(trace.path,['greenDichroic','mirror','mirror','greenDichroic']);
 for(let j=0;j<3;j++){
  assert.deepEqual(X.replay({...l,actions:l.actions.filter((_,i)=>i!==j)}).result.bundle.hits,[false]);
  for(const dx of [-3,0,3])for(const dy of [-3,0,3])for(const da of [-.012,0,.012]){
   const actions=l.actions.map((a,i)=>i!==j?a:{...a,x:a.x+dx,y:a.y+dy,a:a.a+da});
   assert.equal(X.replay({...l,actions}).result.bundle.count,1,JSON.stringify({j,dx,dy,da}));
  }
 }
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('three old two-key rooms show which stage remains without mistaking a stored key for live light',()=>{
 for(const [source,partial,open] of [
  [58,'FIRST DOOR OPEN · SECOND KEY DARK','TWO KEYS STORED · EXIT DARK'],
  [59,'UPPER KEY STORED · LOWER KEY DARK','TWO KEYS STORED · EXIT DARK'],
  [60,'FIRST KEY STORED · SECOND DOOR CLOSED','BOTH DOORS OPEN · RECEIVER DARK']
 ]){
  const l=sourceAt(source),seen=[];
  const f=X.replay(l,{onStep(p){seen.push(caption(l,p));}});
  const pending=seen.find(s=>s.text===partial),opened=seen.find(s=>s.text===open);
  assert.equal(pending?.gateOpen,false);
  assert.equal(opened?.gateOpen,true);
  assert.equal(opened.detail,'BEAM STILL ON THE SECOND KEY');
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('one lens focuses two independently adjustable opposing feeds without mixing',()=>{
 const l=sourceAt(278),stages=[];
 const weak=p=>S.mixHint(l,p.result.bundle.receivers,[]);
 const f=X.replay(l,{onStep(p,a,i){stages.push([p.room.slice(),p.result.bundle.hits,weak(p)]);}});
 assert.deepEqual(stages,[
  [[0,0],[false,false],''],
  [[0,0],[false,false],'BOTH COLORS FOCUSED · POWER LOW'],
  [[1,0],[true,false],'BLUE CENTERED · NEEDS MORE POWER'],
  [[1,1],[true,true],'']
 ]);
 const [lens,red,blue]=l.actions;
 assert.deepEqual(X.replay({...l,actions:[lens,blue,red]},{onStep(p,a,i){
  if(i===1){assert.deepEqual(p.result.bundle.hits,[false,true]);assert.equal(weak(p),'RED CENTERED · NEEDS MORE POWER');}
 }}).result.bundle.hits,[true,true]);
 for(let j=0;j<3;j++)assert.ok(X.replay({...l,actions:l.actions.filter((_,i)=>i!==j)}).result.bundle.count<2);
 assert.ok(f.result.bundle.receivers.every(q=>q.purity>.99&&q.coreEnergy>=37));
 for(const source of O.sourcesFor(l)){
  const ray=O.traceTree(source,f.tools,source.bandpass,0,f.result.walls);
  assert.deepEqual(ray.path.slice(0,2),['convexLens','convexLens']);
  const inside=ray.segments.find(s=>s.medium==='shared-lens'||s.startSurface==='optic:shared-lens:side-1'||s.startSurface==='optic:shared-lens:side1');
  assert.ok(inside&&Math.sign(inside.b.x-inside.a.x)===Math.sign(Math.cos(source.a)));
 }
 for(const dx of [-5,0,5])for(const dy of [-4,0,4])for(const da of [-.025,0,.025]){
  const actions=[{...lens,x:lens.x+dx,y:lens.y+dy,a:lens.a+da},red,blue];
  assert.deepEqual(X.replay({...l,actions}).result.bundle.hits,[true,true],JSON.stringify({dx,dy,da}));
 }
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('three older rooms distinguish a dark branch from actual contact that has not locked',()=>{
 for(const [source,dark,weak,tool,dx,dy,da] of [
  [28,'VIOLET LIT · RED DARK','VIOLET LIT · RED NOT READY','route-1',0,0,-.12],
  [121,'UPPER GREEN LIT · LOWER GREEN DARK','UPPER GREEN LIT · LOWER GREEN NOT READY','feed',30,0,.014],
  [122,'UPPER AMBER LIT · LOWER AMBER DARK','UPPER AMBER LIT · LOWER AMBER NOT READY','route-1',0,-10,-.028]
 ]){
  const l=sourceAt(source),seen=[];
  const visual=b=>b.receivers.map(q=>({contact:q.contact}));
  const f=X.replay(l,{onStep(p){seen.push(caption(l,p,{receivers:visual(p.result.bundle)}).text);}});
  assert.ok(seen.includes(dark),JSON.stringify([source,seen]));
  const shifted=f.tools.map(t=>t.id===tool?{...t,x:t.x+dx,y:t.y+dy,a:t.a+da}:t);
  assert.ok(O.toolFits(shifted.find(t=>t.id===tool),R.placementWalls(l,f.room)));
  const p={room:f.room,result:R.resolve(l,f.room,shifted)},b=p.result.bundle,others=visual(b);
  const missing=b.hits.indexOf(false);
  assert.equal(b.count,1);
  assert.equal(others[missing].contact,true);
  assert.equal(caption(l,p,{receivers:others}).text,weak);
  const acquiring=others.map((v,i)=>i===missing?{...v,qualifiesNow:true}:v);
  assert.notEqual(caption(l,p,{receivers:acquiring}).text,weak);
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('one slotted screen selects two independent keys and a third exit without any colored shortcut',()=>{
 const l=sourceAt(279),stages=[],slot=l.controls[0],colors=O.sourcesFor(l);
 const f=X.replay(l,{onStep(p){stages.push([p.room.slice(),p.result.sensors.map(s=>s.lit),p.result.bundle.hits,caption(l,p).text]);}});
 assert.deepEqual(stages.map(s=>s.slice(0,3)),[
  [[1,0,0],[false,false],[false]],[[0,1,0],[true,false],[false]],
  [[2,1,1],[false,true],[false]],[[1,1,1],[false,false],[false]],[[1,1,1],[false,false],[true]]
 ]);
 assert.equal(stages[1][3],'RED KEY STORED · BLUE STILL MISSING');
 assert.equal(stages[2][3],'BOTH KEYS STORED · GREEN LANE CLOSED');
 assert.equal(stages[3][3],'GREEN LANE OPEN · EXIT NOT LIT');
 const [red,blue,green,mirror]=l.actions;
 assert.deepEqual(X.replay({...l,actions:[mirror,blue,red,green]},{onStep(p,a,i){
  if(i===1)assert.equal(caption(l,p).text,'BLUE KEY STORED · RED STILL MISSING');
 }}).result.bundle.hits,[true]);
 for(let i=0;i<4;i++)assert.deepEqual(X.replay({...l,actions:l.actions.filter((_,j)=>i!==j)}).result.bundle.hits,[false]);
 for(const [index,pass] of [[0,650],[1,530],[2,470]]){
  const p=R.resolve(l,[index,1,1],f.tools);
  for(const s of colors){
   const first=O.traceTree(s,f.tools,s.bandpass,0,p.walls).segments[0];
   assert.equal(first.b.x>slot.stops[index].x,s.bandpass===pass,JSON.stringify([index,s.bandpass]));
  }
  assert.equal(p.bundle.count,+(index===1));
 }
 for(const dx of [-4,0,4])for(const dy of [-4,0,4])for(const da of [-.018,0,.018]){
  const actions=[red,blue,green,{...mirror,x:mirror.x+dx,y:mirror.y+dy,a:mirror.a+da}];
  assert.deepEqual(X.replay({...l,actions}).result.bundle.hits,[true],JSON.stringify({dx,dy,da}));
 }
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('three old switch rooms identify the remaining screen or exit independently of the door',()=>{
 for(const [src,expected] of [
  [20,['SCREEN PARKED · AMBER EXIT DARK']],
  [23,['LOWER DOOR OPEN · SCREEN NOT PARKED']],
  [24,['RIGHT DOOR OPEN · SCREEN NOT PARKED','DOOR AND SCREEN SET · GREEN EXIT DARK']]
 ]){
  const l=sourceAt(src),seen=[];
  const f=X.replay(l,{onStep(p,a,i){
   const receivers=p.result.bundle.receivers.map(q=>({contact:q.contact,qualifiesNow:q.eligible}));
   seen.push(caption(l,p,{receivers}).text);
   if(i===l.actions.length-2&&src===23)assert.equal(p.result.bundle.samples.some(s=>s.segments.some(f=>f.termination==='wall'&&f.endSurface?.includes('rail-a'))),true);
  }});
  for(const label of expected)assert.ok(seen.includes(label),JSON.stringify([src,seen]));
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('separate panes clean a shared split feed for two live eyes that can close the exit again',()=>{
 const l=sourceAt(280),stages=[];
 const f=X.replay(l,{onStep(p){stages.push([p.room.slice(),p.result.sensors.map(s=>s.lit),p.result.bundle.hits,caption(l,p).text]);}});
 assert.deepEqual(stages.map(s=>s.slice(0,3)),[
  [[0,0,0],[false,false],[false]],[[0,0,0],[false,false],[false]],[[1,0,0],[true,false],[false]],[[1,3,1],[true,true],[true]]
 ]);
 assert.equal(stages[1][3],'BOTH EYES HAVE MIXED LIGHT');
 assert.equal(stages[2][3],'RED EYE LIT · BLUE STILL MIXED');
 assert.ok(f.result.sensors.every(s=>s.receiver.purity>.99));
 const [split,red,blue]=l.actions;
 assert.deepEqual(X.replay({...l,actions:[split,blue,red]},{onStep(p,a,i){
  if(i===1)assert.equal(caption(l,p).text,'BLUE EYE LIT · RED STILL MIXED');
 }}).result.bundle.hits,[true]);
 for(let j=0;j<3;j++)assert.equal(X.replay({...l,actions:l.actions.filter((_,i)=>i!==j)}).result.bundle.count,0);
 for(const [room,eye] of [[[0,3,1],[false,true]],[[1,0,1],[true,false]],[[3,1,1],[false,false]]]){
  const q=R.resolve(l,room,f.tools);
  assert.equal(q.state[2],0);
  assert.deepEqual(q.sensors.map(s=>s.lit),eye);
  assert.equal(q.bundle.count,0);
 }
 for(const dx of [-4,0,4])for(const dy of [-4,0,4])for(const da of [-.016,0,.016]){
  const a={...split,x:split.x+dx,y:split.y+dy,a:split.a+da};
  assert.deepEqual(X.replay({...l,actions:[a,red,blue]}).result.bundle.hits,[true],JSON.stringify({dx,dy,da}));
 }
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('three old latches distinguish a lit key from a dark stored key while the green exit is unlit',()=>{
 for(const [src,name] of [[55,'KEY'],[64,'AMBER KEY'],[66,'UPPER KEY']]){
  const l=sourceAt(src),lit=[];
  const f=X.replay(l,{onStep(p){const text=caption(l,p).text;if(p.room[0]&&p.result.sensors[0].lit&&p.result.bundle.count===0)lit.push(text);}});
  assert.ok(lit.includes(name+' LIT · GREEN EXIT DARK'));
  const result=R.resolve(l,f.room,f.tools.map(t=>({...t,placed:false})));
  assert.deepEqual(result.state,[1]);
  assert.equal(result.sensors[0].lit,false);
  assert.equal(result.bundle.count,0);
  assert.equal(caption(l,{room:result.state,result}).text,name+' STORED · GREEN EXIT DARK');
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('blue rays cross at the same narrow opening and diverge to separate exits',()=>{
 const l=sourceAt(281),states=[];
 const f=X.replay(l,{onStep(p){states.push([p.room.slice(),p.result.bundle.hits,caption(l,p).text]);}});
 assert.deepEqual(states.map(a=>a.slice(0,2)),[[[0],[false,false]],[[0],[false,false]],[[1],[true,false]],[[1],[true,true]]]);
 assert.equal(states[2][2],'DIRECT BLUE LIT · FOLDED EXIT DARK');
 const [lens,slot,turn]=l.actions;
 assert.deepEqual(X.replay({...l,actions:[turn,slot,lens]},{onStep(p,a,i){
  if(i===1)assert.equal(caption(l,p).text,'WINDOW ALIGNED · BLUE NOT AT EXITS');
 }}).result.bundle.hits,[true,true]);
 for(let j=0;j<3;j++)assert.ok(X.replay({...l,actions:l.actions.filter((_,i)=>i!==j)}).result.bundle.count<2);
 const rays=O.sourcesFor(l).map(s=>O.traceTree(s,f.tools,s.bandpass,0,f.result.walls));
 const ys=x=>rays.map(r=>{const {a,b}=r.segments[2];return a.y+(b.y-a.y)*(x-a.x)/(b.x-a.x);});
 assert.ok(ys(460)[0]<ys(460)[1]);
 assert.ok(Math.abs(ys(519)[0]-ys(519)[1])<5);
 assert.ok(ys(610)[0]-ys(610)[1]>70);
 assert.deepEqual(rays.map(r=>r.path.slice(0,2)),[['convexLens','convexLens'],['convexLens','convexLens']]);
 assert.deepEqual(rays[1].path.slice(2),['mirror']);
 for(const j of [0,2])for(const dx of [-3,0,3])for(const dy of [-3,0,3])for(const da of [-.012,0,.012]){
  const a=l.actions[j],actions=l.actions.map((b,i)=>i===j?{...a,x:a.x+dx,y:a.y+dy,a:a.a+da}:b);
  assert.deepEqual(X.replay({...l,actions}).result.bundle.hits,[true,true],JSON.stringify({j,dx,dy,da}));
 }
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('three older green layouts distinguish a working branch or a parked screen from an unlit exit',()=>{
 for(const [src,text] of [[109,'LOWER GREEN LIT · UPPER DARK'],[113,'UPPER GREEN LIT · LOWER DARK'],[208,'SCREEN PARKED · GREEN EXIT DARK']]){
  const l=sourceAt(src),seen=[];
  const f=X.replay(l,{onStep(p){
   const receivers=p.result.bundle.receivers.map(q=>({contact:q.contact,qualifiesNow:q.eligible}));
   seen.push(caption(l,p,{receivers}).text);
  }});
  assert.ok(seen.includes(text),JSON.stringify([src,seen]));
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('opposing feeds turn into the same tunnel through one another’s coating',()=>{
 const l=sourceAt(282),states=[],sources=O.sourcesFor(l);
 const f=X.replay(l,{onStep(p,a,i){
  states.push([p.room.slice(),p.result.bundle.hits,caption(l,p).text]);
  if(i===1){
   assert.match(O.traceTree(sources[0],p.tools,650,0,p.result.walls).blockedBy,/shared-tunnel-rim/);
   assert.match(O.traceTree(sources[1],p.tools,470,0,p.result.walls).blockedBy,/shared-tunnel-rim/);
  }
 }});
 assert.deepEqual(states.map(s=>s.slice(0,2)),[[[0],[false,false]],[[0],[false,false]],[[0],[false,false]],[[1],[true,true]]]);
 assert.equal(states[2][2],'TUNNEL BLOCKS THE CROSSING');
 const [red,blue,turn]=l.actions;
 assert.deepEqual(X.replay({...l,actions:[turn,blue,red]},{onStep(p,a,i){
  if(i===1){assert.deepEqual(p.result.bundle.hits,[false,true]);assert.equal(caption(l,p).text,'BLUE THROUGH · RED NOT AT EXIT');}
 }}).result.bundle.hits,[true,true]);
 const rays=sources.map(s=>O.traceTree(s,f.tools,s.bandpass,0,f.result.walls));
 assert.deepEqual(rays.map(r=>r.path),[['redDichroic','blueDichroic'],['blueDichroic','redDichroic']]);
 for(const r of rays){const s=r.segments[1];assert.ok(Math.min(s.a.x,s.b.x)<400&&Math.max(s.a.x,s.b.x)>560);assert.ok(Math.abs(s.a.y-350)<1&&Math.abs(s.b.y-350)<1);}
 for(let j=0;j<3;j++)assert.ok(X.replay({...l,actions:l.actions.filter((_,i)=>i!==j)}).result.bundle.count<2);
 for(const j of [0,1])for(const dx of [-3,0,3])for(const dy of [-3,0,3])for(const da of [-.012,0,.012]){
  const a=l.actions[j],actions=l.actions.map((b,i)=>i===j?{...a,x:a.x+dx,y:a.y+dy,a:a.a+da}:b);
  assert.deepEqual(X.replay({...l,actions}).result.bundle.hits,[true,true],JSON.stringify({j,dx,dy,da}));
 }
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('three green focus rooms name measured rim contact, spread, and centered low power',()=>{
 for(const [src,dx,dy,da,expected] of [
  [46,0,0,-.055,'GREEN CENTERED · POWER LOW'],
  [48,0,-6,-.10,'GREEN HITS THE RIM · CORE DARK'],
  [50,6,-6,-.025,'GREEN SPREADS OUTSIDE THE CORE']
 ]){
  const l=sourceAt(src),f=X.replay(l),ts=f.tools.map(t=>t.id==='feed-1'?{...t,x:t.x+dx,y:t.y+dy,a:t.a+da}:t);
  assert.ok(O.toolFits(ts.find(t=>t.id==='feed-1'),R.placementWalls(l,f.room)));
  const p={room:f.room,result:R.resolve(l,f.room,ts)},qs=p.result.bundle.receivers;
  assert.equal(qs[0].contact,true);
  assert.equal(qs[0].eligible,false);
  assert.equal(S.mixHint(l,qs,[]),expected);
  assert.equal(S.mixHint(l,qs,[{status:'locked',qualifiesNow:true}]),'');
  assert.equal(caption(l,p,{receiverCue:expected}).kind,'power');
  assert.equal(S.mixHint(l,f.result.bundle.receivers,[]),'');
 }
});

test('two opposite recipes use half-power boosters to hold a gate only while both mixes qualify',()=>{
 const l=sourceAt(283),states=[];
 const f=X.replay(l,{onStep(p){states.push([p.room.slice(),p.result.bundle.hits,p.result.sensors.map(s=>s.receiver.mixRatio),caption(l,p).text]);}});
 assert.deepEqual(states.map(s=>s.slice(0,3)),[[[0,0,0],[false],[1,null]],[[0,0,0],[false],[1,1]],[[1,0,0],[false],[2,1]],[[1,1,1],[true],[2,.5]]]);
 assert.equal(states[1][3],'BOTH MIXES EVEN · GATE CLOSED');
 assert.equal(states[2][3],'RED-RICH READY · BLUE MIX EVEN');
 const [split,red,blue]=l.actions;
 assert.deepEqual(X.replay({...l,actions:[split,blue,red]},{onStep(p,a,i){
  if(i===1)assert.equal(caption(l,p).text,'BLUE-RICH READY · RED MIX EVEN');
 }}).result.bundle.hits,[true]);
 for(let j=0;j<3;j++)assert.equal(X.replay({...l,actions:l.actions.filter((_,i)=>i!==j)}).result.bundle.count,0);
 for(const [room,want] of [[[0,1,1],[false,true]],[[1,0,1],[true,false]]]){
  const q=R.resolve(l,room,f.tools);
  assert.equal(q.state[2],0);
  assert.deepEqual(q.sensors.map(s=>s.lit),want);
  assert.equal(q.bundle.count,0);
 }
 for(const dx of [-3,0,3])for(const dy of [-3,0,3])for(const da of [-.013,0,.013]){
  const a={...split,x:split.x+dx,y:split.y+dy,a:split.a+da};
  assert.deepEqual(X.replay({...l,actions:[a,red,blue]}).result.bundle.hits,[true],JSON.stringify({dx,dy,da}));
 }
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('three older rooms separate switch or stored-key state from the tunnel and the exit',()=>{
 for(const [src,want] of [[15,'SWITCH SET · RED EXIT DARK'],[104,'GREEN KEY STORED · TUNNEL ON KEY PATH'],[105,'RED KEY STORED · TUNNEL ON KEY PATH']]){
  const l=sourceAt(src),seen=[];
  const f=X.replay(l,{onStep(p){const receivers=p.result.bundle.receivers.map(q=>({contact:q.contact,qualifiesNow:q.eligible}));seen.push(caption(l,p,{receivers}).text);}});
  assert.ok(seen.includes(want),JSON.stringify([src,seen]));
  if(src!==15){
   const q=R.resolve(l,f.room,f.tools.map(p=>({...p,placed:false})));
   assert.deepEqual(q.state,f.room);
   assert.equal(q.bundle.count,0);
   const expected='TUNNEL ALIGNED · '+(src===104?'GREEN':'VIOLET')+' EXIT DARK';
   assert.equal(caption(l,{room:q.state,result:q}).text,expected);
  }
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('park the weight after storing green so the already-open red door passes a pure signal',()=>{
 const l=sourceAt(284),stages=[];
 const f=X.replay(l,{onStep(p,a,i){
  const qs=p.result.bundle.receivers, cue=S.mixHint(l,qs,[]);
  if(a?.kind!=='wait')stages.push([p.room.slice(),p.result.bundle.hits[0],p.result.sensors[0].lit,cue,caption(l,p,{receiverCue:cue}).text]);
  if(i===1){
   assert.equal(qs[0].purity,2/3);
   assert.ok(qs[0].guided[2]>0);
   assert.equal(S.mixHint(l,qs,[{status:'locked',qualifiesNow:true}]),'');
  }
  if(i===3){assert.equal(qs[0].purity,1); assert.equal(qs[0].guided[2],0);}
 }});
 assert.deepEqual(stages.map(p=>p.slice(0,4)),[
  [[0,0],false,false,''],[[0,0],false,false,''],[[1,1],false,true,'GREEN IS MIXED INTO RED'],[[0,1],true,false,''],
 ]);
 assert.equal(stages[2][4],'GREEN IS MIXED INTO RED');
 const [split,press,wait,park]=l.actions;
 assert.deepEqual(X.replay({...l,actions:[press,split,wait,park]}).result.bundle.hits,[true]);
 for(const i of [0,1,3])assert.equal(X.replay({...l,actions:l.actions.filter((_,j)=>i!==j)}).result.bundle.count,0);
 for(const dx of [-3,0,3])for(const dy of [-3,0,3])for(const da of [-.013,0,.013]){
  const a={...split,x:split.x+dx,y:split.y+dy,a:split.a+da};
  assert.deepEqual(X.replay({...l,actions:[a,press,park]}).result.bundle.hits,[true],JSON.stringify({dx,dy,da}));
 }
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

const captionForRoute=(l,p)=>caption(l,p,{receivers:p.result.bundle.receivers.map(q=>({contact:q.contact,qualifiesNow:q.eligible}))});
test('the window and remembered focus key stay open even if the exits are still dark',()=>{
 for(const [source,phases] of [[13,[[1,'WINDOW OPEN · GREEN EXIT DARK']]],[57,[[1,'KEY LIT · DOOR OPEN'],[3,'KEY DARK · DOOR STILL OPEN']]]]){
  const l=sourceAt(source);
  for(const [phase,want] of phases){
   const p=X.replay({...l,actions:l.actions.slice(0,phase)}),cue=captionForRoute(l,p);
   assert.equal(p.result.bundle.count,0);
   assert.equal(cue.gateOpen,true);
   assert.equal(cue.text,want);
  }
  const f=X.replay(l);
  assert.notEqual(captionForRoute(l,f).text,phases.at(-1)[1]);
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
 const l=sourceAt(13),f=X.replay(l),p=R.resolve(l,f.room,f.tools.map(t=>t.id==='route-1'?{...t,a:t.a+.08}:t));
 assert.equal(p.bundle.receivers[0].contact,true);
 assert.equal(p.bundle.count,0);
 assert.equal(captionForRoute(l,{room:p.state,result:p}).text,'WINDOW OPEN · GREEN EXIT NOT READY');
});
test('landing feedback distinguishes upper and lower and detects a grazing branch',()=>{
 const l=sourceAt(79),f=X.replay(l);
 const first=X.replay({...l,actions:l.actions.slice(0,1)});
 assert.deepEqual(first.result.bundle.hits,[true,false]);
 assert.equal(captionForRoute(l,first).text,'UPPER LANDING LIT · LOWER DARK');
 for(const [id,angle,want,hits] of [['branch',.03,'UPPER LANDING LIT · LOWER NOT READY',[true,false]],['curve',.05,'LOWER LANDING LIT · UPPER NOT READY',[false,true]]]){
  const t=f.tools.find(t=>t.id===id),altered={...t,a:t.a+angle};
  assert.ok(O.toolFits(altered,R.placementWalls(l,f.room)));
  const p=R.resolve(l,f.room,f.tools.map(t=>t.id===id?altered:t));
  assert.deepEqual(p.bundle.hits,hits);
  assert.equal(captionForRoute(l,{room:p.state,result:p}).text,want);
 }
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('one spectral window trades straight blue for clean red and a two-turn bypass restores blue',()=>{
 const l=sourceAt(285),stages=[],vis=qs=>qs.map(q=>({contact:q.contact,qualifiesNow:q.eligible}));
 const f=X.replay(l,{onStep(p,a,i){
  const qs=p.result.bundle.receivers,cue=S.mixHint(l,qs,[]);
  const text=caption(l,p,{receiverCue:cue,receivers:vis(qs)}).text;
  if(a?.kind!=='wait')stages.push([p.room[0],p.result.bundle.hits,text]);
  if(i===-1){assert.equal(qs[0].purity,.5);assert.equal(qs[0].guided[2],21);}
  if(i===0){
   assert.equal(qs[0].purity,1);
   const [r,g,b]=p.result.sources;
   assert.equal(O.traceTree(b,p.tools,470,0,p.result.walls).blockedBy,'cross-window');
   assert.equal(O.traceTree(g,p.tools,530,0,p.result.walls).blockedBy,'cross-window');
   assert.notEqual(O.traceTree(r,p.tools,650,0,p.result.walls).blockedBy,'cross-window');
  }
 }});
 assert.deepEqual(stages.map(p=>p.slice(0,2)),[[0,[false,true]],[1,[true,false]],[1,[true,false]],[1,[true,true]]]);
 assert.equal(stages[0][2],'BLUE LIT · GREEN MIXED INTO RED');
 assert.equal(stages[1][2],'RED THROUGH · BLUE STILL DARK');
 const [red,wait,out,back]=l.actions;
 assert.deepEqual(X.replay({...l,actions:[out,back,red]}).result.bundle.hits,[true,true]);
 assert.equal(O.traceTree(f.result.sources[2],f.tools,470,0,f.result.walls).segments.at(-1).filters,0);
 for(const i of [0,2,3])assert.notEqual(X.replay({...l,actions:l.actions.filter((_,j)=>i!==j)}).result.bundle.count,2);
 for(const j of [2,3])for(const dx of [-2,0,2])for(const dy of [-2,0,2])for(const da of [-.01,0,.01]){
  const actions=[red,wait,out,back],a=actions[j];
  actions[j]={...a,x:a.x+dx,y:a.y+dy,a:a.a+da};
  assert.deepEqual(X.replay({...l,actions}).result.bundle.hits,[true,true]);
 }
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('older spectrum rooms distinguish an uncounted turn, amber contamination, and a dark open shaft',()=>{
 const status=(l,p)=>caption(l,p,{receivers:p.result.bundle.receivers.map(q=>({qualifiesNow:q.eligible,contact:q.contact})),receiverCue:S.mixHint(l,p.result.bundle.receivers,[])});
 const p26=sourceAt(26),direct=X.replay({...p26,actions:p26.actions.slice(0,1)}),route=X.replay({...p26,actions:p26.actions.slice(0,2)});
 assert.deepEqual(direct.result.bundle.hits,[false,true]);
 assert.equal(direct.result.bundle.receivers[0].guided[0],0);
 assert.equal(status(p26,direct).text,'VIOLET LIT · RED TOUCHES · ROUTE INCOMPLETE');
 assert.equal(status(p26,route).text,'VIOLET LIT · RED STILL DARK');
 for(const [src,da,hits,text,detail] of [
  [27,.015,[true,false,true],'RED + VIOLET LIT','AMBER ON THE GREEN RECEIVER'],
  [32,.028,[true,false],'RED LIT · VIOLET NOT READY','SHAFT OPEN · RECEIVERS 1/2'],
 ]){
  const l=sourceAt(src),f=X.replay(l),ts=f.tools.map(t=>t.type==='prism'?{...t,a:t.a+da}:t);
  assert.ok(O.toolFits(ts.find(t=>t.type==='prism'),R.placementWalls(l,f.room)));
  const q=R.resolve(l,f.room,ts);
  assert.deepEqual(q.bundle.hits,hits);
  assert.equal(status(l,{room:q.state,result:q}).text,text);
  assert.equal(status(l,{room:q.state,result:q}).detail,detail);
  if(src===32){
   const p=X.replay({...l,actions:l.actions.slice(0,1)});
   assert.deepEqual(p.result.bundle.hits,[false,false]);
   assert.equal(status(l,p).text,'SHAFT OPEN · RED + VIOLET DARK');
  }
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('one curved mirror concentrates red on its inward face and spreads opposite blue feeds',()=>{
 const l=sourceAt(286),stages=[];
 assert.ok(l.controls[0].doors.every(d=>Number.isFinite(d.center?.x)&&Number.isFinite(d.center?.y)));
 const f=X.replay(l,{onStep(p,a,i){
  const rs=p.result.bundle.receivers;
  if(a?.kind!=='wait')stages.push([p.room.slice(),p.result.bundle.hits,caption(l,p).text]);
  if(i===0){assert.ok(rs[0].coreEnergy>39);assert.ok(rs[0].eligible);}
 }});
 assert.deepEqual(stages.map(p=>p.slice(0,2)),[
  [[0,0],[false,false,false]],[[0,0],[true,false,false]],[[1,0],[true,true,false]],[[1,1],[true,true,true]],
 ]);
 assert.equal(stages[1][2],'RED FOCUS LIT');
 assert.equal(stages[2][2],'RED FOCUS + LEFT BLUE LIT');
 const [mirror,wait,shutter,observe,aim]=l.actions;
 const alt=X.replay({...l,actions:[mirror,wait,aim,observe,shutter]},{onStep(p,a,i){
  if(i===2){assert.deepEqual(p.result.bundle.hits,[true,false,true]);assert.equal(caption(l,p).text,'RED FOCUS + RIGHT BLUE LIT');}
 }});
 assert.deepEqual(alt.result.bundle.hits,[true,true,true]);
 for(const i of [0,2,4])assert.notEqual(X.replay({...l,actions:l.actions.filter((_,j)=>i!==j)}).result.bundle.count,3);
 for(const s of [0,1]){
  const q=R.resolve({...l, ...(s===0?{source:{...l.source,power:0}}:{extraSources:l.extraSources.map((v,i)=>i===0?{...v,power:0}:v)})},f.room,f.tools);
  assert.deepEqual(q.bundle.hits,[false,true,true]);
  assert.ok(q.bundle.receivers[0].coreEnergy>18&&q.bundle.receivers[0].coreEnergy<22);
 }
 const wrongFace=R.resolve(l,f.room,f.tools.map(o=>({...o,a:o.a+Math.PI})));
 assert.equal(wrongFace.bundle.count,0);
 for(const dx of [-2,0,2])for(const dy of [-2,0,2])for(const da of [-.009,0,.009]){
  const a={...mirror,x:mirror.x+dx,y:mirror.y+dy,a:mirror.a+da};
  assert.deepEqual(X.replay({...l,actions:[a,wait,shutter,observe,aim]}).result.bundle.hits,[true,true,true]);
 }
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('old green receivers distinguish both landings and rim, spread, or centered low power',()=>{
 for(const [src,id,dx,dy,da,expected] of [
  [43,'feed-1',-6,-6,-.035,'GREEN CENTERED · POWER TOO LOW'],
  [44,'feed-1',0,0,.06,'GREEN SPREADS PAST THE CORE'],
  [44,'curve',-6,-6,.02,'GREEN ONLY REACHES THE RIM'],
  [78,'feed-1',-6,-6,-.06,'UPPER LANDING LIT · LOWER DARK'],
  [78,'feed-2',0,-6,-.02,'LOWER LANDING LIT · UPPER NOT READY'],
 ]){
  const l=sourceAt(src),f=X.replay(l),tools=f.tools.map(p=>p.id===id?{...p,x:p.x+dx,y:p.y+dy,a:p.a+da}:p);
  assert.ok(O.toolFits(tools.find(p=>p.id===id),R.placementWalls(l,f.room)));
  const result=R.resolve(l,f.room,tools),qs=result.bundle.receivers,v=qs.map(t=>({contact:t.contact,qualifiesNow:t.eligible}));
  assert.equal(result.bundle.count,src===78?1:0);
  const cue=S.mixHint(l,qs,v);
  assert.equal(caption(l,{room:result.state,result},{receiverCue:cue,receivers:v}).text,expected);
  assert.equal(S.mixHint(l,f.result.bundle.receivers,[]),'');
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('the coated mirror sends red through the prism twice while the fan keeps going',()=>{
 const l=sourceAt(287),stages=[],read=p=>{const rs=p.result.bundle.receivers;return caption(l,p,{receiverCue:S.mixHint(l,rs,[]),receivers:rs.map(q=>({contact:q.contact,qualifiesNow:q.eligible}))});};
 const f=X.replay(l,{onStep(p,a,i){if(a?.kind!=='wait')stages.push([p.room[0],p.result.bundle.hits,read(p).text]);
  if(i===1){
   assert.equal(O.traceTree(l.source,p.tools,650,0,p.result.walls).blockedBy,'return-shutter-closed');
   assert.ok(p.result.bundle.receivers[1].whiteCore.filter(v=>v>=2.5).length>=3);
  }
 }});
 assert.deepEqual(stages.map(s=>s.slice(0,2)),[[0,[false,false]],[0,[false,false]],[0,[false,true]],[1,[true,true]]]);
 assert.equal(stages[1][2],'FAN ARRIVES · ROUTE INCOMPLETE');
 assert.equal(stages[2][2],'FAN LIT · RETURN SHUTTER CLOSED');
 assert.deepEqual(O.traceTree(l.source,f.tools,650,0,f.result.walls).path,['prism','prism','redDichroic','prism','prism']);
 assert.deepEqual(O.traceTree(l.source,f.tools,530,0,f.result.walls).path,['prism','prism','redDichroic']);
 assert.ok(f.result.bundle.receivers[0].purity>=.89);
 const [prism,mirror,wait,open]=l.actions;
 assert.deepEqual(X.replay({...l,actions:[open,prism,mirror]}).result.bundle.hits,[true,true]);
 for(const i of [0,1,3])assert.notEqual(X.replay({...l,actions:l.actions.filter((_,j)=>i!==j)}).result.bundle.count,2);
 for(const j of [0,1])for(const dx of [-2,0,2])for(const dy of [-2,0,2])for(const da of [-.008,0,.008]){
  const actions=[prism,mirror,wait,open],a=actions[j];
  actions[j]={...a,x:a.x+dx,y:a.y+dy,a:a.a+da};
  assert.deepEqual(X.replay({...l,actions}).result.bundle.hits,[true,true]);
 }
 assert.equal(caption(l,f,{complete:true}).kind,'success');
});

test('older rooms report actual amber contamination, remembered keys and green hitting only the rim',()=>{
 for(const [src,phase,text,detail] of [
  [30,3,'RED + VIOLET LIT','AMBER MIXED WITH GREEN'],
  [56,2,'KEY LIT · GREEN EXIT STILL DARK','GREEN EXIT NOT LIT'],
  [90,1,'LOWER RECEIVER · RIM ONLY','UPPER RECEIVER STILL DARK'],
 ]){
  const l=sourceAt(src),p=X.replay({...l,actions:l.actions.slice(0,phase)}),f=X.replay(l);
  const result=src!==30?p.result:R.resolve(l,p.room,p.tools.map(t=>t.id==='p'?{...t,a:t.a+.012}:t));
  const rs=result.bundle.receivers,v=rs.map(q=>({contact:q.contact,qualifiesNow:q.eligible}));
  const cue=S.mixHint(l,rs,v),c=caption(l,{room:result.state,result},{receiverCue:cue,receivers:v});
  assert.equal(c.text,text);assert.equal(c.detail,detail);
  if(src===56){
   const dark=R.resolve(l,f.room,f.tools.map(t=>({...t,placed:false})));
   assert.equal(dark.sensors[0].lit,false);assert.deepEqual(dark.state,[1]);assert.equal(dark.bundle.count,0);
   assert.equal(caption(l,{room:dark.state,result:dark}).text,'KEY DARK · DOOR STILL OPEN');
  }
  assert.equal(caption(l,f,{complete:true}).kind,'success');
 }
});

test('the shared slot tests report only real measured light on each selected path',()=>{
 const l=sourceAt(288),p=X.replay(l);
 for(const [v,text] of [[0,'TEST 1 LIT · OTHER PATH DARK'],[2,'TEST 3 LIT · OTHER PATH DARK']]){
  const r=R.resolve(l,[v],p.tools);
  assert.equal(caption(l,{room:[v],result:r},{receivers:r.bundle.receivers}).text,text);
  const absent=R.resolve(l,[v],[]);
  assert.notEqual(caption(l,{room:[v],result:absent},{receivers:absent.bundle.receivers}).text,text);
 }
});

test('old amber rim, incomplete green relay and mismatched shutters have distinct diagnostics',()=>{
 for(const [src,idx,delta,text] of [[2,2,-.18,'AMBER SKIMS THE RIM'],[7,1,.054,'GREEN CENTERED · RELAY INCOMPLETE']]){
  const l=sourceAt(src),p=X.replay(l),ts=p.tools.map((t,j)=>idx===j?{...t,a:t.a+delta}:t);
  const r=R.resolve(l,p.room,ts),q=r.bundle.receivers;
  assert.ok(q[0].contact&&!q[0].eligible);
  assert.equal(S.mixHint(l,q),text);
  assert.equal(S.mixHint(l,p.result.bundle.receivers),'');
  assert.equal(caption(l,{room:p.room,result:r},{receivers:q,receiverCue:text}).text,text);
 }
 const l=sourceAt(17),p=X.replay(l);
 for(const [room,text] of [[[0,0],'FIRST SHUTTER OPEN · SECOND STILL CLOSED'],[[1,1],'SECOND SHUTTER OPEN · FIRST STILL CLOSED']]){
  const r=R.resolve(l,room,p.tools);
  assert.equal(r.bundle.count,0);
  assert.equal(caption(l,{room,result:r},{receivers:r.bundle.receivers}).text,text);
 }
 assert.equal(p.result.bundle.count,1);
});

test('route feedback distinguishes blocked rays, off-center contact and a separate clear blue route',()=>{
 const diagnostic=(l,p)=>S.mixHint(l,p.bundle.receivers,[],p.bundle.samples);
 const slit=sourceAt(5),bare=R.resolve(slit,[],[]);
 assert.equal(diagnostic(slit,bare),'AMBER STOPS AT THE SLIT WALL');
 assert.equal(diagnostic(slit,X.replay(slit).result),'');
 assert.equal(diagnostic(slit,{...bare,bundle:{...bare.bundle,samples:[]}}),'');
 const stair=sourceAt(10),p=X.replay(stair),offset=p.tools.map((t,i)=>i===0?{...t,a:t.a-.014}:t);
 assert.equal(diagnostic(stair,R.resolve(stair,[],offset)),'AMBER AT THE EDGE · CORE DARK');
 assert.equal(diagnostic(stair,p.result),'');
 const turn=sourceAt(16),t=X.replay(turn);
 assert.equal(diagnostic(turn,R.resolve(turn,[0],[])),'','direct light is not called turned');
 assert.equal(diagnostic(turn,R.resolve(turn,[0],t.tools)),'GREEN TURNED · SHUTTER BLOCKS IT');
 assert.equal(diagnostic(turn,t.result),'');
 const shared=sourceAt(289),s=X.replay(shared),mixed=R.resolve(shared,[0],s.tools);
 assert.equal(diagnostic(shared,mixed),'OTHER COLORS REACH RED');
 assert.equal(caption(shared,{room:[0],result:mixed},{receivers:mixed.bundle.receivers,receiverCue:diagnostic(shared,mixed)}).text,'BLUE LIT · RED STILL MIXED');
 assert.equal(diagnostic(shared,s.result),'');
});
