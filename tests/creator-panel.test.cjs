'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {create}=require('./game-harness.cjs');
const primary=['recordingMode','level','speed','recordingSummary','playClip','pause','audio','audioStatus','creatorSettings'];
const retired=['advancedControls','start','restart','startAfterSix','shotPreset','clipCount','finalHold','outroMode','relaxedPace','autoNext','cinematic','endCard','timer','bot','shotDuration','twoShotDuration','clipTotal','clipRange','clipProgress','endingMode','toolx','tooly','toola'];
const settings=['none','levels','appearance','sound'];
const thai=/[\u0e00-\u0e7f]/;
const visible=h=>h.registration.scene.controls;
const ids=h=>Array.from(visible(h),c=>c.id);
const apply=(h,id,value)=>visible(h).find(c=>c.id===id).apply(value);
function renderedControls(node,hidden=false){
 const blocked=hidden||node.hidden===true,result=[];
 if(!blocked&&node.id?.startsWith('ctrl-'))result.push(node.id.slice(5));
 for(const child of node.children||[])result.push(...renderedControls(child,blocked));
 return result;
}
function assertUnified(h,connected=false){
 const all=ids(h),head=primary.map(id=>connected&&id==='level'?'levelNumber':id);
 assert.deepEqual(all.slice(0,head.length),head,'recording choices stay ahead of optional details');
 assert.deepEqual(Array.from(new Set(visible(h).map(c=>c.group))),['ตั้งค่าคลิป'],'Studio never navigates away from the recording choices');
 assert.equal(new Set(all).size,all.length);
 for(const id of retired)assert.ok(!all.includes(id),'retired creator control '+id);
 assert.deepEqual(Array.from(visible(h).find(c=>c.id==='recordingMode').options,o=>o.value),['short','challenge','series','episode']);
 if(connected)assert.ok(visible(h).every(c=>!c.options||c.options.length<=20));
 for(const control of visible(h)){
  assert.match(control.label,thai,control.id);assert.match(control.group,thai,control.id);
  for(const option of control.options||[])assert.match(option.label,thai,control.id);
 }
}

test('production creator panel has one shared recording workflow and four automatic formats',()=>{
 const h=create({defaults:true});
 assert.equal(h.get().recordingMode,'short');
 assert.deepEqual(ids(h),primary);assertUnified(h);
 assert.deepEqual(Array.from(visible(h).filter(c=>c.kind==='action'),c=>c.id),['playClip']);
 assert.deepEqual(renderedControls(h.g.document.querySelector('#ui')),primary);
 const level=visible(h).find(c=>c.id==='level');
 assert.equal(level.options.length,272);
 assert.deepEqual(Array.from(level.options,o=>Number(o.value)),Array.from(h.g.LightCampaignOrder));
 assert.equal(visible(h).find(c=>c.id==='creatorSettings').read(),'none');
 assert.deepEqual(Array.from(visible(h).find(c=>c.id==='recordingMode').options,o=>o.label),['คลิปสั้น','ทายก่อนเฉลย','รวมปริศนา · ราว 1 นาที','ชุดปริศนา · ราว 3 นาที']);
 for(const id of retired)assert.equal(h.g.document.querySelector('#ctrl-'+id),null,'old controls are not rebuilt in the game panel: '+id);
});

test('every optional section retains mode and start in both real creator surfaces',()=>{
 for(const connection of [null,{hosted:false},{hosted:true},{hosted:true,sidePreview:true}]){
  const h=create({defaults:true}),connected=connection!==null,hosted=!!connection?.hosted,sidePreview=!!connection?.sidePreview;
  if(connected)h.registration.scene.setHostedUI(hosted,{sidePreview});apply(h,'pause',true);
  const before=JSON.stringify(h.registration.snapshot.save());
  for(const section of settings){
   apply(h,'creatorSettings',section);h.step();assertUnified(h,connected);
   if(!hosted)assert.deepEqual(renderedControls(h.g.document.querySelector('#ui')),ids(h).map(id=>id==='levelNumber'?'level':id),'the native menu displays the same choices with its full level selector');
   if(section==='levels'){
    assert.ok(ids(h).includes('pack'));assert.ok(ids(h).includes('shotIdea'));
    assert.ok(ids(h).includes(sidePreview?'previewStart':'previewLevels'));
    assert.ok(!ids(h).includes('volume'));assert.ok(!ids(h).includes('outroName'));
   }else if(section==='appearance'){
    assert.ok(ids(h).includes('outroName'));assert.ok(ids(h).includes('captions'));
    assert.ok(!ids(h).includes('pack'));assert.ok(!ids(h).includes('volume'));
   }else if(section==='sound'){
    assert.ok(ids(h).includes('volume'));assert.ok(ids(h).includes('musicVolume'));
    assert.ok(!ids(h).includes('pack'));assert.ok(!ids(h).includes('outroName'));
   }else assert.deepEqual(ids(h),primary.map(id=>connected&&id==='level'?'levelNumber':id));
   assert.equal(JSON.stringify(h.registration.snapshot.save()),before,'opening settings does not change or restart the take');
  }
  apply(h,'creatorSettings','unknown');assert.equal(visible(h).find(c=>c.id==='creatorSettings').read(),'sound');
 }
});

test('hosted numeric selection reaches all 272 puzzles with the mode selector always present',()=>{
 const h=create({defaults:true});h.registration.scene.setHostedUI(true,{sidePreview:true});
 const number=visible(h).find(c=>c.id==='levelNumber');
 assert.equal(number.input,'keypad');assert.equal(number.min,1);assert.equal(number.max,272);
 const order=Array.from(h.g.LightCampaignOrder);
 for(let index=0;index<order.length;index++){
  number.apply(index+1);
  assert.equal(h.get().level,order[index]);assert.equal(number.read(),index+1);
 }
 for(const invalid of [0,273,7.5,NaN])number.apply(invalid);
 assert.equal(number.read(),272);
 apply(h,'creatorSettings','levels');assertUnified(h,true);
 for(const id of ['previewStart','previewNumber','previewSolved','previewFrame'])assert.equal(ids(h).filter(value=>value===id).length,1,id);
 apply(h,'creatorSettings','none');assert.equal(visible(h).length,primary.length);
 h.registration.scene.setHostedUI(false);h.step();assertUnified(h,true);
 assert.equal(visible(h).find(c=>c.id==='levelNumber').max,272);
 assert.equal(h.controls.find(c=>c.id==='level').options.length,272);
 assert.deepEqual(renderedControls(h.g.document.querySelector('#ui')),primary);
});

test('Studio in-game menu keeps a valid numeric bridge and a complete native selector in either connection order',()=>{
 for(const initiallyHosted of [false,true]){
  const h=create({defaults:true}),order=Array.from(h.g.LightCampaignOrder);
  if(initiallyHosted)h.registration.scene.setHostedUI(true,{sidePreview:true});
  h.registration.scene.setHostedUI(false);h.step();
  assert.equal(h.get().hosted,false);assertUnified(h,true);
  assert.ok(!ids(h).includes('level'),'the SDK never receives a select exceeding its twenty-choice limit');
  assert.deepEqual(renderedControls(h.g.document.querySelector('#ui')),primary,'the visible native menu retains its own level selector');
  const nativeLevel=h.g.document.querySelector('#ctrl-level');assert.equal(nativeLevel.tagName,'SELECT');
  assert.deepEqual(Array.from(new Set(nativeLevel.children.map(o=>Number(o.value)))),order,'all native options remain selectable');
  const number=visible(h).find(c=>c.id==='levelNumber');
  assert.equal(number.input,'keypad');assert.equal(number.max,272);
  for(let index=0;index<order.length;index++){
   number.apply(index+1);assert.equal(h.get().level,order[index]);assert.equal(number.read(),index+1);
  }
  h.step();assert.equal(nativeLevel.value,String(order.at(-1)));
  nativeLevel.value=String(order[6]);nativeLevel.onchange();
  assert.equal(number.read(),7,'native selection and Studio numeric selection share the same starting puzzle');
  apply(h,'creatorSettings','appearance');h.step();assertUnified(h,true);
  assert.deepEqual(renderedControls(h.g.document.querySelector('#ui')),ids(h).map(id=>id==='levelNumber'?'level':id));
  h.registration.scene.setHostedUI(true,{sidePreview:true});assertUnified(h,true);
  assert.equal(visible(h).find(c=>c.id==='levelNumber').read(),7);
 }
});

test('optional appearance and audio settings retain the selected automatic format',()=>{
 const h=create({defaults:true});apply(h,'recordingMode','series');
 apply(h,'creatorSettings','appearance');
 for(const [id,value] of [['captions',false],['cursor',false],['bundle',false],['reactiveScene',false],['outroName','LIGHT Channel']])apply(h,id,value);
 apply(h,'creatorSettings','sound');apply(h,'audio',false);apply(h,'volume',70);apply(h,'musicVolume',40);apply(h,'pause',true);
 assert.equal(h.get().recordingMode,'series');assertUnified(h);
 apply(h,'creatorSettings','none');assert.equal(h.get().recordingMode,'series');
 apply(h,'playClip');
 const recording=h.registration.snapshot.save();
 for(const key of ['captions','reactiveScene','showCursor','showBundle'])assert.equal(recording[key],false,'starting the clip preserves '+key);
 assert.equal(recording.outroName,'LIGHT Channel');assert.equal(recording.recordingMode,'series');
 assert.ok(h.controls.find(c=>c.id==='clipCount'),'saved integrations can still address legacy commands internally');
});

test('starting selectors keep the selected first puzzle while a multi-puzzle preview advances',()=>{
 const h=create({defaults:true}),order=Array.from(h.g.LightCampaignOrder);
 apply(h,'level',String(order[6]));apply(h,'recordingMode','series');apply(h,'playClip');
 let frames=0;
 while(h.get().level===order[6]&&frames++<2500)h.step();
 assert.equal(h.get().level,order[7],'the preview reaches the second puzzle');
 assert.equal(visible(h).find(c=>c.id==='level').read(),String(order[6]));
 apply(h,'creatorSettings','levels');assertUnified(h);
 assert.ok(visible(h).find(c=>c.id==='currentLevel').read().startsWith('ด่าน 7 / 272'));
 h.registration.scene.setHostedUI(true);
 assert.equal(visible(h).find(c=>c.id==='levelNumber').read(),7);assertUnified(h,true);
});

test('preparing capture locks every visible setting, including the unified preview action',()=>{
 const h=create({defaults:true});apply(h,'creatorSettings','appearance');apply(h,'recordingMode','series');
 h.registration.recording.prepareRestart();
 const before=JSON.stringify(h.registration.snapshot.save()),shown=ids(h);
 for(const [id,value] of [['recordingMode','episode'],['creatorSettings','none'],['level',String(h.g.LightCampaignOrder[20])],['outroName','New channel'],['speed',2],['playClip',undefined]])apply(h,id,value);
 assert.deepEqual(ids(h),shown);assert.equal(JSON.stringify(h.registration.snapshot.save()),before);
 for(const c of visible(h).filter(c=>c.apply)){assert.equal(c.lockDuringRecording,true,c.id);assert.equal(c.disabled(),true,c.id);}
 h.registration.recording.launch();
});

test('legacy custom snapshots keep their scene but expose a valid automatic recording choice',()=>{
 const source=create({defaults:true}),order=Array.from(source.g.LightCampaignOrder);
 source.set('level',String(order[6]));source.set('recordingMode','custom');source.set('clipCount',17);source.set('speed',.5);source.set('finalHold',5);
 const saved=source.registration.snapshot.save();delete saved.creatorMode;
 for(const hosted of [false,true]){
  const h=create({defaults:true});h.registration.snapshot.restore(saved);if(hosted)h.registration.scene.setHostedUI(true,{sidePreview:true});
  assert.equal(h.get().recordingMode,'custom','old scene playback remains restorable');
  assert.equal(JSON.stringify(h.get().objects),JSON.stringify(saved.objects));
  for(const section of settings){
   apply(h,'creatorSettings',section);assertUnified(h,hosted);
   const mode=visible(h).find(c=>c.id==='recordingMode');assert.equal(mode.read(),'short');
   assert.ok(mode.options.some(option=>option.value===mode.read()),'the selector never displays a missing custom value');
   const summary=visible(h).find(c=>c.id==='recordingSummary').read();
   assert.doesNotMatch(summary,/undefined|NaN|เลือกจำนวนด่าน/);assert.match(summary,/เครดิต SimVerse 4\.5 วิ/);
  }
  apply(h,'playClip');assert.equal(h.get().recordingMode,'short');assert.equal(h.get().speed,.75);
  assert.equal(h.get().clipRun.ids.length,1,'the old seventeen-level setting cannot silently control the new clip');
  assert.equal(h.get().clipRun.ids[0],order[6]);assertUnified(h,hosted);
 }
});

test('every mode stays selected across optional sections and reports complete active duration',()=>{
 for(const hosted of [false,true]){
  const h=create({defaults:true});if(hosted)h.registration.scene.setHostedUI(true,{sidePreview:true});
  for(const mode of ['short','challenge','series','episode']){
   apply(h,'recordingMode',mode);
   for(const section of settings){
    apply(h,'creatorSettings',section);assertUnified(h,hosted);
    assert.equal(visible(h).find(c=>c.id==='recordingMode').read(),mode);
   }
   apply(h,'playClip');
   const summary=visible(h).find(c=>c.id==='recordingSummary').read();
   assert.doesNotMatch(summary,/undefined|NaN/);assert.match(summary,/เครดิต SimVerse 4\.5 วิ/);
  }
 }
});

test('playback speed is visible, defaults to 0.75x and retimes the automatic preview in both creator surfaces',()=>{
 for(const hosted of [false,true]){
  const h=create({defaults:true}),order=Array.from(h.g.LightCampaignOrder);
  if(hosted)h.registration.scene.setHostedUI(true,{sidePreview:true});
  assert.equal(h.get().speed,.75);assert.equal(visible(h).find(c=>c.id==='speed').read(),.75);
  apply(h,hosted?'levelNumber':'level',hosted?7:String(order[6]));
  const original=h.get().autoPacing.duration,slow=h.get().recordingPlan.contentSeconds;
  const native=h.g.document.querySelector('#ctrl-speed');
  if(hosted)apply(h,'speed',1.5);else{native.value='1.5';native.onchange();}
  assert.equal(h.get().speed,1.5);assert.equal(h.get().recordingMode,'short');
  assert.ok(Math.abs(h.get().autoPacing.duration*2-original)<1e-8);
  assert.ok(h.get().recordingPlan.contentSeconds<slow);
  assert.equal(h.get().recordingPlan.outroSeconds,4.5);
  apply(h,'recordingMode','series');assert.equal(h.get().speed,1.5);
  apply(h,'playClip');h.step(40);
  const before=h.get(),queue=Array.from(before.clipRun.ids),saved=h.registration.snapshot.save();
  apply(h,'speed',.75);
  assert.equal(h.get().elapsed,before.elapsed);assert.equal(JSON.stringify(h.get().objects),JSON.stringify(before.objects));
  assert.deepEqual(Array.from(h.get().clipRun.ids),queue);
  assert.equal(h.get().recordingMode,'series');
  h.registration.snapshot.restore(saved);assert.equal(h.get().speed,1.5);
  assert.equal(visible(h).find(c=>c.id==='speed').read(),1.5);
  h.registration.recording.prepareRestart();apply(h,'speed',2);assert.equal(h.get().speed,1.5);
 }
});
