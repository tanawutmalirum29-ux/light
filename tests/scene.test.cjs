const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const path=require('node:path');
const labels=[];const noop=()=>{};const ctx=new Proxy({globalAlpha:1,fillText(s){labels.push(String(s));}}, {get(t,k){if(k==='createLinearGradient'||k==='createRadialGradient')return ()=>({addColorStop:noop});return t[k]??noop;},set(t,k,v){t[k]=v;return true;}});
const ids={},classes=new Set();function elem(tag='div'){return {tagName:tag.toUpperCase(),children:[],append(...x){this.children.push(...x);for(const e of x)if(e.id)ids[e.id]=e;},listeners:{},addEventListener(k,f){this.listeners[k]=f;},setPointerCapture:noop,releasePointerCapture:noop,classList:{toggle(k,v){v?classes.add(k):classes.delete(k);}},style:{},getBoundingClientRect(){return {left:0,top:0,width:this.width,height:this.height}}};}
let canvas={...elem('canvas'),width:1280,height:720,getContext:()=>ctx},ui=elem(),body=elem('body'),raf=[],now=0,reg;
const document={querySelector(s){return s==='#game'?canvas:s==='#ui'?ui:ids[s.slice(1)]||null;},createElement:elem,body,activeElement:null};
const window={addEventListener:noop,SimVerse:{register(o){reg=o;}},};const g={window,document,innerWidth:1366,innerHeight:900,requestAnimationFrame:f=>raf.push(f),console};vm.createContext(g);for(const p of ['optics.js','light-renderer.js','receiver-feedback.js','levels.js','choreography.js','action-audio.js','game.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../src',p),'utf8'),g,{filename:p});
function set(k,v){reg.scene.controls.find(x=>x.id===k).apply(v);}function get(){return window.LightGame.getState();}function step(n){for(let i=0;i<n;i++){let q=raf.splice(0);now+=60;q.forEach(f=>f(now));}}
assert.equal(reg.canvas,canvas);assert.equal(g.LightLevels.length,6);assert.ok(reg.scene.controls.some(c=>c.id==='level'));assert.ok(!reg.scene.controls.some(c=>c.id==='autoNext'));set('speed',4);set('cinematic',false);set('start');step(250);assert.ok(get().complete&&get().hits===5);const final=JSON.stringify(get().finish);step(300);assert.equal(JSON.stringify(get().finish),final);assert.equal(get().level,0);set('start');step(250);assert.equal(JSON.stringify(get().finish),final);console.log('Replay and persistent result: PASS');
set('format','portrait');assert.equal(canvas.width,1080);assert.equal(canvas.height,1920);const before=JSON.stringify(get().objects);reg.scene.setHostedUI(true);assert.ok(classes.has('studio-hosted'));reg.scene.setHostedUI(false);assert.equal(JSON.stringify(get().objects),before);
set('cinematic',true);reg.recording.prepareRestart();const intro=get().intro;step(100);assert.equal(get().intro,intro);reg.recording.launch();step(300);assert.ok(get().complete);
const snap=reg.snapshot.save();set('start');reg.snapshot.restore(snap);assert.ok(get().complete&&get().paused);set('cinematic',false);set('bot',false);set('start');step(210);assert.equal(get().finish.reason,'timeout');assert.equal(get().finish.stars,0);console.log('Hosted, recording, snapshot and timeout: PASS');
set('format','landscape');set('start');step(1);function point(x,y){const scale=Math.min(canvas.width/960,canvas.height/700);return {clientX:(canvas.width-960*scale)/2+x*scale,clientY:(canvas.height-700*scale)/2+y*scale,pointerId:1,preventDefault:noop};}
for(let i=0;i<2;i++){const p=g.LightLevels[0].solution[i];canvas.listeners.pointerdown(point(402+i*156,658));canvas.listeners.pointermove(point(p.x,p.y));canvas.listeners.pointerup(point(p.x,p.y));step(1);assert.ok(get().objects[i].placed);set('toola',p.a*180/Math.PI);step(1);}step(2);assert.ok(get().complete);assert.equal(get().finish.stars,5);console.log('Manual solve: PASS');

set('bot',true);set('speed',4);set('cinematic',false);set('start');let n=0;while(!get().finish&&n++<300)step(1);assert.ok(get().finish);let p=get().presentation;assert.equal(p.slots,false);assert.equal(p.landed,0);assert.ok(!p.launched.some(Boolean));step(8);assert.equal(get().presentation.slots,false);assert.ok(!get().presentation.launched.some(Boolean));step(4);assert.ok(get().presentation.slots);assert.ok(!get().presentation.launched.some(Boolean));step(4);assert.ok(get().presentation.launched.some(Boolean));assert.equal(get().presentation.landed,0);step(35);assert.ok(get().presentation.landed>0);step(40);assert.equal(get().presentation.landed,5);assert.ok(get().presentation.done);
labels.length=0;set('format','portrait');step(1);assert.ok(!labels.some(s=>/AUTONOMOUS OPTICS|REPLAY WITH|ALIGN THE|Guide light|nm$|Confirming result/.test(s)));console.log('Panel first, delayed stars, incremental score, clean HUD: PASS');

set('next');assert.equal(get().level,1);assert.equal(get().objects.length,3);step(280);assert.ok(get().complete&&get().hits===5);assert.equal(get().level,1);const second=JSON.stringify(get().finish);step(250);assert.equal(JSON.stringify(get().finish),second);set('start');step(280);assert.equal(JSON.stringify(get().finish),second);const secondSnap=reg.snapshot.save();set('level','0');assert.equal(get().level,0);reg.snapshot.restore(secondSnap);assert.equal(get().level,1);assert.ok(get().complete&&get().paused);reg.recording.prepareRestart();assert.equal(get().level,1);reg.recording.launch();step(280);assert.ok(get().complete&&get().hits===5);set('bot',false);set('start');step(1);set('format','landscape');for(let i=0;i<3;i++){const p=g.LightLevels[1].solution[i];canvas.listeners.pointerdown(point(324+i*156,658));canvas.listeners.pointermove(point(p.x,p.y));canvas.listeners.pointerup(point(p.x,p.y));step(1);assert.ok(get().objects[i].placed);set('toola',p.a*180/Math.PI);step(1);}step(2);assert.ok(get().complete);assert.equal(get().finish.stars,5);console.log('Level 2 selection, next, replay, snapshot, recording, and manual solve: PASS');

for(let index=2;index<g.LightLevels.length;index++){
 const level=g.LightLevels[index],duration=g.LightChoreography.durationFor(index);
 set('bot',true);set('speed',4);set('level',String(index));
 step(Math.ceil(duration/.24)+6);
 assert.equal(get().complete,true,`Level ${index+1} bot solve`);
 assert.equal(get().hits,5);assert.ok(get().elapsed<level.limit);
 const saved=reg.snapshot.save(),positions=JSON.stringify(get().objects);
 for(const format of ['portrait','square','landscape']){set('format',format);assert.equal(JSON.stringify(get().objects),positions);}
 reg.scene.setHostedUI(true);reg.scene.setHostedUI(false);assert.equal(JSON.stringify(get().objects),positions);
 reg.snapshot.restore(saved);assert.ok(get().paused&&get().complete);assert.equal(get().level,index);
 reg.recording.prepareRestart();const frozen=JSON.stringify(get().objects);step(5);
 assert.equal(JSON.stringify(get().objects),frozen);assert.equal(get().elapsed,0);
 reg.recording.launch();step(Math.ceil(duration/.24)+6);assert.ok(get().complete);
 // Real pointer handlers with a free staging space when the final pose cannot fit at angle zero.
 set('bot',false);set('start');step(1);
 for(let i=0;i<level.solution.length;i++){
  const p=level.solution[i],O=g.LightOptics;let stage={x:p.x,y:p.y};
  if(!O.toolFits({...p,a:0},level.walls)){
   stage=null;
   for(let y=170;y<=535&&!stage;y+=25)for(let x=115;x<=845&&!stage;x+=25){
    if(get().objects.some(q=>q.placed&&O.dist(q,{x,y})<150))continue;
    if(O.toolFits({...p,x,y,a:0},level.walls)&&O.toolFits({...p,x,y},level.walls))stage={x,y};
   }
  }
  assert.ok(stage,`Level ${index+1}, tool ${p.id} staging`);
  const tray=480+(i-(level.solution.length-1)/2)*156;
  canvas.listeners.pointerdown(point(tray,658));canvas.listeners.pointermove(point(stage.x,stage.y));canvas.listeners.pointerup(point(stage.x,stage.y));step(1);
  assert.ok(get().objects[i].placed);set('toola',p.a*180/Math.PI);step(1);
  if(stage.x!==p.x||stage.y!==p.y){canvas.listeners.pointerdown(point(stage.x,stage.y));canvas.listeners.pointermove(point(p.x,p.y));canvas.listeners.pointerup(point(p.x,p.y));step(1);}
 }
 step(2);assert.ok(get().complete,`Level ${index+1} manual solve: ${get().hits}/5`);
 assert.equal(get().finish.stars,5);
 console.log(`Level ${index+1} bot, manual, snapshot, recording and formats: PASS`);
}
