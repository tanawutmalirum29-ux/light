/* Editorial timing for a real optical solution. This module never changes
   sources, sensors, tool poses or the physical success condition. */
(function(root){'use strict';
const clamp=(value,minimum,maximum)=>Math.min(maximum,Math.max(minimum,value));
const number=(value,fallback)=>Number.isFinite(value)?value:fallback;
const palette=p=>Object.freeze({...p,background:p.bottom,board:p.top,border:p.frame,grid:p.accent+'0b'});
const palettes=Object.freeze({
 harbor:palette({id:'harbor',name:'Harbor Glass',top:'#102b34',bottom:'#06131b',accent:'#74d9c6',muted:'#719fa5',frame:'#27464e'}),
 focus:palette({id:'focus',name:'Focus Hall',top:'#172737',bottom:'#080f1b',accent:'#9fc7f5',muted:'#8196b5',frame:'#314257'}),
 observatory:palette({id:'observatory',name:'Observatory',top:'#201d3c',bottom:'#0b0c1a',accent:'#b6a8ef',muted:'#9289b2',frame:'#3b345b'}),
 beamworks:palette({id:'beamworks',name:'Beamworks',top:'#30281d',bottom:'#130f0a',accent:'#e6bd75',muted:'#a99b7e',frame:'#514731'}),
 studio:palette({id:'studio',name:'Color Studio',top:'#291e34',bottom:'#100c18',accent:'#dc9bcf',muted:'#aa86a8',frame:'#4d3552'}),
 dock:palette({id:'dock',name:'Dock Station',top:'#122d38',bottom:'#061219',accent:'#76cbd8',muted:'#789fac',frame:'#294956'}),
 lighthouse:palette({id:'lighthouse',name:'The Lighthouse',top:'#192c35',bottom:'#060f18',accent:'#ead5a0',muted:'#99a8ad',frame:'#3f5058'})
});
const aliases=Object.freeze({'greenhouse':'harbor','harbor-greenhouse':'harbor','focus-hall':'focus','color-studio':'studio','color':'studio','dock-station':'dock'});
function themeFor(level){
 const requested=level?.puzzle?.theme||level?.theme;
 if(palettes[requested])return palettes[requested];
 if(palettes[aliases[requested]])return palettes[aliases[requested]];
 const source=level?.puzzle?.sourceNumber||level?.displayNumber||1;
 return palettes[source<=36?'harbor':source<=72?'focus':source<=108?'observatory':source<=144?'beamworks':source<=180?'studio':source<=200?'dock':'lighthouse'];
}
function isCinematic(level){return level?.revision==='cinematic-216-1';}
function profile(level){
 const spec=level?.cinematic||{},difficulty=level?.puzzle?.difficulty||'medium';
 const complex=difficulty==='hard'||difficulty==='mega';
 return Object.freeze({
  openingHold:clamp(number(spec.openingHold,complex?.95:.72),.45,1.6),
  settleHold:clamp(number(spec.settleHold,.28),.2,.75),
  turningHold:clamp(number(spec.turningHold,complex?.88:.74),.45,1.3),
  finalHold:clamp(number(spec.finalHold,difficulty==='mega'?4.5:complex?3.8:3.2),1.5,10),
  cadence:clamp(number(spec.cadence,complex?1.04:1),.75,1.3),
  turningPoints:Object.freeze(Array.isArray(spec.turningPoints)?spec.turningPoints.filter(n=>Number.isInteger(n)&&n>=0):[]),
  palette:themeFor(level)
 });
}
// Distances are in the undistorted optical/portrait coordinate system. Short
// reaches are quick; long moves remain readable without a fixed 2-second wait.
function timing(kind,{level=null,distance=0,angle=0,critical=false}={}){
 const p=profile(level),d=clamp(number(distance,0),0,1600),a=Math.abs(number(angle,0));
 const times={
  move:clamp(.27+d/900,.30,1.15),
  lift:clamp(.60+d/600,.82,1.85),
  drag:clamp(.46+d/370,.52,1.55),
  rail:clamp(.48+d/320,.60,1.65),
  rotate:clamp(.52+a/2.4,.55,1.55),
  switch:.32,
  return:.34,
  hold:critical?p.turningHold:p.settleHold
 };
 if(!Object.hasOwn(times,kind))throw Error('Unknown cinematic action: '+kind);
 return Number((kind==='hold'&&critical?Math.max(.7,times[kind]*p.cadence):times[kind]*p.cadence).toFixed(4));
}
function timeline(steps,level){
 let time=0;
 const beats=steps.map(([kind,duration,label],index)=>{
  const beat=Object.freeze({index,kind,label,start:Number(time.toFixed(4)),duration});time+=duration;return beat;
 });
 return Object.freeze({duration:Number(time.toFixed(4)),estimatedClipDuration:Number((time+profile(level).finalHold).toFixed(2)),beats:Object.freeze(beats)});
}
const api={palettes,isCinematic,themeFor,profile,timing,timeline};
root.LightCinematicDirector=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
