// Native production-Canvas QA. This is explicitly NOT a browser, mobile-device,
// WebAudio or SimVerse recording validation. Node tests cover the live controller;
// these contact sheets and silent motion renders make its visual output reviewable.
const fs=require('node:fs');
const path=require('node:path');
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const {create}=require('../tests/game-harness.cjs');

const out=path.resolve(process.env.LIGHT_QA_OUTPUT||'.qa-cinematic');
const selection=value=>value?.split(',').map(Number).filter(Number.isInteger);
const only=selection(process.env.LIGHT_QA_LEVEL);
const videoNumbers=selection(process.env.LIGHT_QA_VIDEO)||[];
const extraShots=new Set(selection(process.env.LIGHT_QA_SHOTS)||[]);
const h=create({render:true}),{g,get,set,step,canvas,registration,native}=h;
const physical=create();let motion=null;
const order=Array.from(g.LightCampaignOrder);
const selected=only||order.map((_,i)=>i+1);
const sheets=new Map();
fs.mkdirSync(out,{recursive:true});

function reset(number,bot=false,target=h){
 const id=order[number-1];if(id===undefined)throw Error('Invalid puzzle number '+number);
 for(const [key,value] of [['autoNext',false],['timer',false],['endCard',true],['cinematic',false],['speed',1]])target.set(key,value);
 target.set('bot',bot);target.set('level',String(id));return target.g.LightLevels[id];
}
function sheetFor(number,mode){
 const group=g.LightPuzzleCatalog.packs.findIndex(p=>number>=p.start&&number<=p.end),pack=g.LightPuzzleCatalog.packs[group],key=String(group+1).padStart(2,'0')+'-'+mode;
 if(!sheets.has(key)){
  const c=native.createCanvas(6*180,Math.ceil(pack.count/6)*350),ctx=c.getContext('2d');
  ctx.fillStyle='#08141e';ctx.fillRect(0,0,c.width,c.height);sheets.set(key,c);
 }
 return {canvas:sheets.get(key),slot:number-pack.start};
}
function sheetShot(number,mode,level){
 const {canvas:sheet,slot}=sheetFor(number,mode),ctx=sheet.getContext('2d');
 const x=slot%6*180,y=Math.floor(slot/6)*350;
 ctx.fillStyle='#08141e';ctx.fillRect(x,y,180,350);ctx.drawImage(canvas,x+3,y+26,174,309.33);
 ctx.fillStyle='#dbeef5';ctx.font='11px "Light Latin", "Light Thai", sans-serif';
 ctx.fillText(String(number).padStart(3,'0')+' '+level.nameTh,x+5,y+16,170);
}
function brightness(){
 // Measure the physical board; the optional star panel intentionally overlays it.
 const P=g.LightPortrait,board=P.board,fit=P.fit(canvas.width,canvas.height),ctx=canvas.getContext('2d');
 const {data}=ctx.getImageData(Math.round((fit.x+board.x*fit.s)),Math.round((fit.y+board.y*fit.s)),Math.round(board.w*fit.s),Math.round(board.h*fit.s));
 let sum=0;for(let i=0;i<data.length;i+=4)sum+=(data[i]*.2126+data[i+1]*.7152+data[i+2]*.0722);
 return sum/(data.length/4);
}
async function video(number){
 motion??=create({render:true,renderScale:.5});
 const level=reset(number,true,motion),fps=30,width=540,height=960;
 motion.set('cinematic',true);motion.set('start');
 const ctx=motion.renderCanvas.getContext('2d');
 const file=path.join(out,String(number).padStart(3,'0')+'-native-silent.mp4');
 const encoder=spawn(process.env.LIGHT_FFMPEG||'ffmpeg',['-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',`${width}x${height}`,'-r',String(fps),'-i','pipe:0','-an','-c:v','libx264','-preset','fast','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart',file],{stdio:['pipe','ignore','pipe']});
 const encodingDone=once(encoder,'close');let encoderErrors='';encoder.stderr.on('data',data=>encoderErrors+=data);
 let frameCount=0,solvedAt=null;
 const maximum=Math.ceil(((motion.get().openingRoute?.duration??g.LightChoreography.durationFor(order[number-1]))+motion.get().openingLook+12)*fps);
 try{
  while(frameCount<maximum){
   motion.step(1,1000/fps);
   if(!encoder.stdin.write(Buffer.from(ctx.getImageData(0,0,width,height).data)))await once(encoder.stdin,'drain');
   frameCount++;
   if(motion.get().finish?.reason==='solved')solvedAt??=frameCount;
   if(solvedAt!==null&&frameCount-solvedAt>=3*fps)break;
  }
  encoder.stdin.end();const [code]=await encodingDone;
  if(code!==0)throw Error('ffmpeg failed: '+encoderErrors);
  if(solvedAt===null)throw Error(`Puzzle ${number} did not solve in the native motion render`);
  return {number,name:level.nameTh,file:path.basename(file),fps,width,height,logicalCanvas:Array.from(motion.get().canvas),seconds:frameCount/fps,solveSeconds:solvedAt/fps,audio:false,engine:'native Canvas at half raster scale; production controller and optics'};
 }catch(error){encoder.kill();throw error;}
}

async function main(){
 const report={complete:false,engine:'@napi-rs/canvas (not a browser)',dimensions:[1080,1920],rendered:[],videos:[],limitations:['No DOM layout, browser event loop, WebAudio, hardware or real SimVerse capture is validated by this script.']};
 for(const number of selected){
  const level=reset(number),id=order[number-1],metadata=g.LightPuzzleCatalog.forLevel(id);
  sheetShot(number,'start',level);
  const individual=!!only||extraShots.has(number)||number===1||number===order.length||g.LightPuzzleCatalog.packs.some(p=>p.start===number)||[24,55,124,219].includes(number);
  if(individual)fs.writeFileSync(path.join(out,String(number).padStart(3,'0')+'-start.png'),canvas.toBuffer('image/png'));
  const pose=g.LightCampaignReplay.replay(level);
  if(!pose.result.bundle.hits.every(Boolean))throw Error('Reference light misses a target in puzzle '+number);
  // Earn the result with the actual game controller in the companion no-draw
  // adapter. Restoring its genuine snapshot avoids repeatedly rasterizing the
  // unchanged scene during receiver qualification. No finish is fabricated.
  reset(number,false,physical);const saved=physical.registration.snapshot.save();
  physical.registration.snapshot.restore({...saved,bot:false,objects:pose.tools,room:pose.room,elapsed:0,finish:null,receiverFeedback:undefined});
  physical.set('pause',false);physical.step(8);
  if(!physical.get().complete)throw Error('Physical receivers did not acquire puzzle '+number);
  const settled=physical.registration.snapshot.save();registration.snapshot.restore({...settled,winTime:3});
  if(get().presentation.kind!=='stars'||!get().presentation.done||get().presentation.landed!==level.targets.length)throw Error('Star result did not settle in puzzle '+number);
  const withStars=brightness();
  if(individual)fs.writeFileSync(path.join(out,String(number).padStart(3,'0')+'-stars.png'),canvas.toBuffer('image/png'));
  set('endCard',false);step();
  if(!get().presentation.boardVisible)throw Error('Board-only ending is unavailable in puzzle '+number);
  sheetShot(number,'solved',level);
  if(individual)fs.writeFileSync(path.join(out,String(number).padStart(3,'0')+'-solved.png'),canvas.toBuffer('image/png'));
  // Board-only mode remains available for clear optical reference images.
  const withoutStars=brightness();
  if(withoutStars<=0)throw Error('Board-only render is blank in puzzle '+number);
  report.rendered.push({number,name:level.nameTh,category:metadata.category,targets:level.targets.length,completed:get().complete,boardBrightnessWithoutStars:withoutStars,boardBrightnessWithStars:withStars});
  console.log(`Rendered ${number}: ${level.nameTh}`);
  if(!only&&g.LightPuzzleCatalog.packs.some(p=>p.end===number)){
   for(const mode of ['start','solved']){const key=String(g.LightPuzzleCatalog.packs.findIndex(p=>p.end===number)+1).padStart(2,'0')+'-'+mode;fs.writeFileSync(path.join(out,'pack-'+key+'.jpg'),sheets.get(key).toBuffer('image/jpeg',88));}
   fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report,null,2)+'\n');
  }
 }
 for(const [key,sheet] of sheets)fs.writeFileSync(path.join(out,'pack-'+key+'.jpg'),sheet.toBuffer('image/jpeg',88));
 for(const number of videoNumbers){report.videos.push(await video(number));console.log('Rendered motion '+number);}
 report.complete=true;
 fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({output:out,rendered:report.rendered.length,sheets:sheets.size,videos:report.videos.length,engine:report.engine}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
