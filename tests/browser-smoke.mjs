// Real Chromium / Canvas verification. Run after `node build.mjs`.
// Requires Playwright and Chromium; CODEX_PRIMARY_RUNTIME_NODE_MODULES is optional.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const here=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(here,'..');
const require=createRequire(import.meta.url);
let chromium;
try { ({chromium}=require('playwright')); }
catch { ({chromium}=require(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES||'', 'playwright'))); }
const out=path.resolve(process.env.LIGHT_QA_OUTPUT||path.join(root,'.qa-browser'));
await fs.mkdir(out,{recursive:true});
const html=await fs.readFile(path.join(root,'index.html'));
const server=http.createServer((req,res)=>{if(req.url==='/favicon.ico'){res.writeHead(204);res.end();return;}res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html);});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const errors=[],reports=[];
let browser;
try {
 browser=await chromium.launch({headless:true,...(process.env.LIGHT_CHROMIUM?{executablePath:process.env.LIGHT_CHROMIUM}:{}),args:['--no-sandbox','--disable-dev-shm-usage']});
 const page=await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1});
 page.on('pageerror',error=>errors.push(error.message));
 page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
 await page.addInitScript(()=>{
  let frames=[],clock=0;
  window.requestAnimationFrame=callback=>(frames.push(callback),frames.length);
  window.__advance=(count=1,milliseconds=60)=>{
   const samples=[];
   for(let i=0;i<count;i++){
    const pending=frames;frames=[];clock+=milliseconds;
    const started=performance.now();for(const callback of pending)callback(clock);
    samples.push(performance.now()-started);
   }
   return samples;
  };
 });
 await page.goto(`http://127.0.0.1:${server.address().port}/`,{waitUntil:'load'});
 await page.waitForFunction(()=>window.LightGame);
 await page.evaluate(()=>{window.__set=(id,value)=>LightGame.controls.find(control=>control.id===id).apply(value);__set('audio',false);__set('advancedControls',true);__set('recordingMode','custom');__set('shotPreset','classic');__set('endCard',true);__set('finalHold',5);__set('stopwatch',true);__set('outroMode','full');__set('cinematic',false);__set('timer',false);__set('autoNext',false);__set('speed',4);__advance();});
 const order=await page.evaluate(()=>Array.from(LightLevelOrder));
 const entry=await page.evaluate(()=>({id:LightGame.getState().level,first:document.querySelector('#ctrl-level').options[0].value}));
 assert.deepEqual(entry,{id:order[0],first:String(order[0])});
 const only=process.env.LIGHT_QA_LEVEL,range=process.env.LIGHT_QA_RANGE?.match(/^(\d+)-(\d+)$/);
 assert.ok(!process.env.LIGHT_QA_RANGE||range,'LIGHT_QA_RANGE must be start-end');
 const selected=only?order.filter((_,i)=>String(i+1)===only):range?order.slice(Number(range[1])-1,Number(range[2])):order;
 assert.ok(selected.length,'Select at least one displayed level');
 if(selected.includes(order[0])){
  const early=await page.evaluate(first=>{
   __set('level',String(first));__set('bot',true);__set('speed',1);__set('start');
   let stableAt=null;
   for(let i=0;i<Math.ceil(((LightGame.getState().openingRoute?.duration??LightChoreography.durationFor(first))+2)/.06)&&!LightGame.getState().finish;i++){
    __advance();const state=LightGame.getState();
    if(state.receivers.every(r=>r.eligible))stableAt??=state.elapsed;
    else stableAt=null;
   }
   const state=LightGame.getState(), total=state.openingRoute?.duration??LightChoreography.durationFor(first);
   __advance();
   return {stableAt,finish:state.finish,pointerVisible:state.pointer.visible,total,
    panel:LightGame.getState().presentation?.panelAlpha,stars:LightGame.getState().presentation?.launched.some(Boolean),
    kind:state.presentation?.kind,title:document.querySelector('#ctrl-currentLevel').value,idea:document.querySelector('#ctrl-shotIdea').value};
  },order[0]);
  assert.ok(early.stableAt!==null&&early.finish?.reason==='solved');
  assert.ok(early.finish.time-early.stableAt>=.18&&early.finish.time-early.stableAt<=.36);
  assert.ok(early.finish.time<=early.total&&!early.pointerVisible);
  assert.ok(early.panel>0&&!early.stars);
  assert.equal(early.kind,'stars');assert.match(early.title,/ด่าน 1 \/ 263/);assert.ok(early.idea.length>0);
  assert.equal(await page.locator('#ctrl-lessonFocus').count(),0);assert.equal(await page.locator('#ctrl-hint').count(),0);
  await page.evaluate(()=>{__advance(4);});
  await page.locator('#game').screenshot({path:path.join(out,'first-result-portrait.png')});
  await page.evaluate(()=>__set('speed',4));
  console.log('Immediate classic star result after optical lock; no instructional controls.');
 }
 for(const level of selected){
  const number=order.indexOf(level)+1;
  await page.evaluate(index=>{__set('level',String(index));__set('bot',true);__set('start');},level);
  const timings=await page.evaluate(()=>{
   const id=LightGame.getState().level;
   return __advance(Math.ceil(((LightGame.getState().openingRoute?.duration??LightChoreography.durationFor(id))+1.25)/.24));
  });
  const state=await page.evaluate(()=>LightGame.getState());
  assert.equal(state.complete,true,`Level ${number} bot did not solve: ${state.hits}/${state.receivers.length}`);
  assert.equal(state.hits,state.receivers.length);
  assert.equal(state.finish.reason,'solved');
  const finish=JSON.stringify(state.finish);
  await page.evaluate(()=>__advance(10));
  assert.equal(await page.evaluate(()=>JSON.stringify(LightGame.getState().finish)),finish);
  if(number===200){
   const next=await page.evaluate(()=>{
    const save=LightGame.registration.snapshot.save();__set('next');const after=LightGame.getState().level;
    LightGame.registration.snapshot.restore(save);return after;
   });
   assert.equal(next,order[200],'Lighthouse Island follows level 200 in normal play');
  }
  if(number===1){
   const next=await page.evaluate(()=>{const save=LightGame.registration.snapshot.save();__set('next');const after=LightGame.getState().level;LightGame.registration.snapshot.restore(save);return after;});
   assert.equal(next,order[1]);
  }
  await page.evaluate(()=>{window.__saved=LightGame.registration.snapshot.save();__set('start');LightGame.registration.snapshot.restore(__saved);});
  assert.equal(await page.evaluate(()=>LightGame.getState().complete&&LightGame.getState().paused),true);
  // Freeze a genuine solved optical arrangement just before bot completion, without the end card.
  await page.evaluate(index=>{
   const snapshot=LightGame.registration.snapshot.save();
   Object.assign(snapshot,{level:index,objects:LightLevels[index].solution.map(p=>({...p})),bot:true,elapsed:(LightGame.getState().openingRoute?.duration??LightChoreography.durationFor(index))-.1,finish:null,winTime:0,waiting:false,selected:null,format:'portrait',showCursor:false});
   LightGame.registration.snapshot.restore(snapshot);LightGame.registration.scene.setHostedUI(true);
  },level);
  await page.locator('#game').screenshot({path:path.join(out,'level-'+number+'-portrait.png')});
  const stable=await page.evaluate(()=>JSON.stringify(LightGame.getState().objects));
  assert.deepEqual(await page.evaluate(()=>LightGame.getState().canvas),[1080,1920]);
  for(const legacyFormat of ['landscape','square','fullhd']){
   await page.evaluate(format=>{const snapshot=LightGame.registration.snapshot.save();snapshot.format=format;LightGame.registration.snapshot.restore(snapshot);__advance(1);},legacyFormat);
   assert.equal(await page.evaluate(()=>JSON.stringify(LightGame.getState().objects)),stable);
   assert.deepEqual(await page.evaluate(()=>LightGame.getState().canvas),[1080,1920]);
  }
  await page.setViewportSize({width:number===263?320:390,height:844});
  assert.deepEqual(await page.evaluate(()=>LightGame.getState().canvas),[1080,1920]);
  await page.evaluate(()=>{LightGame.registration.scene.setHostedUI(false);__set('bot',false);__set('start');__advance(1);});
  const visibleSize=await page.locator('#game').boundingBox();
  assert.ok(visibleSize.width<=(number===263?320:390)&&visibleSize.height<=844);
  assert.ok(Math.abs(visibleSize.width/visibleSize.height-9/16)<.001,'CSS preview keeps the recording aspect ratio');
  await page.locator('#controls-toggle').click();
  assert.equal(await page.locator('#ui').evaluate(panel=>panel.inert),false);
  await page.locator('#controls-close').click();
  assert.equal(await page.locator('#ui').evaluate(panel=>panel.inert),true);
  // Actual canvas pointer handlers + exported fine controls. A free staging point permits rotation
  // where the final pose is close to an obstacle and angle-zero pickup would not fit there.
  const manual=await page.evaluate(index=>{
   const canvas=document.querySelector('#game'),O=LightOptics,P=LightPortrait,l=LightLevels[index],n=l.solution.length;
   function screenPointer(type,p){const r=canvas.getBoundingClientRect(),fit=P.fit(canvas.width,canvas.height),px=fit.x+p.x*fit.s,py=fit.y+p.y*fit.s;canvas.dispatchEvent(new PointerEvent(type,{clientX:r.left+px*r.width/canvas.width,clientY:r.top+py*r.height/canvas.height,pointerId:1,bubbles:true}));}
   const pointer=(type,x,y)=>screenPointer(type,P.project({x,y},index));
   if(l.actions){
    const R=LightRoomControls,state=()=>LightGame.getState();
    for(const action of l.actions){
     if(state().complete)break;
     if(action.kind==='wait'){__advance(Math.max(2,Math.ceil((action.duration||.5)/.24)));continue;}
     if(action.kind==='control'){
      const ci=l.controls.findIndex(c=>c.id===action.id),c=l.controls[ci];
      if(!R.isInteractive(c))return {error:'Reference attempted to set a passive sensor',control:action.id};
      if(c.stops){
       const a=R.center(c,state().room[ci]),b=R.center(c,action.value);
       pointer('pointerdown',a.x,a.y);
       const from=state().room[ci];
       for(let k=1;k<=20;k++){const q=R.center(c,from+(action.value-from)*k/20);pointer('pointermove',q.x,q.y);}
       pointer('pointerup',b.x,b.y);__advance(1);
      }else{
       let guard=R.count(c);
       while(state().room[ci]!==action.value&&guard-->0){const p=R.anchor(c,state().room[ci],l);pointer('pointerdown',p.x,p.y);pointer('pointerup',p.x,p.y);__advance(1);}
      }
      if(state().room[ci]!==action.value)return {error:'Manual control did not reach its requested position',control:action.id};
      continue;
     }
     const i=l.solution.findIndex(p=>p.id===action.id),goal={...l.solution[i],...action},before=state().objects[i];
     if(before.placed){pointer('pointerdown',before.x,before.y);pointer('pointerup',before.x,before.y);}
     if(action.placed===false){__set('returnTool');__advance(1);continue;}
     if(!before.placed){
      screenPointer('pointerdown',P.toolTrayPos(i,state().objects));
      const held=state().objects[i],walls=R.placementWalls(l,state().room),clear=q=>state().objects.filter(o=>o.placed).every(o=>O.dist(o,q)>=100);
      let stage=null;
      for(let y=170;y<=535&&!stage;y+=20)for(let x=115;x<=845&&!stage;x+=20){
       const q={x,y};if(clear(q)&&O.toolFits({...goal,...q,a:held.a},walls)&&O.toolFits({...goal,...q},walls))stage=q;
      }
      if(!stage)return {error:'No free manual staging point',tool:goal.id};
      pointer('pointermove',stage.x,stage.y);pointer('pointerup',stage.x,stage.y);__advance(1);
      __set('toola',O.angleDiff(0,goal.a+P.angleFor(index))*180/Math.PI);__advance(1);
      pointer('pointerdown',stage.x,stage.y);pointer('pointermove',goal.x,goal.y);pointer('pointerup',goal.x,goal.y);__advance(1);
     }else{
      if(before.x!==goal.x||before.y!==goal.y){pointer('pointerdown',before.x,before.y);pointer('pointermove',goal.x,goal.y);pointer('pointerup',goal.x,goal.y);__advance(1);}
      __set('toola',O.angleDiff(0,goal.a+P.angleFor(index))*180/Math.PI);__advance(1);
     }
     const after=state().objects[i];
     if(!after.placed||Math.hypot(after.x-goal.x,after.y-goal.y)>.01||Math.abs(O.angleDiff(after.a,goal.a))>.001)return {error:'Manual optic action did not reach the reference pose',tool:goal.id,after,goal};
    }
    __advance(2);return state();
   }
   for(const c of l.controls||[]){
    if(c.kind==='gate'){
     pointer('pointerdown',c.anchor.x,c.anchor.y);pointer('pointerup',c.anchor.x,c.anchor.y);
    }else{
     const a=c.stops[c.initial],b=c.stops[c.answer];
     pointer('pointerdown',a.x,a.y);pointer('pointermove',b.x,b.y);pointer('pointerup',b.x,b.y);
    }
    __advance(1);
   }
   const activeWalls=LightGame.getState().walls;

   for(let i=0;i<n;i++){
    const p=l.solution[i],seed=l.starts?.[p.id];
    if(seed?.placed){
      if(seed.x!==p.x||seed.y!==p.y){
       pointer('pointerdown',seed.x,seed.y);pointer('pointermove',p.x,p.y);pointer('pointerup',p.x,p.y);__advance(1);
      }
      if(seed.a!==p.a){
       pointer('pointerdown',p.x,p.y);pointer('pointerup',p.x,p.y);
       const handle=a=>({x:p.x+83*Math.cos(a),y:p.y+83*Math.sin(a)});
       const start=handle(seed.a),end=handle(p.a);
       pointer('pointerdown',start.x,start.y);pointer('pointermove',end.x,end.y);pointer('pointerup',end.x,end.y);__advance(1);
      }
      continue;
    }
    screenPointer('pointerdown',P.toolTrayPos(i,l.solution));
    const initial=LightGame.getState().objects[i],occupied=LightGame.getState().objects.filter(q=>q.placed),clear=q=>occupied.every(other=>O.dist(other,q)>=145);let stage={x:p.x,y:p.y};
    if(!O.toolFits({...p,a:initial.a},activeWalls)||!clear(stage)){
     stage=null;
     for(let y=170;y<=535&&!stage;y+=25)for(let x=115;x<=845&&!stage;x+=25)if(clear({x,y})&&O.toolFits({...p,x,y,a:initial.a},activeWalls)&&O.toolFits({...p,x,y},activeWalls))stage={x,y};
    }
    if(!stage)return {error:'No manual staging point',tool:p.id};
    pointer('pointermove',stage.x,stage.y);pointer('pointerup',stage.x,stage.y);__advance(1);
    __set('toola',O.angleDiff(0,p.a+P.angleFor(index))*180/Math.PI);__advance(1);
    if(stage.x!==p.x||stage.y!==p.y){pointer('pointerdown',stage.x,stage.y);pointer('pointermove',p.x,p.y);pointer('pointerup',p.x,p.y);__advance(1);}
   }
   __advance(2);
   return LightGame.getState();
  },level);
  assert.equal(manual.complete,true,`Level ${number} manual placement: ${JSON.stringify(manual)}`);
  for(const q of manual.receivers.filter(r=>r.mixedCore)){
   assert.ok(q.eligible&&q.mixedCore.every(p=>p>0),'mixed detector receives both real component spectra');
  }

  if(number===263){
   assert.ok(manual.portrait.inventory.some(g=>g.type==='redDichroic'));
   assert.ok(manual.portrait.inventory.some(g=>g.type==='mirror'));
   assert.equal(manual.phase,'Campaign complete');
   await page.evaluate(()=>__set('next'));
   assert.equal(await page.evaluate(()=>LightGame.getState().level),level);
   const next=await page.locator('#ctrl-next').isDisabled();
   assert.ok(next,'level 263 is the last campaign stage');
   await page.evaluate(()=>__advance(40));
   await page.locator('#game').screenshot({path:path.join(out,'finale-result-320px.png')});
  }
  await page.evaluate(()=>{__set('bot',true);LightGame.registration.recording.prepareRestart();});
  const frozen=await page.evaluate(()=>JSON.stringify(LightGame.getState().objects));
  await page.evaluate(()=>__advance(8));
  assert.equal(await page.evaluate(()=>JSON.stringify(LightGame.getState().objects)),frozen);
  assert.equal(await page.evaluate(()=>LightGame.getState().recordPrepared),true);
  await page.evaluate(()=>{LightGame.registration.recording.launch();__advance(3);});
  assert.equal(await page.evaluate(()=>LightGame.getState().recordPrepared),false);
  assert.equal(await page.evaluate(()=>LightGame.getState().level),level);
  await page.setViewportSize({width:1440,height:1000});
  const ordered=timings.toSorted((a,b)=>a-b),total=timings.reduce((a,b)=>a+b,0);
  const report={level:number,bot:'pass',manual:'pass',snapshot:'pass',recording:'pass',portrait:'pass',solveTime:state.finish.time,frames:timings.length,meanFrameMs:+(total/timings.length).toFixed(2),p95FrameMs:+ordered[Math.floor(ordered.length*.95)].toFixed(2),maxFrameMs:+ordered.at(-1).toFixed(2)};
  reports.push(report);console.log(JSON.stringify(report));
 }
 assert.deepEqual(errors,[],'Browser errors');
 await fs.writeFile(path.join(out,'report.json'),JSON.stringify({browser:await browser.version(),reports,errors},null,2));
 console.log(`PASS: ${selected.length} levels; reports and screenshots: ${out}`);
} finally {await browser?.close();server.close();}
