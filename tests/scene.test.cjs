const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

// Actual optics, choreography, pointer handlers, snapshots and recording hooks;
// only Canvas drawing and the DOM are substituted by a lightweight adapter.
const labels = [], noop = () => {};
const ctx = new Proxy({globalAlpha:1, fillText(value){labels.push(String(value));}, measureText(value){return {width:String(value).length*8};}}, {
  get(target,key){if(key==='createLinearGradient'||key==='createRadialGradient')return ()=>({addColorStop:noop});return target[key]??noop;},
  set(target,key,value){target[key]=value;return true;}
});
const ids = {}, classes = new Set(), windowHandlers = {};
function elem(tag='div') {
  return {tagName:tag.toUpperCase(),children:[],listeners:{},style:{},
    append(...children){this.children.push(...children);for(const child of children)if(child.id)ids[child.id]=child;},
    addEventListener(name,handler){this.listeners[name]=handler;},
    setPointerCapture:noop,releasePointerCapture:noop,
    classList:{toggle(name,value){value?classes.add(name):classes.delete(name);}},
    getBoundingClientRect(){return {left:23,top:17,width:360,height:640};}};
}
// Starting on a wide desktop must still produce a portrait recording canvas.
const canvas={...elem('canvas'),width:1280,height:720,getContext:()=>ctx}, ui=elem(), body=elem('body');
let raf=[], now=0, reg;
const document={querySelector(selector){return selector==='#game'?canvas:selector==='#ui'?ui:ids[selector.slice(1)]||null;},createElement:elem,body,activeElement:null};
const window={addEventListener:(name,handler)=>{windowHandlers[name]=handler;},SimVerse:{register(value){reg=value;}}};
const g={window,document,innerWidth:1366,innerHeight:900,requestAnimationFrame:fn=>raf.push(fn),console};
vm.createContext(g);
for(const filename of ['optics.js','portrait-layout.js','light-renderer.js','receiver-feedback.js','shot-profiles.js','visual-feedback.js','room-controls.js','harbor-levels.js','campaign-curriculum.js','campaign-focus.js','campaign-systems.js','levels.js','cinematic-puzzles.js','puzzle-catalog.js','campaign-replay.js','cinematic-director.js','choreography.js','music.js','action-audio.js','recording-director.js','game.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../src',filename),'utf8'),g,{filename});
}
function set(id,value){const control=window.LightGame.controls.find(item=>item.id===id);assert.equal(typeof control?.apply,'function','Missing actionable control '+id);control.apply(value);}
const get=()=>window.LightGame.getState();
function step(count=1){for(let i=0;i<count;i++){const callbacks=raf;raf=[];now+=60;callbacks.forEach(fn=>fn(now));}}
function finishAutomaticRecording(){
  assert.equal(get().recordingMode,'short');assert.equal(get().speed,.75);
  for(let frame=0;frame<4000&&!get().complete;frame++)step();
  assert.ok(get().complete,'the automatic recording must solve its actual optical scene');
  assert.equal(get().finish.reason,'solved');
  assert.ok(get().receivers.every(receiver=>receiver.eligible&&receiver.qualifiesNow&&receiver.status==='locked'));
}
// Manual optics and archived star-animation checks retain their explicit
// compatibility fixture after the recording hooks select an automatic take.
function classicFixture(){
  set('recordingMode','custom');set('shotPreset','classic');
  set('endCard',true);set('finalHold',5);set('cinematic',false);set('speed',4);
}
function screenPoint(point) {
  const fit=g.LightPortrait.fit(canvas.width,canvas.height), rect=canvas.getBoundingClientRect();
  return {clientX:rect.left+(fit.x+point.x*fit.s)*rect.width/canvas.width,clientY:rect.top+(fit.y+point.y*fit.s)*rect.height/canvas.height,pointerId:1,preventDefault:noop};
}
const worldPoint=(x,y)=>screenPoint(g.LightPortrait.project({x,y},get().level));
const pointer=(kind,x,y)=>canvas.listeners[kind](worldPoint(x,y));
function trayPointer(kind,index){canvas.listeners[kind](screenPoint(g.LightPortrait.toolTrayPos(index,get().objects)));}
const portrait=()=>assert.deepEqual([canvas.width,canvas.height],[1080,1920]);
const noBranding=()=>assert.ok(!labels.some(label=>/^(?:L\s*I\s*G\s*H\s*T|SPECTRUM LAB)$/.test(label)), 'Brand title must not return during the portrait intro or HUD');
const displayAngle=raw=>g.LightOptics.angleDiff(0,raw+g.LightPortrait.angleFor(get().level))*180/Math.PI;

assert.equal(reg.canvas,canvas);assert.equal(g.LightLevels.length,702);assert.equal(g.LightCampaignLength,270);portrait();noBranding();
assert.ok(reg.scene.controls.some(control=>control.id==='level'));
assert.deepEqual(Array.from(reg.scene.controls,c=>c.id),['recordingMode','level','speed','recordingSummary','playClip','pause','audio','audioStatus','creatorSettings'],'the compact creator panel includes the restored speed control');
const playbackSpeed=reg.scene.controls.find(c=>c.id==='speed');
assert.equal(playbackSpeed.kind,'number');assert.equal(playbackSpeed.read(),.75);
assert.equal(playbackSpeed.min,.25);assert.equal(playbackSpeed.max,4);
assert.equal(get().speed,.75);
assert.equal(get().recordingMode,'short');
assert.ok(!reg.scene.controls.some(control=>control.id==='autoNext'));assert.equal(get().autoNext,false);
set('advancedControls',true);set('recordingMode','custom');set('shotPreset','classic');
set('endCard',true);set('finalHold',5);set('stopwatch',true);set('outroMode','full');set('captions',false);set('reactiveScene',false);
assert.ok(!reg.scene.controls.some(control=>['hint','lessonFocus','lessonNumber','chapter','area'].includes(control.id)));
assert.equal(get().timerEnabled,false);
const format=window.LightGame.controls.find(control=>control.id==='format');
assert.equal(format.kind,'status');assert.match(format.read(),/1080.*1920/);
assert.ok(!reg.scene.controls.some(control=>control.options?.some(option=>['landscape','square','fullhd'].includes(option.value))));
const levelsControl=window.LightGame.controls.find(control=>control.id==='level');
const firstCampaign=g.LightLevelOrder[0],firstLegacy=216,legacyCampaign=Array.from({length:216},(_,i)=>216+i);
assert.equal(get().level,firstCampaign);
assert.equal(levelsControl.options[0].value,String(firstCampaign));
assert.equal(levelsControl.label,`ด่านเริ่มต้น (1–270)`);assert.equal(levelsControl.options.length,270);
assert.equal(window.LightGame.controls.find(c=>c.id==='currentLevel').read(),`ด่าน 1 / ${g.LightCampaignLength} — ${g.LightLevels[firstCampaign].name}`);
assert.match(JSON.stringify(levelsControl.options[0]),/ด่าน 1/);
assert.equal(get().complete,false);
// Retain the old direct-rotation pointer fixture without exposing it in the v4 catalog.
set('speed',4);set('cinematic',false);set('bot',false);set('level',String(firstLegacy));set('start');
assert.ok(get().objects[0].placed);assert.equal(get().selected,'m1');
const seed=g.LightLevels[firstLegacy].starts.m1, goal=g.LightLevels[firstLegacy].solution[0];
const handleOf=a=>({x:seed.x+83*Math.cos(a),y:seed.y+83*Math.sin(a)});
const from=handleOf(seed.a),to=handleOf(goal.a);
pointer('pointerdown',from.x,from.y);pointer('pointermove',to.x,to.y);pointer('pointerup',to.x,to.y);
step(4);assert.ok(get().complete&&get().hits===1,'first puzzle can be solved by rotating the handle without a pickup');
set('bot',true);
for(const id of legacyCampaign.slice(1,40)){
  set('level',String(id));assert.equal(get().level,id);
  set('start');step(Math.ceil(g.LightChoreography.durationFor(id)/.24)+7);
  assert.ok(get().complete&&get().hits===g.LightLevels[id].targets.length,g.LightLevels[id].name+' must be playable in order');
}
for(const id of legacyCampaign.slice(40,64)){
  set('level',String(id));assert.equal(get().level,id);
  set('start');step(Math.ceil(g.LightChoreography.durationFor(id)/.24)+7);
  assert.ok(get().complete&&get().hits===g.LightLevels[id].targets.length,'concave chapter reaches its next level');
}
const resume=reg.snapshot.save(), idsByNumber=legacyCampaign;
set('bot',false);set('level',String(idsByNumber[18]));set('start');
const rail=g.LightLevels[idsByNumber[18]].controls[0], [ra,rb]=rail.stops;
pointer('pointerdown',ra.x,ra.y);pointer('pointermove',rb.x,rb.y);canvas.listeners.pointercancel();
assert.equal(get().room[0],rail.initial,'cancelled pointer returns to its previous berth');
pointer('pointerdown',ra.x,ra.y);pointer('pointermove',rb.x,rb.y);pointer('pointerup',rb.x,rb.y);
const parked=reg.snapshot.save();assert.equal(parked.room[0],rail.answer);
set('start');assert.equal(get().room[0],rail.initial);
reg.snapshot.restore(parked);assert.equal(get().room[0],rail.answer);
const oldHarborId=Number(Object.keys(g.LightLegacyHarborIds).find(id=>g.LightLegacyHarborIds[id]===parked.level));
reg.snapshot.restore({...parked,level:oldHarborId,sceneRevision:'harbor-1'});
assert.equal(get().level,parked.level);assert.equal(get().room[0],rail.answer,'v2.35 Harbor state migrates without losing the parked screen');
assert.throws(()=>reg.snapshot.restore({...parked,room:[2]}),/Invalid room controls/);
reg.snapshot.restore({...parked,sceneRevision:undefined,room:undefined});
assert.equal(get().level,idsByNumber[18]);assert.equal(get().room[0],rail.initial);assert.equal(get().elapsed,0);
reg.snapshot.restore(resume);assert.equal(get().level,legacyCampaign[63]);
set('bot',true);set('level',String(g.LightLevelOrder[63]));set('start');step(Math.ceil((get().openingRoute?.duration??g.LightChoreography.durationFor(g.LightLevelOrder[63]))/.24)+7);
const starterSave=reg.snapshot.save();assert.equal(starterSave.level,g.LightLevelOrder[63]);
set('next');assert.equal(get().level,g.LightLevelOrder[64]);assert.equal(get().complete,false);
reg.snapshot.restore(starterSave);assert.ok(get().complete&&get().paused);assert.equal(get().level,g.LightLevelOrder[63]);
set('next');assert.equal(get().level,g.LightLevelOrder[64]);
set('level','0');set('start');step(320);
assert.ok(get().complete&&get().hits===5);
const firstFinish=JSON.stringify(get().finish);step(300);
assert.equal(JSON.stringify(get().finish),firstFinish);assert.equal(get().level,0);
set('start');step(261);assert.equal(JSON.stringify(get().finish),firstFinish);
console.log('Portrait-only boot, clean HUD, replay and persistent result: PASS');

const firstSnapshot=reg.snapshot.save(), positions=JSON.stringify(get().objects);
reg.scene.setHostedUI(true);assert.ok(classes.has('studio-hosted'));
reg.scene.setHostedUI(false);assert.equal(JSON.stringify(get().objects),positions);portrait();
for(const legacyFormat of ['landscape','square','fullhd','portrait']) {
  reg.snapshot.restore({...firstSnapshot,format:legacyFormat});portrait();
  assert.equal(JSON.stringify(get().objects),positions,'legacy-format migration retains the optical arrangement');
  assert.equal(reg.snapshot.save().format,'portrait');assert.ok(get().paused&&get().complete);
}
assert.throws(()=>reg.snapshot.restore({...firstSnapshot,format:'unknown-format'}),/snapshot/i);
set('cinematic',true);reg.recording.prepareRestart();const frozenIntro=get().intro;
labels.length=0;step(100);assert.equal(get().intro,frozenIntro);noBranding();
reg.recording.launch();finishAutomaticRecording();portrait();
classicFixture();
set('cinematic',false);set('bot',false);set('timer',true);set('start');step(340);
assert.equal(get().finish.reason,'timeout');assert.equal(get().finish.stars,0);set('timer',false);
console.log('Hosted UI, legacy snapshot migration, frozen recording intro and timeout: PASS');

function manualSolve(index) {
  const level=g.LightLevels[index], O=g.LightOptics;
  classicFixture();set('bot',false);set('level',String(index));set('start');step();
  for(const c of level.controls||[]){
    if(c.kind==='gate'){
      pointer('pointerdown',c.anchor.x,c.anchor.y);pointer('pointerup',c.anchor.x,c.anchor.y);
    }else{
      const a=c.stops[c.initial],b=c.stops[c.answer];
      pointer('pointerdown',a.x,a.y);pointer('pointermove',b.x,b.y);pointer('pointerup',b.x,b.y);
    }
    step();
  }
  const walls=get().walls;
  for(let i=0;i<level.solution.length;i++) {
    const target=level.solution[i];
    const seed=level.starts?.[target.id];
    if(seed?.placed){
      pointer('pointerdown',seed.x,seed.y);
      if(seed.x!==target.x||seed.y!==target.y)pointer('pointermove',target.x,target.y);
      pointer('pointerup',target.x,target.y);
      set('toola',displayAngle(target.a));step();continue;
    }
    trayPointer('pointerdown',i);
    assert.equal(get().selected,target.id,'Level '+(index+1)+': upright tray picked the wrong tool');
    const initial=get().objects[i], occupied=get().objects.filter(tool=>tool.placed), clear=point=>occupied.every(tool=>O.dist(tool,point)>=145);
    let stage={x:target.x,y:target.y};
    if(!O.toolFits({...target,a:initial.a},walls)||!clear(stage)) {
      stage=null;
      for(let y=170;y<=535&&!stage;y+=25)for(let x=115;x<=845&&!stage;x+=25) {
        if(clear({x,y})&&O.toolFits({...target,x,y,a:initial.a},walls)&&O.toolFits({...target,x,y},walls))stage={x,y};
      }
    }
    assert.ok(stage,'Level '+(index+1)+': no collision-free manual staging point for '+target.id);
    pointer('pointermove',stage.x,stage.y);pointer('pointerup',stage.x,stage.y);step();
    assert.ok(get().objects[i].placed,'Level '+(index+1)+': '+target.id+' was not placed by a portrait pointer event');
    set('toola',displayAngle(target.a));step();
    if(stage.x!==target.x||stage.y!==target.y) {
      pointer('pointerdown',stage.x,stage.y);pointer('pointermove',target.x,target.y);pointer('pointerup',target.x,target.y);step();
    }
  }
  step(2);assert.ok(get().complete,'Level '+(index+1)+': manual solution only locked '+get().hits+'/'+level.targets.length+' receivers');
  assert.equal(get().finish.stars,level.targets.length);portrait();
}
manualSolve(0);
// Dropping in the visible bottom tray must return the tool even though that tray
// is no longer the old world-coordinate strip at y = 658.
set('start');step();trayPointer('pointerdown',0);pointer('pointermove',261,430);pointer('pointerup',261,430);step();
assert.ok(get().objects[0].placed);pointer('pointerdown',261,430);trayPointer('pointermove',0);trayPointer('pointerup',0);step();
assert.equal(get().objects[0].placed,false);assert.equal(get().pointer.down,false);
console.log('Portrait pointer pickup, placement, manual solve and bottom-tray return: PASS');

// Exercise actual grouped pointer handlers and Canvas labels in a duplicate-tool scene.
set('bot',false);set('level','10');set('start');step();
const mirrors=()=>get().portrait.inventory.find(g=>g.type==='mirror');
const mirrorTools=get().objects.filter(p=>p.type==='mirror'),total=mirrorTools.length;
assert.ok(total>1);assert.equal(mirrors().count,total);
const firstIndex=get().objects.findIndex(p=>p.id===mirrorTools[0].id),position={x:mirrors().x,y:mirrors().y};
labels.length=0;step();assert.ok(labels.includes('×'+total));
trayPointer('pointerdown',firstIndex);assert.equal(get().selected,mirrorTools[0].id);assert.equal(mirrors().count,total-1);
trayPointer('pointerup',firstIndex);assert.equal(mirrors().count,total,'cancelled pickup restores count');
trayPointer('pointerdown',firstIndex);const optic=get().objects[firstIndex],groupLevel=g.LightLevels[10];let staging;
for(let y=160;y<=535&&!staging;y+=25)for(let x=115;x<=845&&!staging;x+=25)if(g.LightOptics.toolFits({...optic,x,y,placed:true},groupLevel.walls))staging={x,y};
assert.ok(staging);pointer('pointermove',staging.x,staging.y);pointer('pointerup',staging.x,staging.y);step();
assert.equal(mirrors().count,total-1);assert.ok(get().objects[firstIndex].placed);
trayPointer('pointerdown',firstIndex);assert.equal(get().selected,mirrorTools[1].id);assert.equal(mirrors().count,total-2);
trayPointer('pointerup',firstIndex);assert.equal(mirrors().count,total-1);
assert.deepEqual({x:mirrors().x,y:mirrors().y},position);
pointer('pointerdown',staging.x,staging.y);trayPointer('pointermove',firstIndex);trayPointer('pointerup',firstIndex);step();
assert.equal(mirrors().count,total);assert.equal(get().objects[firstIndex].placed,false);
console.log('Grouped inventory count, Canvas badge, pickup, cancellation, placement and return: PASS');
set('level','0');

// At normal speed the bot wins as soon as stable optical acquisition ends,
// while its planned cursor retreat is still in the future.
set('bot',true);set('level',String(firstLegacy));set('speed',1);set('start');
let stableAt=null;
for(let i=0;i<165&&!get().finish;i++){
 step();const s=get();
 if(s.receivers.every(r=>r.eligible))stableAt??=s.elapsed;
 else stableAt=null;
}
assert.ok(stableAt!==null&&get().finish?.reason==='solved');
assert.ok(get().finish.time-stableAt>=.18&&get().finish.time-stableAt<=.36);
assert.equal(get().pointer.visible,false);
assert.ok(get().finish.time<g.LightChoreography.durationFor(firstLegacy)-1.3);
const settled=JSON.stringify(get().objects);step(40);assert.equal(JSON.stringify(get().objects),settled);
set('level','0');set('speed',4);set('start');let frames=0;while(!get().finish&&frames++<300)step();assert.ok(get().finish);
let presentation=get().presentation;
assert.equal(presentation.slots,false);assert.equal(presentation.landed,0);assert.ok(!presentation.launched.some(Boolean));
assert.match(window.LightGame.controls.find(c=>c.id==='stars').read(),/^5 \/ 5/);assert.equal(presentation.kind,'stars');assert.equal(presentation.boardVisible,false);
step();assert.ok(get().presentation.panelAlpha>0);assert.ok(!get().presentation.launched.some(Boolean));
labels.length=0;step(3);assert.ok(get().presentation.slots);
assert.ok(labels.includes('5 / 5'),'the classic star panel shows earned receivers');
assert.ok(labels.includes('SPECTRUM COMPLETE'),'the classic result heading is drawn');
step();assert.ok(get().presentation.launched.some(Boolean));assert.equal(get().presentation.landed,0);
step(11);assert.ok(get().presentation.landed>0);step(6);assert.equal(get().presentation.landed,5);assert.ok(get().presentation.done);
labels.length=0;step();noBranding();
assert.ok(!labels.some(label=>/AUTONOMOUS OPTICS|REPLAY WITH|ALIGN THE|Guide light|nm$|Confirming result/.test(label)));
console.log('Classic flying-star result animates and persists: PASS');

set('next');assert.equal(get().level,firstCampaign,'explicit next from a restored legacy scene enters the current puzzle collection');
set('level',String(firstCampaign));
set('bot',true);set('start');step(Math.ceil((get().openingRoute?.duration??g.LightChoreography.durationFor(firstCampaign))/.24)+7);assert.ok(get().complete);
// Stateful new campaign action sequences are covered by campaign.test.cjs.
const subset=process.env.LIGHT_SCENE_HARBOR ? legacyCampaign.slice(0,36) : [...Array.from({length:215},(_,i)=>i+1),...legacyCampaign.slice(0,36)];
for(const index of subset) {
  const level=g.LightLevels[index], duration=g.LightChoreography.durationFor(index);
  classicFixture();
  set('bot',true);set('level',String(index));set('start');step(Math.ceil(duration/.24)+6);
  assert.ok(get().complete,'Level '+(index+1)+' bot did not solve');assert.equal(get().hits,level.targets.length);assert.ok(get().elapsed<level.limit);
  const saved=reg.snapshot.save(), tools=JSON.stringify(get().objects), result=JSON.stringify(get().finish);
  step(261);assert.equal(JSON.stringify(get().finish),result);assert.equal(get().level,index);
  reg.scene.setHostedUI(true);reg.scene.setHostedUI(false);assert.equal(JSON.stringify(get().objects),tools);portrait();
  reg.snapshot.restore(saved);assert.ok(get().paused&&get().complete);assert.equal(get().level,index);
  reg.recording.prepareRestart();const prepared=JSON.stringify(get().objects);step(5);
  assert.equal(JSON.stringify(get().objects),prepared);assert.equal(get().elapsed,0);
  reg.recording.launch();finishAutomaticRecording();portrait();
  manualSolve(index);
  console.log('Level '+(index+1)+' portrait bot, manual, snapshot and recording: PASS');
}

classicFixture();set('bot',true);set('level',String(g.LightLevelOrder.at(-1)));set('start');step(Math.ceil((get().openingRoute?.duration??g.LightChoreography.durationFor(g.LightLevelOrder.at(-1)))/.24)+7);
assert.ok(get().complete);
assert.equal(window.LightGame.controls.find(control=>control.id==='next').disabled(),true);
set('next');assert.equal(get().level,g.LightLevelOrder.at(-1));
console.log('Last puzzle stops instead of entering a legacy storage slot: PASS');

set('bot',true);set('level','7');set('start');
const currentTop=reg.snapshot.save(), oldPose=g.LightChoreography.sample(5,7,true);
assert.equal(currentTop.objects.filter(p=>p.placed).length,3);
assert.equal(currentTop.botPlan,'current');
reg.snapshot.restore({...currentTop,botPlan:undefined,elapsed:5,objects:oldPose.tools});
assert.equal(reg.snapshot.save().botPlan,'legacy');
set('pause',false);step();
assert.equal(get().objects.filter(p=>p.placed).length,g.LightChoreography.sample(get().elapsed,7,true).tools.filter(p=>p.placed).length);
set('start');assert.equal(reg.snapshot.save().botPlan,'current');
const order=Array.from(g.LightLevelOrder);
set('level',String(order[20]));const lateSave=reg.snapshot.save();assert.equal(lateSave.level,order[20]);
reg.scene.setHostedUI(true);
const host=()=>Array.from(reg.scene.controls,c=>c.kind==='select'?{id:c.id,value:c.read(),options:c.options.slice(0,20)}:{id:c.id,kind:c.kind,value:c.read?.(),max:c.max});
assert.ok(!host().some(c=>c.id==='level'),'the host must not see a truncated level picker');
assert.ok(!host().some(c=>c.id==='chapter'||c.id==='lessonFocus'));assert.ok(host().find(c=>c.id==='shotIdea').value.length>0);
assert.equal(host().find(c=>c.id==='levelNumber').max,order.length);
assert.equal(window.LightGame.controls.find(c=>c.id==='levelNumber').label,`ด่านเริ่มต้น (1–270)`);
assert.equal(host().filter(c=>c.id==='currentLevel').length,1);
assert.equal(host().find(c=>c.id==='levelNumber').value,21);
assert.equal(window.LightGame.controls.find(c=>c.id==='levelNumber').input,'keypad');
assert.ok(!host().some(c=>c.id==='goToLevel'));
set('levelNumber',22);assert.equal(get().level,order[21],'one number command selects the level');
assert.equal(host().find(c=>c.id==='currentLevel').value,`ด่าน 22 / ${g.LightCampaignLength} — ${g.LightLevels[order[21]].name}`);
reg.snapshot.restore(lateSave);assert.equal(get().level,order[20]);assert.equal(host().find(c=>c.id==='levelNumber').value,21);
set('levelNumber',0);set('levelNumber',21.5);assert.equal(host().find(c=>c.id==='levelNumber').value,21);
assert.equal(host().find(c=>c.id==='currentLevel').value,`ด่าน 21 / ${g.LightCampaignLength} — ${g.LightLevels[order[20]].name}`);
set('levelNumber',order.length+1);assert.equal(host().find(c=>c.id==='levelNumber').value,21);
set('levelNumber',order.length);assert.equal(get().level,order.at(-1));
assert.equal(host().find(c=>c.id==='currentLevel').value,`ด่าน 270 / 270 — ${g.LightLevels[order.at(-1)].name}`);
reg.scene.setHostedUI(false);assert.equal(window.LightGame.controls.find(c=>c.id==='level').options.length,order.length);
assert.equal(window.LightGame.controls.find(c=>c.id==='currentLevel').read(),`ด่าน 270 / 270 — ${g.LightLevels[order.at(-1)].name}`);
console.log('Hosted level jump handles bridge limit and restores a stage above 20: PASS');
