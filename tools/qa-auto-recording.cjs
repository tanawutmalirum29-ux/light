// Reproduce automatic takes through the production controller and real optics.
// The deterministic DOM/clock adapter is not a browser or a Studio recorder.
// Optional native previews are silent; they do not verify WebAudio capture.
'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process'),{once}=require('node:events');
const {create}=require('../tests/game-harness.cjs');

const output=path.resolve(process.env.LIGHT_QA_AUTO_OUTPUT||'.qa-auto-recording');
const videoNumbers=(process.env.LIGHT_QA_AUTO_VIDEO||process.env.VIDEO||'').split(',').filter(Boolean).map(Number);
const milliseconds=60,dt=milliseconds/1000;
const json=value=>JSON.parse(JSON.stringify(value));
const digest=value=>crypto.createHash('sha256').update(typeof value==='string'?value:JSON.stringify(value)).digest('hex');
const files=['src/game.js','src/recording-director.js','src/choreography.js','src/shot-profiles.js','src/puzzle-catalog.js'];
const sourceHashes=Object.fromEntries(files.map(file=>[file,digest(fs.readFileSync(path.join(__dirname,'..',file),'utf8'))]));
let nativeRenderer=null;
fs.mkdirSync(output,{recursive:true});

function controls(h){return h.g.window.LightGame.controls||h.registration.scene.controls;}
function selected(h){
 const list=controls(h),control=list.find(item=>item.id==='level');
 if(control)return Number(control.read());
 const numbered=list.find(item=>item.id==='levelNumber');
 return numbered?h.g.LightCampaignOrder[Number(numbered.read())-1]:h.get().recordingStartLevel;
}
function setup(h,mode,number){
 assert.ok(Number.isInteger(number)&&number>=1&&number<=h.g.LightCampaignOrder.length,'Invalid public puzzle number');
 h.set('recordingMode',mode);h.set('audio',false);
 const id=h.g.LightCampaignOrder[number-1];h.set('level',String(id));
 assert.equal(selected(h),id,'Selecting a mode must preserve the chosen first puzzle');
 h.registration.recording.prepareRestart();
 const state=h.get();
 assert.equal(state.level,id,'The restarted take must start at the selected puzzle');
 assert.equal(state.bot,true,'Automatic recording always uses the bot');
 assert.equal(state.recordPrepared,true);assert.equal(state.paused,true);
 assert.ok(state.clipRun?.ids?.length,'Preparing a recording creates a finite take');
 assert.equal(state.clipRun.ids[0],id);
 const ids=Array.from(state.clipRun.ids),start=h.g.LightCampaignOrder.indexOf(id);
 assert.deepEqual(ids,Array.from(h.g.LightCampaignOrder).slice(start,start+ids.length),'Take order must be consecutive actual campaign IDs');
 const plan=state.recordingPlan||null;
 if(plan?.ids)assert.deepEqual(ids,Array.from(plan.ids));
 return {id,ids,plan};
}

function verifySolved(h,state,expectedId){
 const level=h.g.LightLevels[state.level];
 assert.equal(state.level,expectedId,'A recorded completion cannot skip or repeat a planned puzzle');
 assert.equal(state.complete,true);assert.equal(state.finish?.reason,'solved');
 assert.equal(state.hits,level.targets.length);assert.equal(state.finish.stars,level.targets.length);
 assert.equal(state.finish.earned.filter(Boolean).length,level.targets.length);
 assert.ok(state.receivers.every(receiver=>receiver.eligible&&receiver.status==='locked'&&receiver.qualifiesNow),
  'Every receiver must be physically qualified; a caption or glow is not a completion');
 assert.equal(state.openingRoute?.placement,'upright','Automatic takes preserve upright mirror placement');
 const route=h.g.LightChoreography.openingFrom(state.level,state.openingRoute.origin,false,state.openingRoute.pacing,state.openingRoute.placement);
 assert.ok(!route.placements.some(placement=>state.elapsed>=placement.start&&state.elapsed<placement.end),
  'The solution cannot end while a mirror is still being placed or rotated');
 return {number:level.displayNumber,id:state.level,hits:state.hits,expectedHits:level.targets.length,
  sourceSeconds:state.elapsed,playSeconds:state.playTime,receiverStates:state.receivers.map(receiver=>receiver.status)};
}

function runTake(h,mode,number){
 const {id,ids,plan}=setup(h,mode,number),before=JSON.stringify(h.registration.snapshot.save());
 h.step(4,milliseconds);
 assert.equal(JSON.stringify(h.registration.snapshot.save()),before,'Preparation must freeze physical state and the recording clock');
 let stops=0,ticks=0,previous=null,unchanged=0,longestUnchanged=0,stopState=null;
 const completed=[];
 // Match Studio SDK v10: launch on encoder start, then install requestStop.
 h.registration.recording.launch();
 h.registration.recording.onCaptureStart({requestStop(){
  stops++;const state=h.get();
  assert.equal(state.complete,true,'A stop request cannot cut an unsolved puzzle');
  assert.equal(state.clipRun?.done,true,'A stop request waits until the entire take has ended');
  assert.equal(completed.length,ids.length,'A stop request cannot terminate after the first puzzle of a series');
  assert.equal(state.level,ids.at(-1));
  assert.ok(state.outro&&state.outro.time>=state.outro.duration,'The final frame includes the complete ending');
  stopState={number:h.g.LightLevels[state.level].displayNumber,done:state.clipRun.done,outroSeconds:state.outro.time};
  return true;
 }});
 const maximum=Math.ceil(Math.max(120,(plan?.estimatedSeconds||300)*1.7+10)/dt);
 while(!stops&&ticks<maximum){
  h.step(1,milliseconds);ticks++;
  const state=h.get();
  assert.equal(state.bot,true,'A take cannot fall back to manual interaction');
  assert.ok(ids.includes(state.level),'A take cannot leave its planned queue');
  if(previous&&state.level!==previous.level){
   assert.equal(previous.complete,true,'Changing rooms requires a measured solution');
   assert.equal(state.level,ids[completed.length],'The next room is the next planned ID');
   assert.equal(stops,0,'Intermediate solutions cannot stop recording');
  }
  if(state.complete&&!completed.some(done=>done.id===state.level))completed.push(verifySolved(h,state,ids[completed.length]));
  // Exact unchanged source time catches unwanted pauses without treating
  // slow, still-moving placement or real sensor observation as idle time.
  const movingAllowed=!state.finish&&state.openingLook<=0&&state.predictionLeft<=0&&state.intro<=0&&!state.entryMoving;
  const idle=previous?.movingAllowed&&movingAllowed&&
   previous.level===state.level&&previous.elapsed===state.elapsed;
  unchanged=idle?unchanged+dt:0;longestUnchanged=Math.max(longestUnchanged,unchanged);
  previous={level:state.level,complete:state.complete,elapsed:state.elapsed,movingAllowed};
 }
 assert.equal(stops,1,`${mode} puzzle ${number} must solve and stop within its bounded take`);
 assert.deepEqual(completed.map(done=>done.id),ids);
 assert.equal(selected(h),id,'Finishing a series must retain its selected first puzzle for the next recording');
 if(h.get().recordingStartLevel!==undefined)assert.equal(h.get().recordingStartLevel,id);
 h.step(20,milliseconds);assert.equal(stops,1,'An accepted stop request is sent exactly once');
 const actualSeconds=Math.max(0,(ticks-1)*dt);
 return {mode,start:number,plannedNumbers:ids.map(levelId=>h.g.LightLevels[levelId].displayNumber),plannedIds:ids,
  estimatedSeconds:plan?.estimatedSeconds??null,actualSeconds,estimateDifference:plan?actualSeconds-plan.estimatedSeconds:null,
  completed,acceptedStops:stops,retainedStart:true,maxUnintendedIdleSeconds:longestUnchanged,stopState};
}

async function video(number){
 const h=create({defaults:true,render:true,renderScale:.5}),{id,ids,plan}=setup(h,'short',number);
 nativeRenderer??=h.native;
 let stops=0,frames=0,solved=false,turningPoint=false,encoderError=null;const paintedText=new Set(),captures=[];
 const canvasContext=h.canvas.getContext('2d'),fillText=canvasContext.fillText;
 canvasContext.fillText=function(text,...args){
  const value=String(text);assert.doesNotMatch(value,/[\u0e00-\u0e7f]/u,'Captured Canvas text must be English');
  if(value.trim())paintedText.add(value);return fillText(text,...args);
 };
 const fps=30,width=540,height=960,stem=String(number).padStart(3,'0')+'-auto-short';
 const file=stem+'-silent.mp4';
 const encoder=spawn(process.env.LIGHT_FFMPEG||'ffmpeg',['-hide_banner','-loglevel','error','-y',
  '-f','rawvideo','-pix_fmt','rgba','-s',`${width}x${height}`,'-r',String(fps),'-i','pipe:0','-an',
  '-c:v','libx264','-preset','fast','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart',path.join(output,file)],{stdio:['pipe','ignore','pipe']});
 const done=once(encoder,'close');let errors='';
 encoder.on('error',error=>{encoderError=error;});encoder.stdin.on('error',error=>{encoderError=error;});
 encoder.stderr.on('data',data=>{errors=(errors+data).slice(-16000);});
 h.registration.recording.launch();
 h.registration.recording.onCaptureStart({requestStop(){
  const state=h.get();assert.equal(state.complete,true);assert.equal(state.clipRun?.done,true);assert.equal(state.level,ids.at(-1));
  stops++;return true;
 }});
 const pixels=h.renderCanvas.getContext('2d');
 try{
  while(!stops&&frames<90*fps){
   if(encoderError)throw encoderError;
   h.step(1,1000/fps);const state=h.get();
   if(frames===0){
    fs.writeFileSync(path.join(output,stem+'-opening.png'),h.canvas.toBuffer('image/png'));
    captures.push({label:'opening',file:stem+'-opening.png',seconds:0,sourceSeconds:state.elapsed,hits:state.hits});
   }
   const meaningful=number===7?state.sensors.some(sensor=>state.room[sensor.controlIndex]===1&&!sensor.lit):
    number===8?state.sensors.length>0&&state.sensors.every(sensor=>sensor.lit):state.hits>0;
   if(meaningful&&!state.complete&&!turningPoint){
    turningPoint=true;fs.writeFileSync(path.join(output,stem+'-turning-point.png'),h.canvas.toBuffer('image/png'));
    captures.push({label:'turning point',file:stem+'-turning-point.png',seconds:frames/fps,sourceSeconds:state.elapsed,hits:state.hits});
   }
   if(state.complete&&!solved){
    verifySolved(h,state,id);solved=true;fs.writeFileSync(path.join(output,stem+'-solved.png'),h.canvas.toBuffer('image/png'));
    captures.push({label:'solved',file:stem+'-solved.png',seconds:frames/fps,sourceSeconds:state.elapsed,hits:state.hits});
   }
   const bytes=Buffer.from(pixels.getImageData(0,0,width,height).data);
   if(!encoder.stdin.write(bytes))await Promise.race([once(encoder.stdin,'drain'),done.then(()=>{throw Error(errors||'Encoder closed before the take ended');})]);
   frames++;
  }
  encoder.stdin.end();const [code]=await done;
  if(code!==0)throw Error(errors||'Video encoder failed');
  assert.equal(stops,1);assert.equal(solved,true);assert.equal(h.get().clipRun.done,true);
  return {number,mode:'short',file,opening:stem+'-opening.png',solved:stem+'-solved.png',
   estimatedSeconds:plan?.estimatedSeconds??null,actualSeconds:frames/fps,fps,width,height,acceptedStops:stops,audio:false,
   captures,paintedTexts:Array.from(paintedText).sort()};
 }catch(error){encoder.kill();throw error;}
}

async function renderRequestedVideos(report,reportPath){
 for(const number of videoNumbers){
  report.videos.push(await video(number));fs.writeFileSync(reportPath,JSON.stringify(report,null,2)+'\n');
  console.log('Rendered silent native automatic clip '+number);
 }
 if(report.videos.length){
  const width=320,height=600,sheet=nativeRenderer.createCanvas(width*3,height*report.videos.length),ctx=sheet.getContext('2d');
  ctx.fillStyle='#07121e';ctx.fillRect(0,0,sheet.width,sheet.height);
  for(const [row,take] of report.videos.entries())for(const [column,label] of ['opening','turning point','solved'].entries()){
   const shot=take.captures.find(capture=>capture.label===label);if(!shot)continue;
   const image=await nativeRenderer.loadImage(path.join(output,shot.file)),x=column*width,y=row*height;
   ctx.drawImage(image,x+4,y+36,width-8,(width-8)*16/9);
   ctx.fillStyle='#d9edf2';ctx.font='13px "Light Latin", sans-serif';
   ctx.fillText('LEVEL '+take.number+' / '+label.toUpperCase(),x+10,y+17);
   ctx.fillStyle='#82b7c1';ctx.font='11px "Light Latin", sans-serif';
   ctx.fillText(shot.seconds.toFixed(2)+' s / '+shot.hits+' receivers',x+10,y+31);
  }
  report.contactSheet='auto-recording-frames.jpg';fs.writeFileSync(path.join(output,report.contactSheet),sheet.toBuffer('image/jpeg',92));
  fs.writeFileSync(reportPath,JSON.stringify(report,null,2)+'\n');
 }
}

function summary(takes){
 const grouped={};
 for(const mode of ['short','challenge','series','episode']){
  const group=takes.filter(take=>take.mode===mode),times=group.map(take=>take.actualSeconds).sort((a,b)=>a-b);
  grouped[mode]={takes:group.length,puzzles:group.reduce((sum,take)=>sum+take.completed.length,0),
   minimumSeconds:times[0]??null,medianSeconds:times[Math.floor(times.length/2)]??null,maximumSeconds:times.at(-1)??null,
   maximumUnintendedIdleSeconds:Math.max(0,...group.map(take=>take.maxUnintendedIdleSeconds))};
 }
 return grouped;
}

async function main(){
 if(process.env.LIGHT_QA_AUTO_VIDEO_ONLY==='1'){
  assert.ok(videoNumbers.length>0,'Video-only mode requires LIGHT_QA_AUTO_VIDEO or VIDEO');
  const report={engine:'Production controller and native Canvas',sourceHashes,videos:[],
   limitations:['Silent native previews do not validate browser layout, actual Studio capture or audio.']};
  await renderRequestedVideos(report,path.join(output,'video-report.json'));
  console.log(JSON.stringify({output,videos:report.videos.length,contactSheet:report.contactSheet}));return;
 }
 const h=create({defaults:true}),order=Array.from(h.g.LightCampaignOrder);
 const geometryBefore=digest(order.map(id=>h.g.LightLevels[id]));const takes=[];
 for(const mode of ['short','challenge'])for(let number=1;number<=order.length;number++){
  takes.push(runTake(h,mode,number));
  if(number%20===0||number===order.length)console.log(`${mode}: ${number}/${order.length} complete takes verified`);
 }
 for(const mode of ['series','episode'])for(const number of [7,24,55,124,217,220]){
  const take=runTake(h,mode,number);takes.push(take);
  console.log(`${mode}: ${take.plannedNumbers.join(', ')} completed in ${take.actualSeconds.toFixed(2)} seconds`);
 }
 assert.equal(digest(order.map(id=>h.g.LightLevels[id])),geometryBefore,'Automatic recording must not rewrite authored level geometry');
 const report={engine:'Production controller with deterministic clock and real optics',timeStepMilliseconds:milliseconds,
  language:'English public Canvas; Thai creator controls',sourceHashes,authoredGeometryHash:geometryBefore,geometryUnchanged:true,
  limitations:['Controller sweep does not validate browser layout, actual SimVerse Studio capture, device performance or captured audio.',
   'Optional video previews use the production native Canvas painter and contain no audio.'],summary:summary(takes),takes,videos:[]};
 // Preserve the completed physical sweep before potentially expensive previews.
 const reportPath=path.join(output,'report.json');fs.writeFileSync(reportPath,JSON.stringify(report,null,2)+'\n');
 await renderRequestedVideos(report,reportPath);
 console.log(JSON.stringify({output,takes:takes.length,videos:report.videos.length,summary:report.summary}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
