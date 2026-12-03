// Chromium test with the real SimVerse v9 frame bridge and native video/audio encoding.
// LIGHT_FRAME_BRIDGE must refer to SimVerse src/runtime/frame-bridge.js.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
assert.ok(process.env.LIGHT_FRAME_BRIDGE,'Set LIGHT_FRAME_BRIDGE to the SDK frame-bridge source');
const bridge=await fs.readFile(process.env.LIGHT_FRAME_BRIDGE,'utf8');
// The SDK accepts its encoder finalizer as an injected dependency. Exercise the
// unmodified frame bridge with a native recorder and a minimal test finalizer.
function finalizeNative(recorder){if(recorder.state!=='inactive')recorder.stop();return ()=>{};}
const game=await fs.readFile(new URL('../index.html',import.meta.url),'utf8');
const parentHtml=`<!doctype html><script>
 const messages=[];
 const frame=()=>document.querySelector('iframe');
 addEventListener('message',e=>{if(e.source===frame()?.contentWindow&&e.origin===location.origin&&e.data?.session==='light-music')messages.push(e.data)});
 function send(type,data={}){frame().contentWindow.postMessage({source:'simverse-studio',session:'light-music',type,...data},location.origin);}
 </script><iframe allow="autoplay" src="/game" width="400" height="740"></iframe>`;
const server=http.createServer((req,res)=>{
 if(req.url==='/boot.js'){res.setHeader('Content-Type','application/javascript');return res.end(bridge+"\nboot({session:'light-music',parentOrigin:location.origin},null,(" + finalizeNative.toString() + "));");}
 res.setHeader('Content-Type','text/html; charset=utf-8');
 res.end(req.url==='/game'?game.replace('<head>','<head><script src="/boot.js"></script>'):parentHtml);
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try{
 browser=await chromium.launch({headless:true,executablePath:process.env.LIGHT_CHROMIUM||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
 const page=await browser.newPage({viewport:{width:500,height:820}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port);
 const frame=page.frameLocator('iframe'),body=frame.locator('body');
 const diag=()=>body.evaluate(()=>LightGame.audioDiagnostics());
 await frame.locator('#game').click({position:{x:180,y:320}});
 await page.waitForFunction(()=>document.querySelector('iframe').contentWindow.LightGame.audioDiagnostics().playing);
 const ctl=(id,value)=>body.evaluate((_,[id,value])=>LightGame.registration.scene.controls.find(c=>c.id===id).apply(value),[id,value]);
 await body.evaluate(()=>{
  const {audioContext:c,audioStream:s}=LightGame.registration;
  const input=c.createMediaStreamSource(s),meter=c.createAnalyser();meter.fftSize=1024;input.connect(meter);
  const samples=new Float32Array(meter.fftSize);
  window.musicQA={stream:s,meter,input,rms(){meter.getFloatTimeDomainData(samples);return Math.sqrt(samples.reduce((n,a)=>n+a*a,0)/samples.length);}};
 });
 const rms=()=>body.evaluate(()=>window.musicQA.rms());
 await page.waitForTimeout(1100);
 assert.ok(await rms()>.004,'the registered SDK stream has audible music');
 const cursor=await diag();await ctl('musicVolume',40);assert.ok((await diag()).position>=cursor.position,'volume changes do not rewind the song');
 await ctl('pause',true);const pause=await diag();await page.waitForTimeout(220);
 assert.equal((await diag()).position,pause.position);assert.equal((await diag()).playing,false);
 assert.ok(await rms()<.002,'no recording audio during a paused round');
 await ctl('pause',false);await page.waitForTimeout(110);
 assert.ok((await diag()).position>pause.position);
 // Seek to immediately before the seam via a real snapshot restore/unpause.
 await body.evaluate(()=>{const x=LightGame.registration.snapshot;x.restore({...x.save(),musicOffset:51.1});});
 assert.ok(Math.abs((await diag()).position-51.1)<.0001);
 await ctl('pause',false);await page.waitForTimeout(280);const loop=await diag();
 assert.ok(loop.playing&&loop.position<1,'loop stays live while crossing its seam');
 assert.ok(await rms()>.003,'no silent gap following the loop seam');
 await ctl('restart');assert.ok((await diag()).position<.4,'restart begins the song again');
 await ctl('level',String(await body.evaluate(()=>LightLevelOrder[1])));assert.ok((await diag()).position<.4,'another level starts a new song');
 await body.evaluate(()=>LightGame.registration.recording.prepareRestart());
 assert.deepEqual([(await diag()).playing,(await diag()).position],[false,0]);
 await page.waitForTimeout(140);assert.ok(await rms()<.002,'recording preparation holds music at zero');
 await body.evaluate(()=>LightGame.registration.recording.launch());
 await page.waitForTimeout(900);assert.ok(await rms()>.003);
 assert.ok(await body.evaluate(()=>window.musicQA.stream===LightGame.registration.audioStream),'same capture stream across rounds');

 const runId='afterglow-native-clip';
 await page.evaluate(runId=>send('start',{runId,mode:'restart',audio:true,limit:3,fps:24,videoBitsPerSecond:2000000}),runId);
 await page.waitForFunction(run=>messages.some(x=>x.runId===run&&x.type==='state'&&x.state==='recording'),runId);
 assert.ok((await diag()).position<.5,'recorder launch starts at the first bar');
 await page.waitForTimeout(2100);
 await page.evaluate(runId=>send('stop',{runId}),runId);
 await page.waitForFunction(run=>messages.some(x=>x.runId===run&&(x.type==='clip'||x.type==='error')),runId);
 const clip=await page.evaluate(async run=>{const q=messages.find(x=>x.runId===run&&(x.type==='clip'||x.type==='error'));return q.blob?{bytes:[...new Uint8Array(await q.blob.arrayBuffer())],type:q.blob.type}:{error:q.message};},runId);
 assert.ok(clip.bytes?.length>1000,clip.error);
 const pcm=execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-i','pipe:0','-map','0:a:0','-ac','1','-ar','8000','-f','f32le','pipe:1'],{input:Buffer.from(clip.bytes)});
 let sum=0,n=0;for(let i=8400;i<Math.min(pcm.length,56000)-3;i+=4){sum+=pcm.readFloatLE(i)**2;n++;}
 assert.ok(n>4000&&Math.sqrt(sum/n)>.003,'actual SimVerse clip decodes with non-silent audio after the opening cue');
 if(process.env.LIGHT_MUSIC_QA_CLIP)await fs.writeFile(process.env.LIGHT_MUSIC_QA_CLIP,Buffer.from(clip.bytes));
 assert.deepEqual(errors,[]);
 console.log('Chromium + SimVerse native clip: loop, pause, new-round reset, recording restart and non-silent decoded music passed.');
}finally{await browser?.close();server.close();}
