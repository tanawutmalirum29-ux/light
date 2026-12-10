const test=require('node:test');
const assert=require('node:assert/strict');
const {create}=require('./game-harness.cjs');

// Exercise the actual controller, physical solver and recording hooks together.
// The harness substitutes only the DOM, clock and Canvas surface.
const h=create(),{g,get,set,step,registration}=h;
const order=Array.from(g.LightCampaignOrder);
const control=id=>h.controls.find(c=>c.id===id);
const clearFilters=()=>{for(const id of ['pack','category','difficulty','durationClass'])set(id,'all');};
function select(id,{bot=true,speed=1}={}){
 // These compatibility/optics fixtures deliberately use the old star timeline.
 // An earlier SDK restart now selects the automatic creator format, so restore
 // the complete classic fixture instead of inheriting its two-second board end.
 set('recordingMode','custom');set('shotPreset','classic');set('endCard',true);
 set('finalHold',5);set('stopwatch',true);set('clipCount',1);set('outroMode','full');
 set('autoNext',false);set('timer',false);set('cinematic',false);set('speed',speed);
 set('bot',bot);set('level',String(id));set('start');step();
}
// Explicitly queue an old-style take through the compatibility command.
// Studio's current-scene launch can capture it; prepareRestart intentionally
// promotes a fresh recording to the creator's automatic format instead.
function queueLegacyTake(){
 assert.equal(get().recordingMode,'custom');set('playClip');set('pause',true);
}
function solve(id,{speed=1}={}){
 select(id,{speed});
 step(Math.ceil(((get().openingRoute?.duration??g.LightChoreography.durationFor(id))+1)/(.06*speed)));
 const state=get();
 assert.equal(state.finish?.reason,'solved',`${g.LightLevels[id].name}: ${state.phase}`);
 assert.equal(state.hits,g.LightLevels[id].targets.length);
 return state;
}

test('the classic stopwatch is visible and independent of simulation speed and freezes on pause and solve',()=>{
 assert.equal(get().showStopwatch,true);
 select(order[0],{bot:false,speed:.5});const start=get();
 step(20,50);const slow=get();assert.ok(Math.abs(slow.playTime-start.playTime-1)<1e-8);
 assert.ok(Math.abs(slow.elapsed-start.elapsed-.5)<1e-8);
 set('speed',4);step(20,50);const fast=get();assert.ok(Math.abs(fast.playTime-slow.playTime-1)<1e-8);
 assert.ok(Math.abs(fast.elapsed-slow.elapsed-4)<1e-8);
 set('pause',true);step(50);assert.equal(get().playTime,fast.playTime);
 set('stopwatch',false);assert.equal(get().showStopwatch,false);
 const saved=registration.snapshot.save();assert.equal(saved.playTime,fast.playTime);assert.equal(saved.showStopwatch,false);
 assert.throws(()=>registration.snapshot.restore({...saved,playTime:-1}));
 assert.throws(()=>registration.snapshot.restore({...saved,showStopwatch:'yes'}));
 registration.snapshot.restore(saved);assert.equal(get().playTime,fast.playTime);
 set('stopwatch',true);set('pause',false);
 const solved=solve(order[0],{speed:.5});const solvedTime=solved.playTime;
 assert.ok(solvedTime>solved.finish.time*1.9&&solvedTime<solved.finish.time*2.1);
 step(120);assert.equal(get().playTime,solvedTime);
 set('next');assert.equal(get().playTime,0);assert.equal(get().stopwatchText,'00:00');
 set('level',String(order[0]));set('start');
 registration.recording.prepareRestart();step(10);assert.equal(get().playTime,0);
 registration.recording.launch();step(20);assert.ok(get().playTime>0);
 // Restore initial creator settings for the independent catalog regression.
 select(order[0],{speed:1});set('start');
});

test('creator entry exposes exactly 289 puzzles and no instructional mode or archive selector',()=>{
 assert.equal(order.length,289);assert.equal(g.LightLevelOrder.length,289);
 assert.equal(new Set(order).size,289);assert.ok(order.every(id=>id>=432));
 assert.equal(g.LightLevels.length,721,'legacy scenes retain their original storage IDs');
 assert.equal(control('level').options.length,289);
 for(const id of ['hint','hintText','lessonNumber','lessonFocus','chapter','area'])assert.equal(control(id),undefined,`removed teaching control: ${id}`);
 const visibleText=registration.scene.controls.map(c=>`${c.group} ${c.label}`).join('\n');
 assert.doesNotMatch(visibleText,/what to practice|บทเรียน|โหมดฝึก|tutorial/i);
 assert.equal(get().timerEnabled,false);assert.equal(get().autoNext,false);
 assert.equal(get().finalHold,5);assert.equal(get().catalog.levelId,order[0]);
});

for(const id of order){
 const level=g.LightLevels[id];
 test(`${level.displayNumber} · directed puzzle solves through physical receivers at normal speed`,()=>{
  const state=solve(id);
  assert.equal(state.presentation.kind,'stars','the classic star result is restored');
  assert.equal(state.pointer.visible,false,'the pointer leaves the reveal unobstructed');
  assert.ok(state.receivers.every(q=>q.eligible&&q.status==='locked'),'every receiver has acquired actual light');
  const saved=registration.snapshot.save();
  registration.snapshot.restore(saved);
  assert.ok(get().complete&&get().paused);
  assert.deepEqual(Array.from(get().room),Array.from(saved.room));
 });
}

test('each collection filter constrains free previous/next navigation',()=>{
 clearFilters();
 for(const [id,key] of [['pack','packId'],['category','category'],['difficulty','difficulty'],['durationClass','durationClass']]){
  clearFilters();
  const option=control(id).options.find(o=>o.value!=='all');
  assert.ok(option,`${id} has real choices`);set(id,option.value);
  const matches=Array.from(g.LightPuzzleCatalog.filter(get().filters));
  assert.ok(matches.length,`${id} includes at least one puzzle`);
  assert.ok(matches.includes(get().level));
  const meta=g.LightPuzzleCatalog.forLevel(get().level);
  if(key==='category')assert.ok([meta.category,...(meta.secondaryCategories||[])].includes(option.value));
  else assert.equal(meta[key],option.value);
  assert.equal(get().filters[key],option.value);set('level',String(matches[0]));
  for(const next of matches.slice(1,4)){
   set('next');assert.equal(get().level,next,'uncompleted scenes can be selected for recording');
  }
  if(matches.length>1){const at=matches.indexOf(get().level);set('previous');assert.equal(get().level,matches[at-1]);}
 }
 clearFilters();
});

test('an empty combined filter never selects an unrelated or legacy scene',()=>{
 clearFilters();set('level',String(order[0]));
 let combination;
 for(const pack of g.LightPuzzleCatalog.packs){
  for(const family of g.LightPuzzleCatalog.families){
   const base={packId:pack.id,category:family.id,difficulty:'all',durationClass:'all'};
   if(!g.LightPuzzleCatalog.filter(base).length)continue;
   for(const difficulty of ['easy','medium','hard','mega']){
    const query={...base,difficulty};
    if(!g.LightPuzzleCatalog.filter(query).length){combination=query;break;}
   }
   if(combination)break;
  }
  if(combination)break;
 }
 assert.ok(combination,'the fixture has a meaningful empty intersection');
 set('pack',combination.packId);set('category',combination.category);const previous=get().level;
 set('difficulty',combination.difficulty);
 assert.equal(get().level,previous,'empty results preserve the current take');
 assert.ok(control('next').disabled());assert.ok(control('previous').disabled());
 assert.equal(get().filters.difficulty,combination.difficulty);
 clearFilters();
});

test('manual puzzle composition is untimed by default and optional countdown is explicit',()=>{
 select(order[0],{bot:false,speed:4});
 const limit=get().limit;step(Math.ceil((limit+1)/.24));
 assert.equal(get().finish,null);assert.ok(get().elapsed>limit);
 const untimedSave=registration.snapshot.save();registration.snapshot.restore(untimedSave);
 assert.ok(get().elapsed>limit,'a long recording take survives save/restore');
 set('timer',true);set('start');step(Math.ceil((limit+1)/.24));
 assert.equal(get().finish?.reason,'timeout');
 set('timer',false);
});

test('a finished take remains visible indefinitely unless auto-next is explicitly enabled',()=>{
 clearFilters();solve(order[0]);
 const frozen=JSON.stringify({objects:get().objects,room:get().room,finish:get().finish});
 step(180);
 assert.equal(get().level,order[0]);assert.equal(get().presentation.kind,'stars');
 assert.equal(JSON.stringify({objects:get().objects,room:get().room,finish:get().finish}),frozen);
 set('finalHold',2);set('autoNext',true);set('start');
 while(!get().finish)step();
 const finished=get().level;step(20);assert.equal(get().level,finished,'hold uses real seconds even at normal bot speed');
 set('pause',true);step(100);assert.equal(get().level,finished,'pause freezes the reveal');
 set('pause',false);for(let i=0;i<120&&get().level===finished;i++)step();assert.equal(get().level,order[1]);
 set('autoNext',false);set('finalHold',3);
});

test('the creator may hide the star ending without altering the earned physical result',()=>{
 clearFilters();solve(order[17]);
 const before=JSON.stringify({objects:get().objects,room:get().room,finish:get().finish});
 set('endCard',false);step(20);
 assert.equal(get().endCard,false);assert.equal(get().presentation.kind,'board');assert.equal(get().presentation.boardVisible,true);
 assert.equal(JSON.stringify({objects:get().objects,room:get().room,finish:get().finish}),before);
 const saved=registration.snapshot.save();set('endCard',true);registration.snapshot.restore(saved);
 assert.equal(get().endCard,false);assert.ok(get().complete);set('endCard',true);
});

test('record prepare freezes scene and launch restarts the same deterministic take',()=>{
 select(order[36],{speed:1});set('cinematic',true);
 registration.recording.prepareRestart();
 const initial=JSON.stringify({objects:get().objects,room:get().room,intro:get().intro,elapsed:get().elapsed});
 step(100);
 assert.equal(JSON.stringify({objects:get().objects,room:get().room,intro:get().intro,elapsed:get().elapsed}),initial);
 assert.ok(get().recordPrepared&&get().paused);
 registration.recording.launch();step(100);
 const first=JSON.stringify({objects:get().objects,room:get().room,elapsed:get().elapsed});
 registration.recording.prepareRestart();registration.recording.launch();step(100);
 assert.equal(JSON.stringify({objects:get().objects,room:get().room,elapsed:get().elapsed}),first);
 assert.equal(get().recordPrepared,false);assert.equal(get().level,order[36]);
 set('cinematic',false);
});

test('prepared recording rejects keyboard, pointer and fine-control mutations of a selected optic',()=>{
 select(216,{bot:false});registration.recording.prepareRestart();
 const freeze=()=>JSON.stringify({level:get().level,objects:get().objects,room:get().room,selected:get().selected,bot:get().bot,elapsed:get().elapsed});
 const before=freeze(),seed=get().objects[0];
 for(const key of ['e','ArrowRight','Delete',' '])h.keys.keydown({key,target:{tagName:'CANVAS'},preventDefault(){}});
 h.keys.keydown({key:'z',ctrlKey:true,target:{tagName:'CANVAS'},preventDefault(){}});
 set('rotateRight');set('returnTool');set('toola',30);set('toolx',200);set('undo');set('bot',true);
 h.tap(seed);set('level',String(order[0]));set('next');set('start');step(10);
 assert.equal(freeze(),before);assert.ok(get().recordPrepared&&get().paused);
 registration.recording.launch();
});

test('relaxed creator preset, optical board hold, slow stars and safe next-shot timing',()=>{
 clearFilters();select(order[0],{speed:1});
 set('relaxedPace');assert.equal(control('speed').read(),.5);assert.equal(get().finalHold,5);
 assert.match(control('shotDuration').read(),/^\d+:\d{2}/);assert.match(control('twoShotDuration').read(),/^\d+:\d{2}/);
 set('finalHold',2);set('autoNext',true);set('start');
 for(let i=0;i<Math.ceil(((get().openingRoute?.duration??g.LightChoreography.durationFor(order[0]))+1)/.03)&&!get().finish;i++)step();
 assert.equal(get().finish?.reason,'solved');assert.equal(get().finish.relaxed,true);
 assert.equal(get().presentation.boardVisible,true);assert.equal(get().presentation.panelAlpha,0);assert.ok(!get().presentation.launched.some(Boolean));
 const saved=registration.snapshot.save();
 registration.snapshot.restore(saved);assert.equal(get().finish.relaxed,true);set('pause',false);
 step(20);assert.equal(get().presentation.boardVisible,true);assert.equal(get().level,order[0]);
 set('pause',true);const paused=get().winTime;step(50);assert.equal(get().winTime,paused);
 set('pause',false);step(14);assert.equal(get().presentation.boardVisible,false);assert.ok(get().presentation.panelAlpha>0);
 step(8);assert.equal(get().level,order[0],'short configured hold must not cut the star animation');
 for(let i=0;i<180&&get().level===order[0];i++)step();
 assert.equal(get().level,order[1]);set('autoNext',false);set('finalHold',5);
});
test('an explicit legacy take captures exactly two sequential puzzles with continuous pointer travel',()=>{
 clearFilters();select(order[0],{speed:.5});
 set('clipCount',2);set('autoNext',true);set('finalHold',5);
 queueLegacyTake();assert.equal(get().clipRun.ids.length,2);assert.equal(get().clipRun.index,0);
 const prepared=get().elapsed;step(30);assert.equal(get().elapsed,prepared);
 registration.recording.launch();
 let previous=null,sawPress=false,sawEntry=false,sawSecond=false,maxJump=0;
 for(let i=0;i<6000&&!get().clipRun.done;i++){
  step(1,16);const s=get(),q=s.portrait.pointer;
  if(previous&&previous.visible&&s.pointer.visible)maxJump=Math.max(maxJump,Math.hypot(q.x-previous.x,q.y-previous.y));
  previous={...q,visible:s.pointer.visible};
  if(s.nextButton.pressed){sawPress=true;assert.ok(g.LightPortrait.contains(q,s.nextButton.rect));}
  if(s.entryMoving)sawEntry=true;
  if(s.level===order[1])sawSecond=true;
 }
 assert.ok(sawPress&&sawEntry&&sawSecond);assert.ok(maxJump<35,'cursor discontinuity '+maxJump);
 assert.equal(get().clipRun.done,true);assert.equal(get().level,order[1]);step(300);assert.equal(get().level,order[1]);
 set('clipCount',1);set('autoNext',false);set('start');
});
test('all cinematic openings begin at Next and go straight to the first real interaction',()=>{
 const C=g.LightChoreography,P=g.LightPortrait;
 for(const id of order){
  const original=C.stepsFor(id);
  for(const origin of [{x:320,y:717},{x:320,y:1028}]){
   const route=C.openingFrom(id,origin);
   assert.ok(route&&route.steps[0][0]==='move');
   const q=P.project(C.sample(0,id,false,route).cursor,id);
   assert.ok(Math.hypot(q.x-origin.x,q.y-origin.y)<1e-6);
   assert.deepEqual(route.steps.filter(s=>s[0]!=='hold'&&s[0]!=='move'),original.filter(s=>s[0]!=='hold'&&s[0]!=='move'));
   const mid=P.project(C.sample(route.firstMoveDuration/2,id,false,route).cursor,id);
   const target=P.project(C.sample(route.firstMoveDuration,id,false,route).cursor,id);
   assert.ok(Math.hypot(mid.x-origin.x,mid.y-origin.y)>1e-4||Math.hypot(route.target.x-origin.x,route.target.y-origin.y)<1e-4);
   assert.ok(Math.hypot(target.x-route.target.x,target.y-route.target.y)<1e-6);
   assert.ok(route.duration<=C.durationFor(id)+1e-6);
  }
 }
});
test('concise decision holds are shorter than both prior paces without changing movement or authored waits',()=>{
 const C=g.LightChoreography;
 for(const id of order){
  const origin={x:320,y:717},old=C.openingFrom(id,origin),previous=C.openingFrom(id,origin,false,'thoughtful'),route=C.openingFrom(id,origin,false,'concise');
  assert.equal(route.pacing,'concise');assert.equal(route.firstMoveDuration,old.firstMoveDuration);
  assert.ok(route.duration<=old.duration+1e-6&&route.duration<=previous.duration+1e-6);
  assert.equal(route.steps.length,old.steps.length);
  for(let i=0;i<route.steps.length;i++){
   const a=old.steps[i],b=route.steps[i];
   if(a[0]!=='hold')assert.deepEqual(b,a);
   else{assert.equal(b[0],a[0]);assert.equal(b[2],a[2]);if(previous.steps[i][1]>a[1]+1e-6){assert.ok(b[1]<a[1]&&b[1]<previous.steps[i][1]);}else assert.equal(b[1],a[1],'physical wait and unmarked holds are unchanged');}
  }
 }
});
test('brisk decision holds shorten idle gaps in all 289 creator puzzles without changing motion or dependencies',()=>{
 const C=g.LightChoreography;
 assert.equal(order.length,289);
 let shortened=0;
 for(const id of order){
  const origin={x:320,y:717},classic=C.openingFrom(id,origin),thoughtful=C.openingFrom(id,origin,false,'thoughtful'),concise=C.openingFrom(id,origin,false,'concise'),brisk=C.openingFrom(id,origin,false,'brisk');
  assert.equal(brisk.pacing,'brisk');assert.equal(brisk.firstMoveDuration,concise.firstMoveDuration);
  assert.equal(brisk.steps.length,concise.steps.length);assert.ok(brisk.duration<=concise.duration+1e-6);
  for(let i=0;i<brisk.steps.length;i++){
   const a=classic.steps[i],b=concise.steps[i],q=brisk.steps[i];
   if(a[0]==='hold'&&thoughtful.steps[i][1]>a[1]+1e-6){
    assert.equal(q[0],a[0]);assert.equal(q[2],a[2]);
    assert.ok(q[1]>=.045&&q[1]<=.16&&q[1]<b[1]*.6);shortened++;
   }else assert.deepEqual(q,b,'motion and authored dependency waits must be identical');
  }
  const before=C.sample(concise.duration+.01,id,false,concise),after=C.sample(brisk.duration+.01,id,false,brisk);
  assert.deepEqual(after.tools,before.tools);assert.deepEqual(after.room,before.room);
 }
 assert.ok(shortened>289);
});
test('cinematic cursor rests without twitching and joins every next action continuously across all 289 puzzles',()=>{
 const C=g.LightChoreography,P=g.LightPortrait;
 assert.equal(order.length,289);
 let holds=0,boundaries=0;
 for(const id of order){
  for(const [origin,pacing] of [[{x:320,y:717},'brisk'],[{x:320,y:1028},'brisk'],[{x:320,y:717},'concise'],[{x:320,y:717},'thoughtful'],[{x:320,y:717},'classic']]){
   const route=C.openingFrom(id,origin,false,pacing);
   const at=time=>P.project(C.sample(time,id,false,route).cursor,id);
   const close=(a,b,msg)=>assert.ok(Math.hypot(a.x-b.x,a.y-b.y)<1e-5,msg);
   let t=0;
   for(const [i,[kind,d]] of route.steps.entries()){
    if(kind==='hold'){
     const start=at(t+d*.01);
     for(let j=1;j<10;j++)close(start,at(t+d*j/10),id+' '+pacing+' idle twitch at step '+i);
     holds++;
    }
    t+=d;
    if(i<route.steps.length-1){close(at(t-1e-7),at(t+1e-7),id+' cursor jump at '+i);boundaries++;}
   }
  }
 }
 assert.ok(holds>1000&&boundaries>2000);
});
test('first look is stationary, pause-safe, and excluded from the stopwatch; next puzzle has no extra first look',()=>{
 clearFilters();select(order[0],{speed:.5});set('cinematic',true);set('start');
 const origin=get().portrait.pointer,initial=get().openingLook;
 assert.equal(initial,1.6);assert.equal(get().playTime,0);assert.equal(get().openingRoute.pacing,'brisk');
 step(40,16);assert.ok(get().openingLook>0);assert.equal(get().elapsed,0);
 assert.equal(get().playTime,0);assert.ok(Math.hypot(get().portrait.pointer.x-origin.x,get().portrait.pointer.y-origin.y)<1e-6);
 set('pause',true);const saved=registration.snapshot.save();step(60,16);assert.equal(get().openingLook,saved.openingLook);
 registration.snapshot.restore(saved);assert.equal(get().openingLook,saved.openingLook);assert.equal(get().openingRoute.pacing,'brisk');
 registration.snapshot.restore({...saved,openingPace:'thoughtful'});assert.equal(get().openingRoute.pacing,'thoughtful');
 registration.snapshot.restore({...saved,openingPace:'concise'});assert.equal(get().openingRoute.pacing,'concise');registration.snapshot.restore(saved);
 assert.throws(()=>registration.snapshot.restore({...saved,openingLook:10}));
 assert.throws(()=>registration.snapshot.restore({...saved,openingPace:'invalid'}));
 set('pause',false);step(150,16);assert.ok(get().elapsed>0&&get().playTime>0);assert.equal(get().openingLook,0);
 set('clipCount',2);set('finalHold',5);queueLegacyTake();registration.recording.launch();
 let sawMotion=false,prior=get();
 for(let i=0;i<8000&&get().level===order[0];i++){
  step(1,16);const now=get();
  if(now.nextButton.moving&&!prior.nextButton.moving){sawMotion=true;assert.ok(now.presentation.done&&now.winTime<now.presentation.hold);}
  if(now.level!==prior.level){assert.equal(now.openingLook,0);assert.ok(prior.winTime>=4.98);assert.ok(Math.hypot(now.portrait.pointer.x-prior.portrait.pointer.x,now.portrait.pointer.y-prior.portrait.pointer.y)<1e-6);}
  prior=now;
 }
 assert.ok(sawMotion&&get().level===order[1]);set('cinematic',false);set('clipCount',1);set('start');
});
test('a two-puzzle take has no tray-center waypoint and resumes opening snapshots at the same pointer',()=>{
 clearFilters();select(order[1],{speed:.5});set('clipCount',2);set('endCard',true);queueLegacyTake();registration.recording.launch();
 const origin=get().openingRoute.origin;assert.equal(origin.x,320);assert.equal(origin.y,717);step(10,16);
 const before=get(),saved=registration.snapshot.save();registration.snapshot.restore(saved);const restored=get();
 assert.ok(Math.hypot(restored.portrait.pointer.x-before.portrait.pointer.x,restored.portrait.pointer.y-before.portrait.pointer.y)<1e-6);
 assert.throws(()=>registration.snapshot.restore({...saved,openingOrigin:{x:-1,y:717}}));set('pause',false);
 set('level',String(order[1]));set('clipCount',2);queueLegacyTake();registration.recording.launch();
 let previous=get(),transition=false,firstDown=false;
 for(let i=0;i<6000&&!firstDown;i++){step(1,16);const s=get();
  if(s.level!==previous.level){transition=true;assert.equal(s.intro,0);assert.ok(Math.hypot(s.portrait.pointer.x-previous.portrait.pointer.x,s.portrait.pointer.y-previous.portrait.pointer.y)<1e-6);assert.equal(s.elapsed,0);assert.ok(s.openingRoute);}
  if(transition&&s.pointer.down){firstDown=true;assert.ok(s.elapsed>=s.openingRoute.firstMoveDuration);}
  previous=s;
 }
 assert.ok(transition&&firstDown);set('start');
});
test('every solved result has Next including one-puzzle takes, the last take puzzle and the campaign finale',()=>{
 for(const endCard of [true,false]){
  for(const [start,count] of [[0,1],[0,2],[287,3],[288,1]]){
   clearFilters();select(order[start],{speed:4});set('endCard',endCard);set('clipCount',count);set('autoNext',true);set('finalHold',2);
   queueLegacyTake();registration.recording.launch();
   let stops=0,finalVisible=false,intermediatePressed=false;const last=order[Math.min(order.length-1,start+count-1)];
   registration.recording.onCaptureStart({requestStop(){stops++;return true;}});
   for(let i=0;i<5000&&!get().outro?.stopAccepted;i++){
    step();const s=get();
    if(s.level===last&&s.finish?.reason==='solved'){
     if(s.nextButton.visible&&!s.outro){finalVisible=true;assert.equal(s.nextButton.enabled,false);}
     assert.equal(s.nextButton.pressed,false);assert.equal(s.nextButton.moving,false);
    }
    if(s.level!==last&&s.nextButton.pressed)intermediatePressed=true;
   }
   assert.ok(finalVisible);assert.equal(intermediatePressed,last!==order[start]);assert.equal(get().level,last);assert.equal(stops,1);
  }
 }
 set('clipCount',1);set('endCard',true);set('autoNext',false);set('finalHold',5);set('start');
});
test('standalone solved result can navigate manually but the campaign finale cannot wrap',()=>{
 clearFilters();select(order[0],{speed:4});set('endCard',true);set('autoNext',false);
 for(let i=0;i<3000&&!get().nextButton.visible;i++)step();
 assert.equal(get().nextButton.enabled,true);
 const r=get().nextButton.rect,p={x:r.x+r.w/2,y:r.y+r.h/2};
 h.screenPointer('pointerdown',p);h.screenPointer('pointerup',p);assert.equal(get().level,order[1]);
 select(order.at(-1),{speed:4});set('autoNext',true);
 for(let i=0;i<3000&&!get().nextButton.visible;i++)step();
 assert.equal(get().nextButton.visible,true);assert.equal(get().nextButton.enabled,false);
 h.screenPointer('pointerdown',p);h.screenPointer('pointerup',p);step(180);
 assert.equal(get().level,order.at(-1));assert.equal(get().nextButton.pressed,false);assert.equal(get().nextButton.moving,false);
 set('autoNext',false);set('start');
});
test('outro cover is continuous and completes before the prism, rays or title appear',()=>{
 clearFilters();select(order[0],{speed:4});set('endCard',true);set('clipCount',1);set('finalHold',2);
 queueLegacyTake();registration.recording.launch();
 const last={cover:0,prism:0,input:0,internal:0,spectrum:0,title:0};let covered=false,seen=false;
 for(let i=0;i<5000&&!get().clipRun.done;i++){
  step(1,16);const s=get();if(!s.outro)continue;seen=true;
  const p=s.outro.presentation;
  for(const key of Object.keys(last)){assert.ok(p[key]>=last[key]&&p[key]<=1);assert.ok(p[key]-last[key]<.1);last[key]=p[key];}
  if(p.cover<1){assert.equal(p.prism,0);assert.equal(p.input,0);assert.equal(p.internal,0);assert.equal(p.spectrum,0);assert.equal(p.title,0);assert.equal(s.nextButton.visible,true);}
  else{covered=true;assert.equal(s.nextButton.visible,false);}
  assert.equal(s.nextButton.enabled,false);assert.equal(s.nextButton.pressed,false);
 }
 assert.ok(seen&&covered&&get().clipRun.done);for(const v of Object.values(last))assert.equal(v,1);
 set('finalHold',5);set('start');
});
test('branded outro renders before exactly one accepted capture stop, and retries a paused recorder',()=>{
 clearFilters();select(order[0],{speed:4});set('clipCount',1);set('outroName','Creator test');set('finalHold',2);
 const saved=registration.snapshot.save();assert.equal(saved.outroName,'Creator test');
 assert.throws(()=>registration.snapshot.restore({...saved,outroName:'x'.repeat(41)}));
 queueLegacyTake();registration.recording.launch();
 let calls=0;registration.recording.onCaptureStart({requestStop(){calls++;assert.equal(get().clipRun.done,true);assert.equal(get().outro.time,get().outro.duration);return calls>1;}});
 let seen=false;for(let i=0;i<3000&&!get().outro?.stopAccepted;i++){step();const s=get();if(s.outro){seen=true;assert.equal(s.outro.name,'Creator test');assert.equal(s.nextButton.visible,s.outro.presentation.cover<1);assert.equal(s.nextButton.enabled,false);if(s.outro.time<s.outro.duration)assert.equal(calls,0);}}
 assert.ok(seen&&get().outro.stopAccepted);assert.equal(calls,2);step(300);assert.equal(calls,2);
 set('outroName','SimVerse');set('finalHold',5);set('start');
});
test('directed playback remains solvable at slow and fast creator speeds',()=>{
 for(const speed of [.5,4])for(const ordinal of [0,23,54,109,123,164,218,219])solve(order[ordinal],{speed});
});

test('v3 snapshots preserve legacy room identity and v4 saves retain creator settings',()=>{
 select(270,{bot:false});
 const old=registration.snapshot.save();
 old.snapshotVersion=3;
 for(const key of ['timerEnabled','finalHold','filters'])delete old[key];
 select(order[0]);registration.snapshot.restore(old);
 assert.equal(get().level,270);assert.equal(g.LightLevels[get().level].revision,'campaign-216-1');
 assert.equal(get().timerEnabled,true,'older snapshots retain their original countdown behavior');
 assert.deepEqual(Array.from(get().room),Array.from(old.room));
 clearFilters();select(order[80],{bot:false});
 set('finalHold',5);set('timer',true);set('autoNext',true);
 const save=registration.snapshot.save();assert.equal(save.snapshotVersion,4);
 set('finalHold',1);set('timer',false);set('autoNext',false);
 registration.snapshot.restore(save);
 assert.equal(get().finalHold,5);assert.equal(get().timerEnabled,true);assert.equal(get().autoNext,true);
 const before=JSON.stringify(registration.snapshot.save());
 for(const patch of [{finalHold:NaN},{finalHold:-1},{timerEnabled:'yes'},{endCard:'yes'},{filters:{packId:'missing'}},{timerEnabled:true,elapsed:g.LightLevels[save.level].limit+1}]){
  assert.throws(()=>registration.snapshot.restore({...save,...patch}));
  assert.equal(JSON.stringify(registration.snapshot.save()),before,'bad creator settings are rejected atomically');
 }
 set('timer',false);set('autoNext',false);set('finalHold',3);
});

test('hosted creator number selection reaches every puzzle without 20-option truncation',()=>{
 clearFilters();registration.scene.setHostedUI(true);
 assert.equal(control('level'),undefined);assert.equal(control('levelNumber').max,289);
 for(const ordinal of [1,18,19,24,55,108,124,200,201,219,289]){
  set('levelNumber',ordinal);assert.equal(get().level,order[ordinal-1]);
  assert.equal(control('levelNumber').read(),ordinal);
 }
 set('levelNumber',290);assert.equal(get().level,order.at(-1));
 set('next');assert.equal(get().level,order.at(-1));
 assert.ok(control('next').disabled());
 registration.scene.setHostedUI(false);
});

test('each inserted puzzle participates in a finite three-puzzle recording and the existing finale remains last',()=>{
 for(const ordinal of [17,25,32,34,57,58,59,60,62,63,64,65,66,67,68,69,73,89,90,91,92,93,105,106,108,109,110,111,113,116,117,118,119,122,127,130,134,135,136,137,138,139,150,153,163,167,168,170,173,175,178,181,182,183,185,190,194,196,197,202,203,207,208,212,215,217,224,249,254,255,276,283,288]){
  clearFilters();select(order[ordinal-2],{speed:4});set('finalHold',2);set('clipCount',3);
  queueLegacyTake();registration.recording.launch();
  let stops=0;registration.recording.onCaptureStart({requestStop(){stops++;return true;}});
  const ids=[];let prior=get();
  for(let frame=0;frame<3000&&!get().outro?.stopAccepted;frame++){
   step();const now=get();
   if(now.level!==prior.level){ids.push(now.level);assert.ok(Math.hypot(now.portrait.pointer.x-prior.portrait.pointer.x,now.portrait.pointer.y-prior.portrait.pointer.y)<1e-6);}
   prior=now;
  }
  assert.deepEqual(ids,order.slice(ordinal-1,ordinal+1));assert.ok(get().clipRun.done&&get().outro.stopAccepted);assert.equal(stops,1);
 }
 set('clipCount',1);set('finalHold',5);set('start');
});
test('classic star sequence launches, settles and can be hidden, including the finale',()=>{
 clearFilters();for(const id of [order[0],order.at(-1)]){
  select(id,{speed:4});let guard=0;while(!get().finish&&guard++<2000)step();
  assert.equal(get().finish?.reason,'solved');assert.equal(get().presentation.kind,'stars');
  assert.equal(get().presentation.boardVisible,false);assert.equal(get().presentation.landed,0);assert.ok(!get().presentation.launched.some(Boolean));
  step(6);assert.ok(get().presentation.launched.some(Boolean));assert.equal(get().presentation.landed,0);
  step(30);assert.equal(get().presentation.landed,g.LightLevels[id].targets.length);assert.ok(get().presentation.done);
  set('endCard',false);step();assert.equal(get().presentation.kind,'board');assert.ok(get().presentation.boardVisible);
  set('endCard',true);step();assert.equal(get().presentation.kind,'stars');
 }
});
