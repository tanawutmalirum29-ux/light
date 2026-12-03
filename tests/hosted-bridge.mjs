// Test the actual SDK frame bridge from a current SimVerse checkout (not a copy).
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import {createRequire} from 'node:module';

const require=createRequire(import.meta.url),{chromium}=require('playwright');
const bridgePath=process.env.LIGHT_FRAME_BRIDGE;
assert.ok(bridgePath,'LIGHT_FRAME_BRIDGE must point to SimVerse src/runtime/frame-bridge.js');
const bridge=await fs.readFile(bridgePath,'utf8');
const game=await fs.readFile(new URL('../index.html',import.meta.url),'utf8');
const parentHtml=`<!doctype html><script>
const messages=[];const frame=()=>document.querySelector('iframe');
addEventListener('message',e=>{if(e.source===frame()?.contentWindow&&e.origin===location.origin&&e.data?.session==='light-qa')messages.push(e.data)});
function send(type,data={}){frame().contentWindow.postMessage({source:'simverse-studio',session:'light-qa',type,...data},location.origin)}
</script><iframe src="/game"></iframe>`;
const server=http.createServer((req,res)=>{
 if(req.url==='/boot.js'){res.setHeader('Content-Type','application/javascript');return res.end(bridge+"\nboot({session:'light-qa',parentOrigin:location.origin});");}
 res.setHeader('Content-Type','text/html; charset=utf-8');
 res.end(req.url==='/game'?game.replace('<head>','<head><script src="/boot.js"></script>'):parentHtml);
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try{
 browser=await chromium.launch({headless:true,executablePath:process.env.LIGHT_CHROMIUM||undefined,args:['--no-sandbox']});
 const page=await browser.newPage();
 await page.goto('http://127.0.0.1:'+server.address().port);
 await page.waitForFunction(()=>messages.some(x=>x.type==='scene'&&x.hostAvailable));
 const order=await page.frameLocator('iframe').locator('body').evaluate(()=>Array.from(LightLevelOrder));
 assert.ok(order.length>=22);
 await page.evaluate(()=>send('host-ui',{enabled:true}));
 await page.waitForFunction(()=>messages.some(x=>x.type==='scene'&&x.hostedUI));
 const latest=()=>page.evaluate(()=>messages.filter(x=>x.type==='scene'&&x.hostedUI).at(-1).controls);
 let cs=await latest();assert.ok(!cs.some(x=>x.id==='level'));
 assert.equal(cs.find(x=>x.id==='levelNumber').max,order.length);
 assert.equal(cs.find(x=>x.id==='levelNumber').label,`Level number (1–${order.length})`);
 assert.equal(cs.filter(x=>x.id==='currentLevel').length,1);
 assert.ok(cs.find(c=>c.id==='currentLevel').value.startsWith(`Level 1 / ${order.length} — `));
 assert.match(cs.find(c=>c.id==='chapter').value,/Flat mirrors/);
 assert.match(cs.find(c=>c.id==='lessonFocus').value,/Turn the mirror/);
 const command=async (type,payload,result)=>{
  await page.evaluate(({type,payload})=>send(type,payload),{type,payload});
  await page.waitForFunction(id=>messages.some(x=>x.requestId===id),payload.requestId);
  const reply=await page.evaluate(id=>messages.find(x=>x.requestId===id),payload.requestId);
  assert.equal(reply.type,result);assert.equal(reply.ok,true,reply.message);return reply;
 };
 const jump=async n=>{
  await command('scene-command',{requestId:'number'+n,id:'levelNumber',value:n},'scene-result');
  await command('scene-command',{requestId:'go'+n,id:'goToLevel',value:null},'scene-result');
  const cs=await latest();assert.ok(cs.find(c=>c.id==='currentLevel').value.startsWith(`Level ${n} / ${order.length} — `));
 };
 const snap=async (action,requestId,json)=>command('snapshot-command',{schema:'light-spectrum.v2',action,requestId,json},'snapshot-result');
 await jump(16);
 assert.match((await latest()).find(c=>c.id==='chapter').value,/Flat mirrors/);
 await jump(17);
 assert.match((await latest()).find(c=>c.id==='chapter').value,/Prisms/);
 await jump(21);
 const saved=await snap('save','save21');assert.equal(JSON.parse(saved.json).level,order[20]);
 await jump(22);
 assert.equal(JSON.parse((await snap('save','save22')).json).level,order[21]);
 await jump(40);
 assert.match((await latest()).find(c=>c.id==='chapter').value,/Prisms/);
 await jump(41);
 assert.match((await latest()).find(c=>c.id==='chapter').value,/Concave mirrors/);
 await jump(64);
 assert.match((await latest()).find(c=>c.id==='chapter').value,/Concave mirrors/);
 await jump(65);
 assert.match((await latest()).find(c=>c.id==='chapter').value,/Convex mirrors/);
 await jump(83);
 assert.match((await latest()).find(c=>c.id==='chapter').value,/Convex mirrors/);
 assert.match((await latest()).find(c=>c.id==='lessonFocus').value,/without a convex mirror/);
 await jump(88);
 assert.match((await latest()).find(c=>c.id==='chapter').value,/Convex mirrors/);
 await jump(89);
 assert.match((await latest()).find(c=>c.id==='chapter').value,/Convex lenses/);
 await jump(107);
 assert.match((await latest()).find(c=>c.id==='lessonFocus').value,/without a lens/);
 await jump(112);
 assert.match((await latest()).find(c=>c.id==='chapter').value,/Convex lenses/);
 await jump(113);
 assert.match((await latest()).find(c=>c.id==='chapter').value,/Concave lenses/);
 await jump(131);
 assert.match((await latest()).find(c=>c.id==='lessonFocus').value,/without a concave lens/);
 await jump(136);
 assert.match((await latest()).find(c=>c.id==='chapter').value,/Concave lenses/);
 assert.match((await latest()).find(c=>c.id==='lessonFocus').value,/all six optic types/);
 await jump(137);
 assert.match((await latest()).find(c=>c.id==='chapter').value,/Beam splitting/);
 await jump(155);
 assert.match((await latest()).find(c=>c.id==='lessonFocus').value,/without a splitter/);
 await jump(160);
 assert.match((await latest()).find(c=>c.id==='lessonFocus').value,/seven optic types/);
 await jump(161);
 assert.match((await latest()).find(c=>c.id==='chapter').value,/Color-selective mirrors/);
 await jump(179);
 assert.match((await latest()).find(c=>c.id==='detectorWavelengths').value,/650 nm \+ 530 nm/);
 await jump(184);
 assert.match((await latest()).find(c=>c.id==='lessonFocus').value,/all eight optic types/);
 await jump(185);
 assert.match((await latest()).find(c=>c.id==='chapter').value,/Mixed routes/);
 await jump(order.length);
 await snap('restore','restore21',saved.json);
 cs=await latest();assert.equal(cs.find(c=>c.id==='levelNumber').value,21);
 assert.ok(cs.find(c=>c.id==='currentLevel').value.startsWith(`Level 21 / ${order.length} — `));
 console.log('Actual SimVerse bridge: level jump 21/22 and snapshot restore passed.');
} finally {await browser?.close();server.close();}
