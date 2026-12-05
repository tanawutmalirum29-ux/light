/* LIGHT original procedural sound design. One context, one capture stream. */
(function(root){'use strict';
const score=typeof module!=='undefined'?require('./music.js'):root.LightMusic;
const layers={
 intro:[['sine',220,330,.55,.055],['triangle',440,660,.32,.032,.18],['sine',880,1100,.27,.025,.42]],
 start:[['triangle',330,520,.14,.07],['sine',660,880,.24,.055,.09]],
 pick:[['triangle',420,650,.07,.065],['noise',2500,1400,.045,.025]],
 place:[['sine',210,95,.10,.08],['triangle',850,420,.07,.045],['noise',2100,800,.045,.025]],
 rotate:[['triangle',1150,760,.045,.035],['noise',2900,1600,.028,.018]],
 return:[['triangle',520,180,.14,.055],['noise',1200,500,.08,.022]],
 prism:[['sine',550,870,.22,.045],['sine',1100,1650,.16,.025,.055],['noise',1800,4300,.14,.018]],
 reflect:[['triangle',580,930,.09,.045],['sine',1200,860,.12,.035]],
 lens:[['sine',330,660,.15,.045],['triangle',760,1000,.12,.022,.04]],
 hit:[['sine',523,523,.28,.075],['sine',1046,1040,.19,.036],['triangle',784,880,.14,.025,.04]],
 starRise:[['sine',420,950,.26,.045],['triangle',800,1500,.19,.027,.06]],
 starFall:[['sine',850,220,.30,.045],['noise',3300,700,.17,.018]],
 starLand:[['sine',660,660,.26,.062],['sine',1320,1300,.18,.028],['triangle',990,990,.22,.027,.07]],
 tick:[['triangle',780,560,.08,.042]],
 warning:[['sine',440,440,.16,.065],['triangle',660,570,.13,.04,.09]],
 win:[['triangle',392,392,.24,.06],['sine',494,494,.30,.07,.13],['sine',587,587,.34,.07,.25],['sine',784,784,.55,.055,.38]],
 timeout:[['triangle',330,220,.25,.07],['sine',220,147,.40,.065,.18]],
 next:[['triangle',330,500,.15,.047],['sine',660,880,.25,.04,.12]],
 outro:[['sine',261.63,261.63,1.6,.05],['sine',392,392,1.5,.045,.18],['sine',523.25,523.25,1.6,.032,.4],['sine',783.99,783.99,1.35,.018,.7]]
};
function createLightAudio(win,doc){
 const button=doc.querySelector('#unlock-audio'),player=doc.querySelector('#live-audio');
 let context=null,output=null,mix=null,direct=null,compressor=null,noise=null,live=false,enabled=true,paused=false,volume=.78,attempt=0,disposed=false;
 const active=new Set(),last=new Map();
 let musicBus=null,buffer=null,voice=null,offset=0,started=0,round=false,musicVolume=.56,musicFade=1,musicUnavailable=false;
 const wrap=t=>score&&Number.isFinite(t)?((t%score.duration)+score.duration)%score.duration:0;
 const musicPosition=()=>voice?wrap(offset+Math.max(0,context.currentTime-started)):offset;
 function stopMusic(fade=true){
  offset=musicPosition();
  const past=voice;voice=null;if(!past)return;
  const now=context.currentTime;
  try{
   if(fade&&context.state==='running'){
    const g=past.envelope.gain;
    g.cancelScheduledValues(now);g.setValueAtTime(g.value,now);g.linearRampToValueAtTime(0,now+.035);
    past.source.stop(now+.04);
   }else past.source.stop();
  }catch{past.clean();}
 }
 function syncMusic(){
  if(!round||paused||!enabled||disposed||doc.hidden){stopMusic();return;}
  if(voice||musicUnavailable||!score||!musicBus||context.state!=='running')return;
  let source,envelope;
  try{
   buffer??=score.renderMusic(context);
   const now=context.currentTime;
   source=context.createBufferSource();source.buffer=buffer;source.loop=true;
   envelope=context.createGain();envelope.gain.setValueAtTime(0,now);
   envelope.gain.linearRampToValueAtTime(1,now+(offset===0?.32:.055));
   source.connect(envelope);envelope.connect(musicBus);
   const next={source,envelope,clean(){if(voice===next){offset=musicPosition();voice=null;}source.disconnect();envelope.disconnect();}};
   source.onended=next.clean;source.start(now,offset);started=now;voice=next;
  }catch{source?.disconnect();envelope?.disconnect();musicUnavailable=true;}
 }
 function restartMusic(on=true,position=0){
  stopMusic();round=!!on;offset=wrap(position);syncMusic();
 }
 function setMusicVolume(v){if(!Number.isFinite(v))return;musicVolume=Math.min(1,Math.max(0,v));if(musicBus)musicBus.gain.value=musicVolume*musicFade;}
 function setMusicFade(v){if(!Number.isFinite(v))return;musicFade=Math.min(1,Math.max(0,v));if(musicBus)musicBus.gain.value=musicVolume*musicFade;}
 const update=()=>{if(button){button.hidden=disposed||!context||context.state==='closed'||(live&&context.state==='running');button.textContent='Enable live audio';}};
 function route(on){live=!!on&&context?.state==='running';if(direct)direct.gain.value=live?0:1;update();}
 function stopAll(){for(const voice of [...active]){try{voice.source.stop();}catch{}voice.clean();}last.clear();}
 function setPaused(v){v=!!v;if(v&&!paused)stopAll();paused=v;syncMusic();}
 function setEnabled(v){enabled=!!v;if(!enabled)stopAll();if(mix)mix.gain.value=enabled?volume:0;syncMusic();}
 function setVolume(v){if(!Number.isFinite(v))return;volume=Math.min(1,Math.max(0,v));if(mix)mix.gain.value=enabled?volume:0;}
 try{const AC=win.AudioContext||win.webkitAudioContext;if(AC){context=new AC();output=context.createMediaStreamDestination();mix=context.createGain();musicBus=context.createGain();musicBus.gain.value=musicVolume;musicBus.connect(mix);direct=context.createGain();compressor=context.createDynamicsCompressor();compressor.threshold.value=-15;compressor.knee.value=18;compressor.ratio.value=5;compressor.attack.value=.004;compressor.release.value=.18;mix.gain.value=volume;direct.gain.value=1;mix.connect(compressor);compressor.connect(direct);direct.connect(context.destination);compressor.connect(output);noise=context.createBuffer(1,Math.ceil(context.sampleRate*.5),context.sampleRate);const a=noise.getChannelData(0);let seed=173;for(let i=0;i<a.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;a[i]=seed/2147483648-1;}}}catch{try{context?.close()?.catch(()=>{});}catch{}context=output=mix=direct=compressor=noise=musicBus=null;}
 function enable(){if(!context||disposed||context.state==='closed')return;const token=++attempt;try{if(win.navigator?.audioSession)win.navigator.audioSession.type='playback';}catch{}
  try{const p=context.resume();p?.then(()=>{update();syncMusic();},()=>update());}catch{update();}
  if(!player)return;try{if(player.srcObject!==output.stream)player.srcObject=output.stream;if(!player.paused&&live){update();return;}const p=player.play();p?.then(()=>{if(token===attempt&&!player.paused&&context.state==='running')route(true);},()=>{if(token===attempt)route(false);});}catch{route(false);}
 }
 function recover(){if(disposed||!context)return;if(context.state!=='running'){route(false);try{context.resume()?.catch(()=>{});}catch{}}else{if(!player||player.paused)route(false);else update();syncMusic();}}
 player?.addEventListener('playing',()=>route(true));for(const event of ['pause','ended','waiting','error'])player?.addEventListener(event,()=>route(false));
 context?.addEventListener('statechange',()=>{if(context.state!=='running'){stopAll();route(false);}else{if(player&&!player.paused&&player.readyState>=2)route(true);else route(false);syncMusic();}});
 button?.addEventListener('click',enable);doc.addEventListener?.('visibilitychange',()=>{if(doc.hidden){stopAll();stopMusic(false);}else recover();});win.addEventListener?.('pageshow',recover);win.addEventListener?.('focus',recover);win.addEventListener?.('pagehide',e=>{stopAll();stopMusic(false);if(e.persisted)return;disposed=true;try{player?.pause();if(player)player.srcObject=null;context?.close()?.catch(()=>{});}catch{}update();});
 function play(name,pitch=1,level=1){if(!enabled||paused||disposed||doc.hidden||context?.state!=='running'||!layers[name])return false;pitch=Math.min(2,Math.max(.5,Number(pitch)||1));level=Math.min(1,Math.max(.01,Number(level)||1));const now=context.currentTime,key=name+':'+pitch.toFixed(2),spec=layers[name];if(now-(last.get(key)??-100)<(name==='rotate'?.09:.045)||active.size+spec.length>32)return false;last.set(key,now);
  for(const [wave,from,to,duration,amp,delay=0] of spec){let source,filter,env,voice;try{const start=now+delay,end=start+duration;env=context.createGain();if(wave==='noise'){source=context.createBufferSource();source.buffer=noise;filter=context.createBiquadFilter();filter.type='bandpass';filter.Q.value=.8;source.connect(filter);filter.connect(env);}else{source=context.createOscillator();source.type=wave;source.connect(env);}const freq=(filter||source).frequency;freq.setValueAtTime(from*pitch,start);freq.exponentialRampToValueAtTime(to*pitch,end);env.gain.setValueAtTime(.0001,start);env.gain.exponentialRampToValueAtTime(amp*level,start+.008);env.gain.exponentialRampToValueAtTime(.0001,end);env.connect(mix);
   voice={source,clean(){if(!active.delete(voice))return;for(const n of [source,filter,env])try{n?.disconnect();}catch{}}};active.add(voice);source.onended=voice.clean;source.start(start);source.stop(end+.01);
  }catch{if(voice)voice.clean();else for(const n of [source,filter,env])try{n?.disconnect();}catch{}}}return true;
 }
 update();return {context,stream:output?.stream,enable,recover,play,stopAll,setPaused,setEnabled,setVolume,getVolume:()=>volume,restartMusic,musicPosition,setMusicVolume,getMusicVolume:()=>musicVolume,setMusicFade,needsGesture:()=>!!context&&context.state!=='running',status:()=>!context?'Unavailable':context.state!=='running'?'Tap to enable audio':live?'Live audio ready':'Direct audio ready',debug:()=>({active:active.size,live,direct:direct?.gain.value,enabled,paused,music:{playing:!!voice,position:musicPosition(),duration:score?.duration??0,volume:musicVolume,unavailable:musicUnavailable},stream:output?.stream})};
}
root.createLightAudio=createLightAudio;if(typeof module!=='undefined')module.exports={createLightAudio,layers};
})(globalThis);
