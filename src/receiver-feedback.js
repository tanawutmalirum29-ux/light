/* Receiver feedback separates incident light, precision acquisition and a stable
 * lock. The optical solver alone decides eligibility; this module never changes
 * wavelength energy or accepts a visually painted glow as a successful hit. */
(function(root){'use strict';
const DEFAULTS=Object.freeze({acquireSeconds:.30,releaseSeconds:.10,contactCooldown:.45});
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const number=(x,fallback=0)=>Number.isFinite(x)?x:fallback;
function validateSaved(saved,count){
 if(!Array.isArray(saved)||saved.length!==count)return false;
 return saved.every(s=>s&&typeof s.locked==='boolean'&&['charge','lossTime','glow'].every(k=>Number.isFinite(s[k]))&&s.charge>=0&&s.charge<=DEFAULTS.acquireSeconds+1e-8&&s.lossTime>=0&&s.lossTime<=DEFAULTS.releaseSeconds+1e-8&&s.glow>=0&&s.glow<=1);
}
function create(count){
 const fresh=()=>({energy:0,signal:0,contact:false,previousContact:false,qualifiesNow:false,locked:false,charge:0,lossTime:0,glow:0,pulseAge:99,contactAge:99,contactCooldown:0});
 let states=Array.from({length:count},fresh);
 function sync(measurements,eligible){
  states.forEach((s,i)=>{const q=measurements?.[i]||{};s.energy=Math.max(0,number(q.energy));s.signal=clamp(s.energy/Math.max(.1,number(q.thresholds?.minEnergy,1.6)),0,1);s.contact=s.energy>.005;s.qualifiesNow=!!eligible?.[i];});
 }
 function status(s){return s.locked?'locked':s.qualifiesNow?'acquiring':s.contact?'weak':'dark';}
 function read(){return states.map(s=>{
  const p=clamp(s.pulseAge/.52,0,1),c=clamp(s.contactAge/.28,0,1);
  return {status:status(s),progress:s.locked?1:clamp(s.charge/DEFAULTS.acquireSeconds,0,1),glow:s.glow,pulse:p<1?Math.sin(Math.PI*p)*Math.exp(-2*p):0,contactPulse:c<1?Math.sin(Math.PI*c)*Math.exp(-2*c):0,pulseAge:s.pulseAge,contactAge:s.contactAge,qualifiesNow:s.qualifiesNow,signal:s.signal,contact:s.contact};
 });}
 function hits(){return states.map(s=>s.locked&&s.qualifiesNow);}
 function advance(dt,qualificationDt=dt){
  const events={contacts:[],locked:[],lost:[]};dt=Math.max(0,number(dt));qualificationDt=Math.max(0,number(qualificationDt));
  if(dt===0&&qualificationDt===0)return events;
  states.forEach((s,i)=>{
   s.pulseAge=Math.min(99,s.pulseAge+dt);s.contactAge=Math.min(99,s.contactAge+dt);s.contactCooldown=Math.max(0,s.contactCooldown-dt);
   if(s.contact&&!s.previousContact&&s.contactCooldown===0&&!s.locked){s.contactAge=0;s.contactCooldown=DEFAULTS.contactCooldown;events.contacts.push(i);}
   s.previousContact=s.contact;
   if(s.qualifiesNow){
    s.lossTime=0;
    if(!s.locked){s.charge=Math.min(DEFAULTS.acquireSeconds,s.charge+qualificationDt);if(s.charge>=DEFAULTS.acquireSeconds-1e-9){s.locked=true;s.pulseAge=0;events.locked.push(i);}}
   }else if(s.locked){
    // Grace avoids repeated bounce/sound around a threshold. hits() still
    // removes score immediately whenever the real optical path is invalid.
    s.lossTime+=qualificationDt;
    if(s.lossTime>=DEFAULTS.releaseSeconds-1e-9){s.locked=false;s.charge=0;s.lossTime=0;events.lost.push(i);}
   }else{s.charge=0;s.lossTime=0;}
   const goal=s.qualifiesNow?(s.locked?1:.28+.22*s.charge/DEFAULTS.acquireSeconds):s.contact ? .07+.18*s.signal : 0;
   s.glow+=(goal-s.glow)*(1-Math.exp(-dt/(goal>s.glow ? .09 : .24)));
  });
  return events;
 }
 function reset(){states=Array.from({length:count},fresh);}
 function prime(measurements,eligible,{locked=false}={}){
  reset();sync(measurements,eligible);
  states.forEach(s=>{s.previousContact=s.contact;s.locked=locked&&s.qualifiesNow;s.charge=s.locked?DEFAULTS.acquireSeconds:0;s.glow=s.locked?1:s.contact ? .07+.18*s.signal : 0;});
 }
 function save(){return states.map(({charge,locked,lossTime,glow})=>({charge,locked,lossTime,glow}));}
 function restore(saved,measurements,eligible){
  if(!validateSaved(saved,count))throw Error('Invalid receiver feedback snapshot');
  prime(measurements,eligible);
  states.forEach((s,i)=>{const value=saved[i];s.locked=value.locked;s.charge=s.locked?DEFAULTS.acquireSeconds:s.qualifiesNow?value.charge:0;s.lossTime=s.locked&&!s.qualifiesNow?value.lossTime:0;s.glow=value.glow;});
 }
 return {sync,advance,read,hits,reset,prime,save,restore};
}
const api={create,validateSaved,DEFAULTS};root.LightReceivers=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
