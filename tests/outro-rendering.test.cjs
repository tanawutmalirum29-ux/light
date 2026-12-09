const test=require('node:test');
const assert=require('node:assert/strict');
const {create}=require('./game-harness.cjs');

// Canvas engines can rasterize a text shadow even when globalAlpha is zero.
// Observe actual paint commands, rather than assuming a zero presentation value
// prevents the renderer from painting. Native pixel evidence accompanies this
// regression in docs/previews/unified-controls; CI needs no native Canvas addon.
function observeCredit(h,channel){
 const context=h.canvas.getContext('2d'),original=context.fillText;
 const labels=new Set(['SimVerse',channel]);
 const frames=[],stops=[];let paints=[];
 context.fillText=(value,...args)=>{
  if(labels.has(value)){
   const credit=h.get().outro;
   paints.push({value,time:credit?.time,cover:credit?.presentation.cover,
    title:credit?.presentation.title,shadow:context.shadowColor});
  }
  return original(value,...args);
 };
 const start=()=>{
  h.registration.recording.launch();
  h.registration.recording.onCaptureStart({requestStop(){
   const state=h.get();
   stops.push({time:state.outro.time,duration:state.outro.duration,
    done:state.clipRun.done,paints:paints.slice()});
   return true;
  }});
 };
 const run=()=>{
  const initialStops=stops.length;
  for(let i=0;i<1200&&stops.length===initialStops;i++){
   paints=[];h.step();const credit=h.get().outro;
   if(credit)frames.push({time:credit.time,title:credit.presentation.title,paints:paints.slice()});
  }
  assert.equal(stops.length,initialStops+1,'the take must finish autonomously');
 };
 return {frames,stops,start,run};
}

function assertReveal(trace,channel='SimVerse'){
 const hidden=trace.frames.filter(frame=>frame.title===0);
 assert.ok(hidden.length>20,'exercise the covered scene and the prism before the title reveal');
 assert.ok(hidden.every(frame=>frame.paints.length===0),
  'do not issue fillText for hidden credits: a zero globalAlpha can still leak a shadow');
 const title=trace.frames.flatMap(frame=>frame.paints).filter(paint=>paint.value==='SimVerse');
 assert.ok(title.length>10,'the title must remain visible through the final hold');
 assert.ok(title.every(paint=>paint.cover===1&&paint.title>0&&paint.time>2.2),
  'the title must appear after the old scene is covered and its reveal has begun');
 const fading=title.filter(paint=>paint.title<1);
 assert.ok(fading.length>4,'exercise gradual title and shadow opacity');
 const opacity=title.map(paint=>{
  assert.match(paint.shadow,/^#[0-9a-f]{8}$/i,'the shadow needs an explicit alpha channel');
  return parseInt(paint.shadow.slice(-2),16);
 });
 assert.ok(opacity[0]<153,'the shadow must not start at full strength');
 assert.equal(opacity.at(-1),153,'the completed credit retains its intended glow');
 assert.ok(opacity.every((value,index)=>index===0||value>=opacity[index-1]),
  'the shadow must fade in continuously with the title');
 // Eight-bit colors can round a nearly complete fade to its final alpha.
 assert.ok(fading.filter(paint=>paint.title<.99).every(paint=>parseInt(paint.shadow.slice(-2),16)<153),
  'a partially revealed title must not cast a fully visible shadow');
 const stop=trace.stops.at(-1);
 assert.equal(stop.time,4.5);assert.equal(stop.duration,4.5);assert.equal(stop.done,true);
 assert.ok(stop.paints.some(paint=>paint.value==='SimVerse'&&paint.title===1),
  'paint the complete SimVerse credit before requesting the encoder to stop');
 if(channel!=='SimVerse'){
  const secondary=trace.frames.flatMap(frame=>frame.paints).filter(paint=>paint.value===channel);
  assert.ok(secondary.length>0,'a custom channel remains a secondary visible credit');
  assert.ok(secondary.every(paint=>paint.cover===1&&paint.title>0));
 }
}

for(const number of [7,8,9,274])test(`puzzle ${number}: no credit text or glow is painted before its reveal`,()=>{
 const h=create({defaults:true}),channel=number===9?'BeamLab':'SimVerse';
 h.set('level',String(h.g.LightLevelOrder[number-1]));h.set('outroName',channel);
 const trace=observeCredit(h,channel);
 h.registration.recording.prepareRestart();trace.start();trace.run();assertReveal(trace,channel);
 assert.equal(h.get().level,h.g.LightLevelOrder[number-1]);
 assert.equal(h.get().finish.reason,'solved');
 h.step(20);assert.equal(trace.stops.length,1,'accepted stops are not repeated');
});

test('an explicit recipe is painted even in a room with a single receiver',()=>{
 const h=create(),context=h.canvas.getContext('2d'),original=context.fillText,labels=[];
 context.fillText=(value,...args)=>{labels.push(value);return original(value,...args);};
 const id=Array.from(h.g.LightLevelOrder).find(id=>h.g.LightLevels[id].puzzle.sourceNumber===274);
 const scene=h.g.LightLevels[id];
 assert.equal(scene.targets.length,1);
 h.set('audio',false);h.set('level',String(id));h.set('start');h.step();
 assert.ok(labels.includes('1 RED : 1 BLUE'));
});
