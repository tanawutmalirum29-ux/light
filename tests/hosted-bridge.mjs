// Test the actual SDK frame bridge from a current SimVerse checkout (not a copy).
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import {createRequire} from 'node:module';

const require=createRequire(import.meta.url);let chromium;
try{({chromium}=require('playwright'));}catch{({chromium}=require(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES||'','playwright')));}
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
 assert.equal(order.length,242);
 const campaign=242;
 await page.evaluate(()=>send('host-ui',{enabled:true}));
 await page.waitForFunction(()=>messages.some(x=>x.type==='scene'&&x.hostedUI));
 const latest=()=>page.evaluate(()=>messages.filter(x=>x.type==='scene'&&x.hostedUI).at(-1).controls);
 let cs=await latest();assert.equal(cs.length,8,'host receives the same compact creator panel');assert.ok(!cs.some(x=>x.id==='level'));
 assert.equal(cs.find(c=>c.id==='advancedControls').value,false);
 await page.evaluate(()=>send('scene-command',{requestId:'expand-controls',id:'advancedControls',value:true}));
 await page.waitForFunction(()=>messages.some(x=>x.requestId==='expand-controls'&&x.ok));
 await page.waitForFunction(()=>messages.filter(x=>x.type==='scene'&&x.hostedUI).at(-1)?.controls.some(c=>c.id==='currentLevel'));
 cs=await latest();
 assert.equal(cs.find(x=>x.id==='levelNumber').max,order.length);
 assert.equal(cs.find(x=>x.id==='levelNumber').input,'keypad');
 assert.ok(!cs.some(x=>x.id==='goToLevel'));
 assert.equal(cs.find(x=>x.id==='levelNumber').label,`ด่านเริ่มต้น (1–242)`);
 assert.equal(cs.filter(x=>x.id==='currentLevel').length,1);
 assert.ok(cs.find(c=>c.id==='currentLevel').value.startsWith(`ด่าน 1 / ${campaign} — `));
 assert.ok(!cs.some(c=>['chapter','lessonFocus','lessonNumber','hint','area'].includes(c.id)));
 assert.ok(cs.find(c=>c.id==='shotIdea').value.length>0);
 const command=async (type,payload,result,ok=true)=>{
  await page.evaluate(({type,payload})=>send(type,payload),{type,payload});
  await page.waitForFunction(id=>messages.some(x=>x.requestId===id),payload.requestId);
  const reply=await page.evaluate(id=>messages.find(x=>x.requestId===id),payload.requestId);
  assert.equal(reply.type,result);assert.equal(reply.ok,ok,reply.message);return reply;
 };
 await command('scene-command',{requestId:'custom-controls',id:'recordingMode',value:'custom'},'scene-result');
 let jumpSequence=0;
 const jump=async n=>{
  await command('scene-command',{requestId:'number'+n+'-'+(++jumpSequence),id:'levelNumber',value:n},'scene-result');
  const cs=await latest();assert.ok(cs.find(c=>c.id==='currentLevel').value.startsWith(`ด่าน ${n} / ${campaign} — `));
 };
 const snap=async (action,requestId,json)=>command('snapshot-command',{schema:'light-spectrum.v2',action,requestId,json},'snapshot-result');
 const gameFrame=page.frameLocator('iframe');
 await command('scene-command',{requestId:'pause-preview',id:'pause',value:true},'scene-result');
 const beforePreview=JSON.parse((await snap('save','before-preview')).json);
 if(cs.some(c=>c.id==='previewStart')){
  await command('scene-command',{requestId:'preview',id:'previewStart',value:null},'scene-result');
  await command('scene-command',{requestId:'preview36',id:'previewNumber',value:36},'scene-result');
  const frame=(await latest()).find(c=>c.id==='previewFrame');
  assert.equal(frame.kind,'preview');assert.match(frame.value.title,/Puzzle 36/);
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
 await command('scene-command',{requestId:'tooHigh',id:'levelNumber',value:243},'scene-result',false);
 assert.equal((await latest()).find(c=>c.id==='levelNumber').value,1);
 await jump(16);
 assert.ok((await latest()).find(c=>c.id==='shotIdea').value.length>0);
 await jump(25);
 assert.ok((await latest()).find(c=>c.id==='shotIdea').value.length>0);
 await jump(21);
 const saved=await snap('save','save21');assert.equal(JSON.parse(saved.json).level,order[20]);
 await jump(22);
 assert.equal(JSON.parse((await snap('save','save22')).json).level,order[21]);
 for(const number of [18,19,24,37,38,55,56,57,74,75,92,93,110,111,124,129,130,147,148,165,166,183,184,201,202,219,242]){
  await jump(number);
  const meta=await gameFrame.locator('body').evaluate(()=>LightGame.getState().catalog);
  assert.equal(meta.displayNumber,number);
  assert.equal(meta.packId,(await gameFrame.locator('body').evaluate(n=>LightPuzzleCatalog.packs.find(p=>n>=p.start&&n<=p.end).id,number)));
  assert.ok((await latest()).find(c=>c.id==='shotIdea').value.length>0);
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
 await jump(242);
 await snap('restore','solved228',JSON.stringify(await solvedSnapshot()));
 assert.equal((await latest()).find(c=>c.id==='next').disabled,true);
 await command('scene-command',{requestId:'next228',id:'next',value:null},'scene-result',false);
 assert.equal(JSON.parse((await snap('save','still228')).json).level,order.at(-1));
 // Legacy scenes remain restorable for old Studio projects, but have no
 // selectable Archive section in the creator's v4 collection.
 const legacy=await gameFrame.locator('body').evaluate(()=>{
  const save=LightGame.registration.snapshot.save(),id=29,level=LightLevels[id];
  Object.assign(save,{snapshotVersion:3,level:id,bot:false,waiting:false,elapsed:0,finish:null,winTime:0,selected:null,
   objects:level.solution.map(p=>({...p,x:0,y:0,a:-LightPortrait.angleFor(id),placed:false,...level.starts?.[p.id]}))});
  for(const key of ['sceneRevision','room','receiverFeedback','timerEnabled','endCard','finalHold','filters'])delete save[key];
  return save;
 });
 await snap('restore','restore-legacy',JSON.stringify(legacy));
 assert.ok((await latest()).find(c=>c.id==='currentLevel').value.startsWith('ด่านที่บันทึกไว้ — '));
 assert.equal(JSON.parse((await snap('save','saved-legacy')).json).level,29);
 await command('scene-command',{requestId:'next-from-legacy',id:'next',value:null},'scene-result');
 assert.equal(JSON.parse((await snap('save','first-modern')).json).level,order[0]);
 await snap('restore','restore21',saved.json);
 cs=await latest();assert.equal(cs.find(c=>c.id==='levelNumber').value,21);
 assert.ok(cs.find(c=>c.id==='currentLevel').value.startsWith(`ด่าน 21 / ${campaign} — `));
 console.log('Actual SimVerse bridge: all 242 puzzles are directly selectable; current and legacy snapshots restore; lesson and Archive controls are absent.');
} finally {await browser?.close();server.close();}
