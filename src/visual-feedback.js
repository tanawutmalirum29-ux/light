/* Presentation only. The room solver owns every sensor and door state; receiver
 * eligibility comes from the existing receiver feedback. These effects never
 * trace rays, change geometry, write room values or contribute to the score. */
(function(root){'use strict';
const O=root.LightOptics||(typeof require!=='undefined'?require('./optics.js'):null);
const BOARD=O?.B||{x:35,y:80,w:890,h:540};
const TINTS=['#76d9cf','#f3bf6d','#a8b9ff','#eea3cd'];
const finite=(n,fallback=0)=>Number.isFinite(n)?n:fallback;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const point=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y);
const rotate=(p,a)=>({x:p.x*Math.cos(a)-p.y*Math.sin(a),y:p.x*Math.sin(a)+p.y*Math.cos(a)});
const copyPoint=p=>({x:p.x,y:p.y});
const rgba=(hex,a)=>{const h=/^#[0-9a-f]{6}$/i.test(hex||'')?hex:'#9fe9d2';return `rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${clamp(a,0,1)})`;};
function bounds(w){
 if(!w)return null;
 if(w.shape==='circle'&&point(w)&&Number.isFinite(w.r))return {x:w.x-w.r,y:w.y-w.r,w:w.r*2,h:w.r*2};
 if(w.shape==='polygon'&&w.points?.length){const xs=w.points.map(p=>p.x),ys=w.points.map(p=>p.y),x=Math.min(...xs),y=Math.min(...ys);return {x,y,w:Math.max(...xs)-x,h:Math.max(...ys)-y};}
 return ['x','y','w','h'].every(k=>Number.isFinite(w[k]))?{x:w.x,y:w.y,w:w.w,h:w.h}:null;
}
function inspect(scene,room=[],sensors=[],hits=[]){
 const controls=[];
 for(const [index,c] of (scene?.controls||[]).entries()){
  if(c.kind!=='latch'&&c.kind!=='dual')continue;
  const wall=c.door?.wall||c.door||c.wall,b=bounds(wall);
  if(!b)continue;
  const door=point(c.door?.center)?copyPoint(c.door.center):{x:b.x+b.w/2,y:b.y+b.h/2};
  const definitions=c.kind==='latch'?[c.sensor]:c.sensors||[];
  const own=definitions.map((definition,sensorIndex)=>{
   const measured=(sensors||[]).find(s=>s.controlIndex===index&&s.sensorIndex===sensorIndex);
   const target=measured?.target||definition;
   return {sensorIndex,lit:measured?.lit===true,target:point(target)?{...copyPoint(target),r:Math.max(1,finite(target.r,16))}:null};
  });
  controls.push({id:c.id||String(index),controlIndex:index,kind:c.kind,door,bounds:b,tint:TINTS[index%TINTS.length],open:room?.[index]===1,
   total:definitions.length,litCount:own.filter(s=>s.lit).length,sensors:own});
 }
 return {controls,hits:(scene?.targets||[]).map((_,i)=>hits?.[i]===true)};
}
function rounded(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function glow(ctx,p,r,color,strength){
 if(strength<=.001)return;
 const gradient=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r);
 gradient.addColorStop(0,rgba(color,strength));gradient.addColorStop(.42,rgba(color,strength*.43));gradient.addColorStop(1,rgba(color,0));
 ctx.fillStyle=gradient;ctx.fillRect(p.x-r,p.y-r,r*2,r*2);
}
function clip(ctx,board){ctx.beginPath();ctx.roundRect(board.x+1,board.y+1,board.w-2,board.h-2,16);ctx.clip();}
function rectPoints(b){return [{x:b.x,y:b.y},{x:b.x+b.w,y:b.y},{x:b.x+b.w,y:b.y+b.h},{x:b.x,y:b.y+b.h}];}
function projection(points,origin,angle,pad=0){
 const ps=points.map(p=>rotate({x:p.x-origin.x,y:p.y-origin.y},angle));
 const xs=ps.map(p=>p.x),ys=ps.map(p=>p.y),x=Math.min(...xs)-pad,y=Math.min(...ys)-pad;
 return {x,y,w:Math.max(...xs)+pad-x,h:Math.max(...ys)+pad-y};
}
function obstacleRects(scene,placed,walls,origin,angle,sensors){
 const rectangles=[],circle=(p,r)=>{if(point(p)){const q=rotate({x:p.x-origin.x,y:p.y-origin.y},angle);rectangles.push({x:q.x-r,y:q.y-r,w:r*2,h:r*2});}};
 for(const target of scene?.targets||[])circle(target,finite(target.r,18)+22);
 for(const sensor of sensors)if(sensor.target)circle(sensor.target,sensor.target.r+23);
 for(const source of [scene?.source,...(scene?.extraSources||[])])circle(source,30);
 for(const tool of [...(scene?.fixed||[]),...(placed||[])]){
  if(tool.placed===false||!point(tool))continue;
  const geometry=O?.TYPES?.[tool.type]?O.geom(tool):null;
  if(geometry?.length)rectangles.push(projection(geometry,origin,angle,9));else circle(tool,28);
 }
 for(const wall of walls||scene?.walls||[]){const b=bounds(wall);if(b)rectangles.push(projection(rectPoints(b),origin,angle,5));}
 for(const c of scene?.controls||[]){
  if(c.kind==='latch'||c.kind==='dual')continue;
  if(point(c.anchor))circle(c.anchor,35);
  for(const stop of c.stops||[])circle(stop,28);
 }
 return rectangles;
}
function badgePosition(control,options,allSensors,used){
 const {scene,placed,walls}=options,board=options.board||BOARD,angle=finite(options.angle),width=84,height=24;
 const door=control.door,projected=projection(rectPoints(control.bounds),door,angle);
 const side=Math.max(Math.abs(projected.x),Math.abs(projected.x+projected.w))+width/2+13;
 const vertical=Math.max(Math.abs(projected.y),Math.abs(projected.y+projected.h))+height/2+14;
 const candidates=[{x:side,y:0},{x:0,y:vertical},{x:0,y:-vertical-12},{x:-side,y:0},
  {x:side,y:36},{x:-side,y:36},{x:side,y:-36},{x:-side,y:-36},
  {x:side+22,y:0},{x:0,y:vertical+30},{x:0,y:-vertical-42}];
 const obstacles=obstacleRects(scene,placed,walls,door,angle,allSensors);
 // Reserve other status badges too. No panel is preferable to a panel hiding
 // the real optic or receiver in a crowded room; the door status stays visible.
 for(const previous of used)obstacles.push(projection(previous,door,angle,5));
 for(const p of candidates){
  const r={x:p.x-width/2,y:p.y-height/2,w:width,h:height};
  const corners=rectPoints(r).map(q=>{const v=rotate(q,-angle);return {x:door.x+v.x,y:door.y+v.y};});
  if(corners.some(q=>q.x<board.x+8||q.x>board.x+board.w-8||q.y<board.y+8||q.y>board.y+board.h-8))continue;
  if(obstacles.some(q=>r.x<q.x+q.w&&r.x+r.w>q.x&&r.y<q.y+q.h&&r.y+r.h>q.y))continue;
  const offset=rotate(p,-angle);used.push(corners);return {x:door.x+offset.x,y:door.y+offset.y,width,height};
 }
 return null;
}
function create({reducedMotion=false,language='en'}={}){
 let currentScene=null,facts={controls:[],hits:[]},motion=[],receiverGlows=[],elapsed=0;
 function reset(scene=null,room=[],sensors=[],hits=[]){
  currentScene=scene;facts=inspect(scene,room,sensors,hits);elapsed=0;
  motion=facts.controls.map(c=>({id:c.id,openAge:99,sensors:c.sensors.map(()=>({age:99}))}));
  receiverGlows=facts.hits.map(hit=>hit?1:0);
 }
 function sync(scene,room=[],sensors=[],hits=[]){
  if(scene!==currentScene){reset(scene,room,sensors,hits);return;}
  const next=inspect(scene,room,sensors,hits);
  const previous=new Map(facts.controls.map((c,i)=>[c.id,{facts:c,motion:motion[i]}]));
  motion=next.controls.map(c=>{
   const old=previous.get(c.id);
   return {id:c.id,openAge:old?(!old.facts.open&&c.open?0:old.motion.openAge):99,
    sensors:c.sensors.map((s,i)=>({age:old?(!old.facts.sensors[i]?.lit&&s.lit?0:old.motion.sensors[i]?.age??99):99}))};
  });
  receiverGlows=next.hits.map((_,i)=>receiverGlows[i]||0);facts=next;
 }
 function advance(dt){
  dt=Math.max(0,finite(dt));if(!dt)return;
  elapsed=(elapsed+dt)%3600;
  for(const m of motion){m.openAge=Math.min(99,m.openAge+dt);for(const sensor of m.sensors)sensor.age=Math.min(99,sensor.age+dt);}
  receiverGlows=receiverGlows.map((value,i)=>{const goal=facts.hits[i]?1:0;return reducedMotion?goal:value+(goal-value)*(1-Math.exp(-dt/(goal? .14:.28)));});
 }
 function view(options){
  const scene=options.scene||currentScene;
  // A preview may draw through this instance without changing its live state.
  // Passing its real measurements produces an honest, static presentation.
  const same=scene===currentScene;
  let latest=same?facts:inspect(scene);
  if(options.room||options.sensors||options.hits){
   const room=options.room||(same?facts.controls.reduce((values,c)=>{values[c.controlIndex]=c.open?1:0;return values;},[]):[]);
   const sensors=options.sensors||(same?facts.controls.flatMap(c=>c.sensors.map(s=>({controlIndex:c.controlIndex,sensorIndex:s.sensorIndex,target:s.target,lit:s.lit}))):[]);
   latest=inspect(scene,room,sensors,options.hits||(same?facts.hits:[]));
  }
  const animated=same?motion:[];
  return {scene,facts:latest,motion:animated,glows:same?receiverGlows:latest.hits.map(hit=>hit?1:0),reduced:options.reducedMotion??reducedMotion};
 }
 function drawBackground(ctx,options={}){
  const state=view(options),scene=state.scene;if(!ctx||!scene)return;
  const board=options.board||BOARD;ctx.save();clip(ctx,board);
  for(const [i,target] of (scene.targets||[]).entries()){
   if(!point(target)||!state.facts.hits[i])continue;
   const strength=state.reduced?1:state.glows[i]||0;
   // Mixed/broadband target.i is a bookkeeping band, not the measured color.
   // Use the real received spectrum for those modes, with a neutral fallback.
   const measuredColor=options.receivers?.[i]?.hex;
   const color=target.mode==='mixed'||target.mode==='broadband'?(measuredColor||'#c8f4e4'):(O?.colors?.[target.i]?.hex||measuredColor||'#c8f4e4');
   // Local reflected ambience stays behind hardware and the real spectral field.
   glow(ctx,target,116,color,.105*strength);
   const edges=[{x:board.x+4,y:target.y},{x:board.x+board.w-4,y:target.y},{x:target.x,y:board.y+4},{x:target.x,y:board.y+board.h-4}];
   const nearest=edges.sort((a,b)=>Math.hypot(a.x-target.x,a.y-target.y)-Math.hypot(b.x-target.x,b.y-target.y))[0];
   if(Math.hypot(nearest.x-target.x,nearest.y-target.y)<150)glow(ctx,nearest,80,color,.07*strength);
  }
  for(const [i,c] of state.facts.controls.entries()){
   if(c.open)glow(ctx,c.door,34,'#9ce6bf',c.kind==='latch'&&c.litCount===0?.085:.13);
   if(state.reduced)continue;
   const animation=state.motion[i];
   for(const [j,sensor] of c.sensors.entries()){
    const age=animation?.sensors[j]?.age??99;if(!sensor.lit||!sensor.target||age>=.92)continue;
    const from=sensor.target,dx=c.door.x-from.x,dy=c.door.y-from.y,length=Math.hypot(dx,dy);
    if(length<sensor.target.r+15)continue;
    // Tiny square electrical packets follow only the already drawn control
    // wire, never a proposed or solved optical path. A single activation burst.
    for(const lag of [0,.075,.15]){
     const t=(age-lag)/.72;if(t<=0||t>=1)continue;
     const distance=sensor.target.r+7+(length-sensor.target.r-15)*t;
     const p={x:from.x+dx/length*distance,y:from.y+dy/length*distance};
     ctx.fillStyle=rgba(c.tint,.8*(1-lag*2));ctx.fillRect(p.x-1.7,p.y-1.7,3.4,3.4);
    }
   }
  }
  ctx.restore();
 }
 function drawForeground(ctx,options={}){
  const state=view(options),scene=state.scene;if(!ctx||!scene)return;
  const angle=finite(options.angle),board=options.board||BOARD,used=[],allSensors=state.facts.controls.flatMap(c=>c.sensors);
  const lang=options.language||language;ctx.save();clip(ctx,board);
  for(const [i,c] of state.facts.controls.entries()){
   const age=state.motion[i]?.openAge??99;
   if(c.open){
    const b=c.bounds,color=c.kind==='latch'&&c.litCount===0?'#98dec0':'#b5f6ce';
    // End caps leave the traversable opening clear. They identify stored
    // latch state even after the sensor's incident light has gone away.
    ctx.strokeStyle=rgba(color,.72);ctx.lineWidth=2;ctx.beginPath();
    if(b.w>=b.h){ctx.moveTo(b.x,b.y);ctx.lineTo(b.x,b.y+b.h);ctx.moveTo(b.x+b.w,b.y);ctx.lineTo(b.x+b.w,b.y+b.h);}
    else{ctx.moveTo(b.x,b.y);ctx.lineTo(b.x+b.w,b.y);ctx.moveTo(b.x,b.y+b.h);ctx.lineTo(b.x+b.w,b.y+b.h);}
    ctx.stroke();
    if(!state.reduced&&age<.7){ctx.strokeStyle=rgba(color,.36*(1-age/.7));ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(c.door.x,c.door.y,12+age*19,0,Math.PI*2);ctx.stroke();}
   }
   const badge=badgePosition(c,{...options,scene},allSensors,used);if(!badge)continue;
   ctx.save();ctx.translate(badge.x,badge.y);ctx.rotate(-angle);
   rounded(ctx,-badge.width/2,-badge.height/2,badge.width,badge.height,8);
   ctx.fillStyle='rgba(8,24,34,.94)';ctx.fill();ctx.strokeStyle=c.open?'#6fbd9a':'#496675';ctx.lineWidth=1;ctx.stroke();
   ctx.textBaseline='middle';ctx.textAlign='center';ctx.font='700 10px system-ui, sans-serif';
   if(c.kind==='dual'){
    for(let j=0;j<Math.min(c.total,3);j++){
     const on=c.sensors[j]?.lit,x=-29+j*10;
     rounded(ctx,x-3,-3,6,6,1.4);ctx.fillStyle=on?'#a3efbe':'#253f4e';ctx.fill();ctx.strokeStyle=on?'#b7f6cf':'#5b7886';ctx.lineWidth=.8;ctx.stroke();
    }
    ctx.fillStyle=c.open?'#c2f7d4':'#bed2dc';ctx.font='700 11px system-ui, sans-serif';ctx.fillText(`${c.litCount} / ${c.total}`,13,0);
   }else{
    ctx.strokeStyle=c.open?'#a3efbe':'#91a7b4';ctx.lineWidth=1.5;ctx.lineCap='round';
    rounded(ctx,-32,-1,9,7,1.6);ctx.stroke();ctx.beginPath();
    if(c.open){ctx.moveTo(-30,-1);ctx.lineTo(-30,-4);ctx.quadraticCurveTo(-27,-9,-23,-5);}
    else{ctx.moveTo(-30,-1);ctx.lineTo(-30,-4);ctx.quadraticCurveTo(-27.5,-8,-25,-4);ctx.lineTo(-25,-1);}
    ctx.stroke();ctx.fillStyle=c.open?'#c2f7d4':'#bdced8';ctx.font=`700 ${lang==='th'?11:9.5}px system-ui, sans-serif`;
    ctx.fillText(lang==='th'?(c.open?'เก็บแล้ว':'ล็อก'):(c.open?'STORED':'LOCKED'),8,0);
   }
   ctx.restore();
  }
  ctx.restore();
 }
 function draw(ctx,options={}){if(options.pass==='foreground')drawForeground(ctx,options);else if(options.pass==='background')drawBackground(ctx,options);else{drawBackground(ctx,options);drawForeground(ctx,options);}}
 function read(){return {controls:facts.controls.map((c,i)=>({...c,door:{...c.door},bounds:{...c.bounds},sensors:c.sensors.map((s,j)=>({...s,target:s.target?{...s.target}:null,signalAge:motion[i]?.sensors[j]?.age??99})),openAge:motion[i]?.openAge??99})),hits:facts.hits.slice(),receiverGlows:receiverGlows.slice(),elapsed,reducedMotion};}
 return {reset,sync,advance,drawBackground,drawForeground,draw,read};
}
const api={create};root.LightVisualFeedback=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
