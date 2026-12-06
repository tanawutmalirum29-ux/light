const test=require('node:test');
const assert=require('node:assert/strict');
const {create}=require('./game-harness.cjs');

// Exercise the production controller, optics, receiver qualification and capture
// lifecycle. Only the DOM, paint surface and clock come from the shared harness.
const presets=['classic','short','predict','relaxed'];
const copy=value=>JSON.parse(JSON.stringify(value));
function configure(h,number,preset,{cinematic=true}={}){
 h.set('shotPreset',preset);
 h.set('cinematic',cinematic);
 h.set('autoNext',false);
 h.set('clipCount',1);
 h.set('timer',false);
 h.set('bot',true);
 h.set('level',String(h.g.LightCampaignOrder[number-1]));
 h.set('start');
}
function until(h,predicate,limit=4000,milliseconds=60){
 for(let frame=0;frame<limit;frame++){
  if(predicate(h.get()))return;
  h.step(1,milliseconds);
 }
 assert.ok(predicate(h.get()),'the controller did not reach its expected state within the bounded take');
}
function physical(state){
 return copy({level:state.level,objects:state.objects,room:state.room,sensors:state.sensors,
  hits:state.hits,elapsed:state.elapsed,playTime:state.playTime,finish:state.finish});
}
function prepareLegacyTake(h){
 // New creator recordings always choose an automatic format. Resume an
 // explicit internal custom take here to verify archived credit modes.
 h.set('playClip');h.set('pause',true);
 assert.equal(h.get().recordingMode,'custom');
}

test('the custom compatibility fixture preserves the classic presentation and each preset applies its intended settings',()=>{
 const h=create(),initial=h.get();
 assert.equal(initial.shotPreset,'classic');
 assert.equal(initial.captionLanguage,'en');
 assert.equal(initial.captions,false);
 assert.equal(initial.reactiveScene,false);
 assert.equal(initial.outroMode,'full');
 for(const preset of presets){
  const previous=h.get();
  h.set('shotPreset',preset);
  const s=h.get(),quiet=preset==='relaxed';
  assert.equal(s.shotPreset,preset);
  if(preset==='classic'){
   for(const key of ['speed','endCard','finalHold','showStopwatch'])assert.equal(s[key],previous[key]);
  }else{
   assert.equal(s.speed,quiet?.5:1);
   assert.equal(s.endCard,quiet);
   assert.equal(s.finalHold,quiet?5:2);
   assert.equal(s.showStopwatch,quiet);
  }
  assert.equal(s.captions,preset!=='classic');
  assert.equal(s.reactiveScene,preset!=='classic');
 }
});

test('startAfterSix selects public puzzle 7, clears collection filters and starts the short preset',()=>{
 const h=create(),pack=h.controls.find(c=>c.id==='pack').options.find(o=>o.value!=='all');
 h.set('pack',pack.value);
 h.set('level',String(h.g.LightCampaignOrder[41]));
 h.set('pause',true);
 h.set('startAfterSix');
 const s=h.get();
 assert.equal(s.level,h.g.LightCampaignOrder[6]);
 assert.equal(s.catalog.displayNumber??h.g.LightLevels[s.level].displayNumber,7);
 assert.equal(s.shotPreset,'short');
 assert.equal(s.bot,true);
 assert.equal(s.paused,false);
 assert.equal(s.elapsed,0);
 assert.ok(Object.values(s.filters).every(value=>value==='all'));
});

for(const preset of presets){
 for(const number of [7,8,9]){
  test(`puzzle ${number} physically acquires every receiver in the ${preset} preset`,()=>{
   const h=create();configure(h,number,preset);
   const expected=h.g.LightLevels[h.get().level].targets.length;
   assert.equal(h.get().finish,null);
   until(h,s=>s.finish!==null);
   const s=h.get();
   assert.equal(s.finish.reason,'solved');
   assert.equal(s.complete,true);
   assert.equal(s.hits,expected);
   assert.equal(s.finish.stars,expected);
   assert.ok(s.receivers.every(receiver=>receiver.eligible&&receiver.status==='locked'),
    'a reveal or story caption must never stand in for qualified physical light');
   const saved=h.registration.snapshot.save();
   h.registration.snapshot.restore(saved);
   assert.equal(h.get().complete,true);
   assert.equal(h.get().shotPreset,preset);
   assert.deepEqual(copy(h.get().room),copy(saved.room));
  });
 }
}

test('prediction time freezes the physical scene and stopwatch, pauses safely and resumes from a snapshot',()=>{
 const h=create();configure(h,7,'predict',{cinematic:true});
 h.step();
 const before=h.get();
 assert.equal(before.predictionLeft,2.4);
 assert.ok(before.openingLook>0,'the normal first look remains a separate phase');
 h.step(20,50);
 const thinking=h.get();
 assert.ok(thinking.predictionLeft>0&&thinking.predictionLeft<before.predictionLeft);
 assert.equal(thinking.openingLook,before.openingLook);
 assert.deepEqual(physical(thinking),physical(before));
 h.set('pause',true);
 const paused=h.get().predictionLeft;
 h.step(40,50);
 assert.equal(h.get().predictionLeft,paused);
 const saved=h.registration.snapshot.save();
 assert.equal(saved.predictionLeft,paused);
 h.registration.snapshot.restore(saved);
 assert.equal(h.get().predictionLeft,paused);
 assert.equal(h.get().paused,true);
 h.set('pause',false);
 until(h,s=>s.predictionLeft===0,100,50);
 assert.equal(h.get().elapsed,0);
 assert.equal(h.get().playTime,0);
 assert.equal(h.get().openingLook,before.openingLook);
 until(h,s=>s.openingLook===0,100,50);
 h.step(5,50);
 assert.ok(h.get().elapsed>0&&h.get().playTime>0);
});

test('the prediction question and visible countdown remain until the actual first action can start',()=>{
 const h=create();configure(h,7,'predict');
 const context=h.canvas.getContext('2d'),fillText=context.fillText;let texts=[];
 context.fillText=(text,...args)=>{texts.push(String(text));return fillText(text,...args);};
 const paint=()=>{texts=[];h.step(1,0);return texts;};
 h.step();
 until(h,s=>s.predictionLeft===0&&s.openingLook>0&&s.openingLook<=1,100,50);
 const before=h.get();
 assert.equal(before.elapsed,0);
 let visible=paint();
 assert.ok(visible.includes('STARTS IN 1'),'the first-look remainder still belongs to the visible countdown');
 assert.ok(visible.includes(before.story.question));
 h.set('pause',true);h.step(30,50);
 assert.equal(h.get().openingLook,before.openingLook);
 visible=paint();assert.ok(visible.includes('STARTS IN 1')&&visible.includes(before.story.question));
 h.set('pause',false);
 until(h,s=>s.elapsed>0,100,50);
 visible=paint();
 assert.ok(!visible.some(text=>text.startsWith('STARTS IN ')));
 assert.ok(!visible.includes(before.story.question),'the footer now reports the real live mechanism');
});

test('prepared recording freezes new presentation state and rejects all new creator mutations',()=>{
 const h=create();configure(h,8,'predict',{cinematic:true});
 h.registration.recording.prepareRestart();
 const saved=JSON.stringify(h.registration.snapshot.save());
 const feedback=JSON.stringify(h.get().visualFeedback);
 const fields=[['shotPreset','relaxed'],['captions',false],
  ['reactiveScene',false],['outroMode','none'],['startAfterSix',undefined]];
 for(const [id,value] of fields)h.set(id,value);
 h.step(100);
 assert.equal(JSON.stringify(h.registration.snapshot.save()),saved);
 assert.equal(JSON.stringify(h.get().visualFeedback),feedback);
 assert.ok(h.get().recordPrepared&&h.get().paused);
 h.registration.recording.launch();h.step(100);
 const first=physical(h.get()),firstPrediction=h.get().predictionLeft;
 h.registration.recording.prepareRestart();
 h.registration.recording.launch();h.step(100);
 assert.deepEqual(physical(h.get()),first);
 assert.equal(h.get().predictionLeft,firstPrediction);
 assert.equal(h.get().recordPrepared,false);
});

test('new snapshot fields round-trip and absent v4 fields restore the classic presentation',()=>{
 const h=create();configure(h,9,'short');
 h.set('outroMode','compact');
 const saved=h.registration.snapshot.save();
 assert.equal(saved.snapshotVersion,4);
 for(const key of ['shotPreset','captionLanguage','captions','reactiveScene','outroMode'])assert.equal(saved[key],h.get()[key]);
 h.set('shotPreset','relaxed');h.set('outroMode','full');
 h.registration.snapshot.restore(saved);
 for(const key of ['shotPreset','captionLanguage','captions','reactiveScene','outroMode'])assert.equal(h.get()[key],saved[key]);
 const legacy={...saved};
 for(const key of ['shotPreset','captionLanguage','captions','reactiveScene','outroMode','predictionLeft'])delete legacy[key];
 h.registration.snapshot.restore(legacy);
 assert.equal(h.get().shotPreset,'classic');
 assert.equal(h.get().captionLanguage,'en');
 assert.equal(h.get().captions,false);
 assert.equal(h.get().reactiveScene,false);
 assert.equal(h.get().outroMode,'full');
 assert.equal(h.get().predictionLeft,0);
 assert.equal(h.get().speed,saved.speed,'migration preserves the actual saved take speed');
});

test('every preset can restore an untouched opening frame with its own first-look duration',()=>{
 const h=create();
 for(const preset of presets){
  configure(h,7,preset);
  const before=h.get(),saved=h.registration.snapshot.save();
  h.registration.snapshot.restore(saved);
  const after=h.get();
  assert.equal(after.shotPreset,preset);
  assert.equal(after.openingLook,before.openingLook);
  assert.equal(after.predictionLeft,before.predictionLeft);
  assert.deepEqual(copy(after.portrait.pointer),copy(before.portrait.pointer));
  assert.deepEqual(physical(after),physical(before));
 }
});

test('invalid new snapshot values reject atomically without resetting the current take',()=>{
 const h=create();configure(h,7,'predict',{cinematic:true});
 h.step(12);
 const saved=h.registration.snapshot.save(),before=JSON.stringify(saved);
 const invalid=[{shotPreset:'viral'},{shotPreset:null},{captionLanguage:'xx'},
  {captionLanguage:null},{captions:'true'},{captions:1},{reactiveScene:'false'},
  {reactiveScene:0},{outroMode:'fast'},{outroMode:null},
  {predictionLeft:-.01},{predictionLeft:2.401},{predictionLeft:NaN},{predictionLeft:'1'}];
 for(const patch of invalid){
  assert.throws(()=>h.registration.snapshot.restore({...saved,...patch}),JSON.stringify(patch));
  assert.equal(JSON.stringify(h.registration.snapshot.save()),before,'snapshot rejection must be atomic');
 }
});

test('English-only migration and scene feedback have no optical side effects',()=>{
 const h=create();configure(h,8,'short');
 const saved=h.registration.snapshot.save();h.registration.snapshot.restore(saved);
 const before=physical(h.get());
 for(const language of ['th','en']){
  h.registration.snapshot.restore({...h.registration.snapshot.save(),captionLanguage:language});
  const story=h.get().story;
  for(const key of ['eyebrow','hook','question','success'])assert.ok(typeof story[key]==='string'&&story[key].trim(),key);
  assert.equal(/[\u0e00-\u0e7f]/.test(story.hook),false);
  assert.deepEqual(physical(h.get()),before);
 }
 h.set('captions',false);h.set('reactiveScene',false);
 assert.deepEqual(physical(h.get()),before);
 h.set('captions',true);h.set('reactiveScene',true);
 assert.deepEqual(physical(h.get()),before);
});

test('changing a shot preset invalidates a hosted preview even when its puzzle number stays the same',()=>{
 const h=create(),createElement=h.g.document.createElement;let encodedFrames=0;
 // Keep production preview rendering and caching. Stub only image encoding,
 // which the no-render DOM adapter intentionally does not implement.
 h.g.document.createElement=tag=>{
  const element=createElement(tag);
  if(tag==='canvas')element.toDataURL=()=>`data:image/webp;base64,${Buffer.from(String(++encodedFrames)).toString('base64')}`;
  return element;
 };
 h.registration.scene.setHostedUI(true,{sidePreview:true});
 const frame=()=>h.controls.find(control=>control.id==='previewFrame').read();
 h.set('previewNumber',7);
 const old=frame();assert.ok(old?.image);assert.equal(encodedFrames,1);
 h.set('previewNumber',7);
 assert.equal(encodedFrames,1,'unchanged previews use the existing cache');
 h.set('shotPreset','short');
 assert.equal(frame(),null,'the old classic image must not remain visible as the new preset preview');
 h.set('previewNumber',7);
 assert.equal(encodedFrames,2);
 assert.notEqual(frame().image,old.image);
 assert.equal(frame().title,old.title,'the updated frame is for the same puzzle');
});

test('live feedback distinguishes a stored dark key from a dual gate requiring both measured sensors',()=>{
 const h=create();configure(h,7,'short');
 let storedDark=false;
 until(h,s=>{
  for(const c of s.visualFeedback.controls){
   assert.equal(c.open,s.room[c.controlIndex]===1);
   const measured=s.sensors.filter(sensor=>sensor.controlIndex===c.controlIndex);
   assert.equal(c.litCount,measured.filter(sensor=>sensor.lit).length);
   if(c.kind==='latch'&&c.open&&c.litCount===0)storedDark=true;
  }
  return s.complete;
 });
 assert.ok(storedDark,'puzzle 7 visibly retains its key after the light moves away');
 configure(h,8,'short');
 let oneEye=false,bothEyes=false;
 until(h,s=>{
  const c=s.visualFeedback.controls.find(control=>control.kind==='dual');
  assert.ok(c);
  assert.equal(c.open,s.room[c.controlIndex]===1);
  assert.equal(c.open,c.litCount===c.total);
  oneEye||=c.litCount===1&&!c.open;
  bothEyes||=c.litCount===2&&c.open;
  return s.complete;
 });
 assert.ok(oneEye&&bothEyes,'puzzle 8 demonstrates one eye closed, then two eyes open');
 const saved=h.registration.snapshot.save();
 delete saved.resultCursor;
 h.registration.snapshot.restore({...saved,bot:false,finish:null,winTime:0,receiverFeedback:undefined,
  objects:saved.objects.map(object=>({...object,placed:false}))});
 const lost=h.get().visualFeedback.controls.find(control=>control.kind==='dual');
 assert.equal(lost.litCount,1);
 assert.equal(lost.open,false,'losing a required optical path closes the real dual gate');
});

test('applying creator presets does not rewrite any authored physical layout or choreography',()=>{
 const h=create(),g=h.g,origin={x:320,y:717};
 const signature=()=>JSON.stringify(Array.from(g.LightCampaignOrder,id=>({
  id,geometry:Object.fromEntries(['source','extraSources','solution','starts','fixed','targets','walls','controls','actions']
   .map(key=>[key,g.LightLevels[id][key]])),
  routes:Object.fromEntries(['classic','thoughtful','concise','brisk'].map(pacing=>[pacing,g.LightChoreography.openingFrom(id,origin,false,pacing).steps]))
 })));
 const before=signature();
 for(const preset of presets){h.set('shotPreset',preset);assert.equal(signature(),before,preset);}
});

for(const [mode,duration] of [['full',4.5],['compact',1.2],['none',1.2]]){
 test(`a ${mode} ending paints its final clip state before accepting exactly one capture stop`,()=>{
  const h=create();configure(h,7,'short');h.set('outroMode',mode);
  prepareLegacyTake(h);
  const context=h.canvas.getContext('2d');let paintedComplete=false,calls=0,stopState,paintedCredit=false;
  const fillText=context.fillText;
  context.fillText=(value,...args)=>{if(value==='SimVerse'&&h.get().clipRun?.done)paintedCredit=true;return fillText(value,...args);};
  const fillRect=context.fillRect;
  context.fillRect=(...args)=>{
   if(h.get().clipRun?.done)paintedComplete=true;
   return fillRect(...args);
  };
  h.registration.recording.onCaptureStart({requestStop(){
   calls++;const s=h.get();
   stopState={done:s.clipRun.done,time:s.outro.time,duration:s.outro.duration,paintedComplete};
   return true;
  }});
  h.registration.recording.launch();
  until(h,s=>s.clipRun?.done&&s.outro?.stopAccepted);
  const ending=h.get();
  assert.equal(ending.finish.reason,'solved');
  assert.equal(ending.clipRun.ids.length,1);
  assert.equal(ending.level,h.g.LightCampaignOrder[6]);
  assert.equal(stopState.done,true);
  assert.equal(stopState.time,duration);
  assert.equal(stopState.duration,duration);
  assert.ok(stopState.paintedComplete,'the final completed state must have reached the canvas');
  assert.equal(ending.outro.credit,'SimVerse');assert.ok(paintedCredit,'the mandatory brand must be painted even for legacy none');
  assert.equal(calls,1);
  h.step(100);
  assert.equal(calls,1);
  assert.equal(h.get().level,ending.level);
 });
}

test('compact capture stop retries a rejected request without duplicate accepted stops',()=>{
 const h=create();configure(h,8,'short');h.set('outroMode','compact');
 prepareLegacyTake(h);let requests=0;
 h.registration.recording.onCaptureStart({requestStop(){requests++;return requests>1;}});
 h.registration.recording.launch();
 until(h,s=>s.outro?.stopAccepted);
 assert.equal(h.get().outro.mode,'compact');assert.equal(h.get().outro.time,1.2);
 assert.equal(requests,2);
 h.step(100);assert.equal(requests,2);
});

test('Thai creator controls stay separate from English-only public titles, Canvas and legacy branding',()=>{
 const h=create(),thai=/[\u0e00-\u0e7f]/,english=value=>assert.doesNotMatch(String(value),thai);
 const controls=()=>{for(const c of h.registration.scene.controls){assert.match(c.label,thai,c.id);assert.match(c.group,thai,c.id);for(const o of c.options||[]){assert.match(o.label,thai,c.id);if(c.id==='level')english(o.label.split(' — ').at(-1));}}english(h.controls.find(c=>c.id==='shotIdea').read());};
 assert.ok(!h.registration.scene.controls.some(c=>c.id==='captionLanguage'));
 controls();
 for(const id of h.g.LightCampaignOrder){english(h.g.LightLevels[id].name);for(const value of Object.values(h.g.LightShotProfiles.forLevel(h.g.LightLevels[id],'th')))english(value);}
 h.registration.scene.setHostedUI(true);controls();
 h.registration.scene.setHostedUI(true,{sidePreview:true});controls();
 h.registration.scene.setHostedUI(false);
 configure(h,7,'short');const snap=h.registration.snapshot.save();
 h.set('outroName','Light Studio');
 h.set('outroName','\u0e41\u0e2a\u0e07');assert.equal(h.get().outroName,'Light Studio');
 h.registration.snapshot.restore({...snap,captionLanguage:'th',outroName:'\u0e41\u0e2a\u0e07'});
 assert.equal(h.get().captionLanguage,'en');assert.equal(h.get().outroName,'SimVerse');assert.equal(h.get().level,snap.level);
 const ctx=h.canvas.getContext('2d'),fillText=ctx.fillText;
 ctx.fillText=(value,...args)=>{english(value);return fillText(value,...args);};
 for(const n of [7,8,9])for(const preset of presets){configure(h,n,preset);controls();until(h,s=>s.complete);h.step(100);}
});
