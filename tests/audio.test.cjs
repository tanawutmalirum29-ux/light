const {createLightAudio,layers}=require('../src/action-audio.js');
async function run(check){
 const listeners=o=>Object.assign(o,{events:{},addEventListener(k,fn){(this.events[k]??=[]).push(fn)},emit(k,e={}){for(const fn of this.events[k]||[])fn(e)}});
 const param=()=>({value:1,setValueAtTime(){},exponentialRampToValueAtTime(){}});
 let created=0,stopped=0;const node=()=>({gain:param(),frequency:param(),Q:param(),threshold:param(),knee:param(),ratio:param(),attack:param(),release:param(),links:[],connect(n){this.links.push(n);return n},disconnect(){this.disconnected=true},start(){},stop(){stopped++}});
 const stream={id:'same-stream'};
 class AC{constructor(){created++;this.state='suspended';this.sampleRate=8000;this.currentTime=1;this.destination=node();listeners(this)}createGain(){return node()}createDynamicsCompressor(){return node()}createMediaStreamDestination(){return Object.assign(node(),{stream})}createBuffer(c,n){return {getChannelData:()=>new Float32Array(n)}}createOscillator(){return node()}createBufferSource(){return node()}createBiquadFilter(){return node()}resume(){this.state='running';this.emit('statechange');return Promise.resolve()}close(){this.state='closed';return Promise.resolve()}}
 const button=listeners({hidden:false}),player=listeners({paused:true,readyState:0,play(){if(this.reject)return Promise.reject(Error('autoplay'));this.paused=false;this.readyState=4;this.emit('playing');return Promise.resolve()},pause(){this.paused=true;this.emit('pause')}}),doc=listeners({hidden:false,querySelector:s=>s==='#unlock-audio'?button:player}),win=listeners({AudioContext:AC,navigator:{audioSession:{}}});
 const a=createLightAudio(win,doc);check(created===1&&a.stream===stream&&button.hidden===false,'single context and stream');check(!a.play('pick'),'blocked context');
 player.reject=true;a.enable();await Promise.resolve();await Promise.resolve();check(a.debug().direct===1&&button.hidden===false,'autoplay fallback');
 player.reject=false;button.emit('click');await Promise.resolve();check(a.debug().direct===0&&button.hidden&&win.navigator.audioSession.type==='playback','live routing');
 for(const event of ['waiting','pause','ended','error']){player.emit(event);check(a.debug().direct===1&&!button.hidden,'fallback '+event);player.emit('playing');check(a.debug().direct===0,'exclusive live '+event)}
 for(const name of Object.keys(layers)){a.context.currentTime+=1;check(a.play(name),'synthesis '+name);a.stopAll();check(a.debug().active===0,'cleanup '+name)}
 a.context.currentTime+=1;check(a.play('rotate')&&!a.play('rotate'),'throttle');a.setPaused(true);check(a.debug().active===0&&!a.play('hit'),'pause');a.setPaused(false);a.setEnabled(false);check(!a.play('hit'),'mute');a.setEnabled(true);a.setVolume(.5);check(a.getVolume()===.5,'volume');
 a.context.currentTime+=1;for(let i=0;i<100;i++)a.play('hit',.5+i/100);check(a.debug().active<=32,'voice cap');doc.hidden=true;doc.emit('visibilitychange');check(a.debug().active===0,'background cleanup');doc.hidden=false;doc.emit('visibilitychange');check(a.stream===stream&&created===1,'stream continuity');a.context.state='suspended';a.context.emit('statechange');check(a.debug().direct===1&&!button.hidden,'context suspended');a.enable();await Promise.resolve();check(a.debug().direct===0,'recover');check(stopped>0,'sources stopped');
}
if(typeof module!=='undefined')module.exports.run=run;
if(require.main===module)run((v,label)=>require('node:assert/strict').ok(v,label)).then(()=>console.log('Audio mock: PASS')).catch(e=>{console.error(e);process.exitCode=1});
