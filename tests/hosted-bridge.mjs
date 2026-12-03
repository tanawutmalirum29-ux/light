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
</script><iframe src="/game" style="width:640px;height:700px"></iframe>`;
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
 assert.equal(order.length,232);
 const campaign=216;
 await page.evaluate(()=>send('host-ui',{enabled:true}));
 await page.waitForFunction(()=>messages.some(x=>x.type==='scene'&&x.hostedUI));
 const latest=()=>page.evaluate(()=>messages.filter(x=>x.type==='scene'&&x.hostedUI).at(-1).controls);
 let cs=await latest();assert.ok(!cs.some(x=>x.id==='level'));
 assert.equal(cs.find(x=>x.id==='levelNumber').max,order.length);
 assert.equal(cs.find(x=>x.id==='levelNumber').input,'keypad');
 assert.ok(!cs.some(x=>x.id==='goToLevel'));
 assert.equal(cs.find(x=>x.id==='levelNumber').label,`Level number (1–216; archive 217–232)`);
 assert.equal(cs.filter(x=>x.id==='currentLevel').length,1);
 assert.ok(cs.find(c=>c.id==='currentLevel').value.startsWith(`Level 1 / ${campaign} — `));
 assert.match(cs.find(c=>c.id==='chapter').value,/Harbor Greenhouse/);
 assert.ok(cs.find(c=>c.id==='lessonFocus').value.length>0);
 const command=async (type,payload,result,ok=true)=>{
  await page.evaluate(({type,payload})=>send(type,payload),{type,payload});
  await page.waitForFunction(id=>messages.some(x=>x.requestId===id),payload.requestId);
  const reply=await page.evaluate(id=>messages.find(x=>x.requestId===id),payload.requestId);
  assert.equal(reply.type,result);assert.equal(reply.ok,ok,reply.message);return reply;
 };
 let jumpSequence=0;
 const jump=async n=>{
  await command('scene-command',{requestId:'number'+n+'-'+(++jumpSequence),id:'levelNumber',value:n},'scene-result');
  const cs=await latest();assert.ok(cs.find(c=>c.id==='currentLevel').value.startsWith(n<=campaign?`Level ${n} / ${campaign} — `:`Archive ${n-campaign} / ${order.length-campaign} — `));
 };
 const snap=async (action,requestId,json)=>command('snapshot-command',{schema:'light-spectrum.v2',action,requestId,json},'snapshot-result');
 const gameFrame=page.frameLocator('iframe');
 const beforePreview=JSON.parse((await snap('save','before-preview')).json);
 if(cs.some(c=>c.id==='previewStart')){
  await command('scene-command',{requestId:'preview',id:'previewStart',value:null},'scene-result');
  await command('scene-command',{requestId:'preview36',id:'previewNumber',value:36},'scene-result');
  const frame=(await latest()).find(c=>c.id==='previewFrame');
  assert.equal(frame.kind,'preview');assert.match(frame.value.title,/Level 36/);
  assert.match(frame.value.image,/^data:image\/(webp|jpeg|png);base64,/);
  assert.ok(frame.value.image.length<=90000);
  assert.ok(!await gameFrame.locator('#level-preview').isVisible(),'native inspector does not open an in-game overlay');
 }else{
  await command('scene-command',{requestId:'previewLegacy',id:'previewLevels',value:null},'scene-result');
  assert.ok(await gameFrame.locator('#level-preview').isVisible());
  await gameFrame.locator('#preview-close').click();
 }
 const duringPreview=JSON.parse((await snap('save','during-preview')).json);
 assert.equal(duringPreview.level,beforePreview.level);
 assert.deepEqual(duringPreview.objects,beforePreview.objects);
 await command('scene-command',{requestId:'fraction',id:'levelNumber',value:12.5},'scene-result',false);
 await command('scene-command',{requestId:'tooHigh',id:'levelNumber',value:233},'scene-result',false);
 assert.equal((await latest()).find(c=>c.id==='levelNumber').value,1);
 await jump(16);
 assert.match((await latest()).find(c=>c.id==='chapter').value,/Harbor Greenhouse/);
 await jump(25);
 assert.match((await latest()).find(c=>c.id==='chapter').value,/Harbor Greenhouse/);
 await jump(21);
 const saved=await snap('save','save21');assert.equal(JSON.parse(saved.json).level,order[20]);
 await jump(22);
 assert.equal(JSON.parse((await snap('save','save22')).json).level,order[21]);
 for(const [number,chapter] of [[36,'Harbor Greenhouse'],[37,'Focus Hall'],[72,'Focus Hall'],[73,'Observatory'],[108,'Observatory'],[109,'Beamworks'],[144,'Beamworks'],[145,'Color Studio'],[180,'Color Studio'],[181,'Dock and Pump Station'],[200,'Dock and Pump Station'],[201,'Lighthouse Island'],[216,'Lighthouse Island']]){
  await jump(number);
  assert.ok((await latest()).find(c=>c.id==='chapter').value.includes(chapter));
  assert.ok((await latest()).find(c=>c.id==='lessonFocus').value.length>0);
 }
 const solvedSnapshot=()=>gameFrame.locator('body').evaluate(()=>{
  const save=LightGame.registration.snapshot.save(),level=LightLevels[save.level],pose=LightCampaignReplay.replay(level),earned=pose.result.bundle.hits;
  if(!earned.every(Boolean))throw Error('Reference replay did not solve the selected room');
  Object.assign(save,{bot:false,waiting:false,objects:pose.tools,room:pose.room,finish:{reason:'solved',stars:earned.length,time:40,earned},selected:null});
  delete save.receiverFeedback;return save;
 });
 await jump(200);
 await snap('restore','solved200',JSON.stringify(await solvedSnapshot()));
 assert.equal((await latest()).find(c=>c.id==='next').disabled,false);
 await command('scene-command',{requestId:'next200',id:'next',value:null},'scene-result');
 assert.equal(JSON.parse((await snap('save','after200')).json).level,order[200]);
 await jump(216);
 await snap('restore','solved216',JSON.stringify(await solvedSnapshot()));
 assert.equal((await latest()).find(c=>c.id==='next').disabled,true);
 await command('scene-command',{requestId:'next216',id:'next',value:null},'scene-result',false);
 assert.equal(JSON.parse((await snap('save','still216')).json).level,order[215]);
 await jump(217);
 assert.match((await latest()).find(c=>c.id==='chapter').value,/Archive/);
 const archive=await snap('save','archive1');
 assert.equal(JSON.parse(archive.json).level,29);

 await jump(order.length);
 await snap('restore','restore-archive',archive.json);
 assert.match((await latest()).find(c=>c.id==='currentLevel').value,/Archive 1 \/ 16/);
 await snap('restore','restore21',saved.json);
 cs=await latest();assert.equal(cs.find(c=>c.id==='levelNumber').value,21);
 assert.ok(cs.find(c=>c.id==='currentLevel').value.startsWith(`Level 21 / ${campaign} — `));
 console.log('Actual SimVerse bridge: 200 advances to 201; campaign ends at 216; archived and current snapshots restore.');
} finally {await browser?.close();server.close();}
