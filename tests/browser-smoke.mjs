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
 await page.evaluate(()=>{window.__set=(id,value)=>LightGame.registration.scene.controls.find(control=>control.id===id).apply(value);__set('audio',false);__set('cinematic',false);__set('speed',4);});
 const count=await page.evaluate(()=>LightLevels.length);
 for(let level=0;level<count;level++){
  await page.evaluate(index=>{__set('level',String(index));__set('bot',true);__set('start');},level);
  const timings=await page.evaluate(()=>__advance(Math.ceil((LightLevels[LightGame.getState().level].limit+2)/.24)));
  const state=await page.evaluate(()=>LightGame.getState());
  assert.equal(state.complete,true,`Level ${level+1} bot did not solve: ${state.hits}/5`);
  assert.equal(state.hits,5);
  assert.equal(state.finish.reason,'solved');
  const finish=JSON.stringify(state.finish);
  await page.evaluate(()=>__advance(10));
  assert.equal(await page.evaluate(()=>JSON.stringify(LightGame.getState().finish)),finish);
  await page.evaluate(()=>{window.__saved=LightGame.registration.snapshot.save();__set('start');LightGame.registration.snapshot.restore(__saved);});
  assert.equal(await page.evaluate(()=>LightGame.getState().complete&&LightGame.getState().paused),true);
  // Freeze a genuine solved optical arrangement just before bot completion, without the end card.
  await page.evaluate(index=>{
   const snapshot=LightGame.registration.snapshot.save();
   Object.assign(snapshot,{level:index,objects:LightLevels[index].solution.map(p=>({...p})),bot:true,elapsed:LightChoreography.durationFor(index)-.1,finish:null,winTime:0,waiting:false,selected:null,format:'landscape',showCursor:false});
   LightGame.registration.snapshot.restore(snapshot);LightGame.registration.scene.setHostedUI(true);
  },level);
  await page.locator('#game').screenshot({path:path.join(out,`level-${level+1}-landscape.png`)});
  const stable=await page.evaluate(()=>JSON.stringify(LightGame.getState().objects));
  await page.evaluate(()=>{__set('format','portrait');__advance(1);});
  await page.locator('#game').screenshot({path:path.join(out,`level-${level+1}-portrait.png`)});
  assert.equal(await page.evaluate(()=>JSON.stringify(LightGame.getState().objects)),stable);
  assert.deepEqual(await page.evaluate(()=>LightGame.getState().canvas),[1080,1920]);
  await page.evaluate(()=>{__set('format','square');__advance(1);});
  assert.deepEqual(await page.evaluate(()=>LightGame.getState().canvas),[1080,1080]);
  await page.evaluate(()=>{__set('format','landscape');LightGame.registration.scene.setHostedUI(false);__set('bot',false);__set('start');__advance(1);});
  // Actual canvas pointer handlers + exported fine controls. A free staging point permits rotation
  // where the final pose is close to an obstacle and angle-zero pickup would not fit there.
  const manual=await page.evaluate(index=>{
   const canvas=document.querySelector('#game'),O=LightOptics,l=LightLevels[index],n=l.solution.length;
   function pointer(type,x,y){const r=canvas.getBoundingClientRect(),s=Math.min(canvas.width/O.W,canvas.height/O.H),px=(canvas.width-O.W*s)/2+x*s,py=(canvas.height-O.H*s)/2+y*s;canvas.dispatchEvent(new PointerEvent(type,{clientX:r.left+px*r.width/canvas.width,clientY:r.top+py*r.height/canvas.height,pointerId:1,bubbles:true}));}
   for(let i=0;i<n;i++){
    const p=l.solution[i],occupied=LightGame.getState().objects.filter(q=>q.placed),clear=q=>occupied.every(other=>O.dist(other,q)>=145);let stage={x:p.x,y:p.y};
    if(!O.toolFits({...p,a:0},l.walls)||!clear(stage)){
     stage=null;
     for(let y=170;y<=540&&!stage;y+=35)for(let x=115;x<=845&&!stage;x+=35)if(clear({x,y})&&O.toolFits({...p,x,y,a:0},l.walls)&&O.toolFits({...p,x,y},l.walls))stage={x,y};
    }
    if(!stage)return {error:'No manual staging point',tool:p.id};
    pointer('pointerdown',480+(i-(n-1)/2)*156,658);
    pointer('pointermove',stage.x,stage.y);pointer('pointerup',stage.x,stage.y);__advance(1);
    __set('toola',p.a*180/Math.PI);__advance(1);
    if(stage.x!==p.x||stage.y!==p.y){pointer('pointerdown',stage.x,stage.y);pointer('pointermove',p.x,p.y);pointer('pointerup',p.x,p.y);__advance(1);}
   }
   return LightGame.getState();
  },level);
  assert.equal(manual.complete,true,`Level ${level+1} manual placement: ${JSON.stringify(manual)}`);
  await page.evaluate(()=>{__set('bot',true);LightGame.registration.recording.prepareRestart();});
  const frozen=await page.evaluate(()=>JSON.stringify(LightGame.getState().objects));
  await page.evaluate(()=>__advance(8));
  assert.equal(await page.evaluate(()=>JSON.stringify(LightGame.getState().objects)),frozen);
  assert.equal(await page.evaluate(()=>LightGame.getState().recordPrepared),true);
  await page.evaluate(()=>{LightGame.registration.recording.launch();__advance(3);});
  assert.equal(await page.evaluate(()=>LightGame.getState().recordPrepared),false);
  assert.equal(await page.evaluate(()=>LightGame.getState().level),level);
  const ordered=timings.toSorted((a,b)=>a-b),total=timings.reduce((a,b)=>a+b,0);
  const report={level:level+1,bot:'pass',manual:'pass',snapshot:'pass',recording:'pass',formats:'pass',solveTime:state.finish.time,frames:timings.length,meanFrameMs:+(total/timings.length).toFixed(2),p95FrameMs:+ordered[Math.floor(ordered.length*.95)].toFixed(2),maxFrameMs:+ordered.at(-1).toFixed(2)};
  reports.push(report);console.log(JSON.stringify(report));
 }
 assert.deepEqual(errors,[],'Browser errors');
 await fs.writeFile(path.join(out,'report.json'),JSON.stringify({browser:await browser.version(),reports,errors},null,2));
 console.log(`PASS: ${count} levels; reports and screenshots: ${out}`);
} finally {await browser?.close();server.close();}
