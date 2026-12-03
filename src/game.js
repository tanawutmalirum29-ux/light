(function(){'use strict';
const R=LightRoomControls,O=LightOptics,L=LightLevels,C=LightChoreography,P=LightPortrait,{W,H,B,colors,V,dist,clamp,angleDiff,geom,isMirror,score}=O;
const canvas=document.querySelector('#game'),$=s=>document.querySelector(s),ui=$('#ui');
let ctx=canvas.getContext('2d'),preview=null,previewRenderer=null;
const order=globalThis.LightLevelOrder,campaign=globalThis.LightCampaignLength,lessons=globalThis.LightLevelLessons;
let legacyTopDrop=false;
const state={level:order[0],bot:true,speed:1,paused:false,autoNext:false,hud:true,showCursor:true,showBundle:true,cinematic:true,format:'portrait',audio:true};
const legacyFormats=new Set(['portrait','landscape','square','fullhd']);
let botStep=-1,botDone=false,waiting=false,finish=null,sparks=[],level,objects=[],selected=null,result,spectralRays=[],receivers=[],dirty=true,hosted=false,elapsed=0,intro=0,winTime=0,complete=false,phase='Ready',pointer={x:480,y:670,down:false,visible:false},queue=[],job=null,drag=null,clock=0,last=0,layout={s:1,x:0,y:0},sound=null,roundSound=false,lastSecond=-1,starEvents=[],opticalPaths=new Set(),rotationSound=0,prevCount=0,recordPrepared=false,uiDirty=true;
const lightRenderer=LightRenderer.create(document,W,H);
let receiverFeedback;
let room=[],roomPreview=null,activeWalls=[],activeSources=[],roomSensors=[],fieldTargets=[],hintStep=0,undoStack=[];
function updateRoom(next,preview=null){
 // Passive controls are driven only by light; the bot and pointer share this rule.
 next=next.map((value,i)=>R.isInteractive(level.controls[i])?value:room[i]);
 if(next.every((v,i)=>v===room[i])&&preview?.index===roomPreview?.index&&preview?.value===roomPreview?.value)return true;
 const walls=R.walls(level,next,preview);
 // A shutter or screen must not clip through an optic. Failed inputs are reversible.
 if([...(level.fixed||[]),...objects].some(p=>p.placed&&!O.toolFits(p,walls)))return false;
 room=next.slice();roomPreview=preview;activeWalls=walls;changed();return true;
}
function moveScreen(i,q){
 const value=R.progress(level.controls[i],q);
 updateRoom(room,{index:i,value});
}
function dropScreen(i,cancel=false){
 const next=room.slice(),preview=roomPreview;
 if(!cancel&&preview?.index===i)next[i]=Math.round(preview.value);
 if(!updateRoom(next))updateRoom(room);
}
function rememberMove(){if(!state.bot&&!finish&&!waiting){undoStack.push({room:room.slice(),objects:objects.map(p=>({...p})),selected});if(undoStack.length>80)undoStack.shift();}}
function undoMove(){
 if(!undoStack.length||finish||waiting)return;
 const previous=undoStack.pop();setBot(false);room=previous.room;objects=previous.objects;selected=previous.selected;roomPreview=null;drag=null;
 activeWalls=R.walls(level,room);pointer.down=false;receiverFeedback=LightReceivers.create(level.targets.length);changed();recalc();sfx('return');
}
function requestHint(){hintStep=Math.min(hintStep+1,level.hints?.length||0);uiDirty=true;}
function hintText(){return hintStep?level.hints[hintStep-1]:'แตะขอคำใบ้เมื่อต้องการ เริ่มจากดูว่าลำแสงหยุดที่ไหน';}
function tunnelKnob(c,value){return O.add(c.anchor,O.rot(V(0,-(c.width||70)*.5-12),(c.a||0)+Math.round(value)*Math.PI/2));}
function roomControlAt(q){
 let nearest=-1,best=Infinity;
 for(const [i,c] of (level.controls||[]).entries()){
  if(!R.isInteractive(c))continue;
  const center=dist(q,R.anchor(c,room[i],level)),knob=c.kind==='tunnel'?dist(q,tunnelKnob(c,room[i])):Infinity;
  const distance=center<29?center:knob<18?knob:Infinity;
  if(distance<best){nearest=i;best=distance;}
 }
 return nearest;
}

const bandAt=(i,scene=level)=>scene.targets[i].i??i;
const detectorColor=(i,scene=level)=>scene.targets[i].mode==='mixed'?'#ffe04c':scene.targets[i].mode==='broadband'?'#e8f6ff':colors[bandAt(i,scene)].hex;
const detectorLock=(i,scene=level,values=receivers)=>scene.targets[i].mode==='mixed'?values[i].hex:scene.targets[i].mode==='broadband'?'#f2fbff':confirmationColors[bandAt(i,scene)];
const starX=i=>320+(i-(level.targets.length-1)/2)*70;
let receiverVisuals=[],opticalHits=[];
// Confirmation is an instrument indicator, separate from the incident-light
// measurement. Lift its darker colors gently in linear light so every locked
// receiver stays readable; the actual receiving disk keeps its measured color.
function confirmationTint(hex){
 const rgb=hex.slice(1).match(/../g).map(v=>{const c=parseInt(v,16)/255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4;});
 const y=rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722,lift=clamp((.48-y)/(1-y),0,.36);
 return '#'+rgb.map(c=>{const v=c+(1-c)*lift,s=v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055;return Math.round(s*255).toString(16).padStart(2,'0');}).join('');
}
const confirmationColors=colors.map(c=>confirmationTint(c.hex));
const names={prism:'Prism',mirror:'Flat mirror',convexLens:'Convex lens',concaveLens:'Concave lens',concaveMirror:'Concave mirror',convexMirror:'Convex mirror',beamSplitter:'Beam splitter',redDichroic:'Red dichroic',greenDichroic:'Green dichroic',blueDichroic:'Blue dichroic'};
function initAudio(){sound=createLightAudio(window,document);}
function unlock(){sound?.enable();}
function sfx(name,pitch=1,level=1){if(state.audio&&!state.paused&&!recordPrepared&&!waiting)sound?.play(name,pitch,level);}
function syncPauseAudio(){sound?.setPaused(state.paused||recordPrepared||!!preview?.isOpen());}
function setPause(v){state.paused=!!v;syncPauseAudio();uiDirty=true;}
// Single timeline drives rendering, score reveal and matching sound cues.
const RESULT_TIMING=Object.freeze({panel:.18,launch:.24,stagger:.085,rise:.16,fall:.16,flight:.34});
function resultCue(i,k){const t=RESULT_TIMING;return t.launch+i*t.stagger+[0,t.rise,t.rise+t.fall+t.flight][k];}
function resultPresentation(time=winTime){if(!finish)return null;const earned=finish.earned,landed=earned.filter((v,i)=>v&&time>=resultCue(i,2)).length;const end=Math.max(RESULT_TIMING.launch,...earned.map((v,i)=>v?resultCue(i,2):0));return {panelAlpha:smooth(time/RESULT_TIMING.panel),slots:time>=RESULT_TIMING.panel,landed,done:time>=end,launched:earned.map((v,i)=>v&&time>=resultCue(i,0))};}
function updateSound(dt){if(waiting||state.paused||recordPrepared)return;if(!roundSound){roundSound=true;sfx(intro>0?'intro':'start');}if(finish){for(let i=0;i<level.targets.length;i++){if(!finish.earned[i])continue;for(let k=0;k<3;k++){const at=resultCue(i,k),key=i*3+k;if(winTime>=at&&!starEvents.includes(key)){starEvents.push(key);sfx(['starRise','starFall','starLand'][k],[1,1.122,1.26,1.498,1.682][i],.78);}}}}else if(intro<=0){let sec=Math.ceil(level.limit-elapsed);if(sec!==lastSecond){lastSecond=sec;if(sec>0&&sec<=5)sfx(sec===5?'warning':'tick',sec===1?1.3:1);}}rotationSound=Math.max(0,rotationSound-dt);}
function rotateSound(){if(rotationSound<=0){sfx('rotate');rotationSound=.12;}}
function setFormat(){state.format='portrait';if(canvas.width!==1080||canvas.height!==1920){canvas.width=1080;canvas.height=1920;}draw();uiDirty=true;}
function trayPos(i){return P.toolTrayPos(i,objects);}
function trayInventory(){return P.trayGroups(objects,pointer.down?selected:null);}
function reset(i=state.level,ready=false,musicOffset=0){botStep=-1;botDone=false;legacyTopDrop=false;sound?.stopAll();sound?.restartMusic(false);syncPauseAudio();sound?.restartMusic(!ready,musicOffset);roundSound=false;lastSecond=-1;starEvents=[];opticalPaths.clear();rotationSound=0;state.level=clamp(Math.floor(Number(i)||0),0,L.length-1);level=L[state.level];room=R.initial(level);roomPreview=null;activeWalls=R.walls(level,room);roomSensors=[];activeSources=R.sources(level,room);fieldTargets=level.targets;hintStep=0;undoStack=[];waiting=ready;finish=null;receiverFeedback=LightReceivers.create(level.targets.length);receiverVisuals=receiverFeedback.read();opticalHits=level.targets.map(()=>false);sparks=[];objects=level.solution.map(p=>({...p,x:0,y:0,a:-P.angleFor(state.level),placed:false,...level.starts?.[p.id]}));selected=level.initialSelection??null;queue=[];job=null;drag=null;elapsed=0;intro=state.cinematic?.8:0;winTime=0;complete=false;prevCount=0;pointer={...P.unproject(V(P.W/2,1036),state.level),down:false,visible:false};phase=waiting?'Press Start experiment':'Ready';dirty=true;uiDirty=true;recalc();if(state.bot&&!waiting)makePlan();draw();}
function finishRound(reason){if(finish||waiting)return;finish={reason,stars:result.count,earned:result.hits.slice(),time:Math.min(elapsed,level.limit)};complete=reason==='solved';if(state.bot)botDone=true;winTime=0;phase=complete?(isCampaignFinale()?'Campaign complete':'Spectrum complete'):'Time expired';queue=[];job=null;drag=null;selected=null;pointer.down=false;pointer.visible=false;uiDirty=true;sfx(complete?'win':'timeout');}
function syncReceiverResult(){
 const hits=receiverFeedback.hits();receiverVisuals=receiverFeedback.read();
 result={...result,hits,count:hits.filter(Boolean).length};
 if(prevCount!==result.count)uiDirty=true;prevCount=result.count;
}
function recalc(){
 if(!dirty||!level)return;
 const simulation=R.resolve(level,room,objects,roomPreview),bundle=simulation.bundle;
 room=simulation.state;activeWalls=simulation.walls;activeSources=simulation.sources;roomSensors=simulation.sensors;fieldTargets=simulation.allTargets;
 result=score(activeSources,[...(level.fixed||[]),...objects],level.targets,activeWalls);
 spectralRays=bundle.samples;receivers=bundle.receivers;opticalHits=bundle.hits;
 receiverFeedback.sync(receivers,opticalHits);syncReceiverResult();
 lightRenderer.setField(spectralRays,activeWalls,fieldTargets);dirty=false;
 if(!finish&&!waiting){const seen=new Set(result.rays.flatMap(r=>r.path));for(const type of seen)if(!opticalPaths.has(type))sfx(type==='prism'?'prism':isMirror(type)?'reflect':'lens',1,.65);opticalPaths=seen;}
 uiDirty=true;
}
function advanceReceivers(dt,qualificationDt=dt){
 const events=receiverFeedback.advance(dt,qualificationDt);syncReceiverResult();
 if(finish||waiting)return;
 for(const i of events.locked){
  sfx('hit',[1,1.122,1.26,1.498,1.682][i],.8);
  const t=level.targets[i];
  for(let j=0;j<7;j++){const a=j*O.TAU/7,v=19+(j%3)*7,velocity=P.unprojectVector(V(Math.cos(a)*v,Math.sin(a)*v-8),state.level);sparks.push({x:t.x,y:t.y,vx:velocity.x,vy:velocity.y,age:0,hex:detectorColor(i)});}
 }
 // The physical receivers decide success, not the tail of the bot animation.
 if(result.count===level.targets.length&&objects.every(p=>p.placed)&&!roomPreview&&drag?.kind!=='rail')finishRound('solved');
}
function changed(){dirty=true;uiDirty=true;}
function setBot(v){v=!!v;if(v===state.bot)return;state.bot=v;job=null;queue=[];drag=null;pointer.down=false;if(v&&!finish&&!waiting){reset(state.level);}else if(!v){if(roomPreview)updateRoom(room);pointer.visible=false;phase=finish?phase:'Manual control';}uiDirty=true;}
function select(id){selected=objects.find(p=>p.id===id)?.id||null;uiDirty=true;}
function active(){return objects.find(p=>p.id===selected);}
function place(p,x,y){if(p.lockedPosition)return false;const q={...p,x:clamp(x,B.x+18,B.x+B.w-18),y:clamp(y,B.y+18,B.y+B.h-18),placed:true};if(!O.toolFits(q,R.placementWalls(level,room,roomPreview)))return false;Object.assign(p,q);changed();return true;}
function turn(p,a){if(p.lockedAngle||!O.toolFits({...p,a},R.placementWalls(level,room,roomPreview)))return false;p.a=a;changed();return true;}
function putBack(){if(finish||waiting)return;const p=active();if(p&&!p.lockedPosition){setBot(false);rememberMove();p.placed=false;p.a=-P.angleFor(state.level);selected=null;changed();sfx('return');}}
function editSelected(prop,v){if(finish||waiting)return;const p=active();if(!p||!p.placed||!Number.isFinite(Number(v)))return;setBot(false);rememberMove();if(prop==='a'){if(turn(p,Number(v)*Math.PI/180-P.angleFor(state.level)))rotateSound();}else{const q=P.project(p,state.level);q[prop]=Number(v);const next=P.unproject(q,state.level);if(place(p,next.x,next.y))sfx('place',1,.55);}}
function rotateSelected(deg){if(finish||waiting)return;const p=active();if(p?.placed){setBot(false);rememberMove();if(turn(p,p.a+deg*Math.PI/180))rotateSound();}}
function handle(p){return V(p.x+Math.cos(p.a)*83,p.y+Math.sin(p.a)*83);}
// A reference-guided bot uses the same placement/rotation state and actual optical score.
// Every motion is interpolated, including picking up tools and unsuccessful trial angles.
function makePlan(){botStep=-1;botDone=false;queue=[];job=null;}
function updateBot(){const pose=C.sample(elapsed,state.level,legacyTopDrop);updateRoom(pose.room,pose.roomPreview);if(pose.index!==botStep){const k=pose.kind,prev=C.stepsFor(state.level,legacyTopDrop)[botStep]?.[0];if(k==='switch')sfx('rotate',.75);if(k==='rail')sfx('pick',.75);if(k==='lift'||k==='carry'||(k==='drag'&&prev!=='carry'))sfx('pick');if(prev==='drag'||prev==='lift'||prev==='rail')sfx('place');botStep=pose.index;uiDirty=true;}if(pose.kind==='rotate')rotateSound();
 for(let i=0;i<objects.length;i++){const p=objects[i],q=pose.tools[i];if(p.x!==q.x||p.y!==q.y||p.a!==q.a||p.placed!==q.placed){if(q.placed&&!O.toolFits(q,activeWalls))continue;if(p.placed||q.placed)changed();Object.assign(p,q);}}
 selected=pose.selected;pointer={...pose.cursor};phase=pose.phase;if(pose.done&&!botDone){botDone=true;selected=null;pointer.down=false;changed();}}
function toPresentation(ev){const r=canvas.getBoundingClientRect(),x=(ev.clientX-r.left)*canvas.width/r.width,y=(ev.clientY-r.top)*canvas.height/r.height;return V((x-layout.x)/layout.s,(y-layout.y)/layout.s);}
function toBoard(ev){return P.unproject(toPresentation(ev),state.level);}
function within(p){return p.x>=B.x&&p.x<=B.x+B.w&&p.y>=B.y&&p.y<=B.y+B.h;}
canvas.addEventListener('pointerdown',e=>{const blocked=sound?.needsGesture();unlock();if(blocked&&state.bot)return;if(recordPrepared||finish||waiting)return;const screen=toPresentation(e),q=P.unproject(screen,state.level),groups=trayInventory(),slot=P.trayIndex(screen,groups.length);if(!within(q)&&slot<0)return;if(slot>=0&&!groups[slot].available.length)return;e.preventDefault();setBot(false);rememberMove();intro=0;pointer={...q,down:true,visible:true};let p=active();const index=roomControlAt(q);
 if(slot<0&&within(q)&&index>=0){
  const c=level.controls[index];select(null);
  if(c.kind!=='rail'&&c.kind!=='weight'){const next=room.slice();next[index]=R.nextValue(c,next[index]);if(updateRoom(next))sfx('rotate',.75);pointer.down=false;return;}
  drag={kind:'rail',index};sfx('pick',.75);
 }else if(within(q)&&p?.placed&&dist(q,handle(p))<25){drag={kind:'rotate',id:p.id,lastAngle:Math.atan2(q.y-p.y,q.x-p.x)};rotateSound();}else{p=slot>=0?groups[slot].available[0]:within(q)?[...objects].reverse().find(o=>o.placed&&(dist(q,o)<52||geom(o).some(v=>dist(q,v)<20))):null;if(p&&!p.lockedPosition){select(p.id);sfx('pick');if(!p.placed)p.a=-P.angleFor(state.level);drag={kind:'move',id:p.id,ox:p.placed?p.x-q.x:0,oy:p.placed?p.y-q.y:0,initial:p.placed,start:{...q}};}else select(null);}try{canvas.setPointerCapture(e.pointerId)}catch{};});
canvas.addEventListener('pointermove',e=>{if(state.bot||recordPrepared||finish||waiting)return;let q=toBoard(e);pointer={...q,visible:true,down:!!drag};if(!drag)return;if(drag.kind==='rail'){moveScreen(drag.index,q);return;}let p=objects.find(o=>o.id===drag.id);if(!p)return;if(drag.kind==='rotate'){const a=Math.atan2(q.y-p.y,q.x-p.x),delta=angleDiff(drag.lastAngle,a)*(e.shiftKey ? .2 : 1);drag.lastAngle=a;if(turn(p,p.a+delta))rotateSound();}else if(within(q))place(p,q.x+drag.ox,q.y+drag.oy);});
function endPointer(e){if(!drag)return;if(drag.kind==='rail'){dropScreen(drag.index);sfx('place',.85);drag=null;pointer.down=false;try{canvas.releasePointerCapture(e.pointerId)}catch{};return;}const screen=toPresentation(e),p=objects.find(o=>o.id===drag.id);if(drag.kind==='move'&&p&&P.contains(screen,P.trayBounds)){p.placed=false;p.a=-P.angleFor(state.level);changed();sfx('return');}else if(drag.kind==='move'&&p?.placed)sfx('place');drag=null;pointer.down=false;try{canvas.releasePointerCapture(e.pointerId)}catch{};}
canvas.addEventListener('pointerup',endPointer);canvas.addEventListener('pointercancel',()=>{if(drag?.kind==='rail')dropScreen(drag.index,true);drag=null;pointer.down=false;});
window.addEventListener('keydown',e=>{if(preview?.isOpen()||['INPUT','SELECT','TEXTAREA','BUTTON'].includes(e.target?.tagName))return;if(e.key==='q'||e.key==='Q')rotateSelected(e.shiftKey?-.5:-.05);else if(e.key==='e'||e.key==='E')rotateSelected(e.shiftKey ? .5 : .05);else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undoMove();}else if(e.key==='h'||e.key==='H')requestHint();else if(e.key==='Delete'||e.key==='Backspace')putBack();else if(e.key===' '){e.preventDefault();setPause(!state.paused);}else if(e.key.startsWith('Arrow')){const p=active();if(p?.placed){e.preventDefault();const q=P.project(p,state.level),d=e.shiftKey?1:.1,prop=e.key==='ArrowLeft'||e.key==='ArrowRight'?'x':'y';editSelected(prop,q[prop]+(['ArrowLeft','ArrowUp'].includes(e.key)?-d:d));}}});
function line(a,b,color,width=1){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
function circle(x,y,r,fill,stroke,w=1){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke();}}
function box(x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke();}}
function txt(s,x,y,size=14,color='#b8c8dc',weight=500,align='left'){ctx.font=`${weight} ${size}px system-ui, sans-serif`;ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(s,x,y);}
function pathShape(pts,close=false){ctx.beginPath();pts.forEach((v,i)=>i?ctx.lineTo(v.x,v.y):ctx.moveTo(v.x,v.y));if(close)ctx.closePath();}
function renderObject(p,mini=false,showSelection=selected===p.id&&!finish){let pts=geom(p),mirror=isMirror(p.type);ctx.save();ctx.lineJoin='round';ctx.lineCap='round';let g=ctx.createLinearGradient(p.x-65,p.y-60,p.x+60,p.y+55);
 if(O.isDichroic(p.type)){
  const tint={redDichroic:'#ff647d',greenDichroic:'#50e7a5',blueDichroic:'#65b8ff'}[p.type];
  line(pts[0],pts[1],'#152b40',15);line(pts[0],pts[1],tint,8);
  ctx.setLineDash([4,5]);line(pts[0],pts[1],'#f2faff',1.9);ctx.setLineDash([]);
  for(const t of pts)circle(t.x,t.y,5,'#122737',tint,1.6);
 }else if(p.type==='beamSplitter'){
  line(pts[0],pts[1],'#10283e',15);
  line(pts[0],pts[1],'#64bed9',10);
  line(pts[0],pts[1],'#cefaff',3);
  ctx.setLineDash([6,7]);line(pts[0],pts[1],'#625ca2',2);ctx.setLineDash([]);
  for(const t of pts)circle(t.x,t.y,5,'#34316b','#d1d4ff',1.4);
 }else if(mirror){g.addColorStop(0,'#e6f7ff');g.addColorStop(.22,'#607990');g.addColorStop(.5,'#f2fbff');g.addColorStop(.73,'#7a9bb6');g.addColorStop(1,'#d5eeff');pathShape(pts);ctx.shadowColor='#000b16';ctx.shadowBlur=mini?0:12;ctx.strokeStyle='#101f32';ctx.lineWidth=14;ctx.stroke();ctx.shadowBlur=0;ctx.strokeStyle='#39526b';ctx.lineWidth=10;ctx.stroke();ctx.strokeStyle=g;ctx.lineWidth=6;ctx.stroke();ctx.strokeStyle='#f7fdff';ctx.lineWidth=1.4;ctx.stroke();for(const t of [pts[0],pts.at(-1)]){circle(t.x,t.y,5,'#243b53','#a6cadf',1.2);circle(t.x,t.y,1.6,'#eaf6ff');}}
 else{g.addColorStop(0,'#d8faff88');g.addColorStop(.23,'#7ad5ff44');g.addColorStop(.48,'#194a7e22');g.addColorStop(.7,'#88acff66');g.addColorStop(1,'#e0f9ff99');pathShape(pts,true);ctx.shadowColor='#78cfff';ctx.shadowBlur=mini?0:9;ctx.fillStyle=g;ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#315a80';ctx.lineWidth=5;ctx.stroke();ctx.strokeStyle='#b5eaff';ctx.lineWidth=2;ctx.stroke();ctx.save();pathShape(pts,true);ctx.clip();let shine=ctx.createLinearGradient(p.x-40,p.y-50,p.x+45,p.y+35);shine.addColorStop(0,'#ffffff00');shine.addColorStop(.35,'#ffffff00');shine.addColorStop(.43,'#f0fcff80');shine.addColorStop(.52,'#a5dfff25');shine.addColorStop(.7,'#ffffff00');ctx.fillStyle=shine;ctx.fillRect(p.x-100,p.y-100,200,200);if(p.type==='prism'){line(pts[0],pts[2],'#e9fbffbb',2.2);line(pts[0],pts[1],'#f2fdff',2.2);}else{line(pts[0],pts.at(-1),'#d8f9ff',2);line(pts[64],pts[65],'#9cc9ed',2);}ctx.restore();}
 if(!mini){circle(p.x,p.y,3,'#eaf6ff');if(showSelection){let h=handle(p);ctx.setLineDash([4,5]);line(p,h,'#b7e6fa88',1);ctx.setLineDash([]);circle(h.x,h.y,11,'#183650','#b5e9ff',1.5);ctx.beginPath();ctx.arc(h.x,h.y,5,-1.8,2.5);ctx.strokeStyle='#e9f9ff';ctx.lineWidth=1.7;ctx.stroke();}}ctx.restore();}
function star(x,y,r,color,alpha=1,rotation=-Math.PI/2){ctx.save();ctx.globalAlpha*=alpha;ctx.shadowColor=color;ctx.shadowBlur=14;ctx.beginPath();for(let j=0;j<10;j++){let a=rotation+j*Math.PI/5,rr=j%2?r*.45:r;let xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr;j?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#ffffff80';ctx.lineWidth=1.2;ctx.stroke();ctx.restore();}
function smooth(v){v=clamp(v,0,1);return v*v*(3-2*v);}
function timeText(t){let n=Math.max(0,Math.floor(t));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');}
function isCampaignFinale(){return state.level===order[campaign-1];}
function drawLighthouseFinish(){
 const p=resultPresentation();ctx.save();ctx.globalAlpha=p.panelAlpha;
 box(57,995,526,123,18,'#142b37f2','#ebcf89');
 txt('ประภาคารสว่างแล้ว',320,1021,23,'#ffe7a0',800,'center');
 txt('216 ด่าน · แสงถึงทุ่นและยอดหอพร้อมกัน',320,1050,14,'#d7ebe9',600,'center');
 for(let i=0;i<level.targets.length;i++)if(p.launched[i])star(287+i*40,1082,13,detectorColor(i));
 txt(timeText(finish.time),530,1086,14,'#accbd1',600,'right');ctx.restore();
}
function drawFinish(){if(!finish)return;const t=winTime,p=resultPresentation(t),a=RESULT_TIMING;ctx.save();
 if(finish.reason==='solved'&&isCampaignFinale()){ctx.restore();drawLighthouseFinish();return;}
 // Screen-space panel and vertical star arcs stay upright in every scene.
 ctx.fillStyle='rgba(3,9,19,'+(.82*p.panelAlpha)+')';ctx.fillRect(0,0,P.W,P.H);
 ctx.save();ctx.globalAlpha=p.panelAlpha;const panel=ctx.createLinearGradient(66,396,574,682);panel.addColorStop(0,'#192e47');panel.addColorStop(1,'#0a1323');box(66,396,508,286,24,panel,'#7396b8');
 txt(finish.reason==='solved'?(isCampaignFinale()?'CAMPAIGN COMPLETE':'SPECTRUM COMPLETE'):'TIME UP',320,441,24,'#e6f6ff',800,'center');
 if(p.slots){for(let i=0;i<level.targets.length;i++)circle(starX(i),524,27,'#0a1727','#354a65',1.2);
 txt(finish.stars+' / '+level.targets.length,320,593,32,'#f6e6a7',800,'center');
 txt(timeText(finish.time),320,638,21,'#d6e8f7',600,'center');}
 ctx.restore();
 // Stars only leave the sensors once the panel is fully visible.
 for(let i=0;i<level.targets.length;i++){if(!p.launched[i])continue;const target=P.project(level.targets[i],state.level),u=t-resultCue(i,0),xx=starX(i),yy=524,c=detectorColor(i);let sx,sy,r,rotation=-Math.PI/2;
 if(u<a.rise){const k=u/a.rise;sx=target.x;sy=target.y-28*Math.sin(k*Math.PI/2);r=9+9*k;rotation+=k*.4;}
 else if(u<a.rise+a.fall){const k=(u-a.rise)/a.fall;sx=target.x;sy=target.y-28+70*k*k;r=18;rotation+=.4+k*(Math.PI-.4);}
 else{const k=smooth((u-a.rise-a.fall)/a.flight);sx=target.x+(xx-target.x)*k;sy=target.y+42+(yy-target.y-42)*k-38*Math.sin(k*Math.PI);r=18+5*k;rotation+=(1-k)*Math.PI;}
 star(sx,sy,r,c,1,rotation);}
 if(p.done){for(let i=0;i<level.targets.length;i++)if(!finish.earned[i])star(starX(i),524,21,'#304156',.45);}
 ctx.restore();}
// Static optical transport with a softly moving scattering visualization.
// Its clock is part of scene playback: pause and recording preparation freeze it.
function drawSpectrum(){lightRenderer.draw(ctx,elapsed+winTime,state.showBundle);}
function renderObstacle(w){
 const b=O.wallBounds(w),poly=O.wallPoly(w),round=w.shape==='circle';
 if(w.spectralFilter){
  const color=['#d9f3f6','#ff6a79','#6aefaa','#7ebdff'][w.filterIndex||0];
  pathShape(poly,true);ctx.fillStyle=color+'20';ctx.fill();ctx.strokeStyle=color;ctx.lineWidth=2;ctx.stroke();return;
 }
 const outline=()=>{if(round){ctx.beginPath();ctx.arc(w.x,w.y,w.r,0,O.TAU);}else pathShape(poly,true);};
 ctx.save();outline();ctx.shadowColor='#000711';ctx.shadowBlur=9;ctx.shadowOffsetY=3;
 const metal=ctx.createLinearGradient(b.x,b.y,b.x+b.w*.8,b.y+b.h);
 metal.addColorStop(0,round?'#405b6d':'#3c5465');metal.addColorStop(.24,'#263a4a');metal.addColorStop(.78,'#172635');metal.addColorStop(1,'#455e70');
 ctx.fillStyle=metal;ctx.fill();ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.strokeStyle='#7a96a9';ctx.lineWidth=1.2;ctx.stroke();
 ctx.save();outline();ctx.clip();
 for(let y=b.y+12;y<b.y+b.h;y+=22)line(V(b.x,y),V(b.x+b.w,y-5),'#aacada13',1);
 if(round){circle(w.x,w.y,Math.max(1,w.r-5),null,'#9bb7c42d',1);circle(w.x-3,w.y-3,2.5,'#90acb94d');}
 else if(w.shape==='polygon'){for(let i=0;i<poly.length;i++){const a=poly[i],c=poly[(i+1)%poly.length];if(c.x>a.x)line(a,c,'#c8dfeb46',2);}}
 else {const vertical=b.h>b.w;if(Math.max(b.w,b.h)>18){for(const u of [6,Math.max(b.w,b.h)-6])circle(vertical?b.x+b.w/2:b.x+u,vertical?b.y+u:b.y+b.h/2,1.65,'#a2bbc8');}}
 ctx.restore();ctx.restore();
}
function roomMark(p,i,selected,index){
 const tint=['#76d9cf','#f3bf6d'][i%2],r=selected?12:9;
 circle(p.x,p.y,r,'#122736',tint,1.7);
 const angle=-P.angleFor(index),rot=(x,y)=>O.add(O.rot(V(x,y),angle),p);
 const a=i%2?rot(-4,3):rot(-5,0),b=i%2?rot(0,-4):rot(0,4),c=i%2?rot(4,3):rot(5,0);
 line(a,b,tint,2);line(b,c,tint,2);
}
function roomText(text,p,index,size=11,color='#c5e9e6',weight=700){
 ctx.save();ctx.translate(p.x,p.y);ctx.rotate(-P.angleFor(index));txt(text,0,0,size,color,weight,'center');ctx.restore();
}
function roomWire(a,b,tint){ctx.setLineDash([3,6]);line(a,b,tint+'70',1.8);ctx.setLineDash([]);}
function doorFrame(door,tint,label,index){
 const w=door?.wall||door;if(!w)return;const points=O.wallPoly(w),b=O.wallBounds(w),c=door.center||V(b.x+b.w/2,b.y+b.h/2);
 pathShape(points,true);ctx.strokeStyle=tint+'88';ctx.lineWidth=2;ctx.stroke();
 roomText(label,O.add(c,O.rot(V(0,-18),-P.angleFor(index))),index,10,tint);
}
function colorGlyph(p,i,index,r=8,color=colors[i]?.hex||'#e4f6ff'){
 ctx.save();ctx.translate(p.x,p.y);ctx.rotate(-P.angleFor(index));ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=1.7;
 if(i===0){pathShape([V(0,-r),V(r,r*.7),V(-r,r*.7)],true);ctx.stroke();}
 else if(i===2){ctx.strokeRect(-r*.7,-r*.7,r*1.4,r*1.4);}
 else if(i===3){circle(0,0,r*.8,null,color,1.7);}
 else if(i===4){pathShape([V(0,-r),V(r,0),V(0,r),V(-r,0)],true);ctx.stroke();}
 else circle(0,0,r*.7,null,color,1.7);
 ctx.restore();
}
function renderRoomFurniture(front,scene,index,positions,dragPreview,sensors=[]){
 if(!scene.revision)return;
 if(!front)for(const g of scene.guides||[]){
  circle(g.x,g.y,19,null,'#98bbbf53',1.4);
  if(g.a===null)circle(g.x,g.y,3,'#98bbbf8c');
  else {const d=V(-Math.sin(g.a),Math.cos(g.a));line(O.add(g,O.mul(d,-30)),O.add(g,O.mul(d,30)),'#b1d4d48a',2);}
 }
 for(const [i,c] of (scene.controls||[]).entries()){
  const tint=['#76d9cf','#f3bf6d','#a8b9ff','#eea3cd'][i%4],v=dragPreview?.index===i?dragPreview.value:positions[i],label=c.label||String.fromCharCode(65+i),a=R.anchor(c,v,scene);
  if(c.kind==='gate'){
   if(!front){for(const d of c.doors){roomWire(c.anchor,d.center,tint);doorFrame(d,tint,label,index);}}
   else{
    for(const [j,d] of c.doors.entries())if(j!==positions[i])roomMark(d.center,i,false,index);
    circle(c.anchor.x,c.anchor.y,23,'#0a1823','#73919e',1.5);
    const d=O.rot(V(positions[i]?11:-11,-7),-P.angleFor(index));line(c.anchor,O.add(c.anchor,d),tint,5);roomMark(O.add(c.anchor,d),i,true,index);
    roomText(label,O.add(c.anchor,O.rot(V(0,30),-P.angleFor(index))),index,11,tint);
   }
  }else if(c.kind==='rail'||c.kind==='weight'){
   if(!front){
    for(let k=1;k<c.stops.length;k++){line(c.stops[k-1],c.stops[k],'#091921',13);line(c.stops[k-1],c.stops[k],'#6299a3',3);}
    for(const [k,p] of c.stops.entries()){circle(p.x,p.y,18,null,'#8dc9ca77',1.8);roomText(String(k+1),O.add(p,O.rot(V(0,25),-P.angleFor(index))),index,9,'#7eafbd');}
    if(c.kind==='weight')for(const plate of c.plates||[{stop:c.plateStop??1,door:c.door}]){
     const p=c.stops[plate.stop],w=plate.door?.wall||plate.door;if(!w)continue;const b=O.wallBounds(w),center=plate.door.center||V(b.x+b.w/2,b.y+b.h/2),on=Math.abs(v-plate.stop)<.001;
     roomWire(p,center,tint);doorFrame(plate.door,tint,label,index);box(p.x-21,p.y-15,42,30,5,on?'#345848':'#172b35',on?'#91e5af':'#7d9caa');
    }
   }else if(c.kind==='weight'){
    circle(a.x,a.y,15,'#323545','#d1cadb',2);circle(a.x,a.y,7,'#777887','#dedbe4',1);roomText(label,a,index,10,'#fff');
   }else{
    box(a.x-12,a.y-12,24,24,5,'#17343f','#86d8df',1.5);
    for(let k=-1;k<=1;k++)line(V(a.x-5,a.y+k*4),V(a.x+5,a.y+k*4),'#b3eef0',1.45);
   }
  }else if(c.kind==='latch'||c.kind==='dual'){
   const w=c.door?.wall||c.door||c.wall,b=O.wallBounds(w),door=c.door?.center||V(b.x+b.w/2,b.y+b.h/2),own=sensors.filter(q=>q.controlIndex===i);
   if(!front){
    doorFrame(c.door||c.wall,tint,label+(c.kind==='latch'?' · KEY':' · AND'),index);
    for(const entry of own)roomWire(entry.target,door,tint);
   }else{
    const opened=!!positions[i];circle(door.x,door.y,6,opened?'#a3e9b4':'#b58b6d','#112932',1.5);
    if(c.kind==='latch'){
     const offset=O.rot(V(opened?11:0,-11),-P.angleFor(index));line(O.add(door,V(-5,0)),O.add(door,offset),opened?'#a3e9b4':'#e0b68b',3);
    }
    for(const entry of own){
     const t=entry.target,on=entry.lit,q=entry.receiver,band=t.mode==='broadband'?null:t.i,color=band===null?'#d6ebf3':colors[band].hex;
     circle(t.x,t.y,t.r+5,'#10212e',on?color:'#7291a5',1.6);circle(t.x,t.y,t.r,on?color+'65':'#0a1725',color+'99',1);
     if(c.kind==='latch'){
      circle(t.x-3,t.y-2,5,null,on?'#fff':color,1.7);line(V(t.x+1,t.y+2),V(t.x+8,t.y+9),on?'#fff':color,2);line(V(t.x+5,t.y+6),V(t.x+8,t.y+3),color,2);
     }else{circle(t.x,t.y,5,on?'#effff8':'#374d5d');}
     const name=(c.kind==='latch'?'KEY':'EYE '+(entry.sensorIndex+1))+(band===null?'':' '+colors[band].name[0]);
     roomText(name,O.add(t,O.rot(V(0,-t.r-13),-P.angleFor(index))),index,9,color);
     if(band!==null)colorGlyph(O.add(t,O.rot(V(t.r+12,0),-P.angleFor(index))),band,index,5,color);
     const power=q?.thresholds?.minEnergy||1.2,strength=q?.whiteCore?.reduce((sum,p)=>sum+p,0)??q?.guided?.[band]??0;
     ctx.save();ctx.translate(t.x,t.y);ctx.rotate(-P.angleFor(index));box(-t.r,t.r+8,t.r*2,4,2,'#243745');box(-t.r,t.r+8,Math.max(.1,t.r*2*Math.min(1,strength/power)),4,2,on?'#a4efbd':'#c39568');ctx.restore();
    }
   }
  }else if(c.kind==='tunnel'){
   if(!front){circle(a.x,a.y,Math.max(c.length||90,c.width||70)*.5+5,null,'#718da67b',2);}
   else{
    const angle=(c.a||0)+Math.round(v)*Math.PI/2,d=V(Math.cos(angle),Math.sin(angle)),n=V(-d.y,d.x),r=(c.length||90)*.5+5;
    for(const sign of [-1,1]){const p=O.add(a,O.mul(d,sign*r));line(O.add(p,O.mul(n,-7)),O.add(p,O.mul(n,7)),'#a8cfea',2.5);}
    const pos=tunnelKnob(c,v);circle(pos.x,pos.y,10,'#1d3b52','#92bedd',1.5);roomText('↻',pos,index,15,'#d7f1ff');
   }
  }else if(c.kind==='filter'){
   if(!front){const b=O.wallBounds(c.window);roomWire(a,V(b.x+b.w/2,b.y+b.h/2),tint);}
   else{
    const band=[null,0,2,3][v],color=band===null?'#def4f5':colors[band].hex;
    circle(a.x,a.y,22,'#172938',color,2);circle(a.x,a.y,16,null,color+'77',1);
    roomText(['○','R','G','B'][v],a,index,17,color);roomText('↻',O.add(a,O.rot(V(19,-20),-P.angleFor(index))),index,11,'#d9e8ec');
    for(let k=0;k<4;k++){const point=O.add(a,O.rot(V(0,-27),k*Math.PI/2));circle(point.x,point.y,2.5,k===v?color:'#526979');}
   }
  }else if(c.kind==='source'&&front){
   for(const [k,angle] of c.angles.entries()){
    const d=V(Math.cos(angle),Math.sin(angle)),p=O.add(a,O.mul(d,38));line(O.add(a,O.mul(d,25)),p,k===v?'#fff0ba':'#708797',k===v?3:1.5);
    line(p,O.add(O.add(a,O.mul(d,32)),O.rot(d,Math.PI/2)),k===v?'#fff0ba':'#708797',2);
   }
   circle(a.x,a.y,28,null,'#beaf785c',1.5);
  }
 }
}
function renderReceiver(i,scene,values,visuals,hits){
 const t=scene.targets[i],c={hex:detectorColor(i,scene)},q=values[i],v=visuals[i];
 const on=hits[i],color=q?.energy>0?q.hex:c.hex,confirmation=detectorLock(i,scene,values),glowColor=on?confirmation:color;
 const radius=t.r+5.5,body=radius*(1+v.pulse*.56+v.contactPulse*.11),core=q?.thresholds?.coreRadius||3.5;
 ctx.save();
 // The light collection disk never moves or grows. Only its outer housing
 // breathes, so visual feedback does not misrepresent the precision aperture.
 if(v.glow>.008){
  const reach=radius*(1.65+v.glow*.8),halo=ctx.createRadialGradient(t.x,t.y,2,t.x,t.y,reach);
  halo.addColorStop(0,glowColor+'92');halo.addColorStop(.32,glowColor+'43');halo.addColorStop(1,glowColor+'00');
  ctx.globalAlpha=v.glow*.85;circle(t.x,t.y,reach,halo);ctx.globalAlpha=1;
 }
 circle(t.x,t.y,body,'#09131f','#52677b',1.15);
 ctx.globalAlpha=.5;circle(t.x,t.y,body-2,null,c.hex,1.2);ctx.globalAlpha=1;
 circle(t.x,t.y,t.r,'#0d1b2a','#294054',1);
 if(v.contact||v.glow>.01){
  ctx.globalAlpha=on?.63:Math.min(.28,.08+.2*v.signal);circle(t.x,t.y,t.r-1,color);ctx.globalAlpha=1;
 }
 // The small central socket is the actual aiming area; the larger body shows
 // contact. A progress arc fills only while the optical conditions hold.
 circle(t.x,t.y,core,'#07111c',on?'#effcff':'#849bb1',on?1.35:.85);
 if(v.qualifiesNow||v.glow>.3){ctx.globalAlpha=on?1:Math.min(.7,.2+.5*v.progress);circle(t.x,t.y,Math.max(1,core-1),on?confirmation:color);ctx.globalAlpha=1;}
 if(v.status==='acquiring'&&v.progress>0){ctx.beginPath();ctx.arc(t.x,t.y,body+2,-Math.PI/2,-Math.PI/2+O.TAU*v.progress);ctx.strokeStyle=confirmation;ctx.lineWidth=2.4;ctx.lineCap='round';ctx.stroke();}
 if(on){
  ctx.globalAlpha=.72+.28*v.glow;circle(t.x,t.y,body+2,null,confirmation,2.3);ctx.globalAlpha=1;
  for(let j=0;j<4;j++){const a=j*Math.PI/2,ca=Math.cos(a),sa=Math.sin(a);line(V(t.x+ca*(body+5),t.y+sa*(body+5)),V(t.x+ca*(body+7.5),t.y+sa*(body+7.5)),confirmation,1.7);}
  ctx.save();ctx.shadowColor=confirmation;ctx.shadowBlur=4;circle(t.x-.4,t.y-.4,1.45,'#f4ffff');ctx.restore();
 }
 if(v.pulseAge<.52){const u=v.pulseAge/.52;ctx.globalAlpha=(1-u)**2*.75;circle(t.x,t.y,body+3+u*17,null,confirmation,1.6);ctx.globalAlpha=1;}
 else if(v.contactAge<.28&&!on){const u=v.contactAge/.28;ctx.globalAlpha=(1-u)*.3;circle(t.x,t.y,body+1+u*5,null,color,.9);ctx.globalAlpha=1;}
 ctx.restore();
}
function renderBoard({scene=level,index=state.level,placed=objects,walls=activeWalls,positions=room,dragPreview=roomPreview,sensorValues=roomSensors,sources=activeSources,
 values=receivers,visuals=receiverVisuals,hits=result?.hits,particles=sparks,drawField=drawSpectrum,showSelection=true}={}){box(B.x,B.y,B.w,B.h,17,'#0a1727','#2b435b');ctx.save();ctx.beginPath();ctx.roundRect(B.x,B.y,B.w,B.h,17);ctx.clip();for(let x=B.x;x<B.x+B.w;x+=26)line(V(x,B.y),V(x,B.y+B.h),'#7898b710',1);for(let y=B.y;y<B.y+B.h;y+=26)line(V(B.x,y),V(B.x+B.w,y),'#7898b710',1);
 renderRoomFurniture(false,scene,index,positions,dragPreview,sensorValues);
 // Draw a single white beam before dispersion (additive rendering of overlapping spectral samples).
 drawField();
 // Emitter and optical hardware
 for(const s of sources){ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);
 let housing=ctx.createLinearGradient(-30,-20,5,20);housing.addColorStop(0,'#8ba5ba');housing.addColorStop(.45,'#243d56');housing.addColorStop(1,'#111d30');box(-27,-19,30,38,6,housing,'#b0d5ed');for(let j=0;j<3;j++)line(V(-22,-11+j*11),V(-13,-11+j*11),'#a0b6cb',1.3);ctx.shadowColor='#d9f6ff';ctx.shadowBlur=18;box(-5,-8,10,16,3,s.bandpass?O.wavelengthColor(s.bandpass).hex:'#f1fbff');ctx.restore();}
 // Draw the same absorbing silhouettes used by the optical solver.
 for(const w of walls)renderObstacle(w);renderRoomFurniture(true,scene,index,positions,dragPreview,sensorValues);
 // Wall ends are not painted with artificial colored dots.
 for(const p of scene.fixed||[]){
  if(p.mounted&&p.type==='mirror'){
   ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);
   for(const dy of [-56,56]){box(-13,dy-6,26,12,4,'#304b65','#7b99b3');circle(-8,dy,2,'#bccbd5');circle(8,dy,2,'#bccbd5');}
   ctx.restore();
  }else if(p.mounted){
   box(p.x-54,p.y-71,108,142,12,null,'#56738b77');
   for(const dx of [-46,46])for(const dy of [-63,63])circle(p.x+dx,p.y+dy,3,'#48647a','#9eb6c488',1);
  }
  renderObject(p,false,false);
 }
 for(const p of placed)if(p.placed)renderObject(p,false,showSelection&&selected===p.id&&!finish);ctx.restore();
 // Only the optical field is confined to the board. Confirmation rings may
 // breathe into its margin, so edge receivers never lose their success cue.
 for(let i=0;i<scene.targets.length;i++){
  renderReceiver(i,scene,values,visuals,hits);
  if(scene.revision&&scene.targets.length>1){
   const t=scene.targets[i],band=colors[bandAt(i,scene)],label=t.mode==='mixed'?t.components.map(m=>colors[O.bandFor(m.nm)].name[0]).join('+'):t.mode==='broadband'?'WHITE':band.name;
   roomText(label,O.add(t,O.rot(V(0,t.r+17),-P.angleFor(index))),index,9,t.mode==='mixed'?'#ffe88b':band.hex);
  }
 }
 for(const p of particles){ctx.globalAlpha=Math.max(0,1-p.age/.65)*.8;circle(p.x,p.y,1.25,p.hex);ctx.globalAlpha=1;}
}
function drawHUD(){
 if(!state.hud||finish)return;
 const remaining=Math.max(0,level.limit-elapsed),urgent=remaining/level.limit<.2,col=urgent?'#ff9aaa':'#c4dce9';
 circle(61,47,8,null,col,1.4);line(V(61,42),V(61,47),col,1.4);line(V(61,47),V(65,49),col,1.4);
 txt(timeText(Math.ceil(remaining)),80,47,21,col,650);
 txt(`${result.count} / ${level.targets.length}`,442,47,17,'#c4dce9',650,'right');
 for(let i=0;i<level.targets.length;i++){const xx=475+i*24,on=result.hits[i];circle(xx,47,5.5,on?detectorLock(i):'#101f30',detectorColor(i),1.25);if(on)circle(xx,47,1.5,'#efffff');}
}
const compactToolNames={mirror:'Plane',prism:'Prism',concaveMirror:'C-Mirror',convexMirror:'V-Mirror',convexLens:'C-Lens',concaveLens:'D-Lens',beamSplitter:'Split',redDichroic:'Red coat',greenDichroic:'Green coat',blueDichroic:'Blue coat'};
function drawTray(groups=trayInventory()){
 const dense=groups.length>=7;
 for(let i=0;i<groups.length;i++){
  const group=groups[i],p=group.tools[0],count=group.available.length,t=P.trayPos(i,groups.length),r=P.trayRect(i,groups.length),used=count===0;
  const tile=ctx.createLinearGradient(r.x,r.y,r.x,r.y+r.h);tile.addColorStop(0,used?'#111e2d':'#223e53');tile.addColorStop(1,'#0d1826');
  box(r.x,r.y,r.w,r.h,11,tile,used?'#253a4a':'#688fa9');
  ctx.save();ctx.globalAlpha=used?.2:1;ctx.translate(t.x,t.y-(dense?15:13));ctx.scale(.28,.28);renderObject({...p,x:0,y:0,a:0},true);ctx.restore();
  const badgeW=27,badgeH=19,bx=dense?t.x-badgeW/2:r.x+r.w-badgeW-6,by=r.y+r.h-badgeH-5;
  const words=names[p.type].split(' '),color=used?'#7890a3':'#d7e9f4';
  if(dense)txt(compactToolNames[p.type],t.x,by-6,10.5,color,700,'center');
  else{
   if(words.length>1)txt(words[0],r.x+8,r.y+r.h-25,10.5,color,600,'left');
   const category=words.at(-1);txt(category[0].toUpperCase()+category.slice(1),r.x+8,r.y+r.h-13,10.5,color,600,'left');
  }
  box(bx,by,badgeW,badgeH,6,used?'#172637':'#274c64',used?'#253a4a':'#507b96');
  txt('×'+count,bx+badgeW/2,by+badgeH/2,12,used?'#7890a3':'#e5f5ff',700,'center');
 }
}
function backdrop(surface,{s,x,y}=P.fit(surface.width,surface.height)){
 const {width:cw,height:ch}=surface;
 ctx.setTransform(1,0,0,1,0,0);const bg=ctx.createRadialGradient(cw*.5,ch*.45,0,cw*.5,ch*.45,ch*.7);
 bg.addColorStop(0,'#10263a');bg.addColorStop(1,'#050c15');ctx.fillStyle=bg;ctx.fillRect(0,0,cw,ch);ctx.setTransform(s,0,0,s,x,y);
}
function paintLevelPreview(surface,index,solved){
 const scene=L[index],pose=solved?LightCampaignReplay.replay(scene):LightCampaignReplay.initial(scene),simulation=pose.result||LightCampaignReplay.resolve(scene,pose);
 const positions=simulation.state,walls=simulation.walls,placed=pose.tools,field=simulation.bundle;
 const feedback=LightReceivers.create(scene.targets.length);feedback.prime(field.receivers,field.hits,{locked:solved});
 previewRenderer??=LightRenderer.create(document,W,H);previewRenderer.setField(field.samples,walls,simulation.allTargets);
 const target=surface.getContext('2d');if(!target)return;
 // The same board painter targets a second canvas synchronously. The live
 // clock, cursor, scene state, audio and light renderer are never reassigned.
 const liveContext=ctx;ctx=target;
 try{
  backdrop(surface);ctx.save();
  try{P.apply(ctx,index);renderBoard({scene,index,placed,walls,positions,dragPreview:null,sensorValues:simulation.sensors,sources:simulation.sources,values:field.receivers,visuals:feedback.read(),
   hits:feedback.hits(),particles:[],showSelection:false,drawField:()=>previewRenderer.draw(ctx,0,true)});}
  finally{ctx.restore();}
  drawTray(P.trayGroups(placed));
 }finally{ctx=liveContext;}
}
let sidePreview=false,previewIndex=null,previewSolved=false,previewFrame=null,previewSurface=null;
function studioPreview(number,solved=false){
 if(recordPrepared||!sidePreview||!Number.isInteger(number)||number<1||number>order.length)return;
 const id=order[number-1];if(previewFrame&&previewIndex===number&&previewSolved===solved)return;
 previewSurface??=document.createElement('canvas');previewSurface.width=324;previewSurface.height=576;
 paintLevelPreview(previewSurface,id,solved);
 let image=previewSurface.toDataURL('image/webp',.82);
 // Older browsers may fall back to PNG. The frame bridge bounds the payload.
 if(image.length>90000)image=previewSurface.toDataURL('image/jpeg',.72);
 if(image.length>90000)throw Error('Preview exceeds size limit');
 previewIndex=number;previewSolved=solved;
 const l=L[id];previewFrame={image,title:levelHeading(number-1,false)+' · '+l.name,detail:lessons[id].chapter+' · '+l.targets.length+' จุดรับแสง'};
}
function openLevelPreview(){
 if(recordPrepared||!preview)return;
 preview.open();
}
function draw(){
 if(!level||!result)return;
 layout=P.fit(canvas.width,canvas.height);backdrop(canvas,layout);
 drawHUD();ctx.save();P.apply(ctx,state.level);renderBoard();ctx.restore();drawTray();
 if(pointer.down&&pointer.visible){const p=active();if(p&&!p.placed){const q=P.project(pointer,state.level),lift=state.bot?(pointer.liftScale??.28):.28+.72*smooth(dist(pointer,drag?.start||pointer)/54);ctx.save();ctx.translate(q.x,q.y);ctx.rotate(P.angleFor(state.level));ctx.scale(lift,lift);renderObject({...p,x:0,y:0},true);ctx.restore();}}
 if(state.showCursor&&pointer.visible){const q=P.project(pointer,state.level);ctx.save();ctx.translate(q.x,q.y);if(pointer.down)circle(0,0,17,'#a2e5ff22','#a4e7ff',1.2);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(1,22);ctx.lineTo(7,16);ctx.lineTo(13,26);ctx.lineTo(18,23);ctx.lineTo(12,13);ctx.lineTo(22,12);ctx.closePath();ctx.fillStyle='#f5fbff';ctx.strokeStyle='#142536';ctx.lineWidth=1.4;ctx.fill();ctx.stroke();ctx.restore();}
 if(waiting){box(80,449,480,180,18,'#09192def','#6ba1c6');txt('READY',320,491,26,'#e9f8ff',750,'center');txt('Press Start / Replay to begin',320,539,18,'#b7d6e8',550,'center');txt('Time limit '+timeText(level.limit),320,583,15,'#a5c6db',500,'center');}
 drawFinish();
 // A brief scene fade replaces the title card, keeping the recording focused on play.
 if(intro>0&&!waiting){ctx.save();ctx.globalAlpha=smooth(intro/.8);ctx.fillStyle='#06111d';ctx.fillRect(0,0,P.W,P.H);ctx.restore();}
}
function frame(now){
 const dt=last?Math.min(.06,(now-last)/1000):0;last=now;clock+=dt;
 if(!state.paused&&!recordPrepared&&!waiting&&!preview?.isOpen()){
  const d=dt*state.speed;
  const gravity=P.unprojectVector(V(0,60),state.level);for(const p of sparks){p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx+=gravity.x*dt;p.vy+=gravity.y*dt;}sparks=sparks.filter(p=>p.age<.65);
  if(finish){winTime=Math.min(6,winTime+dt);advanceReceivers(dt,0);uiDirty=true;}
  else if(intro>0){intro=Math.max(0,intro-d);if(intro===0)sfx('start');}
  else{elapsed=Math.min(level.limit,elapsed+d);if(state.bot)updateBot(d);recalc();advanceReceivers(dt,d);if(!finish&&elapsed>=level.limit)finishRound('timeout');}
  updateSound(dt);
 }
 recalc();draw();if(uiDirty){syncUI();uiDirty=false;}const audioStatus=$('#ctrl-audioStatus');if(audioStatus)audioStatus.value=sound?.status()||'Unavailable';requestAnimationFrame(frame);
}
function startExperiment(){preview?.close();state.paused=false;reset(state.level);}
function chooseLevel(v){const i=Number(v);if(!Number.isInteger(i)||!L[i]||recordPrepared)return;preview?.close();state.paused=false;reset(i);}
function nextLevelId(){const position=order.indexOf(state.level),next=position+1;return position<0||next===campaign?undefined:order[next];}
function nextLevel(){const next=nextLevelId();if(complete&&next!==undefined)chooseLevel(next);}
const opt=(label,value)=>({label,value}), bool=(id,group,label,read,apply)=>({id,group,label,kind:'boolean',read,apply}), action=(id,group,label,apply,disabled)=>({id,group,label,kind:'action',apply,...(disabled?{disabled}:{})});
const status=(id,group,label,read)=>({id,group,label,kind:'status',read});
const levelHeading=(i,total)=>i<0?'Legacy scene':i<campaign?`Level ${i+1}${total?' / '+campaign:''}`:`Archive ${i+1-campaign}${total?' / '+(order.length-campaign):''}`;
const currentLevel=status('currentLevel','Experiment','Current level',()=>`${levelHeading(order.indexOf(state.level),true)} — ${level.name}`);
const controls=[
 {id:'area',group:'Experiment',label:'พื้นที่ในแคมเปญ',kind:'select',options:[...globalThis.LightCampaignAreas.map(a=>opt(`${a.id} · ${a.name} (${a.start}–${a.end})`,String(a.id))),opt('Archive · 16 ฉากเดิม','archive')],
  read:()=>String(level.area||'archive'),apply:v=>{const area=globalThis.LightCampaignAreas.find(a=>String(a.id)===v);chooseLevel(area?order[area.start-1]:globalThis.LightArchiveOrder[0]);}},
 {id:'level',group:'Experiment',label:`Level (${campaign} + ${order.length-campaign} archive)`,kind:'select',options:order.map((id,i)=>opt(levelHeading(i,false)+' — '+L[id].name,String(id))),read:()=>String(state.level),apply:chooseLevel},currentLevel,status('chapter','Experiment','Chapter',()=>lessons[state.level]?.chapter||'Legacy scene'),status('lessonFocus','Experiment','What to practice',()=>lessons[state.level]?.focus||level.name),action('next','Experiment','Next level',nextLevel,()=>!complete||nextLevelId()===undefined||recordPrepared),action('start','Experiment','Start / Replay',startExperiment),action('restart','Experiment','Restart scene',startExperiment),status('progress','Experiment','Spectrum',()=>`${result?.count||0}/${level.targets.length}`),status('limit','Experiment','Time limit',()=>timeText(level.limit)),status('stars','Experiment','Final stars',()=>finish?finish.stars+'/'+level.targets.length+' · '+timeText(finish.time):'—'),
 status('objective','คู่มือห้อง','เป้าหมาย',()=>level.objective||lessons[state.level]?.focus||level.name),
 status('lessonNumber','คู่มือห้อง','บทเรียน',()=>level.lessonId?`${level.lessonId} / 73 · ${level.nameTh}`:'Archive'),
 action('hint','คู่มือห้อง','ขอคำใบ้ทีละขั้น',requestHint,()=>!level.hints||hintStep>=level.hints.length),
 status('hintText','คู่มือห้อง','คำใบ้',hintText),
 action('undo','คู่มือห้อง','ย้อนการขยับ (Ctrl / ⌘ Z)',undoMove,()=>!undoStack.length||finish||waiting||recordPrepared),
 {...action('previewLevels','Level preview','ดูพรีวิวด่าน',openLevelPreview,()=>recordPrepared||!preview),lockDuringRecording:true},
 bool('bot','Playback','Bot plays automatically',()=>state.bot,setBot),bool('pause','Playback','Pause',()=>state.paused,setPause),{id:'speed',group:'Playback',label:'Bot / scene speed',kind:'number',min:.25,max:4,step:.25,read:()=>state.speed,apply:v=>{state.speed=clamp(Number(v),.25,4);uiDirty=true;}},
 status('format','Video','Portrait canvas',()=> '1080 × 1920 · 9:16'),bool('cinematic','Video','Soft scene fade on restart',()=>state.cinematic,v=>{state.cinematic=v;uiDirty=true;}),bool('hud','Video','Show timer and progress',()=>state.hud,v=>{state.hud=v;uiDirty=true;}),bool('cursor','Video','Show bot / player cursor',()=>state.showCursor,v=>{state.showCursor=v;uiDirty=true;}),bool('bundle','Optics','Show scattered beam halo',()=>state.showBundle,v=>{state.showBundle=v;uiDirty=true;}),bool('audio','Audio','Game audio',()=>state.audio,v=>{state.audio=!!v;sound?.setEnabled(state.audio);uiDirty=true;}),{id:'volume',group:'Audio',label:'Game volume',kind:'number',min:0,max:100,step:5,read:()=>Math.round((sound?.getVolume()??.78)*100),apply:v=>{sound?.setVolume(Number(v)/100);uiDirty=true;}},{id:'musicVolume',group:'Audio',label:'Music volume',kind:'number',min:0,max:100,step:4,read:()=>Math.round((sound?.getMusicVolume()??.56)*100),apply:v=>{sound?.setMusicVolume(v/100);uiDirty=true;}},status('audioStatus','Audio','Audio status',()=>sound?.status()||'Unavailable'),
 status('spectrumRange','Optics','Vacuum wavelength range',()=> '380–780 nm · 1 nm samples'),status('detectorWavelengths','Optics','Detector wavelengths',()=>level.targets.map((t,i)=>t.mode==='mixed'?t.components.map(m=>m.nm+' nm').join(' + '):t.mode==='broadband'?'Broadband':colors[t.i??i].nm+' nm').join(' / ')),status('selection','Tools','Selected tool',()=>active()?names[active().type]:'None'),action('rotateLeft','Tools','Rotate −0.05°',()=>rotateSelected(-.05),()=>!active()?.placed),action('rotateRight','Tools','Rotate +0.05°',()=>rotateSelected(.05),()=>!active()?.placed),action('returnTool','Tools','Return selected tool',putBack,()=>!active()?.placed),
 ...[['x','Position X',P.board.x+18,P.board.x+P.board.w-18,.1],['y','Position Y',P.board.y+18,P.board.y+P.board.h-18,.1],['a','Angle (degrees)',-180,180,.025]].map(([prop,label,min,max,step])=>({id:'tool'+prop,group:'Fine adjustment',label,kind:'number',min,max,step,disabled:()=>!active()?.placed,read:()=>{const p=active();return p?.placed?(prop==='a'?angleDiff(0,p.a+P.angleFor(state.level))*180/Math.PI:P.project(p,state.level)[prop]):prop==='a'?0:min;},apply:v=>editSelected(prop,v)}))
];
// SimVerse forwards at most 20 choices. Keep the full named local menu
// but use an indexed jump in the hosted panel so every scene remains reachable.
const hostedControls=[
 {id:'levelNumber',group:'Experiment',label:`Level number (1–${campaign}; archive ${campaign+1}–${order.length})`,kind:'number',input:'keypad',min:1,max:order.length,step:1,
  disabled:()=>recordPrepared,read:()=>order.indexOf(state.level)+1,
  apply:v=>{if(Number.isInteger(v)&&v>=1&&v<=order.length&&order[v-1]!==state.level)chooseLevel(order[v-1]);}},
 currentLevel,
 ...controls.filter(c=>c.id!=='level'&&c.id!=='currentLevel')
];
const previewOrdinal=()=>previewIndex??order.indexOf(state.level)+1;
const studioPreviewControls=[
 {...action('previewStart','Level preview','ดูพรีวิวด่าน',()=>studioPreview(order.indexOf(state.level)+1),()=>recordPrepared),lockDuringRecording:true},
 {id:'previewNumber',group:'Level preview',label:'เลขด่านพรีวิว',kind:'number',min:1,max:order.length,step:1,input:'keypad',
  read:previewOrdinal,apply:v=>studioPreview(v,previewSolved),disabled:()=>recordPrepared,lockDuringRecording:true},
 {...bool('previewSolved','Level preview','แสดงคำตอบ',()=>previewSolved,v=>studioPreview(previewOrdinal(),v)),
  disabled:()=>recordPrepared,lockDuringRecording:true},
 {id:'previewFrame',group:'Level preview',label:'ภาพพรีวิวด่าน',kind:'preview',read:()=>previewFrame,lockDuringRecording:true}
];
const hostedDockControls=[...hostedControls.filter(c=>c.id!=='previewLevels'),...studioPreviewControls];
function buildUI(){for(const group of [...new Set(controls.map(c=>c.group))]){let section=document.createElement('section');let h=document.createElement('h2');h.textContent=group;section.append(h);let grid=document.createElement('div');grid.className='control-grid';section.append(grid);for(const c of controls.filter(c=>c.group===group)){let wrap=document.createElement('label');wrap.className='control '+c.kind;let label=document.createElement('span');label.textContent=c.label;wrap.append(label);let el;if(c.kind==='action'){el=document.createElement('button');el.textContent=c.label;label.hidden=true;el.onclick=()=>{if(c.id!=='previewLevels')unlock();c.apply();syncUI();};}else if(c.kind==='status'){el=document.createElement('output');}else if(c.kind==='select'){el=document.createElement('select');for(let o of c.options){let op=document.createElement('option');op.value=o.value;op.textContent=o.label;el.append(op);}el.onchange=()=>{unlock();c.apply(el.value);syncUI();};}else{el=document.createElement('input');el.type=c.kind==='boolean'?'checkbox':'number';if(c.kind==='number'){el.min=c.min;el.max=c.max;el.step=c.step;}el.onchange=()=>{unlock();if(c.kind==='boolean')c.apply(el.checked);else if(el.value!==''&&Number.isFinite(Number(el.value)))c.apply(clamp(Number(el.value),c.min,c.max));syncUI();};}el.id='ctrl-'+c.id;wrap.append(el);grid.append(wrap);}ui.append(section);}}
function syncUI(){for(const c of controls){const e=$('#ctrl-'+c.id);if(!e)continue;e.disabled=typeof c.disabled==='function'?c.disabled():!!c.disabled;if(c.kind==='status')e.value=c.read();else if(c.kind==='boolean')e.checked=c.read();else if(c.kind!=='action'&&document.activeElement!==e)e.value=c.kind==='number'?String(Math.round(c.read()*1000)/1000):c.read();}}
function setHostedUI(enabled,options){
 hosted=enabled===true;sidePreview=hosted&&options?.sidePreview===true;preview?.close();
 if(!sidePreview){previewIndex=null;previewSolved=false;previewFrame=null;}
 document.body.classList.toggle('studio-hosted',hosted);uiDirty=true;
}
function save(){return {snapshotVersion:3,level:state.level,hintStep,...(level.revision?{sceneRevision:level.revision,room:room.slice()}:{}),botPlan:legacyTopDrop?'legacy':'current',bot:state.bot,speed:state.speed,autoNext:false,hud:state.hud,showCursor:state.showCursor,showBundle:state.showBundle,cinematic:state.cinematic,format:state.format,audio:state.audio,musicOffset:sound?.musicPosition()??0,elapsed,waiting,finish:finish?{...finish,earned:finish.earned.slice()}:null,winTime,objects:objects.map(p=>({...p})),selected,receiverFeedback:receiverFeedback.save()};}
function validateSnapshot(input){
 if(!input||typeof input!=='object'||Array.isArray(input))throw Error('Invalid Light snapshot');
 let s=input;
 if(s.sceneRevision==='harbor-1'&&Object.hasOwn(globalThis.LightLegacyHarborIds,s.level))s={...s,level:globalThis.LightLegacyHarborIds[s.level],sceneRevision:'campaign-216-1'};
 const target=L[s.level],settings=['bot','autoNext','hud','showCursor','showBundle','cinematic','audio'];
 if(!Number.isInteger(s.level)||!target||!legacyFormats.has(s.format)||!Number.isFinite(s.speed)||s.speed<.25||s.speed>4||
  !Number.isFinite(s.elapsed)||s.elapsed<0||s.elapsed>1e8||settings.some(k=>typeof s[k]!=='boolean')||
  !Array.isArray(s.objects)||s.objects.length!==target.solution.length)throw Error('Invalid Light snapshot');
 if(s.sceneRevision!==undefined&&s.sceneRevision!==target.revision)throw Error('Unsupported scene revision');
 if(s.snapshotVersion!==undefined&&(!Number.isInteger(s.snapshotVersion)||s.snapshotVersion<1||s.snapshotVersion>3))throw Error('Unsupported snapshot version');
 const restart=!!target.revision&&s.sceneRevision===undefined;
 if(s.room!==undefined&&!R.valid(target,s.room)||target.revision&&!restart&&!R.valid(target,s.room))throw Error('Invalid room controls');
 if(s.waiting!==undefined&&typeof s.waiting!=='boolean')throw Error('Invalid waiting state');
 if(s.musicOffset!==undefined&&(!Number.isFinite(s.musicOffset)||s.musicOffset<0))throw Error('Invalid music position');
 if(s.hintStep!==undefined&&(!Number.isInteger(s.hintStep)||s.hintStep<0))throw Error('Invalid hint state');
 if(s.winTime!==undefined&&(!Number.isFinite(s.winTime)||s.winTime<0))throw Error('Invalid animation time');
 if(s.receiverFeedback!==undefined&&!LightReceivers.validateSaved(s.receiverFeedback,target.targets.length))throw Error('Invalid receiver feedback');
 for(let i=0;i<s.objects.length;i++){
  const p=s.objects[i],r=target.solution[i];
  if(!p||p.id!==r.id||p.type!==r.type||typeof p.placed!=='boolean'||![p.x,p.y,p.a].every(Number.isFinite)||Math.abs(p.a)>1e6||
   p.placed&&(p.x<B.x+18||p.x>B.x+B.w-18||p.y<B.y+18||p.y>B.y+B.h-18))throw Error('Invalid tool state');
 }
 if(s.selected!==null&&!s.objects.some(p=>p.id===s.selected))throw Error('Invalid selection');
 if(!restart){
  const walls=R.placementWalls(target,s.room||R.initial(target));
  if(s.objects.some((p,i)=>p.placed&&!O.toolFits({...target.solution[i],x:p.x,y:p.y,a:p.a,placed:p.placed},walls)))throw Error('Tool intersects wall');
 }
 if(s.finish!=null){
  const f=s.finish;
  if(!['solved','timeout'].includes(f.reason)||!Array.isArray(f.earned)||f.earned.length!==target.targets.length||f.earned.some(x=>typeof x!=='boolean')||
   f.stars!==f.earned.filter(Boolean).length||!Number.isFinite(f.time)||f.time<0||f.time>target.limit||s.waiting||
   f.reason==='solved'&&f.stars!==target.targets.length)throw Error('Invalid result');
 }
 return {s,restart};
}
function restore(input){
 // Validate the entire payload before closing a preview, resetting a level or
 // changing any setting. A rejected save must leave the current game intact.
 const {s,restart}=validateSnapshot(input);
 for(const k of ['bot','speed','autoNext','hud','showCursor','showBundle','cinematic','audio'])state[k]=s[k];
 preview?.close();recordPrepared=false;setPause(true);sound?.setEnabled(state.audio);setFormat(s.format);reset(s.level,!!s.waiting,s.musicOffset);
 if(restart){syncUI();return;}
 legacyTopDrop=s.level===7&&s.bot&&s.botPlan!=='current';room=s.room?.slice()||R.initial(level);
 hintStep=Math.min(s.hintStep||0,level.hints?.length||0);activeWalls=R.walls(level,room);
 objects=s.objects.map(({id,type,x,y,a,placed},i)=>({...level.solution[i],id,type,x,y,a,placed}));
 selected=s.selected;elapsed=Math.min(s.elapsed,level.limit);intro=0;complete=false;changed();recalc();
 if(s.finish){
  finish={...s.finish,earned:s.finish.earned.slice()};complete=finish.reason==='solved';if(state.bot)botDone=true;winTime=Math.min(s.winTime||0,6);
  phase=complete?(isCampaignFinale()?'Campaign complete':'Spectrum complete'):'Time expired';
  for(let i=0;i<level.targets.length;i++)for(let k=0;k<3;k++)if(winTime>=resultCue(i,k))starEvents.push(i*3+k);
 }
 roundSound=true;
 if(state.bot&&!finish&&!waiting){
  makePlan();botDone=elapsed>=C.durationFor(state.level,legacyTopDrop);const pose=C.sample(elapsed,state.level,legacyTopDrop);
  pointer={...pose.cursor};selected=pose.selected;botStep=pose.index;updateRoom(pose.room,pose.roomPreview);changed();recalc();
 }else{job=null;queue=[];}
 if(s.receiverFeedback!==undefined)receiverFeedback.restore(s.receiverFeedback,receivers,opticalHits);else receiverFeedback.prime(receivers,opticalHits,{locked:!!s.finish});
 syncReceiverResult();sparks=[];draw();syncUI();
}
const previewDialog=$('#level-preview');
if(previewDialog&&typeof previewDialog.querySelector==='function')preview=LightLevelPreview.create(previewDialog,{
 levels:L,order,lessons,campaign,current:()=>state.level,paint:paintLevelPreview,
 onVisibility:()=>{last=0;syncPauseAudio();}
});
initAudio();buildUI();reset();setFormat(state.format);syncUI();
const registration={canvas,scene:{get controls(){return hosted?(sidePreview?hostedDockControls:hostedControls):controls;},setHostedUI},recording:{prepareRestart(){recordPrepared=true;preview?.close();setPause(true);reset();recalc();draw();},launch(){preview?.close();recordPrepared=false;setPause(false);last=0;uiDirty=true;}},snapshot:{schema:'light-spectrum.v2',save,restore}};if(sound?.context&&sound.stream){registration.audioContext=sound.context;registration.audioStream=sound.stream;}window.SimVerse?.register(registration);
// Read-only diagnostics for local QA, not required by Studio.
window.LightGame={getState:()=>({level:state.level,paused:state.paused,bot:state.bot,complete,hits:result.count,receivers:receivers.map((q,i)=>({energy:q.energy,bands:q.bands.slice(),guided:q.guided.slice(),dominant:q.dominant,purity:q.purity,hex:q.hex,minNm:q.minNm,maxNm:q.maxNm,eligible:!!q.eligible,alignment:q.alignment,nominalDistance:q.nominalDistance,coreEnergy:q.coreEnergy,bandEnergy:q.bandEnergy,bandWavelength:q.bandWavelength,centroidError:q.centroidError,focus:q.focus,thresholds:q.thresholds?{...q.thresholds}:null,...receiverVisuals[i]})),objects:objects.map(p=>({...p})),selected,phase,hosted,intro,elapsed,waiting,botStep,botDone,limit:level.limit,walls:activeWalls.map(w=>({...w})),room:room.slice(),sensors:roomSensors.map(q=>({controlIndex:q.controlIndex,sensorIndex:q.sensorIndex,lit:q.lit,energy:q.receiver.energy})),sources:activeSources.map(s=>({...s})),hintStep,undoDepth:undoStack.length,finish:finish?{...finish,earned:finish.earned.slice()}:null,winTime,presentation:resultPresentation(),pointer:{...pointer},recordPrepared,rendering:lightRenderer.getDiagnostics(),canvas:[canvas.width,canvas.height],portrait:{width:P.W,height:P.H,board:{...P.board},angle:P.angleFor(state.level),layout:{...layout},tray:objects.map((_,i)=>trayPos(i)),inventory:trayInventory().map((g,i,a)=>({type:g.type,count:g.available.length,total:g.tools.length,ids:g.tools.map(p=>p.id),availableIds:g.available.map(p=>p.id),...P.trayPos(i,a.length)})),pointer:P.project(pointer,state.level)}}),audioDiagnostics:()=>sound?.debug()?.music,registration};requestAnimationFrame(frame);
})();
