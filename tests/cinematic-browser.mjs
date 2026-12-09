// Browser integration and screenshots for the v4 creator workflow.
// Run after `node build.mjs`. Requires Playwright plus an actual Chromium binary.
// LIGHT_CHROMIUM may point at an installed executable; a distro wrapper alone
// is not sufficient. This script deliberately fails when the engine is missing.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
let chromium;
try{({chromium}=require('playwright'));}
catch{({chromium}=require(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES||'','playwright')));}
const html=await fs.readFile(new URL('../index.html',import.meta.url));
const out=path.resolve(process.env.LIGHT_QA_OUTPUT||'.qa-cinematic-browser');
await fs.mkdir(out,{recursive:true});
const server=http.createServer((req,res)=>{
 if(req.url==='/favicon.ico'){res.writeHead(204);res.end();return;}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html);
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try{
 browser=await chromium.launch({headless:true,...(process.env.LIGHT_CHROMIUM?{executablePath:process.env.LIGHT_CHROMIUM}:{}),args:['--no-sandbox','--disable-dev-shm-usage']});
 const page=await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1});
 const errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
 await page.addInitScript(()=>{
  let frames=[],clock=0;
  window.requestAnimationFrame=callback=>(frames.push(callback),frames.length);
  window.__advance=(count=1)=>{for(let i=0;i<count;i++){const pending=frames;frames=[];clock+=60;for(const callback of pending)callback(clock);}};
 });
 await page.goto(`http://127.0.0.1:${server.address().port}/`,{waitUntil:'load'});
 await page.waitForFunction(()=>window.LightGame);
 assert.equal(await page.evaluate(()=>LightGame.registration.scene.controls.length),8,'creator panel starts compact');
 await page.evaluate(()=>{
  window.__set=(id,value)=>LightGame.controls.find(c=>c.id===id).apply(value);
  __set('audio',false);__set('advancedControls',true);__set('recordingMode','custom');__set('shotPreset','classic');
  __set('endCard',true);__set('finalHold',5);__set('stopwatch',true);__set('outroMode','full');
  __set('cinematic',false);__set('autoNext',false);__set('timer',false);__set('speed',1);__advance();
 });
 const entry=await page.evaluate(()=>({order:Array.from(LightLevelOrder),state:LightGame.getState(),controls:LightGame.registration.scene.controls.map(c=>c.id)}));
 assert.equal(entry.order.length,278);assert.equal(entry.state.level,entry.order[0]);
 assert.equal(entry.state.timerEnabled,false);assert.equal(entry.state.autoNext,false);
 for(const id of ['hint','hintText','lessonNumber','lessonFocus','chapter','area'])assert.ok(!entry.controls.includes(id));
 assert.equal(await page.locator('#ctrl-level option').count(),278);
 await page.locator('#game').screenshot({path:path.join(out,'001-opening.png')});
 // Check actual <select> contents, not only the catalog API. A dynamic filter
 // must update options in the real DOM and preserve an empty-result take.
 const pack=await page.locator('#ctrl-pack option').nth(1).getAttribute('value');
 await page.locator('#ctrl-pack').selectOption(pack);await page.evaluate(()=>__advance());
 const filtered=await page.evaluate(()=>({ids:LightPuzzleCatalog.filter(LightGame.getState().filters),options:Array.from(document.querySelector('#ctrl-level').options,o=>Number(o.value)),level:LightGame.getState().level}));
 assert.deepEqual(filtered.options,filtered.ids);assert.ok(filtered.ids.includes(filtered.level));
 await page.locator('#ctrl-clearFilters').click();await page.evaluate(()=>__advance());
 assert.equal(await page.locator('#ctrl-level option').count(),278);
 const numbers=process.env.LIGHT_QA_LEVEL==='all'?entry.order.map((_,i)=>i+1):(process.env.LIGHT_QA_LEVEL||'1,24,55,124,219,278').split(',').map(Number);
 const shots=[];
 for(const number of numbers){
  const id=entry.order[number-1];assert.ok(id!==undefined,'Valid puzzle number');
  const result=await page.evaluate(index=>{
   __set('level',String(index));__set('bot',true);__set('start');
   __advance(Math.ceil(((LightGame.getState().openingRoute?.duration??LightChoreography.durationFor(index))+1)/.06));
   return LightGame.getState();
  },id);
  assert.equal(result.finish?.reason,'solved',`Puzzle ${number} physically solves in Chromium`);
  assert.equal(result.presentation.kind,'stars');assert.equal(result.pointer.visible,false);
  await page.evaluate(()=>__advance(50));
  const ending=await page.evaluate(()=>LightGame.getState());
  assert.equal(ending.presentation.landed,ending.finish.stars);assert.equal(ending.presentation.done,true);
  await page.evaluate(()=>{__set('endCard',false);__advance();});
  assert.equal(await page.evaluate(()=>LightGame.getState().presentation.boardVisible),true);
  await page.evaluate(()=>{__set('endCard',true);__advance();});
  await page.locator('#game').screenshot({path:path.join(out,String(number).padStart(3,'0')+'-solved.png')});
  const saved=await page.evaluate(()=>LightGame.registration.snapshot.save());
  await page.evaluate(snapshot=>{__set('start');LightGame.registration.snapshot.restore(snapshot);},saved);
  assert.equal(await page.evaluate(()=>LightGame.getState().complete&&LightGame.getState().paused),true);
  await page.evaluate(()=>{LightGame.registration.recording.prepareRestart();});
  const prepared=await page.evaluate(()=>JSON.stringify({objects:LightGame.getState().objects,room:LightGame.getState().room,elapsed:LightGame.getState().elapsed}));
  await page.evaluate(()=>__advance(20));
  assert.equal(await page.evaluate(()=>JSON.stringify({objects:LightGame.getState().objects,room:LightGame.getState().room,elapsed:LightGame.getState().elapsed})),prepared);
  await page.evaluate(()=>{LightGame.registration.recording.launch();__advance(5);});
  assert.equal(await page.evaluate(()=>LightGame.getState().recordPrepared),false);
  shots.push({number,solveSeconds:result.finish.time});
 }
 for(const viewport of [{width:390,height:844},{width:320,height:568},{width:1024,height:768}]){
  await page.setViewportSize(viewport);
  const rect=await page.locator('#game').boundingBox();
  assert.ok(rect.width<=viewport.width&&rect.height<=viewport.height);
  assert.ok(Math.abs(rect.width/rect.height-9/16)<.001);
  assert.deepEqual(await page.evaluate(()=>LightGame.getState().canvas),[1080,1920]);
  if(viewport.width<960){
   await page.locator('#controls-toggle').click();
   assert.equal(await page.locator('#ui').evaluate(panel=>panel.inert),false);
   await page.locator('#controls-close').click();
   assert.equal(await page.locator('#ui').evaluate(panel=>panel.inert),true);
  }
  await page.screenshot({path:path.join(out,`layout-${viewport.width}x${viewport.height}.png`)});
 }
 await page.evaluate(()=>LightGame.registration.scene.setHostedUI(true));
 assert.equal(await page.locator('#ui').isVisible(),false);
 const hosted=await page.evaluate(()=>LightGame.registration.scene.controls.map(c=>({id:c.id,max:c.max,options:c.options?.length})));
 assert.equal(hosted.find(c=>c.id==='levelNumber').max,278);
 assert.ok(!hosted.some(c=>c.id==='level'));assert.ok(hosted.every(c=>!c.options||c.options<=20));
 assert.deepEqual(errors,[]);
 await fs.writeFile(path.join(out,'report.json'),JSON.stringify({engine:await browser.version(),shots,viewports:3,errors},null,2)+'\n');
 console.log(JSON.stringify({engine:await browser.version(),puzzles:shots.length,output:out}));
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
