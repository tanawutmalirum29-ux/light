const test=require('node:test'),assert=require('node:assert/strict');
const music=require('../src/music.js');
const {createLightAudio}=require('../src/action-audio.js');
function buffer(ch,length,sampleRate){
 const data=Array.from({length:ch},()=>new Float32Array(length));
 return {length,sampleRate,duration:length/sampleRate,getChannelData:i=>data[i]};
}
test('the original stereo score has finite energy, headroom and no sample discontinuity at the loop seam',()=>{
 const b=music.renderMusic({createBuffer:buffer});
 assert.equal(b.duration,51.2);assert.equal(b.sampleRate,22050);
 let sum=0,peak=0,stereo=0,ending=0;
 const L=b.getChannelData(0),R=b.getChannelData(1);
 for(let i=0;i<b.length;i++){sum+=L[i]**2+R[i]**2;peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]));stereo+=Math.abs(L[i]-R[i]);if(i>b.length-2205)ending+=L[i]**2+R[i]**2;}
 assert.ok(peak>.08&&peak<.4);
 assert.ok(Math.sqrt(sum/(2*b.length))>.025);
 assert.ok(stereo/b.length>.01);
 assert.ok(ending/4410>1e-5,'end is music, not a silence pad');
 for(const a of [L,R])assert.ok(Math.abs(a[0]-a.at(-1))<.013,'jump across the seam stays below a small ordinary waveform step');
});
const emitter=(o={})=>Object.assign(o,{
 listeners:{},addEventListener(e,h){(this.listeners[e]??=[]).push(h);},
 emit(e,x={}){for(const h of this.listeners[e]||[])h(x);}
});
test('one music loop uses the existing capture bus, holds position on pause, and restarts only for a new round',()=>{
 const param=()=>({value:1,setValueAtTime(v){this.value=v;},linearRampToValueAtTime(v){this.value=v;},cancelScheduledValues(){}});
 const node=()=>({gain:param(),threshold:param(),knee:param(),ratio:param(),attack:param(),release:param(),connect(){},disconnect(){}});
 const created=[],stream={id:'registered-audio'};let renders=0;
 class AC{
  constructor(){Object.assign(this,emitter({state:'suspended',currentTime:1,sampleRate:8000,destination:node()}));}
  createMediaStreamDestination(){return {...node(),stream};} createGain(){return node();} createDynamicsCompressor(){return node();}
  createBuffer(c,n,r){if(c===2)renders++;return buffer(c,n,r);}
  createBufferSource(){const b={...node(),start(at,offset){this.offset=offset;},stop(){this.stopped=true;this.onended?.();}};created.push(b);return b;}
  resume(){this.state='running';this.emit('statechange');return Promise.resolve();}
 }
 const doc=emitter({hidden:false,querySelector:()=>null}),win=emitter({AudioContext:AC});
 const a=createLightAudio(win,doc),ctx=a.context;
 a.restartMusic();assert.equal(created.length,0);
 ctx.resume();assert.equal(created.length,1);assert.equal(created[0].loop,true);assert.equal(created[0].offset,0);
 a.stopAll();a.recover();assert.equal(created.length,1,'SFX cleanup and recover do not restart music');
 ctx.currentTime=20;a.setPaused(true);assert.equal(a.musicPosition(),19);
 ctx.currentTime=31;a.setPaused(false);assert.equal(created.at(-1).offset,19);
 ctx.currentTime=33;doc.hidden=true;doc.emit('visibilitychange');assert.equal(a.musicPosition(),21);
 ctx.currentTime=46;doc.hidden=false;doc.emit('visibilitychange');assert.equal(created.at(-1).offset,21);
 assert.equal(a.stream,stream);
 a.setMusicVolume(.4);assert.equal(a.getMusicVolume(),.4);assert.equal(a.musicPosition(),21);
 a.setEnabled(false);ctx.currentTime=48;a.setEnabled(true);assert.equal(created.at(-1).offset,21);
 a.restartMusic();assert.equal(created.at(-1).offset,0);
 ctx.currentTime=100;assert.ok(Math.abs(a.musicPosition()-.8)<1e-9);
 a.setPaused(true);a.restartMusic();assert.equal(a.debug().music.playing,false);assert.equal(a.musicPosition(),0);
 ctx.currentTime=120;a.setPaused(false);assert.equal(created.at(-1).offset,0);
 assert.equal(renders,1,'music is synthesized once per context');
});
