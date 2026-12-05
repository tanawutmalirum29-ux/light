// Reproducible visual evidence for the production controller and Canvas painter.
// Native Canvas is not browser layout, WebAudio or a real Studio recording.
const fs=require('node:fs');
const path=require('node:path');
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const {create}=require('../tests/game-harness.cjs');

const output=path.resolve(process.env.LIGHT_QA_OUTPUT||'.qa-cinematic-awakening');
const preset=process.env.LIGHT_QA_PRESET||'short';
const videoNumbers=(process.env.LIGHT_QA_VIDEO||'').split(',').filter(Boolean).map(Number);
const physical=create(),paint=create({render:true,renderScale:.5});
const native=paint.native;
fs.mkdirSync(output,{recursive:true});

function setup(h,number){
 h.set('shotPreset',preset);h.set('captionLanguage','th');h.set('audio',false);
 h.set('level',String(h.g.LightLevelOrder[number-1]));
}
function capture(number,label){
 const snapshot=physical.registration.snapshot.save();paint.registration.snapshot.restore(snapshot);
 const filename=String(number).padStart(3,'0')+'-'+label+'.png';
 fs.writeFileSync(path.join(output,filename),paint.canvas.toBuffer('image/png'));
 const s=physical.get();
 return {label,file:filename,elapsed:s.elapsed,playTime:s.playTime,hits:s.hits,complete:s.complete,room:Array.from(s.room),sensors:JSON.parse(JSON.stringify(s.sensors)),story:s.story,snapshot};
}
async function video(number){
 const h=create({render:true,renderScale:.5});setup(h,number);h.set('playClip');
 let stops=0;h.registration.recording.onCaptureStart({requestStop(){stops++;return true;}});
 const fps=30,width=540,height=960,file=String(number).padStart(3,'0')+'-'+preset+'-silent.mp4';
 const encoder=spawn(process.env.LIGHT_FFMPEG||'ffmpeg',['-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',`${width}x${height}`,'-r',String(fps),'-i','pipe:0','-an','-c:v','libx264','-preset','fast','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart',path.join(output,file)],{stdio:['pipe','ignore','pipe']});
 const done=once(encoder,'close');let errors='',frames=0;
 encoder.stderr.on('data',data=>errors+=data);
 const context=h.renderCanvas.getContext('2d');
 try{
  while(!stops&&frames<90*fps){
   h.step(1,1000/fps);
   if(!encoder.stdin.write(Buffer.from(context.getImageData(0,0,width,height).data)))await once(encoder.stdin,'drain');
   frames++;
  }
  encoder.stdin.end();const [code]=await done;
  if(code!==0)throw Error(errors);
  if(!h.get().complete||!h.get().clipRun?.done||stops!==1)throw Error('Clip failed to solve and stop: '+number);
  return {number,file,seconds:frames/fps,fps,width,height,complete:true,acceptedStops:stops,audio:false};
 }catch(error){encoder.kill();throw error;}
}
async function main(){
 const scenes=[];
 for(const number of [7,8,9]){
  setup(physical,number);const shots=[capture(number,'start')];let recorded=false;
  for(let frame=0;frame<1500&&!physical.get().complete;frame++){
   physical.step();const s=physical.get();
   const event=number===7?s.sensors.some(q=>s.room[q.controlIndex]===1&&!q.lit):number===8?s.sensors.every(q=>q.lit):s.hits>0;
   if(event&&!recorded&&!s.complete){shots.push(capture(number,'turning-point'));recorded=true;}
  }
  if(!physical.get().complete)throw Error('Controller did not solve '+number);
  physical.step(10);shots.push(capture(number,'solved'));scenes.push({number,shots});
  console.log('Rendered real states for puzzle '+number);
 }
 const sheet=native.createCanvas(3*360,2*670),context=sheet.getContext('2d');
 context.fillStyle='#07121e';context.fillRect(0,0,sheet.width,sheet.height);
 for(let column=0;column<scenes.length;column++){
  const scene=scenes[column];
  for(const [row,shot] of [scene.shots[0],scene.shots.at(-1)].entries()){
   const image=await native.loadImage(path.join(output,shot.file));
   context.drawImage(image,column*360+3,row*670+26,354,629.33);
   context.fillStyle='#cce7ec';context.font='14px "Light Latin", sans-serif';
   context.fillText('LEVEL '+scene.number+' / '+(row?'SOLVED':'OPENING'),column*360+13,row*670+18);
  }
 }
 fs.writeFileSync(path.join(output,'levels-7-9.jpg'),sheet.toBuffer('image/jpeg',90));
 const videos=[];for(const number of videoNumbers){videos.push(await video(number));console.log('Rendered complete clip '+number);}
 const report={preset,engine:'Production controller + native Canvas',limitations:['Silent native preview; browser layout, WebAudio and real Studio capture require separate validation.'],scenes:scenes.map(s=>({...s,shots:s.shots.map(({snapshot,...q})=>q)})),videos};
 fs.writeFileSync(path.join(output,'report.json'),JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({output,scenes:scenes.length,videos:videos.length}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
