const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const Feedback = require('../src/receiver-feedback.js');

const measurement = energy => ({energy, thresholds:{minEnergy:1.6}});

test('tiny illumination stays dark; weak contact gives a small separate pulse and never charges', () => {
  const receiver = Feedback.create(1);
  receiver.sync([measurement(.001)], [false]);
  assert.deepEqual(receiver.advance(.1), {contacts:[],locked:[],lost:[]});
  assert.equal(receiver.read()[0].status, 'dark');
  receiver.sync([measurement(.18)], [false]);
  assert.deepEqual(receiver.advance(.01).contacts, [0]);
  receiver.advance(.04);
  let state = receiver.read()[0];
  assert.equal(state.status, 'weak');
  assert.ok(state.contactPulse > 0);
  assert.equal(state.pulse, 0);
  assert.equal(state.progress, 0);
  assert.deepEqual(receiver.hits(), [false]);
  for(let i=0;i<30;i++) assert.deepEqual(receiver.advance(.02).locked, []);
  state = receiver.read()[0];
  assert.ok(state.glow > 0 && state.glow <= .25);
  assert.equal(state.progress, 0);
});

test('precision must persist for the acquisition interval and produces one success pulse', () => {
  const receiver = Feedback.create(1);
  receiver.sync([measurement(3)], [true]);
  receiver.advance(.29);
  assert.equal(receiver.read()[0].status, 'acquiring');
  assert.ok(receiver.read()[0].progress < 1);
  assert.deepEqual(receiver.hits(), [false]);
  assert.deepEqual(receiver.advance(.02).locked, [0]);
  receiver.advance(.02);
  assert.equal(receiver.read()[0].status, 'locked');
  assert.equal(receiver.read()[0].progress, 1);
  assert.ok(receiver.read()[0].pulse > 0);
  for(let i=0;i<40;i++) assert.deepEqual(receiver.advance(.02).locked, []);
  assert.deepEqual(receiver.hits(), [true]);
  assert.equal(receiver.read()[0].pulse, 0);
  assert.ok(receiver.read()[0].glow > .95, 'stable light remains after the bounce');
});

test('brief contact cannot accumulate into a lock; drop grace prevents repeated success feedback', () => {
  const receiver = Feedback.create(1);
  for(let i=0;i<5;i++) {
    receiver.sync([measurement(3)], [true]);
    receiver.advance(.18);
    assert.deepEqual(receiver.hits(), [false]);
    receiver.sync([measurement(.5)], [false]);
    receiver.advance(.01);
    assert.equal(receiver.read()[0].progress, 0);
  }
  receiver.sync([measurement(3)], [true]);
  assert.deepEqual(receiver.advance(.3).locked, [0]);
  for(let i=0;i<6;i++) {
    receiver.sync([measurement(.5)], [false]);
    assert.deepEqual(receiver.advance(.03).lost, []);
    assert.equal(receiver.read()[0].status, 'locked');
    assert.deepEqual(receiver.hits(), [false], 'invalid instantaneous geometry cannot score during display grace');
    receiver.sync([measurement(3)], [true]);
    assert.deepEqual(receiver.advance(.03).locked, []);
    assert.deepEqual(receiver.hits(), [true]);
  }
  receiver.sync([measurement(.5)], [false]);
  assert.deepEqual(receiver.advance(.11).lost, [0]);
  assert.equal(receiver.read()[0].status, 'weak');
  assert.equal(receiver.read()[0].progress, 0);
  receiver.sync([measurement(3)], [true]);
  assert.deepEqual(receiver.advance(.29).locked, []);
  assert.deepEqual(receiver.advance(.02).locked, [0]);
});

test('zero time freezes feedback; restored locks are coherent without replaying either pulse', () => {
  const receiver = Feedback.create(2);
  const measured = [measurement(3), measurement(.25)];
  receiver.sync(measured, [true,false]);
  receiver.advance(.31);
  receiver.advance(.04);
  const frozen = receiver.read();
  assert.deepEqual(receiver.advance(0), {contacts:[],locked:[],lost:[]});
  assert.deepEqual(receiver.read(), frozen);
  const saved = receiver.save();
  assert.ok(Feedback.validateSaved(saved, 2));
  const restored = Feedback.create(2);
  restored.restore(saved, measured, [true,false]);
  assert.deepEqual(restored.hits(), [true,false]);
  assert.equal(restored.read()[0].status, 'locked');
  assert.equal(restored.read()[0].glow, frozen[0].glow);
  for(const state of restored.read()) {
    assert.equal(state.pulse, 0);
    assert.equal(state.contactPulse, 0);
  }
  assert.deepEqual(restored.advance(.02), {contacts:[],locked:[],lost:[]});
  assert.equal(Feedback.validateSaved([{charge:NaN,locked:false,lossTime:0,glow:0}], 1), false);
  assert.throws(()=>restored.restore([], measured, [true,false]), /snapshot/);
});

// The integration harness uses actual optics, scene controls, snapshot validation,
// RAF updates and cue routing. Only drawing and audio output are stubbed.
function scene() {
  const noop = ()=>{};
  const ctx = new Proxy({globalAlpha:1,measureText:value=>({width:String(value).length*8})}, {
    get(target,key) {if(key==='createLinearGradient'||key==='createRadialGradient')return ()=>({addColorStop:noop});return target[key]??noop;},
    set(target,key,value) {target[key]=value;return true;}
  });
  const ids = {};
  function element(tag='div') {
    return {tagName:tag.toUpperCase(),children:[],style:{},listeners:{},
      append(...children){this.children.push(...children);for(const child of children)if(child.id)ids[child.id]=child;},
      addEventListener(name,handler){this.listeners[name]=handler;},
      setPointerCapture:noop,releasePointerCapture:noop,classList:{toggle:noop},
      getBoundingClientRect(){return {left:0,top:0,width:this.width,height:this.height};}};
  }
  const canvas = {...element('canvas'),width:1280,height:720,getContext:()=>ctx};
  const ui = element(),body = element('body'),cues=[];
  const document = {querySelector:selector=>selector==='#game'?canvas:selector==='#ui'?ui:ids[selector.slice(1)]||null,createElement:element,body,activeElement:null};
  const windowHandlers={};
  const window = {addEventListener:(name,handler)=>{windowHandlers[name]=handler;}};
  let pending=[],now=0;
  const context={window,document,innerWidth:1366,innerHeight:900,requestAnimationFrame:fn=>pending.push(fn),console};
  vm.createContext(context);
  for(const filename of ['optics.js','portrait-layout.js','light-renderer.js','room-controls.js','harbor-levels.js','campaign-curriculum.js','campaign-focus.js','campaign-systems.js','levels.js','cinematic-puzzles.js','puzzle-catalog.js','campaign-replay.js','cinematic-director.js','choreography.js','receiver-feedback.js','shot-profiles.js','visual-feedback.js','recording-director.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname,'../src',filename),'utf8'),context,{filename});
  }
  context.createLightAudio=()=>({setPaused:noop,setEnabled:noop,stopAll:noop,enable:noop,needsGesture:()=>false,status:()=> 'Test',getVolume:()=>.78,setVolume:noop,restartMusic:noop,musicPosition:()=>0,getMusicVolume:()=>.56,setMusicVolume:noop,play:(name,...args)=>cues.push({name,args})});
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/game.js'),'utf8'),context,{filename:'game.js'});
  const registration=window.LightGame.registration;
  const get=()=>window.LightGame.getState();
  const set=(id,value)=>window.LightGame.controls.find(control=>control.id===id).apply(value);
  function advance(seconds) {
    const frames=Math.ceil(seconds/.01-1e-9);
    for(let i=0;i<frames;i++) {const callbacks=pending;pending=[];now+=10;for(const callback of callbacks)callback(now);}
  }
  set('advancedControls',true);set('recordingMode','custom');set('shotPreset','classic');set('endCard',true);set('finalHold',5);set('stopwatch',true);set('outroMode','full');set('captions',false);set('reactiveScene',false);
  set('level','0');set('speed',1);set('cinematic',false);set('bot',false);set('start');advance(.01);
  function loadObjects(objects, selected='m') {
    set('start');
    const snapshot=registration.snapshot.save();
    Object.assign(snapshot,{objects:objects.map(object=>({...object})),bot:false,elapsed:1,finish:null,winTime:0,waiting:false,selected});
    registration.snapshot.restore(snapshot);
    cues.length=0;
  }
  function pointer(kind,x,y,extra={}) {
    const fit=context.LightPortrait.fit(canvas.width,canvas.height),point=context.LightPortrait.project({x,y},get().level);
    canvas.listeners[kind]({clientX:fit.x+point.x*fit.s,clientY:fit.y+point.y*fit.s,pointerId:1,preventDefault:noop,...extra});
  }
  const key=(value,extra={})=>windowHandlers.keydown({key:value,target:canvas,preventDefault:noop,...extra});
  const screenPoint=point=>context.LightPortrait.project(point,get().level);
  const setRawAngle=angle=>set('toola',context.LightOptics.angleDiff(0,angle+context.LightPortrait.angleFor(get().level))*180/Math.PI);
  return {context,canvas,registration,get controls(){return window.LightGame.controls;},get,set,advance,loadObjects,cues,pointer,key,screenPoint,setRawAngle};
}

let cachedCases;
function opticalCases() {
  if(cachedCases)return cachedCases;
  const O=require('../src/optics.js'),level=require('../src/levels.js')[0];
  const mirror=level.solution.find(p=>p.id==='m');
  const candidates=[];
  const offsets=[...Array.from({length:121},(_,step)=>(step-60)*.002),-.5,.5,-1,1];
  for(const offset of offsets) {
    const angle=mirror.a+offset;
    const objects=level.solution.map(p=>p.id==='m'?{...p,a:angle}:{...p});
    if(!objects.every(p=>O.toolFits(p,level.walls)))continue;
    const bundle=O.spectralBundle(level.source,objects,level.targets,level.walls,level.requiredTypes||level.solution.map(p=>p.type));
    candidates.push({angle,objects,bundle});
  }
  for(const qualifying of candidates.filter(c=>c.bundle.count>0&&c.bundle.count<5).sort((a,b)=>Math.abs(a.angle-mirror.a)-Math.abs(b.angle-mirror.a))) {
    for(let index=0;index<5;index++) {
      if(!qualifying.bundle.hits[index])continue;
      const weak=candidates.find(c=>!c.bundle.hits[index]&&c.bundle.receivers[index].energy>.05&&c.bundle.count<5);
      const dark=candidates.find(c=>c.bundle.receivers[index].energy<.001);
      if(weak&&dark)return cachedCases={level,index,qualifying,weak,dark};
    }
  }
  assert.fail('No physically traced weak/qualifying/dark receiver poses found near the level-1 solution');
}

test('actual scene distinguishes weak touch, stable lock and lost aim without repeated hit cues', () => {
  const h=scene(),cases=opticalCases(),receiver=()=>h.get().receivers[cases.index];
  const turn=pose=>h.setRawAngle(pose.angle);
  h.loadObjects(cases.dark.objects);h.set('pause',false);h.advance(.02);
  assert.equal(receiver().status,'dark');
  turn(cases.weak);h.advance(.05);
  assert.equal(receiver().status,'weak');
  assert.ok(receiver().contactPulse>0);
  assert.equal(receiver().progress,0);
  assert.equal(receiver().pulse,0);
  const weakGlow=receiver().glow;
  turn(cases.qualifying);h.advance(.18);
  assert.equal(receiver().status,'acquiring');
  assert.ok(receiver().progress>0&&receiver().progress<1);
  const frozen=JSON.stringify(h.get().receivers);
  h.set('pause',true);h.advance(.4);
  assert.equal(JSON.stringify(h.get().receivers),frozen,'pause freezes progress, pulses and glow');
  h.set('pause',false);h.advance(.15);
  assert.equal(receiver().status,'locked');
  assert.ok(receiver().pulse>0);
  const cueCount=()=>h.cues.filter(cue=>cue.name==='hit').length;
  const lockedCues=cueCount();assert.ok(lockedCues>0);
  h.advance(.7);
  assert.equal(receiver().status,'locked');
  assert.equal(receiver().pulse,0);
  assert.ok(receiver().glow>weakGlow+.3);
  assert.equal(cueCount(),lockedCues);
  for(let cycle=0;cycle<4;cycle++) {
    turn(cases.weak);h.advance(.03);
    assert.equal(receiver().status,'locked');
    assert.equal(receiver().qualifiesNow,false);
    turn(cases.qualifying);h.advance(.03);
  }
  assert.equal(cueCount(),lockedCues,'threshold chatter cannot replay success sounds');
  const saved=h.registration.snapshot.save();
  h.set('start');h.cues.length=0;h.registration.snapshot.restore(saved);
  assert.equal(receiver().status,'locked');
  assert.equal(receiver().pulse,0);
  assert.equal(receiver().contactPulse,0);
  h.set('pause',false);h.advance(.08);
  assert.equal(cueCount(),0,'restore must not replay past success cues');
  turn(cases.weak);h.advance(.12);
  assert.equal(receiver().status,'weak');
  assert.equal(receiver().progress,0);
  assert.equal(h.get().complete,false);
  h.registration.recording.prepareRestart();
  const prepared=JSON.stringify(h.get().receivers);h.advance(.5);
  assert.equal(JSON.stringify(h.get().receivers),prepared,'recording preparation freezes feedback');
});

test('an actual brief all-five alignment cannot finish the level; sustained precision can', () => {
  const h=scene(),cases=opticalCases();
  h.loadObjects(cases.level.solution);h.set('pause',false);h.advance(.12);
  assert.equal(h.get().complete,false);
  assert.equal(h.get().finish,null);
  assert.ok(h.get().receivers.some(receiver=>receiver.status==='acquiring'));
  h.setRawAngle(cases.dark.angle);h.advance(.15);
  assert.equal(h.get().complete,false);
  assert.equal(h.get().finish,null);
  h.setRawAngle(cases.level.solution.find(p=>p.id==='m').a);h.advance(.29);
  assert.equal(h.get().complete,false,'new contact must reacquire rather than reuse the old partial charge');
  h.advance(.03);
  assert.equal(h.get().complete,true);
  assert.equal(h.get().hits,5);
  assert.equal(h.get().finish.reason,'solved');
});

test('reset clears receiver feedback and partial snapshots retain only earned acquisition time', () => {
  const h=scene(),cases=opticalCases();
  h.loadObjects(cases.level.solution);h.set('pause',false);h.advance(.18);
  const partial=h.registration.snapshot.save(),before=JSON.stringify(h.get());
  assert.ok(h.get().receivers.every(q=>q.status==='acquiring'&&q.progress>.5&&q.progress<1));
  const invalid=JSON.parse(JSON.stringify(partial));invalid.receiverFeedback[0].charge=Infinity;
  assert.throws(()=>h.registration.snapshot.restore(invalid),/feedback/);
  assert.equal(JSON.stringify(h.get()),before,'rejected feedback snapshot does not mutate the scene');
  h.set('start');
  for(const receiver of h.get().receivers) {
    assert.equal(receiver.status,'dark');assert.equal(receiver.progress,0);
    assert.equal(receiver.glow,0);assert.equal(receiver.pulse,0);assert.equal(receiver.contactPulse,0);
  }
  assert.equal(h.get().hits,0);assert.equal(h.get().finish,null);
  h.cues.length=0;h.registration.snapshot.restore(partial);
  assert.ok(h.get().receivers.every(q=>q.status==='acquiring'&&q.progress>.5&&q.progress<1));
  assert.ok(h.get().receivers.every(q=>q.pulse===0&&q.contactPulse===0));
  const frozen=JSON.stringify(h.get().receivers);h.advance(.4);
  assert.equal(JSON.stringify(h.get().receivers),frozen);
  h.set('pause',false);h.advance(.13);
  assert.equal(h.get().complete,true);
  assert.equal(h.cues.filter(cue=>cue.name==='hit').length,5);
});

test('fine controls and keyboard preserve small angular and positional adjustments', () => {
  const h=scene(),cases=opticalCases(),mirror=()=>h.get().objects.find(p=>p.id==='m');
  h.loadObjects(cases.qualifying.objects);
  const controls=h.controls;
  assert.equal(controls.find(c=>c.id==='toola').step,.025);
  assert.equal(controls.find(c=>c.id==='toolx').step,.1);
  assert.equal(controls.find(c=>c.id==='tooly').step,.1);
  let before=mirror();h.set('rotateRight');
  assert.ok(Math.abs(mirror().a-before.a-.05*Math.PI/180)<1e-9);
  before=mirror();h.key('q');
  assert.ok(Math.abs(mirror().a-before.a+.05*Math.PI/180)<1e-9);
  before=mirror();h.key('e',{shiftKey:true});
  assert.ok(Math.abs(mirror().a-before.a-.5*Math.PI/180)<1e-9);
  let screenBefore=h.screenPoint(mirror());h.key('ArrowRight');
  let screenAfter=h.screenPoint(mirror());
  assert.ok(Math.abs(screenAfter.x-screenBefore.x-.1)<1e-9);
  assert.ok(Math.abs(screenAfter.y-screenBefore.y)<1e-9);
  screenBefore=h.screenPoint(mirror());h.key('ArrowUp',{shiftKey:true});
  screenAfter=h.screenPoint(mirror());
  assert.ok(Math.abs(screenAfter.y-screenBefore.y+1)<1e-9);
  assert.ok(Math.abs(screenAfter.x-screenBefore.x)<1e-9);
  before=mirror();h.key('e',{target:{tagName:'INPUT'}});
  assert.deepEqual(mirror(),before,'typing in fine numeric fields does not rotate the scene');
  h.set('toola',123.025);h.advance(.01);
  assert.ok(Math.abs(controls.find(c=>c.id==='toola').read()-123.025)<1e-9,'legacy fine adjustment retains its three-decimal angular step without rebuilding old creator controls');
});

test('rotation drag is relative to the pickup angle, continuous across the wrap, and supports Shift precision', () => {
  const h=scene(),cases=opticalCases();h.loadObjects(cases.qualifying.objects);
  const mirror=()=>h.get().objects.find(p=>p.id==='m');
  const pointAt=(p,a)=>({x:p.x+83*Math.cos(a),y:p.y+83*Math.sin(a)});
  const start=mirror(),grab=pointAt(start,start.a+.09);
  h.pointer('pointerdown',grab.x,grab.y);
  h.pointer('pointermove',grab.x,grab.y);
  assert.ok(Math.abs(mirror().a-start.a)<1e-9,'grabbing off-center in the handle cannot jump the mirror');
  const moved=pointAt(start,start.a+.13);h.pointer('pointermove',moved.x,moved.y);
  assert.ok(Math.abs(mirror().a-start.a-.04)<1e-9);
  h.pointer('pointerup',moved.x,moved.y);
  h.setRawAngle(start.a);
  h.pointer('pointerdown',grab.x,grab.y,{shiftKey:true});h.pointer('pointermove',moved.x,moved.y,{shiftKey:true});
  const fineDelta=h.context.LightOptics.angleDiff(start.a,mirror().a);
  assert.ok(fineDelta>0&&fineDelta<.02,'Shift movement is smaller while preserving direction');
  h.pointer('pointerup',moved.x,moved.y);
  h.setRawAngle(Math.PI-.01);
  const wrapped=mirror(),left=pointAt(wrapped,Math.PI-.01),right=pointAt(wrapped,-Math.PI+.01);
  h.pointer('pointerdown',left.x,left.y);h.pointer('pointermove',right.x,right.y);h.pointer('pointerup',right.x,right.y);
  assert.ok(Math.abs(mirror().a-wrapped.a-.02)<1e-9,'crossing ±π changes by two hundredths, not a full revolution');
});
