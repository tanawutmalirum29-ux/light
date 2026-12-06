const test=require('node:test');
const assert=require('node:assert/strict');
const {create}=require('./game-harness.cjs');

// Exercise recording with the production controller and optical solver. The
// harness supplies only the DOM, Canvas surface and deterministic frame clock.
const list=value=>Array.from(value||[]);
const creatorControl=(h,id)=>h.registration.scene.controls.find(c=>c.id===id);
const planText=h=>creatorControl(h,'recordingSummary').read().split('\n').slice(0,2).join('\n');
const sceneState=h=>JSON.stringify({level:h.get().level,elapsed:h.get().elapsed,
 playTime:h.get().playTime,objects:h.get().objects,room:h.get().room});
function until(h,predicate,max=12000){
 for(let i=0;i<max;i++){if(predicate(h.get()))return;h.step();}
 assert.fail('Recording did not reach its expected state: '+JSON.stringify({
  mode:h.get().recordingMode,level:h.get().level,elapsed:h.get().elapsed,
  finish:h.get().finish,clipRun:h.get().clipRun,outro:h.get().outro}));
}
function automatic(mode='short',number=7){
 const h=create();
 h.set('recordingMode',mode);
 h.set('level',String(h.g.LightLevelOrder[number-1]));
 return h;
}
function custom(number=7,count=3){
 const h=automatic('custom',number);
 h.set('bot',true);h.set('speed',2);h.set('cinematic',false);
 h.set('timer',false);h.set('endCard',false);h.set('finalHold',2);
 h.set('outroMode','compact');h.set('clipCount',count);
 return h;
}
function capture(h,{beforeLaunch=false,accept=()=>true}={}){
 const requests=[];let paintedComplete=false;
 const context=h.canvas.getContext('2d'),fillRect=context.fillRect;
 context.fillRect=(...args)=>{
  if(h.get().clipRun?.done)paintedComplete=true;
  return fillRect(...args);
 };
 const begin=()=>h.registration.recording.onCaptureStart({requestStop(){
  const s=h.get();
  requests.push({level:s.level,index:s.clipRun?.index,count:s.clipRun?.ids.length,
   done:s.clipRun?.done,paintedComplete,time:s.outro?.time,duration:s.outro?.duration});
  return accept(requests.length);
 }});
 if(beforeLaunch)begin();
 h.registration.recording.launch();
 if(!beforeLaunch)begin();
 return requests;
}

test('legacy visual presets preserve their saved count and an explicitly resumed custom take',()=>{
 const h=custom();
 for(const preset of ['short','predict','relaxed','classic']){
  h.set('shotPreset',preset);
  assert.equal(h.get().clipCount,3,preset+' must not silently reset the selected count');
 }
 assert.equal(h.registration.snapshot.save().clipCount,3);
 // The internal compatibility action can still resume an old custom take;
 // a newly prepared creator recording follows the visible automatic mode.
 h.set('playClip');
 assert.deepEqual(list(h.get().clipRun.ids),list(h.g.LightLevelOrder).slice(6,9));
 const requests=capture(h);until(h,s=>s.outro?.stopAccepted);
 assert.equal(requests.length,1);
 assert.equal(h.get().recordingMode,'custom');
 assert.equal(h.get().finish.reason,'solved');
});

test('recording preparation freezes its level, configured queue and physical scene',()=>{
 const h=automatic('series');
 h.registration.recording.prepareRestart();
 const before=sceneState(h),ids=list(h.get().clipRun.ids);
 h.set('recordingMode','episode');h.set('clipCount',1);
 h.set('level',String(h.g.LightLevelOrder[0]));h.set('speed',4);
 h.step(80);
 assert.equal(sceneState(h),before);
 assert.deepEqual(list(h.get().clipRun.ids),ids);
 assert.equal(h.get().recordingMode,'series');
 assert.equal(h.get().clipCount,1);
 assert.equal(h.get().paused,true);
 assert.equal(h.get().recordPrepared,true);
});

test('one recording plays its whole automatic queue and stops once after the final completed frame',()=>{
 const h=automatic('series'),ids=list(h.get().recordingPlan.ids);
 assert.ok(ids.length>=3,'the series exercises several level boundaries');
 h.registration.recording.prepareRestart();
 const requests=capture(h),visited=new Set(),solved=new Set();
 until(h,s=>{
  visited.add(s.level);
  if(s.finish){
   assert.equal(s.finish.reason,'solved');assert.equal(s.complete,true);
   assert.ok(s.receivers.every(r=>r.eligible&&r.status==='locked'&&r.qualifiesNow),
    'every finished puzzle must have physically qualified receivers');
   solved.add(s.level);
  }
  if(s.clipRun.index<ids.length-1)assert.equal(requests.length,0,'no stop between puzzles');
  return s.outro?.stopAccepted;
 });
 assert.deepEqual([...visited],ids);
 assert.deepEqual([...solved],ids);
 assert.deepEqual(list(h.get().clipRun.ids),ids);
 assert.equal(h.get().level,ids.at(-1));
 assert.equal(h.get().finish.reason,'solved');
 assert.equal(requests.length,1);
 assert.deepEqual(requests[0],{level:ids.at(-1),index:ids.length-1,count:ids.length,done:true,
  paintedComplete:true,time:h.get().outro.duration,duration:h.get().outro.duration});
 h.step(80);
 assert.equal(requests.length,1);
 assert.equal(h.get().level,ids.at(-1),'a finished queue never rolls into another puzzle');
});

test('series mode chooses a finite consecutive queue and completes it autonomously',()=>{
 const h=automatic('series');
 const plan=h.get().recordingPlan,ids=list(plan.ids),order=list(h.g.LightLevelOrder);
 assert.ok(ids.length>1,'the selected short puzzles should form a multi-level series');
 assert.deepEqual(ids,order.slice(6,6+ids.length));
 assert.ok(plan.contentSeconds>0&&plan.contentSeconds<=90,'series plan remains within its short-clip budget');
 assert.equal(plan.shots.length,ids.length);
 h.registration.recording.prepareRestart();
 const requests=capture(h),visited=new Set();
 until(h,s=>{visited.add(s.level);return s.outro?.stopAccepted;});
 assert.deepEqual([...visited],ids);
 assert.equal(h.get().finish.reason,'solved');
 assert.equal(requests.length,1);
 assert.equal(requests[0].index,ids.length-1);
 assert.equal(requests[0].paintedComplete,true);
});

test('automatic modes force autonomous play and provide finite readable plans',()=>{
 const h=create();
 for(const mode of ['short','challenge','series','episode']){
  h.set('recordingMode','custom');h.set('bot',false);
  h.set('recordingMode',mode);
  const s=h.get(),plan=s.recordingPlan;
  assert.equal(s.bot,true,mode);
  assert.ok(Number.isFinite(plan.estimatedSeconds)&&plan.estimatedSeconds>0,mode);
  assert.ok(plan.ids.length>0&&plan.shots.length===plan.ids.length,mode);
  if(mode==='short'||mode==='challenge')assert.equal(plan.ids.length,1,mode);
  if(mode==='episode')assert.ok(plan.contentSeconds<=240,'episode remains within its finite recording budget');
 }
});

test('accidental gameplay input cannot abandon an automatic recording',()=>{
 const h=automatic('series');h.registration.recording.prepareRestart();
 const requests=capture(h);h.step(70);
 const before=sceneState(h),ids=list(h.get().clipRun.ids);
 h.pointer('pointerdown',{x:480,y:400});
 h.pointer('pointermove',{x:510,y:410});
 h.pointer('pointerup',{x:510,y:410});
 for(const key of ['e','ArrowRight','Delete'])h.keys.keydown({key,target:{tagName:'CANVAS'},preventDefault(){}});
 h.keys.keydown({key:'z',ctrlKey:true,target:{tagName:'CANVAS'},preventDefault(){}});
 assert.equal(sceneState(h),before);
 assert.equal(h.get().bot,true);
 assert.deepEqual(list(h.get().clipRun?.ids),ids);
 until(h,s=>s.outro?.stopAccepted);
 assert.equal(requests.length,1);
});

test('current-scene capture resumes an active take without rewinding its physical scene',()=>{
 const h=automatic('series');h.step(80);
 assert.ok(h.get().elapsed>0);
 h.set('pause',true);
 const before=sceneState(h);
 h.registration.recording.launch();
 assert.equal(sceneState(h),before,'launch resumes existing simulation');
 let stops=0;
 h.registration.recording.onCaptureStart({requestStop(){stops++;return true;}});
 assert.equal(sceneState(h),before,'attaching the encoder must not reset objects or time');
 assert.equal(h.get().paused,false);
 until(h,s=>s.outro?.stopAccepted);
 assert.equal(stops,1);
});

test('a fresh restart after completion builds a new queue and attaches the new encoder',()=>{
 const h=automatic('series');
 h.registration.recording.prepareRestart();
 const secondIds=list(h.get().clipRun.ids);
 const first=capture(h);until(h,s=>s.outro?.stopAccepted);
 assert.equal(first.length,1);
 h.registration.recording.prepareRestart();
 assert.deepEqual(list(h.get().clipRun.ids),secondIds);
 assert.equal(h.get().clipRun.done,false);
 const second=capture(h,{beforeLaunch:true});until(h,s=>s.outro?.stopAccepted);
 assert.equal(first.length,1,'the old encoder callback cannot be reused');
 assert.equal(second.length,1);
 assert.equal(second[0].level,secondIds.at(-1));
});

test('automatic restart retains the creator-selected starting puzzle after a multi-level take',()=>{
 const h=automatic('series'),start=h.g.LightLevelOrder[6];
 h.registration.recording.prepareRestart();
 const ids=list(h.get().clipRun.ids),requests=capture(h);
 until(h,s=>s.outro?.stopAccepted);
 assert.equal(requests.length,1);
 assert.equal(h.get().level,ids.at(-1));
 assert.equal(h.get().recordingStartLevel,start);
 h.registration.recording.prepareRestart();
 assert.equal(h.get().level,start);
 assert.deepEqual(list(h.get().clipRun.ids),ids);
 assert.equal(h.get().clipRun.index,0);
 assert.equal(h.get().clipRun.done,false);
});

test('capturing again after an already completed clip does not leave a stale stop callback',()=>{
 const h=automatic('short');h.registration.recording.prepareRestart();
 const first=capture(h);until(h,s=>s.outro?.stopAccepted);
 const second=capture(h);
 until(h,()=>second.length===1);
 assert.equal(second[0].done,true);
 assert.equal(second[0].paintedComplete,true);
 assert.equal(first.length,1);
 h.step(40);assert.equal(second.length,1);
});

test('a temporarily rejected capture stop retries after drawing and is accepted only once',()=>{
 const h=automatic('short');h.registration.recording.prepareRestart();
 const requests=capture(h,{beforeLaunch:true,accept:n=>n>1});
 until(h,s=>s.outro?.stopAccepted);
 assert.equal(requests.length,2);
 assert.ok(requests.every(s=>s.done&&s.paintedComplete&&s.time===s.duration));
 h.step(80);assert.equal(requests.length,2);
});

test('queues near the final puzzle clamp at level 220 without wrapping',()=>{
 const h=automatic('series',219),order=list(h.g.LightLevelOrder);
 assert.deepEqual(list(h.get().recordingPlan.ids),order.slice(218));
 h.registration.recording.prepareRestart();
 const requests=capture(h);until(h,s=>s.outro?.stopAccepted);
 assert.equal(h.get().level,order.at(-1));
 assert.equal(h.get().finish.reason,'solved');
 assert.equal(requests.length,1);
 h.step(80);assert.equal(h.get().level,order.at(-1));
 h.set('level',String(order.at(-1)));
 assert.deepEqual(list(h.get().recordingPlan.ids),[order.at(-1)]);
 h.set('recordingMode','custom');h.set('clipCount',220);
 h.registration.recording.prepareRestart();
 assert.deepEqual(list(h.get().clipRun.ids),[order.at(-1)]);
});

test('legacy snapshots retain their manual timing and clip count in custom mode',()=>{
 const h=custom();h.set('speed',.5);h.set('shotPreset','classic');
 const saved=h.registration.snapshot.save();delete saved.recordingMode;
 delete saved.creatorMode;
 delete saved.autoPacing;delete saved.recordingPlan;
 h.set('recordingMode','episode');
 h.registration.snapshot.restore(saved);
 const s=h.get();
 assert.equal(s.recordingMode,'custom');
 assert.equal(s.speed,.5);assert.equal(s.clipCount,3);
 assert.equal(s.level,saved.level);assert.equal(s.paused,true);
 assert.deepEqual(list(s.recordingPlan.ids),list(h.g.LightLevelOrder).slice(6,9));
});

test('a fresh creator capture of a legacy snapshot uses the displayed automatic plan',()=>{
 const h=custom();h.set('shotPreset','classic');h.set('speed',.5);h.set('finalHold',5);
 const saved=h.registration.snapshot.save();delete saved.recordingMode;delete saved.creatorMode;
 h.set('recordingMode','episode');h.registration.snapshot.restore(saved);
 assert.equal(h.get().recordingMode,'custom');assert.equal(h.get().speed,.5);
 assert.equal(h.registration.snapshot.save().finalHold,5);
 const control=creatorControl(h,'recordingMode'),summary=planText(h);
 assert.equal(control.read(),'short');
 assert.ok(control.options.some(o=>o.value===control.read()),'Studio must accept the displayed mode');
 assert.ok(!control.options.some(o=>o.value==='custom'));
 assert.ok(summary.startsWith('ด่าน 7 · 1 ด่าน'));
 assert.ok(summary.includes('เครดิต SimVerse 4.5'));
 h.registration.recording.prepareRestart();
 assert.equal(h.get().recordingMode,'short');assert.equal(h.get().speed,.75);
 assert.equal(h.registration.snapshot.save().finalHold,2);
 assert.deepEqual(list(h.get().clipRun.ids),[h.g.LightLevelOrder[6]]);
 assert.equal(planText(h),summary,'the actual take must match the plan shown before Record');
 const requests=capture(h);until(h,s=>s.outro?.stopAccepted);
 assert.equal(h.get().finish.reason,'solved');
 assert.equal(requests.length,1);assert.equal(requests[0].time,4.5);
 assert.equal(requests[0].duration,4.5);assert.equal(requests[0].paintedComplete,true);
});

test('current-scene legacy capture adopts the visible mode without moving objects or rewinding time',()=>{
 const h=custom(9,3);h.set('speed',.5);h.set('finalHold',5);h.step(70);
 assert.ok(h.get().elapsed>0);
 h.set('pause',true);const before=sceneState(h);
 assert.equal(creatorControl(h,'recordingMode').read(),'short');
 const requests=capture(h);
 assert.equal(sceneState(h),before);
 assert.equal(h.get().recordingMode,'short');assert.equal(h.get().speed,.75);
 assert.equal(h.get().clipRun.ids.length,1);
 until(h,s=>s.outro?.stopAccepted);
 assert.equal(h.get().finish.reason,'solved');
 assert.equal(requests.length,1);assert.equal(requests[0].time,4.5);
});

test('the chosen automatic format survives a legacy scene snapshot and prepares the same displayed queue',()=>{
 for(const mode of ['short','challenge','series','episode']){
  const h=automatic(mode,9);h.set('speed',.5);h.set('finalHold',5);h.step(30);
  const saved=h.registration.snapshot.save(),physical=sceneState(h);
  assert.equal(saved.recordingMode,'custom');assert.equal(saved.creatorMode,mode);
  h.set('recordingMode',mode==='short'?'episode':'short');
  h.registration.snapshot.restore(saved);
  assert.equal(sceneState(h),physical,'restoring a preference must preserve '+mode+' physics');
  assert.equal(h.get().recordingMode,'custom');assert.equal(h.get().speed,.5);
  assert.equal(creatorControl(h,'recordingMode').read(),mode);
  const summary=planText(h);
  h.registration.recording.prepareRestart();
  assert.equal(h.get().recordingMode,mode);assert.equal(h.get().speed,.75);
  assert.equal(h.get().recordingPlan.mode,mode);
  assert.equal(planText(h),summary,mode+' preparation must match the displayed plan');
 }
});

test('an automatic snapshot resumes the same paced motion without jumping to the solution',()=>{
 const h=automatic('short',9);h.step(70);
 const saved=h.registration.snapshot.save(),savedScene=sceneState(h);
 const savedPacing=h.get().autoPacing?.elapsed;
 h.step(35);const expected=sceneState(h);
 h.registration.snapshot.restore(saved);
 assert.equal(h.get().recordingMode,'short');
 assert.equal(sceneState(h),savedScene);
 assert.equal(h.get().autoPacing?.elapsed,savedPacing);
 h.set('pause',false);h.step(35);
 assert.equal(sceneState(h),expected);
});

test('invalid recording-mode snapshots fail before changing the current scene',()=>{
 const h=automatic('challenge');h.step(50);
 const saved=h.registration.snapshot.save(),before=sceneState(h);
 assert.throws(()=>h.registration.snapshot.restore({...saved,recordingMode:'unknown-mode'}));
 assert.equal(sceneState(h),before);
});

test('invalid creator-mode snapshots are rejected before changing the scene or the displayed format',()=>{
 const h=automatic('challenge');h.step(50);
 const saved=h.registration.snapshot.save(),before=sceneState(h),summary=planText(h);
 for(const creatorMode of ['custom','unknown-mode',null,1]){
  assert.throws(()=>h.registration.snapshot.restore({...saved,creatorMode}));
  assert.equal(sceneState(h),before);
  assert.equal(creatorControl(h,'recordingMode').read(),'challenge');
  assert.equal(planText(h),summary);
  assert.equal(h.registration.snapshot.save().creatorMode,'challenge');
 }
});

test('an archived snapshot can use automatic recording without losing its selected scene',()=>{
 const h=create();h.set('level','29');
 const saved=h.registration.snapshot.save();delete saved.recordingMode;delete saved.recordingStartLevel;
 h.registration.snapshot.restore(saved);h.set('recordingMode','series');
 assert.deepEqual(list(h.get().recordingPlan.ids),[29],'archives must not jump into the current campaign');
 assert.equal(h.get().recordingStartLevel,29);
 h.registration.recording.prepareRestart();
 const requests=capture(h);until(h,s=>s.outro?.stopAccepted);
 assert.equal(h.get().level,29);assert.equal(h.get().finish.reason,'solved');
 assert.equal(requests.length,1);
});

test('every automatic mode renders the fixed SimVerse credit after the content before stopping',()=>{
 for(const mode of ['short','challenge','series','episode']){
  const h=automatic(mode,7),context=h.canvas.getContext('2d');
  h.set('outroName','Creator name');
  const plan=h.get().recordingPlan;
  assert.equal(plan.outroSeconds,4.5);
  assert.ok(Math.abs(plan.estimatedSeconds-plan.contentSeconds-4.5)<1e-8);
  const summary=h.controls.find(c=>c.id==='recordingSummary').read();
  assert.ok(summary.includes('เครดิต SimVerse 4.5')&&summary.includes('เนื้อหา')&&summary.includes('รวมประมาณ'));
  const paints=[];const original=context.fillText;
  context.fillText=(value,...args)=>{if(value==='SimVerse'){const s=h.get();if(s.outro&&s.outro.presentation.title===1)paints.push({done:s.clipRun.done,level:s.level});}return original(value,...args);};
  h.registration.recording.prepareRestart();const requests=capture(h);
  until(h,s=>s.outro?.stopAccepted);
  assert.equal(requests.length,1);assert.equal(h.get().outro.mode,'full');assert.equal(h.get().outro.credit,'SimVerse');
  assert.equal(h.get().outro.time,4.5);assert.ok(paints.some(p=>p.done&&p.level===plan.ids.at(-1)));
 }
});

test('a saved disabled or custom-named credit cannot omit SimVerse, and a current-scene retake replays the credit',()=>{
 const h=custom(7,1);const saved=h.registration.snapshot.save();
 h.registration.snapshot.restore({...saved,outroName:'Creator name',outroMode:'none'});
 assert.equal(h.get().outroMode,'compact');assert.ok(!h.controls.find(c=>c.id==='outroMode').options.some(o=>o.value==='none'));
 h.set('playClip');const first=capture(h);until(h,s=>s.outro?.stopAccepted);
 assert.equal(first.length,1);assert.equal(h.get().outro.credit,'SimVerse');assert.equal(h.get().outro.name,'Creator name');
 const second=capture(h);assert.equal(h.get().outro.time,0);assert.equal(h.get().clipRun.done,false);
 until(h,s=>s.outro?.stopAccepted);assert.equal(second.length,1);assert.equal(h.get().outro.time,1.2);assert.equal(first.length,1);
});
