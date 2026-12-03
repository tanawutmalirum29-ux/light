/* Physical room mechanisms. Input, light transport, collision and drawing share
   the same geometry; a mechanism's authored answer is never used by this engine. */
(function(root){'use strict';
const O=root.LightOptics||(typeof require!=='undefined'?require('./optics.js'):null);
const FILTER_BANDS=Object.freeze([null,O.coatings.redDichroic,O.coatings.greenDichroic,O.coatings.blueDichroic]);
const FILTER_LABELS=Object.freeze(['CLEAR','R','G','B']);
const controlled=c=>c.kind==='latch'||c.kind==='dual';
const isInteractive=c=>!controlled(c);
function count(c){return c.kind==='filter'?4:c.stops?.length||c.angles?.length||2;}
function initial(level){return (level.controls||[]).map(c=>Number.isInteger(c.initial)?c.initial:0);}
function valid(level,values){return Array.isArray(values)&&values.length===(level.controls?.length||0)&&values.every((v,i)=>Number.isInteger(v)&&v>=0&&v<count(level.controls[i]));}
function nextValue(c,v){return isInteractive(c)?(v+1)%count(c):v;}
function center(c,value=0){
 if(!c.stops?.length)return c.anchor||c.sensor||c.sensors?.[0]||{x:0,y:0};
 const v=O.clamp(value,0,c.stops.length-1),i=Math.min(Math.floor(v),c.stops.length-2);
 if(i<0)return {...c.stops[0]};
 const a=c.stops[i],b=c.stops[i+1],t=v-i;return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};
}
// Project onto the nearest rail segment. Fractional values are drag previews;
// saved mechanism state always contains the integer index of a parked stop.
function progress(c,p){
 let best=0,distance=Infinity;
 for(let i=0;i<(c.stops?.length||0)-1;i++){
  const a=c.stops[i],b=c.stops[i+1],dx=b.x-a.x,dy=b.y-a.y;
  const t=O.clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1),d=Math.hypot(p.x-a.x-dx*t,p.y-a.y-dy*t);
  if(d<distance){best=i+t;distance=d;}
 }return best;
}
function anchor(c,v=0,level=null){
 if(c.kind==='rail'||c.kind==='weight')return center(c,v);
 if(c.anchor)return c.anchor;
 if(c.kind==='source'&&level)return O.sourcesFor(level)[c.sourceIndex||0];
 const w=c.window||c.door?.wall||c.wall;
 if(w){const b=O.wallBounds(w);return {x:b.x+b.w/2,y:b.y+b.h/2};}
 return c.sensor||c.sensors?.[0]||{x:0,y:0};
}
const doorWall=(door,id)=>{const w=door?.wall||door;return w?{...w,id:w.id||id}:null;};
const plates=c=>c.plates||(c.door?[{stop:c.plateStop??1,door:c.door}]:[]);
function cutRect(rect,hole){
 const x=Math.max(rect.x,hole.x),y=Math.max(rect.y,hole.y),right=Math.min(rect.x+rect.w,hole.x+hole.w),bottom=Math.min(rect.y+rect.h,hole.y+hole.h);
 if(right<=x||bottom<=y)return [rect];
 return [{x:rect.x,y:rect.y,w:rect.w,h:y-rect.y},{x:rect.x,y:bottom,w:rect.w,h:rect.y+rect.h-bottom},
  {x:rect.x,y,w:x-rect.x,h:bottom-y},{x:right,y,w:rect.x+rect.w-right,h:bottom-y}].filter(r=>r.w>1e-7&&r.h>1e-7);
}
function railWalls(c,v){
 const p=center(c,v),size=c.size||{w:24,h:60};let pieces=[{x:-size.w/2,y:-size.h/2,...size}];
 for(const hole of c.holes||[])pieces=pieces.flatMap(r=>cutRect(r,hole));
 return pieces.map((r,i)=>({...r,x:p.x+r.x,y:p.y+r.y,id:c.holes?.length?c.id+'-panel-'+i:c.id,controlId:c.id}));
}
function rotatedRect(c,x,y,w,h,a,suffix){
 const p=anchor(c);return {id:c.id+'-'+suffix,controlId:c.id,shape:'polygon',points:[{x,y},{x:x+w,y},{x:x+w,y:y+h},{x,y:y+h}].map(v=>O.add(p,O.rot(v,a)))};
}
function tunnelWalls(c,v){
 const length=c.length??90,width=c.width??70,gap=O.clamp(c.aperture??24,2,width-2),rim=(width-gap)/2,a=(c.a||0)+Math.round(v)*Math.PI/2;
 return [rotatedRect(c,-length/2,-width/2,length,rim,a,'rim-a'),rotatedRect(c,-length/2,gap/2,length,rim,a,'rim-b')];
}
function obstacles(c,v){
 if(c.kind==='gate')return [doorWall(c.doors[1-Math.round(v)],c.id+'-door')].filter(Boolean);
 if(c.kind==='rail')return railWalls(c,v);
 if(c.kind==='weight')return plates(c).flatMap((p,i)=>Math.abs(v-p.stop)<1e-7?[]:[doorWall(p.door,c.id+'-door-'+i)]).filter(Boolean);
 if(c.kind==='latch'||c.kind==='dual')return v?[]:[doorWall(c.door||c.wall,c.id+'-door')].filter(Boolean);
 if(c.kind==='tunnel')return tunnelWalls(c,v);
 if(c.kind==='filter')return [{...c.window,id:c.window.id||c.id+'-window',controlId:c.id,spectralFilter:true,passBand:FILTER_BANDS[Math.round(v)],filterIndex:Math.round(v)}];
 return [];
}
// Kept for older room authors, which have exactly one shutter or solid panel.
function obstacle(c,v){return obstacles(c,v)[0]||null;}
function walls(level,values=initial(level),preview=null){
 if(!level.controls?.length)return level.walls||[];
 return [...(level.walls||[]),...level.controls.flatMap((c,i)=>obstacles(c,preview?.index===i?preview.value:values[i]))];
}
// A closing door must never overlap a player tool. Reserve its complete footprint
// at placement time, even while light can travel through the open doorway.
function placementWalls(level,values=initial(level),preview=null){
 const out=walls(level,values,preview).slice();
 for(const c of level.controls||[]){
  if(c.kind==='gate')out.push(...c.doors.map((d,i)=>doorWall(d,c.id+'-door-'+i)));
  else if(c.kind==='latch'||c.kind==='dual')out.push(doorWall(c.door||c.wall,c.id+'-door'));
  else if(c.kind==='weight')out.push(...plates(c).map((p,i)=>doorWall(p.door,c.id+'-door-'+i)));
  else if(c.kind==='tunnel')for(const v of [0,1])out.push(rotatedRect(c,-(c.length??90)/2,-(c.width??70)/2,c.length??90,c.width??70,(c.a||0)+v*Math.PI/2,'reserved-'+v));
 }
 return [...new Map(out.filter(Boolean).map(w=>[w.id,w])).values()];
}
function sources(level,values=initial(level)){
 const result=O.sourcesFor(level).map(s=>({...s}));
 for(const [i,c] of (level.controls||[]).entries())if(c.kind==='source'){
  const source=result[c.sourceIndex||0],a=c.angles?.[values[i]];if(source&&Number.isFinite(a))source.a=a;
 }return result;
}
function sensorDefinitions(level){
 const definitions=[];
 for(const [controlIndex,c] of (level.controls||[]).entries())if(controlled(c)){
  const items=c.kind==='latch'?[c.sensor]:(c.sensors||[]);
  for(const [sensorIndex,s] of items.entries())if(s){
   const radius=s.r??16,broadband=s.mode==='broadband'||s.mode===undefined&&s.i===undefined&&s.nm===undefined;
   const target={...s,id:s.id||c.id+'-sensor-'+sensorIndex,r:radius,i:s.i??(s.nm===undefined?2:O.bandFor(s.nm)),
    ...(broadband?{mode:'broadband',minBands:s.minBands??1}:{}),minReflections:s.minReflections??0,requiredTypes:s.requiredTypes||[],
    precision:{coreRadius:radius*.8,minEnergy:1.2,minBandEnergy:.45,...s.precision}};
   definitions.push({controlIndex,sensorIndex,target});
  }
 }return definitions;
}
function resolve(level,values=initial(level),tools=[],preview=null){
 let state=valid(level,values)?values.slice():initial(level);
 const optics=[...(level.fixed||[]),...tools],definitions=sensorDefinitions(level),targetCount=level.targets.length,
  allTargets=[...level.targets,...definitions.map(s=>s.target)],source=sources(level,state),seen=new Set();
 let activeWalls,measurement,sensors=[],stable=true;
 const evaluate=()=>{
  activeWalls=walls(level,state,preview);
  measurement=O.spectralBundle(source,optics,allTargets,activeWalls,level.requiredTypes||level.solution?.map(p=>p.type)||[]);
  sensors=definitions.map((s,i)=>({...s,receiver:measurement.receivers[targetCount+i],lit:measurement.hits[targetCount+i]}));
 };
 // Several real gates may open in succession. Iterate measured illumination,
 // never authored answer states. Cyclic live-door circuits fail closed.
 const maximum=Math.max(2,(level.controls?.length||0)*2+2);
 for(let pass=0;pass<maximum;pass++){
  seen.add(state.join(','));evaluate();const next=state.slice();
  for(const [i,c] of (level.controls||[]).entries())if(controlled(c)){
   const own=sensors.filter(s=>s.controlIndex===i),lit=own.length>0&&own.every(s=>s.lit);
   next[i]=c.kind==='latch'?(state[i]||lit?1:0):(lit?1:0);
  }
  if(next.every((v,i)=>v===state[i]))break;
  if(seen.has(next.join(','))||pass===maximum-1){
   stable=false;state=next.map((v,i)=>level.controls[i].kind==='dual'?0:v);evaluate();break;
  }
  state=next;
 }
 const hits=measurement.hits.slice(0,targetCount),bundle={...measurement,hits,receivers:measurement.receivers.slice(0,targetCount),count:hits.filter(Boolean).length};
 return {state,walls:activeWalls,sources:source,bundle,sensors,allTargets,stable,changed:state.some((v,i)=>v!==values[i])};
}
const api={initial,valid,count,isInteractive,nextValue,center,progress,anchor,obstacle,obstacles,walls,placementWalls,sources,sensorDefinitions,resolve,FILTER_BANDS,FILTER_LABELS};
root.LightRoomControls=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
