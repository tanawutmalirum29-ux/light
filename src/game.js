(function(){'use strict';
const R=LightRoomControls,O=LightOptics,L=LightLevels,C=LightChoreography,P=LightPortrait,{W,H,B,colors,V,dist,clamp,angleDiff,geom,isMirror,score}=O;
const canvas=document.querySelector('#game'),$=s=>document.querySelector(s),ui=$('#ui');
let ctx=canvas.getContext('2d'),preview=null,previewRenderer=null;
const order=globalThis.LightLevelOrder,campaign=globalThis.LightCampaignLength;
const catalog=globalThis.LightPuzzleCatalog,director=globalThis.LightCinematicDirector,S=LightShotProfiles,D=LightRecordingDirector;
const filterDefaults=Object.freeze({packId:'all',category:'all',difficulty:'all',durationClass:'all'});
let legacyTopDrop=false;
const DEFAULT_SPEED=.75, RELAXED_SPEED=.5, DEFAULT_FINAL_HOLD=5, OUTRO_SECONDS=4.5, OUTRO_NAME='SimVerse';
const OUTRO_COVER=.85, NEXT_REVEAL=.22;
const validLegacyOutroName=v=>typeof v==='string'&&v.length<=40&&v.trim().length>0&&!/[\u0000-\u001f\u007f]/.test(v);
// English-only public presentation; accept legacy snapshots without rendering non-English branding.
const validOutroName=v=>validLegacyOutroName(v)&&/^[\x20-\x7e]+$/.test(v);
const state={level:order[0],recordingStartLevel:order[0],recordingMode:'short',bot:true,speed:DEFAULT_SPEED,paused:false,autoNext:false,hud:true,showStopwatch:false,showCursor:true,showBundle:true,cinematic:true,format:'portrait',audio:true,timer:false,endCard:false,finalHold:2,clipCount:1,outroName:OUTRO_NAME,shotPreset:'short',captionLanguage:'en',captions:true,reactiveScene:true,outroMode:'full',filters:{...filterDefaults}};
const legacyFormats=new Set(['portrait','landscape','square','fullhd']);
let botStep=-1,botDone=false,waiting=false,finish=null,sparks=[],level,objects=[],selected=null,result,spectralRays=[],receivers=[],dirty=true,hosted=false,elapsed=0,playTime=0,intro=0,winTime=0,complete=false,phase='Ready',pointer={x:480,y:670,down:false,visible:false},queue=[],job=null,drag=null,clock=0,last=0,layout={s:1,x:0,y:0},sound=null,roundSound=false,lastSecond=-1,starEvents=[],opticalPaths=new Set(),rotationSound=0,prevCount=0,recordPrepared=false,uiDirty=true;
let clipRun=null,nextMotion=null,entryMotion=null,openingRoute=null,openingLook=0,predictionLeft=0,nextPressed=null,outro=null,captureStop=null,stopRetry=0;
let autoPacing=null,recordingPlanCache=null,customPlanCache=null,creatorPlanCache=null,creatorMode='short',creatorSpeed=DEFAULT_SPEED;
const lightRenderer=LightRenderer.create(document,W,H);
const reducedMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches??false;
const visualFeedback=LightVisualFeedback.create({reducedMotion});
let receiverFeedback,receiverMixCue;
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
 if(recordPrepared||!undoStack.length||finish||waiting)return;
 const previous=undoStack.pop();setBot(false);room=previous.room;objects=previous.objects;selected=previous.selected;roomPreview=null;drag=null;
 activeWalls=R.walls(level,room);pointer.down=false;receiverFeedback=LightReceivers.create(level.targets.length);receiverMixCue=S.createMixCue();changed();recalc();sfx('return');
}
const puzzleMeta=(scene=level)=>scene?.puzzle||null;
const automaticRecording=()=>state.recordingMode!=='custom';
const automaticTakeRunning=()=>automaticRecording()&&!!clipRun&&!clipRun.done;
const creatorLevel=()=>automaticRecording()?state.recordingStartLevel:state.level;
const shotProfile=()=>S.getPreset(state.shotPreset);
const story=()=>S.forLevel(level,state.captionLanguage);
const openingSeconds=(first=true)=>state.cinematic?(automaticRecording()?(first?1:.45):(first||state.shotPreset!=='classic')?(shotProfile().openingSeconds??C.firstLookSeconds):0):0;
const predictionSeconds=()=>state.cinematic?(automaticRecording()?(state.recordingMode==='challenge'?2.4:0):(shotProfile().predictSeconds||0)):0;
// Both credit styles always show SimVerse. Old 'none' settings migrate to compact.
 const creditMode=mode=>mode==='full'?'full':'compact';
 const outroDuration=(mode=outro?.mode??state.outroMode)=>creditMode(mode)==='full'?OUTRO_SECONDS:1.2;
const levelTitle=scene=>[scene.puzzle?.titleEn,scene.nameEn,scene.name].find(v=>typeof v==='string'&&v.trim()&&!/[\u0e00-\u0e7f]/.test(v))||'Saved puzzle';
const collection=()=>order.filter(id=>{
 const meta=puzzleMeta(L[id]);
 return Object.entries(state.filters).every(([key,value])=>value==='all'||meta&&(key==='category'?(meta.category===value||meta.secondaryCategories?.includes(value)):String(meta[key])===value));
});
const palette=scene=>director?.themeFor(scene)||{background:'#10263a',board:'#0a1727',border:'#2b435b',accent:'#93dace',muted:'#9db5c6',grid:'#7898b710'};
const introDuration=()=>level?.revision==='cinematic-216-1'?.24:.8;
const elapsedLimit=()=>state.timer?level.limit:1e8;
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
const RESULT_TIMING=Object.freeze({delay:0,panel:.18,launch:.24,stagger:.085,rise:.16,fall:.16,flight:.34});
const RELAXED_RESULT=Object.freeze({delay:1.8,panel:.42,launch:.53,stagger:.15,rise:.27,fall:.27,flight:.56});
const relaxedPlayback=()=>state.bot&&(state.speed<=.75||!!clipRun);
const resultTiming=()=>finish?.relaxed?RELAXED_RESULT:RESULT_TIMING;
function resultCue(i,k){const t=resultTiming();return t.delay+t.launch+i*t.stagger+[0,t.rise,t.rise+t.fall+t.flight][k];}
// Let the finished optical board breathe, and never cut the last star.
function endingHoldFor(scene,relaxed){const t=RELAXED_RESULT;return relaxed&&state.endCard?Math.max(state.finalHold,t.delay+t.launch+Math.max(0,scene.targets.length-1)*t.stagger+t.rise+t.fall+t.flight+.8):state.finalHold;}
function resultPresentation(time=winTime){if(!finish)return null;const a=resultTiming(),earned=finish.earned,landed=earned.filter((v,i)=>v&&time>=resultCue(i,2)).length;const end=Math.max(a.delay+a.launch,...earned.map((v,i)=>v?resultCue(i,2):0));return {kind:state.endCard?'stars':'board',boardVisible:!state.endCard||(a.delay>0&&time<a.delay),hold:endingHoldFor(level,!!finish.relaxed),panelAlpha:smooth((time-a.delay)/a.panel),slots:time>=a.delay+a.panel,landed,doneAt:end,done:time>=end,launched:earned.map((v,i)=>v&&time>=resultCue(i,0))};}
function updateSound(dt){if(waiting||state.paused||recordPrepared)return;if(!roundSound){roundSound=true;sfx(intro>0?'intro':'start');}if(finish){for(let i=0;i<level.targets.length;i++){if(!finish.earned[i])continue;for(let k=0;k<3;k++){const at=resultCue(i,k),key=i*3+k;if(winTime>=at&&!starEvents.includes(key)){starEvents.push(key);if(state.endCard)sfx(['starRise','starFall','starLand'][k],[1,1.122,1.26,1.498,1.682][i],.78);}}}}else if(state.timer&&intro<=0){let sec=Math.ceil(level.limit-elapsed);if(sec!==lastSecond){lastSecond=sec;if(sec>0&&sec<=5)sfx(sec===5?'warning':'tick',sec===1?1.3:1);}}rotationSound=Math.max(0,rotationSound-dt);}
function rotateSound(){if(rotationSound<=0){sfx('rotate');rotationSound=state.bot?.12/Math.min(1,state.speed):.12;}}
function setFormat(){state.format='portrait';if(canvas.width!==1080||canvas.height!==1920){canvas.width=1080;canvas.height=1920;}draw();uiDirty=true;}
function trayPos(i){return P.toolTrayPos(i,objects);}
function trayInventory(){return P.trayGroups(objects,pointer.down?selected:null);}
function reset(i=state.level,ready=false,musicOffset=0,transitionFrom=null){botStep=-1;botDone=false;legacyTopDrop=false;nextMotion=null;entryMotion=null;openingRoute=null;openingLook=0;predictionLeft=0;nextPressed=null;outro=null;stopRetry=0;sound?.setMusicFade?.(1);sound?.stopAll();if(!transitionFrom){sound?.restartMusic(false);syncPauseAudio();sound?.restartMusic(!ready,musicOffset);}roundSound=false;lastSecond=-1;starEvents=[];opticalPaths.clear();rotationSound=0;state.level=clamp(Math.floor(Number(i)||0),0,L.length-1);level=L[state.level];room=R.initial(level);roomPreview=null;activeWalls=R.walls(level,room);roomSensors=[];activeSources=R.sources(level,room);fieldTargets=level.targets;hintStep=0;undoStack=[];waiting=ready;finish=null;receiverFeedback=LightReceivers.create(level.targets.length);receiverMixCue=S.createMixCue();receiverVisuals=receiverFeedback.read();opticalHits=level.targets.map(()=>false);sparks=[];objects=level.solution.map(p=>({...p,x:0,y:0,a:-P.angleFor(state.level),placed:false,...level.starts?.[p.id]}));selected=level.initialSelection??null;queue=[];job=null;drag=null;elapsed=0;playTime=0;intro=state.cinematic?introDuration():0;winTime=0;complete=false;prevCount=0;openingRoute=state.bot?C.openingFrom(state.level,transitionFrom||nextButtonCenter(),false,'brisk','upright'):null;const cursorStart=openingRoute?.origin||transitionFrom||V(P.W/2,1036);pointer={...P.unproject(cursorStart,state.level),down:false,visible:!!openingRoute||!!transitionFrom};if(openingRoute){intro=0;openingLook=openingSeconds(!transitionFrom);predictionLeft=predictionSeconds();}else if(transitionFrom){intro=0;if(state.bot){const to=P.project(C.sample(0,state.level).cursor,state.level);entryMotion={from:transitionFrom,to,duration:cursorDuration(transitionFrom,to),time:0};}}phase=waiting?'Ready to record':'Ready';dirty=true;uiDirty=true;visualFeedback.reset(level,room,[],[]);recalc();visualFeedback.reset(level,room,roomSensors,result.hits);autoPacing=automaticRecording()&&state.bot?D.pace(openingRoute||{steps:C.stepsFor(state.level,legacyTopDrop)},level,state.recordingMode,state.speed):null;if(state.bot&&!waiting)makePlan();draw();}
function finishRound(reason){if(finish||waiting)return;finish={reason,stars:result.count,earned:result.hits.slice(),time:Math.min(elapsed,elapsedLimit()),...(reason==='solved'&&relaxedPlayback()?{relaxed:true}:{})};complete=reason==='solved';if(state.bot)botDone=true;winTime=0;phase=complete?(isCampaignFinale()?'Campaign complete':'Puzzle complete'):'Time expired';queue=[];job=null;drag=null;selected=null;pointer.down=false;pointer.visible=complete&&state.bot&&(!!finish.relaxed||state.autoNext||!!clipRun);uiDirty=true;sfx(complete?'win':'timeout');}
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
 visualFeedback.sync(level,room,roomSensors,result.hits);
 lightRenderer.setField(spectralRays,activeWalls,fieldTargets);dirty=false;
 if(!finish&&!waiting){const seen=new Set(result.rays.flatMap(r=>r.path));for(const type of seen)if(!opticalPaths.has(type))sfx(type==='prism'?'prism':isMirror(type)?'reflect':'lens',1,.65);opticalPaths=seen;}
 uiDirty=true;
}
function advanceReceivers(dt,qualificationDt=dt){
 const events=receiverFeedback.advance(dt,qualificationDt);syncReceiverResult();receiverMixCue.advance(S.mixHint(level,receivers,receiverVisuals,spectralRays),dt);visualFeedback.sync(level,room,roomSensors,result.hits);
 if(finish||waiting)return;
 for(const i of events.locked){
  sfx('hit',[1,1.122,1.26,1.498,1.682][i],.8);
  const t=level.targets[i];
  for(let j=0;j<7;j++){const a=j*O.TAU/7,v=19+(j%3)*7,velocity=P.unprojectVector(V(Math.cos(a)*v,Math.sin(a)*v-8),state.level);sparks.push({x:t.x,y:t.y,vx:velocity.x,vy:velocity.y,age:0,hex:detectorColor(i)});}
 }
 // The physical receivers decide success, not the tail of the bot animation.
 // A safe staging position can briefly solve the light field. Keep measuring
 // receivers, but finish the current upright placement before ending the take.
 const placingMirror=state.bot&&openingRoute?.placements?.some(p=>elapsed>=p.start&&elapsed<p.end);
 if(result.count===level.targets.length&&objects.every(p=>p.optional||p.placed)&&!roomPreview&&drag?.kind!=='rail'&&!placingMirror)finishRound('solved');
}
function changed(){dirty=true;uiDirty=true;}
function setBot(v){if(recordPrepared)return;v=!!v;if(!v&&automaticRecording())useCustomRecording();if(v===state.bot)return;clipRun=null;captureStop=null;outro=null;nextMotion=null;entryMotion=null;openingRoute=null;openingLook=0;predictionLeft=0;nextPressed=null;state.bot=v;job=null;queue=[];drag=null;pointer.down=false;if(v&&!finish&&!waiting){reset(state.level);}else if(!v){if(roomPreview)updateRoom(room);pointer.visible=false;phase=finish?phase:'Manual control';}uiDirty=true;}
function select(id){selected=objects.find(p=>p.id===id)?.id||null;uiDirty=true;}
function active(){return objects.find(p=>p.id===selected);}
function place(p,x,y){if(p.lockedPosition)return false;const q={...p,x:clamp(x,B.x+18,B.x+B.w-18),y:clamp(y,B.y+18,B.y+B.h-18),placed:true};if(!O.toolFits(q,R.placementWalls(level,room,roomPreview)))return false;Object.assign(p,q);changed();return true;}
function turn(p,a){if(p.lockedAngle||!O.toolFits({...p,a},R.placementWalls(level,room,roomPreview)))return false;p.a=a;changed();return true;}
function putBack(){if(recordPrepared||finish||waiting)return;const p=active();if(p&&!p.lockedPosition){setBot(false);rememberMove();p.placed=false;p.a=-P.angleFor(state.level);selected=null;changed();sfx('return');}}
function editSelected(prop,v){if(recordPrepared||finish||waiting)return;const p=active();if(!p||!p.placed||!Number.isFinite(Number(v)))return;setBot(false);rememberMove();if(prop==='a'){if(turn(p,Number(v)*Math.PI/180-P.angleFor(state.level)))rotateSound();}else{const q=P.project(p,state.level);q[prop]=Number(v);const next=P.unproject(q,state.level);if(place(p,next.x,next.y))sfx('place',1,.55);}}
function rotateSelected(deg){if(recordPrepared||finish||waiting)return;const p=active();if(p?.placed){setBot(false);rememberMove();if(turn(p,p.a+deg*Math.PI/180))rotateSound();}}
function handle(p){return V(p.x+Math.cos(p.a)*83,p.y+Math.sin(p.a)*83);}
// A reference-guided bot uses the same placement/rotation state and actual optical score.
// Every motion is interpolated; cinematic scenes show purposeful actions and real light-driven turning points.
function makePlan(){botStep=-1;botDone=false;queue=[];job=null;}
function updateBot(){const pose=C.sample(elapsed,state.level,legacyTopDrop,openingRoute);updateRoom(pose.room,pose.roomPreview);if(pose.index!==botStep){const k=pose.kind,prev=(openingRoute?.steps||C.stepsFor(state.level,legacyTopDrop))[botStep]?.[0];if(k==='switch')sfx('rotate',.75);if(k==='rail')sfx('pick',.75);if(k==='lift'||k==='carry'||(k==='drag'&&prev!=='carry'))sfx('pick');if(prev==='drag'||prev==='lift'||prev==='rail')sfx('place');botStep=pose.index;uiDirty=true;}if(pose.kind==='rotate')rotateSound();
 for(let i=0;i<objects.length;i++){const p=objects[i],q=pose.tools[i];if(p.x!==q.x||p.y!==q.y||p.a!==q.a||p.placed!==q.placed){if(q.placed&&!O.toolFits(q,activeWalls))continue;if(p.placed||q.placed)changed();Object.assign(p,q);}}
 selected=pose.selected;pointer={...pose.cursor};phase=pose.phase;if(pose.done&&!botDone){botDone=true;selected=null;pointer.down=false;changed();}}
function toPresentation(ev){const r=canvas.getBoundingClientRect(),x=(ev.clientX-r.left)*canvas.width/r.width,y=(ev.clientY-r.top)*canvas.height/r.height;return V((x-layout.x)/layout.s,(y-layout.y)/layout.s);}
function toBoard(ev){return P.unproject(toPresentation(ev),state.level);}
function within(p){return p.x>=B.x&&p.x<=B.x+B.w&&p.y>=B.y&&p.y<=B.y+B.h;}
canvas.addEventListener('pointerdown',e=>{const blocked=sound?.needsGesture();unlock();if(blocked&&state.bot)return;if(recordPrepared||waiting||automaticTakeRunning())return;const screen=toPresentation(e);if(finish){if(!nextMotion&&pressResultNext(screen))e.preventDefault();return;}const q=P.unproject(screen,state.level),groups=trayInventory(),slot=P.trayIndex(screen,groups.length);if(!within(q)&&slot<0)return;if(slot>=0&&!groups[slot].available.length)return;e.preventDefault();setBot(false);rememberMove();intro=0;pointer={...q,down:true,visible:true};let p=active();const index=roomControlAt(q);
 if(slot<0&&within(q)&&index>=0){
  const c=level.controls[index];select(null);
  if(c.kind!=='rail'&&c.kind!=='weight'){const next=room.slice();next[index]=R.nextValue(c,next[index]);if(updateRoom(next))sfx('rotate',.75);pointer.down=false;return;}
  drag={kind:'rail',index};sfx('pick',.75);
 }else if(within(q)&&p?.placed&&dist(q,handle(p))<25){drag={kind:'rotate',id:p.id,lastAngle:Math.atan2(q.y-p.y,q.x-p.x)};rotateSound();}else{p=slot>=0?groups[slot].available[0]:within(q)?[...objects].reverse().find(o=>o.placed&&(dist(q,o)<52||geom(o).some(v=>dist(q,v)<20))):null;if(p&&!p.lockedPosition){select(p.id);sfx('pick');if(!p.placed)p.a=-P.angleFor(state.level);drag={kind:'move',id:p.id,ox:p.placed?p.x-q.x:0,oy:p.placed?p.y-q.y:0,initial:p.placed,start:{...q}};}else select(null);}try{canvas.setPointerCapture(e.pointerId)}catch{};});
canvas.addEventListener('pointermove',e=>{if(state.bot||recordPrepared||finish||waiting)return;let q=toBoard(e);pointer={...q,visible:true,down:!!drag};if(!drag)return;if(drag.kind==='rail'){moveScreen(drag.index,q);return;}let p=objects.find(o=>o.id===drag.id);if(!p)return;if(drag.kind==='rotate'){const a=Math.atan2(q.y-p.y,q.x-p.x),delta=angleDiff(drag.lastAngle,a)*(e.shiftKey ? .2 : 1);drag.lastAngle=a;if(turn(p,p.a+delta))rotateSound();}else if(within(q))place(p,q.x+drag.ox,q.y+drag.oy);});
function endPointer(e){if(finish){if(!nextMotion&&nextPressed!==null)releaseResultNext(toPresentation(e));return;}if(!drag)return;if(drag.kind==='rail'){dropScreen(drag.index);sfx('place',.85);drag=null;pointer.down=false;try{canvas.releasePointerCapture(e.pointerId)}catch{};return;}const screen=toPresentation(e),p=objects.find(o=>o.id===drag.id);if(drag.kind==='move'&&p&&P.contains(screen,P.trayBounds)){p.placed=false;p.a=-P.angleFor(state.level);changed();sfx('return');}else if(drag.kind==='move'&&p?.placed)sfx('place');drag=null;pointer.down=false;try{canvas.releasePointerCapture(e.pointerId)}catch{};}
canvas.addEventListener('pointerup',endPointer);canvas.addEventListener('pointercancel',()=>{if(automaticTakeRunning())return;if(!nextMotion)nextPressed=null;if(drag?.kind==='rail')dropScreen(drag.index,true);drag=null;pointer.down=false;});
window.addEventListener('keydown',e=>{if(recordPrepared||automaticTakeRunning()&&e.key!==' '||preview?.isOpen()||['INPUT','SELECT','TEXTAREA','BUTTON'].includes(e.target?.tagName))return;if(e.key==='q'||e.key==='Q')rotateSelected(e.shiftKey?-.5:-.05);else if(e.key==='e'||e.key==='E')rotateSelected(e.shiftKey ? .5 : .05);else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undoMove();}else if(e.key==='Delete'||e.key==='Backspace')putBack();else if(e.key===' '){e.preventDefault();setPause(!state.paused);}else if(e.key.startsWith('Arrow')){const p=active();if(p?.placed){e.preventDefault();const q=P.project(p,state.level),d=e.shiftKey?1:.1,prop=e.key==='ArrowLeft'||e.key==='ArrowRight'?'x':'y';editSelected(prop,q[prop]+(['ArrowLeft','ArrowUp'].includes(e.key)?-d:d));}}});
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
// Real active-play seconds, independent of simulation speed and the optional challenge clock.
function stopwatchText(t=playTime){const n=Math.floor(Math.max(0,t)+1e-7);return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');}
function advanceStopwatch(dt){if(document.hidden!==true)playTime=Math.min(1e8,playTime+dt);}
function isCampaignFinale(){return state.level===order[campaign-1];}
// Keep text fitting for the HUD. The classic star result is optional.
function fittedText(value,x,y,size,width,color,weight=600,align='left'){
 let text=String(value||'');ctx.font=`${weight} ${size}px system-ui, sans-serif`;
 while(text.length>1&&ctx.measureText(text).width>width)text=text.slice(0,-2)+'…';
 txt(text,x,y,size,color,weight,align);
}
function drawFinish(){if(!finish||!state.endCard)return;const t=winTime,a=resultTiming();if(t<a.delay)return;const p=resultPresentation(t);ctx.save();
 // Screen-space panel and vertical star arcs stay upright in every scene.
 ctx.fillStyle='rgba(3,9,19,'+(.82*p.panelAlpha)+')';ctx.fillRect(0,0,P.W,P.H);
 ctx.save();ctx.globalAlpha=p.panelAlpha;const panel=ctx.createLinearGradient(66,396,574,682);panel.addColorStop(0,'#192e47');panel.addColorStop(1,'#0a1323');box(66,396,508,complete?372:286,24,panel,'#7396b8');
 txt(finish.reason==='solved'?(isCampaignFinale()?'CAMPAIGN COMPLETE':'SPECTRUM COMPLETE'):'TIME UP',320,441,24,'#e6f6ff',800,'center');
 // Fade in the score with its panel rather than popping in at full opacity.
 ctx.globalAlpha=p.panelAlpha*p.panelAlpha;
 for(let i=0;i<level.targets.length;i++)circle(starX(i),524,27,'#0a1727','#354a65',1.2);
 txt(finish.stars+' / '+level.targets.length,320,593,32,'#f6e6a7',800,'center');
 txt('TIME  '+stopwatchText(),320,638,21,'#d6e8f7',650,'center');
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
    for(const [k,p] of c.stops.entries()){
     const label=c.stopLabels?.[k],ink=label==='RED PLATE'?'#ff9c98':label==='BLUE PLATE'?'#9cc8ff':'#7eafbd';
     circle(p.x,p.y,18,null,label?ink:'#8dc9ca77',1.8);
     roomText(label||String(k+1),O.add(p,O.rot(label?V(60,0):V(0,25),-P.angleFor(index))),index,label?11:9,ink);
    }
    if(c.kind==='weight')for(const plate of c.plates||[{stop:c.plateStop??1,door:c.door}]){
     const p=c.stops[plate.stop],w=plate.door?.wall||plate.door;if(!w)continue;const b=O.wallBounds(w),center=plate.door.center||V(b.x+b.w/2,b.y+b.h/2),on=Math.abs(v-plate.stop)<.001;
     const edge=plate.label==='RED'?'#ff9c98':plate.label==='BLUE'?'#9cc8ff':tint;
     roomWire(p,center,edge);doorFrame(plate.door,edge,plate.label?plate.label+' DOOR':label,index);box(p.x-21,p.y-15,42,30,5,on?'#345848':'#172b35',on?'#91e5af':'#7d9caa');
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
    doorFrame(c.door||c.wall,tint,c.doorLabel||(c.kind==='dual'&&c.label?c.label:state.reactiveScene?'':label+(c.kind==='latch'?' · KEY':' · AND')),index);
    for(const entry of own)roomWire(entry.target,door,tint);
   }else{
    const opened=!!positions[i];circle(door.x,door.y,6,opened?'#a3e9b4':'#b58b6d','#112932',1.5);
    if(c.kind==='latch'){
     const offset=O.rot(V(opened?11:0,-11),-P.angleFor(index));line(O.add(door,V(-5,0)),O.add(door,offset),opened?'#a3e9b4':'#e0b68b',3);
    }
    for(const entry of own){
     const t=entry.target,on=entry.lit,q=entry.receiver,mix=t.mode==='mixed',band=t.mode==='broadband'||mix?null:t.i,color=mix?'#eadfc0':band===null?'#d6ebf3':colors[band].hex;
     circle(t.x,t.y,t.r+5,'#10212e',on?color:'#7291a5',1.6);circle(t.x,t.y,t.r,on?color+'65':'#0a1725',color+'99',1);
     if(c.kind==='latch'){
      circle(t.x-3,t.y-2,5,null,on?'#fff':color,1.7);line(V(t.x+1,t.y+2),V(t.x+8,t.y+9),on?'#fff':color,2);line(V(t.x+5,t.y+6),V(t.x+8,t.y+3),color,2);
     }else{circle(t.x,t.y,5,on?'#effff8':'#374d5d');}
     const name=t.label||((c.kind==='latch'?'KEY':'EYE '+(entry.sensorIndex+1))+(band===null?'':' '+colors[band].name[0]));
     roomText(name,O.add(t,O.rot(V(0,-t.r-13),-P.angleFor(index))),index,9,color);
     if(band!==null)colorGlyph(O.add(t,O.rot(V(t.r+12,0),-P.angleFor(index))),band,index,5,color);
     if(mix){
      // A separate meter for each color: one bright component cannot fill both.
      const w=t.r-2;
      ctx.save();ctx.translate(t.x,t.y);ctx.rotate(-P.angleFor(index));
      for(const [j,component] of t.components.entries()){
       const hue=O.bandFor(component.nm),ink=colors[hue].hex,x=j===0?-t.r:2;
       const progress=clamp((q?.mixedCore?.[j]??0)/component.minEnergy,0,1);
       box(x,t.r+8,w,5,2,'#243745');
       if(progress>0)box(x,t.r+8,w*progress,5,2,ink);
      }
      ctx.restore();continue;
     }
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
  }else if(c.kind==='source'){
   const emitter=O.sourcesFor(scene)[c.sourceIndex||0],remote=emitter&&dist(a,emitter)>10;
   if(!front){if(remote)roomWire(a,emitter,tint);}
   else{
    if(remote){circle(a.x,a.y,23,'#162e3b',tint,1.7);roomText('↻',a,index,21,tint);roomText(label,O.add(a,O.rot(V(0,-46),-P.angleFor(index))),index,10,tint);}
    for(const [k,angle] of c.angles.entries()){
     const d=V(Math.cos(angle),Math.sin(angle)),p=O.add(a,O.mul(d,38));line(O.add(a,O.mul(d,25)),p,k===v?'#fff0ba':'#708797',k===v?3:1.5);
     line(p,O.add(O.add(a,O.mul(d,32)),O.rot(d,Math.PI/2)),k===v?'#fff0ba':'#708797',2);
    }
    circle(a.x,a.y,28,null,'#beaf785c',1.5);
   }
  }
 }
}
function renderReceiver(i,scene,values,visuals,hits){
 const t=scene.targets[i],c={hex:detectorColor(i,scene)},q=values[i],v=visuals[i];
 const on=hits[i],color=q?.energy>0?q.hex:c.hex,confirmation=detectorLock(i,scene,values),glowColor=on?confirmation:color;
 const celebration=scene===level&&finish?.reason==='solved'&&finish.relaxed&&winTime<.85&&on?.24*Math.sin(Math.PI*winTime/.85)**2:0;
 const radius=t.r+5.5,body=radius*(1+v.pulse*.56+v.contactPulse*.11+celebration),core=q?.thresholds?.coreRadius||3.5;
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
// Receiver names live in portrait space. Pick a free side instead of letting
// the next receiver or a wall paint over the previous name in dense layouts.
function receiverLabel(scene,index,i,label,previous,walls,placed){
 const receiver=scene.targets[i],center=P.project(receiver,index),radius=receiver.r+17;
 ctx.font='700 9px system-ui, sans-serif';const width=ctx.measureText(label).width+6,height=13;
 const candidates=[V(center.x,center.y+radius),V(center.x,center.y-radius),V(center.x+receiver.r+12+width/2,center.y),V(center.x-receiver.r-12-width/2,center.y)];
 if(receiver.recipeLabel){
  const insideX=clamp(center.x,P.board.x+5+width/2,P.board.x+P.board.w-5-width/2);
  // Keep the longer recipe text above the detector and clear of its incoming beam.
  candidates.unshift(V(insideX,center.y-radius),V(insideX,center.y+radius));
 }
 const circleOverlaps=(rect,p,r)=>{const x=clamp(p.x,rect.x,rect.x+rect.w),y=clamp(p.y,rect.y,rect.y+rect.h);return Math.hypot(p.x-x,p.y-y)<r;};
 const rectOverlaps=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
 let best=null;
 for(const [preference,point] of candidates.entries()){
  const rect={x:point.x-width/2,y:point.y-height/2,w:width,h:height};let penalty=preference*.05;
  if(rect.x<P.board.x+3||rect.x+width>P.board.x+P.board.w-3||rect.y<P.board.y+3||rect.y+height>P.board.y+P.board.h-3)penalty+=1000;
  for(const [j,t] of scene.targets.entries())if(j!==i&&circleOverlaps(rect,P.project(t,index),t.r+9))penalty+=100;
  for(const rect2 of previous)if(rectOverlaps(rect,rect2))penalty+=60;
  for(const tool of [...(scene.fixed||[]),...placed].filter(t=>t.placed))if(circleOverlaps(rect,P.project(tool,index),23))penalty+=20;
  for(const p of [point,V(rect.x,point.y),V(rect.x+width,point.y)])if(walls.some(w=>!w.spectralFilter&&O.inWall(P.unproject(p,index),w,2)))penalty+=8;
  if(!best||penalty<best.penalty)best={point,rect,penalty};
 }
 previous.push(best.rect);return P.unproject(best.point,index);
}
const receiverLabelCache=new Map();
function receiverLabels(scene,index){
 if(receiverLabelCache.has(index))return receiverLabelCache.get(index);
 const previous=[],walls=R.walls(scene,R.initial(scene));
 const labels=scene.targets.map((t,i)=>{
  const band=colors[bandAt(i,scene)],text=t.recipeLabel||(t.mode==='mixed'?t.components.map(m=>colors[O.bandFor(m.nm)].name[0]).join('+'):t.mode==='broadband'?'WHITE':band.name);
  return {text,point:receiverLabel(scene,index,i,text,previous,walls,scene.solution),color:t.mode==='mixed'?'#ffe88b':band.hex};
 });
 receiverLabelCache.set(index,labels);return labels;
}
function renderBoard({scene=level,index=state.level,placed=objects,walls=activeWalls,positions=room,dragPreview=roomPreview,sensorValues=roomSensors,sources=activeSources,
 values=receivers,visuals=receiverVisuals,hits=result?.hits,particles=sparks,drawField=drawSpectrum,showSelection=true,feedback=visualFeedback}={}){const theme=palette(scene);box(B.x,B.y,B.w,B.h,17,theme.board,theme.border);ctx.save();ctx.beginPath();ctx.roundRect(B.x,B.y,B.w,B.h,17);ctx.clip();for(let x=B.x;x<B.x+B.w;x+=26)line(V(x,B.y),V(x,B.y+B.h),theme.grid,1);for(let y=B.y;y<B.y+B.h;y+=26)line(V(B.x,y),V(B.x+B.w,y),theme.grid,1);
 renderRoomFurniture(false,scene,index,positions,dragPreview,sensorValues);
 const feedbackOptions={scene,room:positions,sensors:sensorValues,hits,receivers:values,palette:theme,board:B,angle:P.angleFor(index),placed,walls,language:state.captionLanguage};
 if(state.reactiveScene)feedback.drawBackground(ctx,feedbackOptions);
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
 for(let i=0;i<scene.targets.length;i++)renderReceiver(i,scene,values,visuals,hits);
 if(scene.revision&&(scene.targets.length>1||scene.targets[0]?.recipeLabel))
  for(const label of receiverLabels(scene,index))roomText(label.text,label.point,index,9,label.color);
 if(state.reactiveScene)feedback.drawForeground(ctx,feedbackOptions);
 for(const p of particles){ctx.globalAlpha=Math.max(0,1-p.age/.65)*.8;circle(p.x,p.y,1.25,p.hex);ctx.globalAlpha=1;}
}
function drawHUD(){
 const theme=palette(level),number=order.indexOf(state.level)+1,y=state.captions?25:53;
 if(state.hud){
  if(number>0)txt(String(number).padStart(3,'0')+' / '+campaign,50,y,state.captions?11:13,theme.muted,650);
  const n=level.targets.length,spacing=Math.min(19,100/Math.max(1,n));
  txt(`${result.count} / ${n}`,458,y,12,theme.muted,650,'right');
  for(let i=0;i<n;i++)circle(480+i*spacing,y,4,result.hits[i]?detectorLock(i):'#101f30',detectorColor(i),1.1);
 }
 // Compact independent stopwatch in the quiet margin above the optical board.
 if(state.showStopwatch){
  const ink=finish?.reason==='solved'?theme.accent:'#e3f1f8';
  ctx.save();if(state.captions){ctx.translate(64,-17.4);ctx.scale(.8,.8);}
  box(246,31,148,44,15,'#07111bd9',theme.border);
  circle(267,53,8,null,ink,1.4);
  line(V(267,53),V(267,48),ink,1.3);line(V(267,53),V(271,55),ink,1.3);line(V(264,42),V(270,42),ink,1.3);
  txt(stopwatchText(),328,53,23,ink,700,'center');
  ctx.restore();
 }
 if(state.timer&&!finish&&!state.captions){
  const remaining=Math.max(0,level.limit-elapsed),col=remaining<6?'#ff9aaa':theme.muted;
  txt('LEFT '+timeText(Math.ceil(remaining)),590,22,12,col,650,'right');
 }
}
// Captions live in the existing portrait margins. Optical coordinates, tool
// hit tests, the board size and the recorded 9:16 composition remain identical.
function storyText(value,x,y,size,width,color,weight=650,align='center'){
 let fitted=size;ctx.font=`${weight} ${fitted}px system-ui, sans-serif`;
 while(fitted>16&&ctx.measureText(value).width>width){fitted--;ctx.font=`${weight} ${fitted}px system-ui, sans-serif`;}
 fittedText(value,x,y,fitted,width,color,weight,align);
}
function drawStoryHeader(scene=level,index=state.level,solved=complete){
 if(!state.captions)return;
 const text=S.forLevel(scene,state.captionLanguage),theme=palette(scene);
 if(!state.hud)fittedText(text.eyebrow,320,25,11,530,theme.muted,600,'center');
 box(50,52,3,27,1.5,solved?theme.accent:'#ccebf3');
 storyText(solved?text.success:text.hook,70,66,25,515,'#eff8fc',750,'left');
}
function drawStoryFooter(){
 if(!state.captions||waiting)return;
 const theme=palette(level),text=story(),status=S.textForState({scene:level,room,sensors:roomSensors,hits:result.hits,receivers:receiverVisuals,receiverCue:receiverMixCue.read(S.mixHint(level,receivers,receiverVisuals,spectralRays)),complete,language:state.captionLanguage});
 const remaining=predictionLeft+openingLook,guessing=state.shotPreset==='predict'&&state.bot&&remaining>0;
 storyText(guessing?text.question:status.text,320,1098,16,530,complete?theme.accent:'#d0e5eb');
 const detail=guessing?'STARTS IN '+Math.ceil(remaining):(status.detail||'');
 fittedText(detail+(state.timer&&!finish?' · '+timeText(Math.ceil(level.limit-elapsed)):''),320,1121,11,530,theme.muted,500,'center');
 if(guessing){box(50,1084,540,2,1,theme.border);box(50,1084,540*clamp(1-remaining/Math.max(.01,predictionSeconds()+openingSeconds()),0,1),2,1,theme.accent);}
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
function backdrop(surface,{s,x,y}=P.fit(surface.width,surface.height),scene=level){
 const {width:cw,height:ch}=surface;
 ctx.setTransform(1,0,0,1,0,0);const bg=ctx.createRadialGradient(cw*.5,ch*.45,0,cw*.5,ch*.45,ch*.7);
 bg.addColorStop(0,palette(scene).background);bg.addColorStop(1,'#050c15');ctx.fillStyle=bg;ctx.fillRect(0,0,cw,ch);ctx.setTransform(s,0,0,s,x,y);
}
function paintLevelPreview(surface,index,solved){
 const scene=L[index],pose=solved?LightCampaignReplay.replay(scene):LightCampaignReplay.initial(scene),simulation=pose.result||LightCampaignReplay.resolve(scene,pose);
 const positions=simulation.state,walls=simulation.walls,placed=pose.tools,field=simulation.bundle;
 const feedback=LightReceivers.create(scene.targets.length);feedback.prime(field.receivers,field.hits,{locked:solved});
 const sceneFeedback=LightVisualFeedback.create({reducedMotion:true});sceneFeedback.reset(scene,positions,simulation.sensors,feedback.hits());
 previewRenderer??=LightRenderer.create(document,W,H);previewRenderer.setField(field.samples,walls,simulation.allTargets);
 const target=surface.getContext('2d');if(!target)return;
 // The same board painter targets a second canvas synchronously. The live
 // clock, cursor, scene state, audio and light renderer are never reassigned.
 const liveContext=ctx;ctx=target;
 try{
  backdrop(surface,undefined,scene);ctx.save();
  try{P.apply(ctx,index);renderBoard({scene,index,placed,walls,positions,dragPreview:null,sensorValues:simulation.sensors,sources:simulation.sources,values:field.receivers,visuals:feedback.read(),
   hits:feedback.hits(),particles:[],showSelection:false,feedback:sceneFeedback,drawField:()=>previewRenderer.draw(ctx,0,true)});}
  finally{ctx.restore();}
  drawTray(P.trayGroups(placed));drawStoryHeader(scene,index,solved);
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
 const l=L[id];previewFrame={image,title:levelHeading(number-1,false)+' · '+levelTitle(l),detail:previewDetail(l)};
}
function openLevelPreview(){
 if(recordPrepared||!preview)return;
 preview.open();
}
function draw(){
 if(!level||!result)return;
 layout=P.fit(canvas.width,canvas.height);backdrop(canvas,layout);
 if(outro&&outroPresentation().cover>=1){drawOutro();return;}
 drawHUD();drawStoryHeader();ctx.save();P.apply(ctx,state.level);renderBoard();ctx.restore();if(!finish||state.endCard)drawTray();
 if(pointer.down&&pointer.visible){const p=active();if(p&&!p.placed){const q=P.project(pointer,state.level),lift=state.bot?(pointer.liftScale??.28):.28+.72*smooth(dist(pointer,drag?.start||pointer)/54);ctx.save();ctx.translate(q.x,q.y);ctx.rotate(P.angleFor(state.level));ctx.scale(lift,lift);renderObject({...p,x:0,y:0},true);ctx.restore();}}

 if(waiting){box(50,995,540,82,16,'#09192def',palette(level).border);txt('READY TO RECORD',320,1022,22,'#e9f8ff',750,'center');txt('Press Play / Replay to begin',320,1052,14,palette(level).muted,500,'center');}
 drawFinish();drawStoryFooter();
 // A brief scene fade replaces the title card, keeping the recording focused on play.
 if(intro>0&&!waiting){ctx.save();ctx.globalAlpha=smooth(intro/introDuration());ctx.fillStyle='#06111d';ctx.fillRect(0,0,P.W,P.H);ctx.restore();}
 drawResultNext();
 if(state.showCursor&&pointer.visible){const q=P.project(pointer,state.level);ctx.save();ctx.translate(q.x,q.y);if(pointer.down)circle(0,0,17,'#a2e5ff22','#a4e7ff',1.2);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(1,22);ctx.lineTo(7,16);ctx.lineTo(13,26);ctx.lineTo(18,23);ctx.lineTo(12,13);ctx.lineTo(22,12);ctx.closePath();ctx.fillStyle='#f5fbff';ctx.strokeStyle='#142536';ctx.lineWidth=1.4;ctx.fill();ctx.stroke();ctx.restore();}
 if(outro)drawOutro();
}
function frame(now){
 const realDt=last?Math.max(0,(now-last)/1000):0,dt=Math.min(.06,realDt);last=now;clock+=dt;
 if(!state.paused&&!recordPrepared&&!waiting&&!preview?.isOpen()){
  // Map wall time onto the authored route; only empty travel is accelerated.
  // Optical mechanisms and upright placement retain their original order.
  const d=state.bot&&autoPacing?Math.max(0,D.sourceTime(autoPacing,D.wallTime(autoPacing,elapsed)+dt)-elapsed):dt*state.speed;
  const gravity=P.unprojectVector(V(0,60),state.level);for(const p of sparks){p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx+=gravity.x*dt;p.vy+=gravity.y*dt;}sparks=sparks.filter(p=>p.age<.65);
  if(finish){winTime=Math.min(30,winTime+dt);advanceReceivers(dt,0);uiDirty=true;advanceResult(dt);}
  else if(predictionLeft>0){predictionLeft=Math.max(0,predictionLeft-dt);uiDirty=true;}
  else if(openingLook>0){openingLook=Math.max(0,openingLook-dt);}
  else if(entryMotion){advanceStopwatch(realDt);advanceEntry(dt);}
  else if(intro>0){intro=Math.max(0,intro-d);if(intro===0)sfx('start');}
  else{advanceStopwatch(realDt);elapsed=Math.min(elapsedLimit(),elapsed+d);if(state.bot)updateBot(d);recalc();advanceReceivers(dt,d);if(!finish&&state.timer&&elapsed>=level.limit)finishRound('timeout');}
  visualFeedback.advance(dt);updateSound(dt);
 }
 recalc();draw();requestClipStopAfterDraw(dt);if(uiDirty){syncUI();uiDirty=false;}const audioStatus=$('#ctrl-audioStatus');if(audioStatus)audioStatus.value=creatorAudioStatus();requestAnimationFrame(frame);
}
function startExperiment(){if(recordPrepared)return;clipRun=null;captureStop=null;preview?.close();state.paused=false;reset(creatorLevel());}
function useCustomRecording(){
 if(!automaticRecording())return;
 state.recordingMode='custom';state.recordingStartLevel=state.level;
 autoPacing=null;recordingPlanCache=null;clipRun=null;captureStop=null;outro=null;
 nextMotion=null;nextPressed=null;uiDirty=true;
}
function configureAutomaticRecording(){
 if(!automaticRecording())return;
 state.bot=true;state.speed=creatorSpeed;state.timer=false;state.autoNext=false;
 state.cinematic=true;state.endCard=false;state.finalHold=2;state.showStopwatch=false;
 state.shotPreset=state.recordingMode==='challenge'?'predict':'short';
 state.outroMode='full';
}
function applyRecordingMode(id){
 if(recordPrepared||!D.modes.some(mode=>mode.id===id))return;
 const selected=creatorLevel();state.recordingMode=id;state.recordingStartLevel=selected;
 if(id!=='custom')creatorMode=id;
 configureAutomaticRecording();recordingPlanCache=null;previewFrame=null;
 state.filters={...filterDefaults};startExperiment();uiDirty=true;
}
function plannedRecording(start=creatorLevel()){
 if(!automaticRecording())return null;
 const key=state.recordingMode+':'+start+':'+state.speed;
 if(recordingPlanCache?.key===key)return recordingPlanCache.plan;
 const plan=D.plan({mode:state.recordingMode,startLevel:start,order,levels:L,speed:state.speed,
  routeFor:id=>C.openingFrom(id,V(P.W/2,1028),false,'brisk','upright')||{steps:C.stepsFor(id),duration:C.durationFor(id)}});
 recordingPlanCache={key,plan};return plan;
}
function recordingDetails(){
 if(automaticRecording())return plannedRecording();
 const key=[state.level,state.clipCount,state.bot,state.speed,state.cinematic,state.shotPreset,state.finalHold,state.endCard,state.outroMode,legacyTopDrop].join(':');
 if(customPlanCache?.key===key)return customPlanCache.plan;
 const ids=clipIds(),relaxed=state.bot||ids.length>1;
 const shots=ids.map((id,index)=>Object.freeze({id,number:order.indexOf(id)+1,
  estimatedSeconds:shotSeconds(id,index===0,relaxed)+(index<ids.length-1?transitionOverheadFor(L[id],relaxed):0)}));
 const contentSeconds=shots.reduce((sum,shot)=>sum+shot.estimatedSeconds,0),outroSeconds=outroDuration(state.outroMode);
 const plan=Object.freeze({mode:'custom',ids:Object.freeze(ids),shots:Object.freeze(shots),
  contentSeconds,outroSeconds,estimatedSeconds:contentSeconds+outroSeconds});
 customPlanCache={key,plan};return plan;
}
function startClipPreview(){
 if(recordPrepared)return;
 preview?.close();beginClip();state.paused=false;reset(clipRun.ids[0]);
}
// Preserve restored scene geometry while keeping the creator's next recording
// independent of obsolete legacy timing commands and level-count settings.
function creatorRecordingMode(){return automaticRecording()?state.recordingMode:creatorMode;}
function creatorRecordingLevel(){return creatorLevel();}
function creatorRecordingPlan(){
 if(automaticRecording())return plannedRecording();
 const mode=creatorRecordingMode(),start=creatorRecordingLevel(),key=mode+':'+start+':'+creatorSpeed;
 if(creatorPlanCache?.key===key)return creatorPlanCache.plan;
 const plan=D.plan({mode,startLevel:start,order,levels:L,speed:creatorSpeed,
  routeFor:id=>C.openingFrom(id,V(P.W/2,1028),false,'brisk','upright')||{steps:C.stepsFor(id),duration:C.durationFor(id)}});
 creatorPlanCache={key,plan};return plan;
}
// The public creator speed is independent of legacy custom timing commands.
function creatorSpeedLocked(){return recordPrepared||!!(captureStop&&!clipRun?.done);}
function setCreatorSpeed(value){
 if(creatorSpeedLocked()||value===null||value===''||!Number.isFinite(Number(value)))return;
 creatorSpeed=clamp(Number(value),.25,4);state.speed=creatorSpeed;
 if(automaticRecording()&&state.bot){
  autoPacing=D.pace(openingRoute||{steps:C.stepsFor(state.level,legacyTopDrop)},level,state.recordingMode,state.speed);
  // An already running preview retains its selected whole-puzzle queue. Its
  // summary is the estimated full duration at the new speed, not a new queue.
  const plan=clipRun?.plan;
  if(plan&&!clipRun.done){
   const routeSeconds=plan.shots.reduce((total,shot)=>total+shot.timing.duration,0);
   clipRun.contentSeconds=plan.contentSeconds+routeSeconds*(plan.speed/state.speed-1);
   clipRun.estimatedSeconds=clipRun.contentSeconds+clipRun.outroSeconds;
  }
 }
 recordingPlanCache=null;creatorPlanCache=null;customPlanCache=null;uiDirty=true;
}
function prepareCreatorRecording(){
 if(automaticRecording())return;
 const selected=creatorRecordingLevel();state.recordingMode=creatorRecordingMode();state.recordingStartLevel=selected;
 configureAutomaticRecording();recordingPlanCache=null;customPlanCache=null;clipRun=null;captureStop=null;outro=null;
 autoPacing=D.pace(openingRoute||{steps:C.stepsFor(state.level,legacyTopDrop)},level,state.recordingMode,state.speed);
 uiDirty=true;
}
function startCreatorClipPreview(){
 if(recordPrepared)return;
 prepareCreatorRecording();startClipPreview();
}
function creatorRecordingSummary(){
 const plan=automaticRecording()&&clipRun?clipRun:creatorRecordingPlan();
 return formatRecordingSummary(plan,automaticRecording()&&!!clipRun,true);
}
function recordingSummary(){
 return formatRecordingSummary(clipRun??recordingDetails(),!!clipRun,automaticRecording()||state.bot);
}
function formatRecordingSummary(plan,showProgress,automatic){
 const ids=plan.ids;
 const first=order.indexOf(ids[0])+1,last=order.indexOf(ids.at(-1))+1;
 const range=first<1?'ด่านที่บันทึกไว้':first===last?'ด่าน '+first:'ด่าน '+first+'–'+last;
 const seconds=plan.estimatedSeconds,contentSeconds=plan.contentSeconds,creditSeconds=plan.outroSeconds;
 const progress=showProgress?(clipRun.done?'จบคลิปแล้ว':outro?'กำลังปิดคลิป':'กำลังเล่นด่าน '+(clipRun.index+1)+' / '+ids.length):'พร้อมถ่าย';
 const ending=automatic?'เล่นและจบคลิปอัตโนมัติหลังเครดิต':'จัดช็อตด้วยมือและจบตามการตั้งค่า';
 return range+' · '+ids.length+' ด่าน · 9:16\nเนื้อหาประมาณ '+timeText(Math.ceil(contentSeconds))+' + เครดิต SimVerse '+creditSeconds+' วิ · รวมประมาณ '+timeText(Math.ceil(seconds))+'\n'+progress+' · '+ending;
}
function applyShotPreset(id,restart=true){
 if(recordPrepared||!Object.hasOwn(S.presets,id))return;
 useCustomRecording();
 const profile=S.getPreset(id);state.shotPreset=id;
 state.captions=id!=='classic';state.reactiveScene=id!=='classic';
 if(!profile.preserveSettings){
  // Presentation changes must never silently replace the creator's clip count.
  for(const key of ['speed','cinematic','endCard','finalHold','showStopwatch','outroMode'])state[key]=profile[key];
  state.bot=true;state.timer=false;state.autoNext=false;
 }
 previewFrame=null;uiDirty=true;if(restart)startExperiment();
}
function startAfterSix(){
 if(recordPrepared)return;
 applyShotPreset('short',false);state.filters={...filterDefaults};chooseLevel(order[6]);
}
function chooseLevel(v){const i=Number(v);if(!Number.isInteger(i)||!L[i]||recordPrepared)return;state.recordingStartLevel=i;recordingPlanCache=null;clipRun=null;captureStop=null;preview?.close();state.paused=false;reset(i);}
function adjacentLevelId(direction){
 const ids=collection(),position=ids.indexOf(state.level);
 return position<0?ids[0]:ids[position+direction];
}
function nextLevelId(){return adjacentLevelId(1);}

 // Clip order is the actual campaign order, independent of the search filter.
function clipIds(){if(automaticRecording())return plannedRecording().ids.slice();const index=order.indexOf(state.level);return index<0?[state.level]:order.slice(index,index+state.clipCount);}
function beginClip({fromCurrent=false}={}){
 captureStop=null;outro=null;stopRetry=0;configureAutomaticRecording();
 const plan=plannedRecording(fromCurrent?state.level:creatorLevel()),ids=plan?plan.ids.slice():clipIds();
 if(ids.length>1){state.bot=true;state.filters={...filterDefaults};}
 const details=plan??recordingDetails();
 clipRun={ids,index:0,done:false,mode:state.recordingMode,contentSeconds:details.contentSeconds,outroSeconds:details.outroSeconds,estimatedSeconds:details.estimatedSeconds,plan};
}
function resultNextId(){if(clipRun)return clipRun.ids[clipRun.index+1];return nextLevelId();}
function shouldAdvance(){return state.bot&&resultNextId()!==undefined&&(clipRun?!clipRun.done&&clipRun.index+1<clipRun.ids.length:state.autoNext);}
function nextRect(){return state.endCard?{x:186,y:690,w:268,h:54}:{x:186,y:1001,w:268,h:54};}
function nextButtonCenter(){const r=nextRect();return V(r.x+r.w/2,r.y+r.h/2);}
// Button visibility belongs to the result card, not to the recording's remaining queue.
function resultNextVisible(){return !automaticRecording()&&!!finish&&complete&&(!outro||outro.mode==='full'&&outroPresentation().cover<1)&&(state.endCard?resultPresentation().done:winTime>=.85);}
function resultNextEnabled(){return resultNextVisible()&&!outro&&resultNextId()!==undefined;}
function resultNextAlpha(){return resultNextVisible()?smooth((winTime-(state.endCard?resultPresentation().doneAt:.85))/NEXT_REVEAL):0;}
function setScreenCursor(screen,down=false){pointer={...P.unproject(screen,state.level),down,visible:true};}
function cursorDuration(a,b){return clamp(.45+Math.hypot(a.x-b.x,a.y-b.y)/340,.65,2.8)*(state.speed<=.75?1.15:1);}
function cursorTravel(a,b,u){const t=smooth(u);return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};}
function drawResultNext(){if(!resultNextVisible())return;const r=nextRect(),q=P.project(pointer,state.level),disabled=isCampaignFinale()||(!clipRun&&resultNextId()===undefined),hover=!disabled&&resultNextId()!==undefined&&pointer.visible&&P.contains(q,r),pressed=nextPressed!==null;ctx.save();ctx.globalAlpha*=resultNextAlpha();box(r.x,r.y,r.w,r.h,13,disabled?'#182731':pressed?'#25494d':hover?'#31585c':'#1d363e',disabled?'#536e74':'#80c8c1');txt('NEXT LEVEL  ›',r.x+r.w/2,r.y+r.h/2+1,18,disabled?'#90a8ac':'#e2fbf6',750,'center');ctx.restore();}
function pressResultNext(screen){if(!resultNextEnabled()||!P.contains(screen,nextRect()))return false;nextPressed=resultNextId();setScreenCursor(screen,true);sfx('pick',.85,.65);return true;}
function releaseResultNext(screen){const target=nextPressed;nextPressed=null;setScreenCursor(screen);if(target===null||target!==resultNextId()||!resultNextEnabled()||!P.contains(screen,nextRect()))return false;
 if(clipRun&&clipRun.ids[clipRun.index+1]===target){clipRun.index++;}else clipRun=null;
 reset(target,false,0,screen);sfx('next',1,.65);return true;}
function advanceResult(dt){
 const hold=endingHoldFor(level,!!finish.relaxed);
 if(outro){advanceOutro(dt);return;}
 if(clipRun&&!clipRun.done&&winTime>=hold&&(!complete||clipRun.index+1>=clipRun.ids.length)){beginOutro();return;}
 if(automaticRecording()&&clipRun&&!clipRun.done&&complete){
  // Whole answers are retained. The next scene follows a brief clean cut,
  // without recording a long trip to a navigation button or restarting audio.
  if(winTime>=hold+.35&&clipRun.index+1<clipRun.ids.length){
   clipRun.index++;reset(clipRun.ids[clipRun.index],false,0,V(P.W/2,1028));sfx('next',1,.5);
  }
  return;
 }
 if(!shouldAdvance()||!complete||!resultNextEnabled()){if(nextMotion){nextMotion=null;nextPressed=null;pointer.down=false;}return;}
 // Spend the remaining result hold traveling, not sitting still. Stars must
 // have landed (or the board-only button be visible) before the cursor moves.
 // Keep the same travel speed and preserve the configured minimum result hold.
 if(!nextMotion){const from=P.project(pointer,state.level),to=nextButtonCenter(),duration=cursorDuration(from,to);if(winTime<hold-duration-.18)return;nextMotion={from,to,duration,time:0,stage:'move'};pointer.visible=true;}
 const m=nextMotion;m.time+=dt;
 if(m.stage==='move'){setScreenCursor(cursorTravel(m.from,m.to,m.time/m.duration));if(m.time>=m.duration){if(!pressResultNext(m.to)){nextMotion=null;return;}m.stage='press';m.time=0;}}
 else if(m.time>=.18&&winTime>=hold){releaseResultNext(m.to);}
}
function advanceEntry(dt){const m=entryMotion;m.time+=dt;setScreenCursor(cursorTravel(m.from,m.to,m.time/m.duration));if(m.time>=m.duration)entryMotion=null;}
// Branded outro belongs to the captured canvas and is played only once per finite clip.
function beginOutro(){
 outro={time:0,name:state.outroName,credit:OUTRO_NAME,mode:creditMode(state.outroMode),stopAccepted:false};nextMotion=null;nextPressed=null;pointer.down=false;stopRetry=0;uiDirty=true;
 if(outro.mode==='full')sfx('outro',1,.68);else pointer.visible=false;
}
function advanceOutro(dt){
 const duration=outroDuration();outro.time=Math.min(duration,outro.time+dt);
 sound?.setMusicFade?.(1-smooth(outro.mode==='full'?(outro.time-3.1)/1.3:outro.time/duration));
 if(outro.time>=duration&&!clipRun.done){clipRun.done=true;uiDirty=true;}
}
function requestClipStopAfterDraw(dt){
 if(!outro||!clipRun?.done||outro.stopAccepted||!captureStop||state.paused||recordPrepared||preview?.isOpen())return;
 stopRetry=Math.max(0,stopRetry-dt);if(stopRetry>0)return;
 // The final frame is already rendered. The SDK callback is scoped to this recording.
 try{if(captureStop()){outro.stopAccepted=true;captureStop=null;uiDirty=true;}else stopRetry=.5;}catch{captureStop=null;uiDirty=true;}
}
// One continuous transition: cover the old scene completely before revealing any logo.
function outroPresentation(t=outro?.time??0){if((outro?.mode??state.outroMode)!=='full')return {cover:0,prism:0,input:0,internal:0,spectrum:0,title:outro?.mode==='compact'?smooth(t/.22):0};return {cover:smooth(t/OUTRO_COVER),prism:smooth((t-OUTRO_COVER)/.65),input:smooth((t-1.12)/.72),internal:smooth((t-1.72)/.42),spectrum:smooth((t-1.98)/.75),title:smooth((t-2.20)/.7)};}
function drawOutro(){
 const p=outroPresentation(),theme=palette(level),cx=P.W/2,cy=430;
 if(outro.mode==='compact'){
  if(p.title<=0)return;
  ctx.save();ctx.globalAlpha*=p.title;box(94,995,452,78,16,'#091a27ed',theme.border);
  const extra=outro.name!==outro.credit;
  fittedText(outro.credit,cx,extra?1018:1024,27,410,'#f3fbff',750,'center');
  if(extra)fittedText(outro.name,cx,1040,14,410,'#c6e2e8',600,'center');
  const bar=ctx.createLinearGradient(240,0,400,0);['#ff7185','#f5df8d','#8ae5b8','#7bcafa','#b79aff'].forEach((c,i)=>bar.addColorStop(i/4,c));box(240,1050,160,2.5,1.25,bar);ctx.restore();return;
 }
 if(p.cover<=0)return;
 ctx.save();ctx.globalAlpha*=p.cover;
 const bg=ctx.createRadialGradient(cx,cy,0,cx,cy,650);bg.addColorStop(0,theme.background);bg.addColorStop(.52,'#0b1827');bg.addColorStop(1,'#030911');ctx.fillStyle=bg;ctx.fillRect(0,0,P.W,P.H);
 ctx.save();ctx.globalAlpha*=p.prism;
 // A minimal optical bench: concentric rings and a glass prism emerge after the cover.
 for(let i=0;i<3;i++)circle(cx,cy,110+i*36,null,theme.accent+'18',1);
 const halo=ctx.createRadialGradient(cx,cy,0,cx,cy,180);halo.addColorStop(0,theme.accent+'35');halo.addColorStop(1,theme.accent+'00');circle(cx,cy,180,halo);
 const endX=552,colors=['#ff526e','#ffad62','#f5e787','#70e0a1','#69c8ff','#9285ff','#ca75ff'];
 ctx.lineCap='round';
 if(p.input>0){ctx.save();ctx.globalAlpha*=p.input;ctx.shadowColor='#d8efff';ctx.shadowBlur=13;const inputX=75+(cx-40-75)*p.input;line(V(75,cy),V(inputX,cy),'#dff7ffbb',5);line(V(75,cy),V(inputX,cy),'#f7ffff',1.8);ctx.restore();}
 const prism=[V(cx,cy-72),V(cx+64,cy+44),V(cx-64,cy+44)];
 const glass=ctx.createLinearGradient(cx-64,cy-72,cx+64,cy+44);glass.addColorStop(0,'#dff7ff66');glass.addColorStop(.5,'#75bcd922');glass.addColorStop(1,'#cde8ff55');
 pathShape(prism,true);ctx.fillStyle=glass;ctx.fill();ctx.strokeStyle='#c1e9fa';ctx.lineWidth=2;ctx.stroke();
 line(V(cx-51,cy+28),V(cx,cy-61),'#ffffff88',1.4);
 if(p.internal>0){ctx.save();ctx.globalAlpha*=p.internal;line(V(cx-40,cy),V(cx-40+74*p.internal,cy+3*p.internal),'#f7ffff99',2.4);ctx.restore();}
 const spread=p.spectrum;
 if(spread>0){ctx.save();ctx.globalAlpha*=spread;for(let i=0;i<colors.length;i++){const x=cx+34+(endX-cx-34)*spread,y=cy+3+(i-3)*23*spread;ctx.shadowColor=colors[i];ctx.shadowBlur=13;line(V(cx+34,cy+3),V(x,y),colors[i]+'55',8);ctx.shadowBlur=0;line(V(cx+34,cy+3),V(x,y),colors[i],2.2);}ctx.restore();}
 for(let i=0;i<18;i++){const a=i*2.39996,r=130+(i%5)*22;circle(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.74,1+(i%3)*.4,theme.accent+'66');}
 ctx.restore();
 // Some Canvas engines still rasterize text shadows at globalAlpha=0.
 // Do not issue any title paint before its reveal; fade the shadow itself too.
 if(p.title>0){
 ctx.save();ctx.globalAlpha*=p.title;
 const name=outro.credit;let size=68;ctx.font='750 '+size+'px system-ui, sans-serif';while(size>20&&ctx.measureText(name).width>520){size--;ctx.font='750 '+size+'px system-ui, sans-serif';}
 ctx.shadowColor=theme.accent+Math.round(153*p.title).toString(16).padStart(2,'0');ctx.shadowBlur=20;txt(name,cx,635,size,'#f3fbff',750,'center');ctx.shadowBlur=0;
 const bar=ctx.createLinearGradient(cx-98,0,cx+98,0);colors.forEach((c,i)=>bar.addColorStop(i/(colors.length-1),c));box(cx-98,700,196,3,1.5,bar);
 if(outro.name!==outro.credit)fittedText(outro.name,cx,748,24,480,'#c6e2e8',600,'center');
 ctx.restore();
 }
 ctx.restore();
}

function nextLevel(){const next=nextLevelId();if(next!==undefined&&!recordPrepared)chooseLevel(next);}
function previousLevel(){const previous=adjacentLevelId(-1);if(previous!==undefined&&!recordPrepared)chooseLevel(previous);}
const filterValues={
 packId:()=>['all',...(catalog?.packs||[]).map(p=>String(p.id))],
 category:()=>['all',...(catalog?.families||[]).map(p=>String(p.id))],
 difficulty:()=>['all','easy','medium','hard','mega'],
 durationClass:()=>['all','quick','standard','complex','epic']
};
function changeFilter(key,value){
 if(recordPrepared||!filterValues[key]?.().includes(value))return;
 state.filters[key]=value;const ids=collection();
 if(ids.length&&!ids.includes(creatorRecordingLevel()))chooseLevel(ids[0]);
 uiDirty=true;
}
function clearFilters(){if(recordPrepared)return;state.filters={...filterDefaults};uiDirty=true;}
function previewDetail(scene){
 const meta=puzzleMeta(scene);
 return (catalog?.packs.find(p=>p.id===meta?.packId)?.nameEn||'Saved scene')+' · '+scene.targets.length+' receivers';
}
const opt=(label,value)=>({label,value}), bool=(id,group,label,read,apply)=>({id,group,label,kind:'boolean',read,apply}), action=(id,group,label,apply,disabled)=>({id,group,label,kind:'action',apply,...(disabled?{disabled}:{})});
const status=(id,group,label,read)=>({id,group,label,kind:'status',read});
function shotSeconds(id,first=true,relaxed=relaxedPlayback()){const scene=L[id],legacy=id===state.level&&legacyTopDrop,route=C.openingFrom(id,nextButtonCenter(),legacy,'brisk','upright'),opening=route?(openingSeconds(first)+predictionSeconds()):(first&&state.cinematic?(scene.revision==='cinematic-216-1'?.24:.8)/state.speed:0);return (route?.duration??C.durationFor(id,legacy))/state.speed+opening+endingHoldFor(scene,relaxed);}
function transitionOverheadFor(scene,relaxed){const t=relaxed?RELAXED_RESULT:RESULT_TIMING,visible=state.endCard?t.delay+t.launch+Math.max(0,scene.targets.length-1)*t.stagger+t.rise+t.fall+t.flight:.85,travel=2.8*(state.speed<=.75?1.15:1)+.18;return Math.max(0,visible+travel-endingHoldFor(scene,relaxed));}
function clipEstimate(){return recordingDetails().estimatedSeconds;}
function clipRangeText(){const ids=clipRun?.ids||clipIds(),first=order.indexOf(ids[0])+1,last=order.indexOf(ids.at(-1))+1;return (first>0?(first===last?'ด่าน '+first:'ด่าน '+first+'–'+last):'ด่านที่บันทึกไว้')+' · '+ids.length+' ด่าน';}
const levelHeading=(i,total)=>i<0?'Saved scene':`Puzzle ${i+1}${total?' / '+campaign:''}`;
// Creator controls are private Thai chrome; public Canvas text stays English.
const creatorLevelHeading=(i,total)=>i<0?'ด่านที่บันทึกไว้':`ด่าน ${i+1}${total?' / '+campaign:''}`;
function creatorAudioStatus(){return ({'Unavailable':'ไม่พร้อมใช้งาน','Tap to enable audio':'แตะเพื่อเปิดเสียง','Live audio ready':'เสียงสดพร้อมใช้งาน','Direct audio ready':'เสียงพร้อมใช้งาน'})[sound?.status()||'Unavailable']||'ไม่พร้อมใช้งาน';}
let creatorSettings='none',studioConnected=false;
const creatorGroup='ตั้งค่าคลิป';
const creatorPrimaryIds=['recordingMode','level','speed','recordingSummary','playClip','pause','audio','audioStatus','creatorSettings'];
const creatorDetailIds=Object.freeze({
 none:[],
 levels:['currentLevel','pack','category','difficulty','filterCount','clearFilters','previous','next','shotIdea','previewLevels'],
 appearance:['captions','hud','cursor','bundle','reactiveScene','outroName'],
 sound:['volume','musicVolume']
});
// Studio shows only the active group. Keep mode, starting puzzle and the clip
// plan in the same group as every optional setting, instead of exporting the
// old categories and making the main workflow disappear when one is opened.
// Legacy command descriptors stay addressable; they are never creator UI.
const creatorElements=new Map(),creatorSections=[];
const currentLevel=status('currentLevel','เลือกปริศนา','ปริศนาที่เลือก',()=>`${creatorLevelHeading(order.indexOf(creatorLevel()),true)} — ${levelTitle(L[creatorLevel()])}`);
const filterControl=(id,key,label,options)=>({id,group:'ค้นหาช็อต',label,kind:'select',options:[opt('ทั้งหมด','all'),...options],read:()=>state.filters[key],apply:v=>changeFilter(key,v),disabled:()=>recordPrepared,lockDuringRecording:true});
const controls=[
 {id:'recordingMode',group:'ถ่ายคลิปอัตโนมัติ',label:'โหมดคลิป',kind:'select',options:[opt('คลิปสั้น · TikTok / Shorts','short'),opt('ทายก่อนเฉลย · TikTok / Shorts','challenge'),opt('รวมหลายด่าน · TikTok / Shorts','series'),opt('ชุดต่อเนื่อง · ประมาณ 3 นาที','episode'),opt('กำหนดเอง','custom')],read:()=>state.recordingMode,apply:applyRecordingMode},
 status('recordingSummary','ถ่ายคลิปอัตโนมัติ','แผนคลิป',recordingSummary),
 {id:'creatorSettings',group:creatorGroup,label:'ตั้งค่าเพิ่มเติม',kind:'select',options:[opt('ปิด · ใช้ค่าอัตโนมัติ','none'),opt('ค้นหาและดูพรีวิวด่าน','levels'),opt('ปรับภาพและชื่อเครดิต','appearance'),opt('ปรับระดับเสียง','sound')],read:()=>creatorSettings,apply:v=>{if(Object.hasOwn(creatorDetailIds,v)){creatorSettings=v;uiDirty=true;}}},
 bool('advancedControls','ถ่ายคลิปอัตโนมัติ','ตัวเลือกเพิ่มเติม',()=>creatorSettings!=='none',v=>{creatorSettings=v?'levels':'none';uiDirty=true;}),
 action('startAfterSix','เริ่มถ่ายต่อ','เริ่มด่าน 7 · คลิปสั้น',startAfterSix),
 {id:'shotPreset',group:'เริ่มถ่ายต่อ',label:'ลักษณะภาพ (โหมดกำหนดเอง)',kind:'select',options:S.presetList.map(p=>opt(({classic:'คลาสสิก',short:'คลิปสั้น',predict:'ให้ผู้ชมทาย',relaxed:'จังหวะช้า'})[p.id],p.id)),read:()=>state.shotPreset,apply:applyShotPreset},
 status('shotPresetDescription','เริ่มถ่ายต่อ','จังหวะของคลิป',()=>({classic:'ใช้ความเร็วและการตั้งค่าเดิม',short:'เปิดด้วยคำถาม แสดงสถานะจริง และค้างภาพเฉลยสั้น ๆ',predict:'ให้เวลาผู้ชมทายก่อนเริ่มขยับอุปกรณ์',relaxed:'แสดงการขยับอย่างช้า ๆ และจบด้วยดาว'})[state.shotPreset]),
 bool('captions','เริ่มถ่ายต่อ','คำถามเปิดช็อต / สถานะกลไก',()=>state.captions,v=>{state.captions=!!v;previewFrame=null;uiDirty=true;}),
 bool('reactiveScene','เริ่มถ่ายต่อ','สัญญาณเซนเซอร์ / ฉากตอบสนอง',()=>state.reactiveScene,v=>{state.reactiveScene=!!v;visualFeedback.reset(level,room,roomSensors,result.hits);previewFrame=null;uiDirty=true;}),
 {id:'level',group:'ถ่ายคลิปอัตโนมัติ',label:`ด่านเริ่มต้น (1–${campaign})`,kind:'select',get options(){return (creatorSettings==='levels'?collection():order).map(id=>opt(creatorLevelHeading(order.indexOf(id),false)+' — '+levelTitle(L[id]),String(id)));},dynamicOptions:true,read:()=>String(creatorLevel()),apply:chooseLevel,disabled:()=>recordPrepared,lockDuringRecording:true},
 currentLevel,
 action('previous','เลือกปริศนา','ปริศนาก่อนหน้า',previousLevel,()=>adjacentLevelId(-1)===undefined||recordPrepared),
 action('next','เลือกปริศนา','ปริศนาถัดไป',nextLevel,()=>nextLevelId()===undefined||recordPrepared),
 action('start','เลือกปริศนา','เล่น / เล่นซ้ำ',startExperiment,()=>recordPrepared),
 action('restart','เลือกปริศนา','เริ่มช็อตใหม่',startExperiment,()=>recordPrepared),
 status('progress','เลือกปริศนา','จุดรับแสง',()=>`${result?.count||0} / ${level.targets.length}`),
 status('shotIdea','เลือกปริศนา','โจทย์ของช็อต',()=>S.forLevel(level).question),
 status('shotDuration','เลือกปริศนา','เวลาคลิป 1 ด่าน (ประมาณ)',()=>timeText(Math.ceil(shotSeconds(state.level)))+' · รวมภาพจบ'),
 status('twoShotDuration','เลือกปริศนา','เวลาคลิป 2 ด่าน (ประมาณ)',()=>{const next=order[order.indexOf(state.level)+1];return next===undefined?'—':timeText(Math.ceil(shotSeconds(state.level,true,true)+shotSeconds(next,false,true)+transitionOverheadFor(level,true)))+' · รวมการคลิกเปลี่ยนด่าน';}),
 status('stars','เลือกปริศนา','ผลลัพธ์',()=>finish?finish.stars+' / '+level.targets.length+' · '+stopwatchText():'—'),
 filterControl('pack','packId','ชุดคอนเทนต์',(catalog?.packs||[]).map(p=>opt(p.title||p.name,String(p.id)))),
 filterControl('category','category','ชนิดปริศนา',(catalog?.families||[]).map(p=>opt(p.name||p.title,String(p.id)))),
 filterControl('difficulty','difficulty','ความซับซ้อน',[opt('ดูง่าย','easy'),opt('ปานกลาง','medium'),opt('ซับซ้อน','hard'),opt('ชุดใหญ่','mega')]),
 filterControl('durationClass','durationClass','ความยาวโดยประมาณที่ 1×',[opt('ต่ำกว่า 12 วินาที','quick'),opt('12–20 วินาที','standard'),opt('20–35 วินาที','complex'),opt('35 วินาทีขึ้นไป','epic')]),
 status('filterCount','ค้นหาช็อต','ผลการค้นหา',()=>collection().length?collection().length+' / '+campaign+' ปริศนา':'ไม่พบปริศนา ลองลดตัวกรองหรือแสดงทั้งหมด'),
 action('clearFilters','ค้นหาช็อต','แสดงปริศนาทั้งหมด',clearFilters,()=>recordPrepared),
 {...action('previewLevels','พรีวิว','ดูภาพก่อนเริ่ม / หลังเฉลย',openLevelPreview,()=>recordPrepared||!preview),lockDuringRecording:true},
 bool('bot','การเล่น','เล่นปริศนาอัตโนมัติ',()=>state.bot,setBot),
 bool('pause','ถ่ายคลิปอัตโนมัติ','พักภาพ',()=>state.paused,setPause),
 {id:'speed',group:'การเล่น',label:'ความเร็ว (โหมดกำหนดเอง)',kind:'number',min:.25,max:4,step:.25,read:()=>state.speed,apply:v=>{if(Number.isFinite(Number(v)))state.speed=clamp(Number(v),.25,4);uiDirty=true;}},
 action('relaxedPace','การเล่น','จังหวะชิล 0.5× / ค้าง 5 วิ',()=>{state.speed=RELAXED_SPEED;state.finalHold=DEFAULT_FINAL_HOLD;uiDirty=true;}),
 status('format','วิดีโอ','ขนาดภาพ',()=> '1080 × 1920 · 9:16'),
 bool('cinematic','วิดีโอ','จังหวะเปิดช็อตแรก',()=>state.cinematic,v=>{state.cinematic=!!v;if(!state.cinematic){openingLook=0;predictionLeft=0;}uiDirty=true;}),
 bool('hud','วิดีโอ','แสดงเลขด่านและความคืบหน้า',()=>state.hud,v=>{state.hud=!!v;uiDirty=true;}),
 bool('stopwatch','วิดีโอ','แสดงตัวจับเวลา (นับขึ้น)',()=>state.showStopwatch,v=>{state.showStopwatch=!!v;uiDirty=true;}),
 bool('cursor','วิดีโอ','แสดงเคอร์เซอร์',()=>state.showCursor,v=>{state.showCursor=!!v;uiDirty=true;}),
 bool('endCard','วิดีโอ','แสดงหน้าจบแบบดาว',()=>state.endCard,v=>{state.endCard=!!v;uiDirty=true;}),
 bool('timer','วิดีโอ','จำกัดเวลา (นับถอยหลัง)',()=>state.timer,v=>{state.timer=!!v;uiDirty=true;}),
 bool('autoNext','วิดีโอ','เล่นต่อเนื่องนอกชุดคลิป',()=>state.autoNext,v=>{state.autoNext=!!v;uiDirty=true;}),
 {id:'clipCount',group:'วิดีโอ',label:'จำนวนด่าน (โหมดกำหนดเอง)',kind:'number',input:'keypad',min:1,max:campaign,step:1,read:()=>state.clipCount,apply:v=>{if(Number.isFinite(Number(v)))state.clipCount=clamp(Math.round(Number(v)),1,campaign);uiDirty=true;}},
 status('clipRange','วิดีโอ','ช่วงด่านที่จะถ่าย',clipRangeText),
 status('clipTotal','วิดีโอ','เวลาชุดคลิปรวมฉากปิด (ประมาณ)',()=>timeText(Math.ceil(clipEstimate()))),
 {id:'outroName',group:'วิดีโอ',label:'ชื่อเครดิตเพิ่มเติม (ภาษาอังกฤษ)',kind:'text',maxLength:40,read:()=>state.outroName,apply:v=>{if(validOutroName(v)){state.outroName=v.trim();uiDirty=true;}}},
 {id:'outroMode',group:'วิดีโอ',label:'รูปแบบเครดิต SimVerse',kind:'select',options:[opt('ปริซึมเต็มจอ · 4.5 วิ','full'),opt('เครดิตบนภาพเฉลย · 1.2 วิ','compact')],read:()=>state.outroMode,apply:v=>{if(['full','compact','none'].includes(v)){state.outroMode=creditMode(v);uiDirty=true;}}},
 status('clipProgress','วิดีโอ','สถานะชุดคลิป',()=>clipRun?(outro?(outro.stopAccepted?'จบชุดคลิป · ส่งคำสั่งบันทึกแล้ว':clipRun.done?(captureStop?'จบฉากปิด · รอตัวบันทึก':'จบฉากปิด · หยุดบันทึกได้'):'กำลังแสดงฉากปิด'):('ด่าน '+(clipRun.index+1)+' / '+clipRun.ids.length)):'เลือกจำนวนด่านแล้วเริ่มบันทึกแบบเริ่มใหม่'),
 action('playClip','ถ่ายคลิปอัตโนมัติ','ทดลองดูคลิป',startClipPreview,()=>recordPrepared),
 {id:'finalHold',group:'วิดีโอ',label:'ค้างภาพจบก่อนช็อตถัดไป (วินาที)',kind:'number',min:2,max:10,step:.5,read:()=>state.finalHold,apply:v=>{if(Number.isFinite(Number(v)))state.finalHold=clamp(Number(v),2,10);uiDirty=true;}},
 status('endingMode','วิดีโอ','เมื่อจบปริศนา',()=>clipRun?(clipRun.done?'จบชุดคลิปแล้ว':clipRun.index+1<clipRun.ids.length?'บอทจะกด Next Level เมื่อดาวลงครบ':'ค้างภาพเมื่อจบชุดคลิป'):state.autoNext?'บอทจะกด Next Level หลังค้างภาพจบ':'ค้างภาพจบจนกว่าจะสั่งเล่นใหม่'),
 bool('bundle','ภาพแสง','แสดงแสงฟุ้ง',()=>state.showBundle,v=>{state.showBundle=!!v;uiDirty=true;}),
 bool('audio','ถ่ายคลิปอัตโนมัติ','เปิดเสียง',()=>state.audio,v=>{state.audio=!!v;sound?.setEnabled(state.audio);uiDirty=true;}),
 {id:'volume',group:'เสียง',label:'ระดับเสียงเกม',kind:'number',min:0,max:100,step:5,read:()=>Math.round((sound?.getVolume()??.78)*100),apply:v=>{sound?.setVolume(Number(v)/100);uiDirty=true;}},
 {id:'musicVolume',group:'เสียง',label:'ระดับเสียงเพลง',kind:'number',min:0,max:100,step:4,read:()=>Math.round((sound?.getMusicVolume()??.56)*100),apply:v=>{sound?.setMusicVolume(v/100);uiDirty=true;}},
 status('audioStatus','ถ่ายคลิปอัตโนมัติ','สถานะเสียง',creatorAudioStatus),
 status('spectrumRange','ข้อมูลแสง','ช่วงความยาวคลื่น',()=> '380–780 nm · ช่วงละ 1 nm'),
 status('detectorWavelengths','ข้อมูลแสง','แสงที่จุดรับต้องการ',()=>level.targets.map((t,i)=>t.mode==='mixed'?t.components.map(m=>m.nm+' nm').join(' + '):t.mode==='broadband'?'แสงหลายความยาวคลื่น':colors[t.i??i].nm+' nm').join(' / ')),
 action('undo','การจัดช็อตด้วยมือ','ย้อนการขยับ (Ctrl / ⌘ Z)',undoMove,()=>!undoStack.length||finish||waiting||recordPrepared),
 status('selection','การจัดช็อตด้วยมือ','เครื่องมือที่เลือก',()=>active()?({prism:'ปริซึม',mirror:'กระจกแบน',convexLens:'เลนส์นูน',concaveLens:'เลนส์เว้า',concaveMirror:'กระจกเว้า',convexMirror:'กระจกนูน',beamSplitter:'ตัวแยกลำแสง',redDichroic:'กระจกเลือกสีแดง',greenDichroic:'กระจกเลือกสีเขียว',blueDichroic:'กระจกเลือกสีน้ำเงิน'})[active().type]||names[active().type]:'—'),
 action('rotateLeft','การจัดช็อตด้วยมือ','หมุน −0.05°',()=>rotateSelected(-.05),()=>!active()?.placed),
 action('rotateRight','การจัดช็อตด้วยมือ','หมุน +0.05°',()=>rotateSelected(.05),()=>!active()?.placed),
 action('returnTool','การจัดช็อตด้วยมือ','เก็บเครื่องมือกลับถาด',putBack,()=>!active()?.placed),
 ...[['x','ตำแหน่ง X',P.board.x+18,P.board.x+P.board.w-18,.1],['y','ตำแหน่ง Y',P.board.y+18,P.board.y+P.board.h-18,.1],['a','มุม (องศา)',-180,180,.025]].map(([prop,label,min,max,step])=>({id:'tool'+prop,group:'การจัดช็อตด้วยมือ',label,kind:'number',min,max,step,disabled:()=>!active()?.placed,read:()=>{const p=active();return p?.placed?(prop==='a'?angleDiff(0,p.a+P.angleFor(state.level))*180/Math.PI:P.project(p,state.level)[prop]):prop==='a'?0:min;},apply:v=>editSelected(prop,v)}))
];
// Preparing a recording freezes its configuration as well as its clock. These
// guards also apply to direct Studio control calls, not only disabled HTML.
const customTimingIds=new Set(['speed','cinematic','endCard','timer','autoNext','clipCount','outroMode','finalHold','relaxedPace','bot']);
for(const c of controls)if(c.apply){
 const apply=c.apply,disabled=c.disabled;c.apply=value=>{if(recordPrepared)return;if(customTimingIds.has(c.id))useCustomRecording();apply(value);};
 c.disabled=()=>recordPrepared||(typeof disabled==='function'?disabled():!!disabled);
 c.lockDuringRecording=true;
}
// Studio forwards at most 20 choices; all 220 puzzles are directly addressable
// through a confirmed number, without progress gates or a lesson sequence.
const hostedControls=[
 {id:'levelNumber',group:'ถ่ายคลิปอัตโนมัติ',label:`ด่านเริ่มต้น (1–${campaign})`,kind:'number',input:'keypad',min:1,max:order.length,step:1,
  disabled:()=>recordPrepared,lockDuringRecording:true,read:()=>Math.max(1,order.indexOf(creatorLevel())+1),
  apply:v=>{if(Number.isInteger(v)&&v>=1&&v<=order.length&&order[v-1]!==creatorLevel())chooseLevel(order[v-1]);}},
 currentLevel,
 ...controls.filter(c=>c.id!=='level'&&c.id!=='currentLevel')
];
const previewOrdinal=()=>previewIndex??order.indexOf(creatorLevel())+1;
const studioPreviewControls=[
 {...action('previewStart','พรีวิวด่าน','ดูพรีวิวด่าน',()=>studioPreview(order.indexOf(creatorLevel())+1),()=>recordPrepared),lockDuringRecording:true},
 {id:'previewNumber',group:'พรีวิวด่าน',label:'เลขด่านพรีวิว',kind:'number',min:1,max:order.length,step:1,input:'keypad',
  read:previewOrdinal,apply:v=>studioPreview(v,previewSolved),disabled:()=>recordPrepared,lockDuringRecording:true},
 {...bool('previewSolved','พรีวิวด่าน','แสดงคำตอบ',()=>previewSolved,v=>studioPreview(previewOrdinal(),v)),
  disabled:()=>recordPrepared,lockDuringRecording:true},
 {id:'previewFrame',group:'พรีวิวด่าน',label:'ภาพพรีวิวด่าน',kind:'preview',read:()=>previewFrame,lockDuringRecording:true}
];
const hostedDockControls=[...hostedControls.filter(c=>c.id!=='previewLevels'),...studioPreviewControls];
const creatorModeOptions=[opt('คลิปสั้น','short'),opt('ทายก่อนเฉลย','challenge'),opt('รวมปริศนา · ราว 1 นาที','series'),opt('ชุดปริศนา · ราว 3 นาที','episode')];
function creatorAdjacentLevelId(direction){
 const ids=collection(),position=ids.indexOf(creatorRecordingLevel());
 return position<0?ids[0]:ids[position+direction];
}
function creatorControl(control){
 const c={...control,group:creatorGroup};
 if(c.id==='recordingMode'){c.options=creatorModeOptions;c.read=creatorRecordingMode;}
 if(c.id==='speed'){c.label='ความเร็วการเล่น (×)';c.read=()=>creatorSpeed;c.apply=setCreatorSpeed;c.disabled=creatorSpeedLocked;}
 if(c.id==='recordingSummary')c.read=creatorRecordingSummary;
 if(c.id==='playClip')c.apply=startCreatorClipPreview;
 if(c.id==='level'){
  c.read=()=>String(creatorRecordingLevel());
  Object.defineProperty(c,'options',{get:()=>control.options});
 }
 if(c.id==='levelNumber')c.read=()=>Math.max(1,order.indexOf(creatorRecordingLevel())+1);
 if(c.id==='currentLevel')c.read=()=>`${creatorLevelHeading(order.indexOf(creatorRecordingLevel()),true)} — ${levelTitle(L[creatorRecordingLevel()])}`;
 if(c.id==='shotIdea')c.read=()=>S.forLevel(L[creatorRecordingLevel()]).question;
 if(c.id==='previous'||c.id==='next'){
  const direction=c.id==='previous'?-1:1;
  c.disabled=()=>recordPrepared||creatorAdjacentLevelId(direction)===undefined;
  c.apply=()=>{const id=creatorAdjacentLevelId(direction);if(!recordPrepared&&id!==undefined)chooseLevel(id);};
 }
 if(c.id==='previewStart')c.apply=()=>studioPreview(order.indexOf(creatorRecordingLevel())+1);
 if(c.id==='previewNumber')c.read=()=>previewIndex??order.indexOf(creatorRecordingLevel())+1;
 if(c.id==='previewSolved')c.apply=value=>studioPreview(previewIndex??order.indexOf(creatorRecordingLevel())+1,value);
 return c;
}
function creatorControlsFor(source,ids){return ids.map(id=>source.find(c=>c.id===id)).filter(Boolean).map(creatorControl);}
function getSceneControls(){
 // Studio still normalizes descriptors while its in-game menu is selected.
 // Keep its numeric adapter after that switch; the native menu retains its
 // full 220-option selector independently of the SDK's 20-option limit.
 const source=studioConnected?(sidePreview?hostedDockControls:hostedControls):controls;
 const ids=creatorPrimaryIds.map(id=>studioConnected&&id==='level'?'levelNumber':id);
 ids.push(...creatorDetailIds[creatorSettings]);
 if(creatorSettings==='levels'&&sidePreview)ids.push(...studioPreviewControls.map(c=>c.id));
 return creatorControlsFor(source,ids);
}
const creatorUIControls=creatorControlsFor(controls,[...new Set([...creatorPrimaryIds,...Object.values(creatorDetailIds).flat()])]);
function buildUI(){
 const ordered=creatorUIControls;
 for(const group of [...new Set(ordered.map(c=>c.group))]){
  const section=document.createElement('section'),h=document.createElement('h2'),grid=document.createElement('div');
  h.textContent=group;section.append(h);grid.className='control-grid';section.append(grid);
  const ids=[];
  for(const c of ordered.filter(c=>c.group===group)){
   const wrap=document.createElement('label'),label=document.createElement('span');
   wrap.className='control '+c.kind+(creatorPrimaryIds.includes(c.id)?' primary-control':'');
   if(['recordingMode','level','playClip','creatorSettings'].includes(c.id))wrap.className+=' full-width';
   if(c.id==='creatorSettings')wrap.className+=' settings-control';
   label.textContent=c.label;wrap.append(label);
   let el;
   if(c.kind==='action'){
    el=document.createElement('button');el.type='button';el.textContent=c.label;label.hidden=true;
    el.onclick=()=>{if(c.id!=='previewLevels')unlock();c.apply();syncUI();};
   }else if(c.kind==='status')el=document.createElement('output');
   else if(c.kind==='select'){
    el=document.createElement('select');
    for(const o of c.options){const option=document.createElement('option');option.value=o.value;option.textContent=o.label;el.append(option);}
    el.onchange=()=>{unlock();c.apply(el.value);syncUI();};
   }else{
    el=document.createElement('input');el.type=c.kind==='boolean'?'checkbox':c.kind==='text'?'text':'number';
    if(c.kind==='text')el.maxLength=c.maxLength;
    if(c.kind==='number'){el.min=c.min;el.max=c.max;el.step=c.step;el.inputMode='decimal';}
    el.onchange=()=>{unlock();if(c.kind==='boolean')c.apply(el.checked);else if(c.kind==='text')c.apply(el.value);else if(el.value!==''&&Number.isFinite(Number(el.value)))c.apply(clamp(Number(el.value),c.min,c.max));syncUI();};
   }
   el.id='ctrl-'+c.id;wrap.append(el);grid.append(wrap);creatorElements.set(c.id,{wrap,el});ids.push(c.id);
  }
  creatorSections.push({section,ids});ui.append(section);
 }
}
function syncUI(){
 const visible=new Set(getSceneControls().map(c=>c.id==='levelNumber'?'level':c.id));
 for(const {section,ids} of creatorSections)section.hidden=!ids.some(id=>visible.has(id));
 for(const c of creatorUIControls){
  const entry=creatorElements.get(c.id);if(!entry)continue;
  const {el:e,wrap}=entry;wrap.hidden=!visible.has(c.id);
  if(!visible.has(c.id))continue;
  if(c.dynamicOptions){
   const options=c.options,key=options.map(o=>o.value).join(',');
   if(e.optionKey!==key){
    e.optionKey=key;const children=options.map(o=>{const option=document.createElement('option');option.value=o.value;option.textContent=o.label;return option;});
    if(typeof e.replaceChildren==='function')e.replaceChildren(...children);else{e.textContent='';e.append(...children);}
   }
  }
  e.disabled=typeof c.disabled==='function'?c.disabled():!!c.disabled;
  if(c.kind==='status')e.value=c.read();
  else if(c.kind==='boolean')e.checked=c.read();
  else if(c.kind!=='action'&&document.activeElement!==e)e.value=c.kind==='number'?String(Math.round(c.read()*1000)/1000):c.read();
 }
}
function setHostedUI(enabled,options){
 studioConnected=true;
 hosted=enabled===true;sidePreview=hosted&&options?.sidePreview===true;preview?.close();
 if(!sidePreview){previewIndex=null;previewSolved=false;previewFrame=null;}
 document.body.classList.toggle('studio-hosted',hosted);uiDirty=true;
}
function save(){return {snapshotVersion:4,creatorMode:creatorRecordingMode(),creatorSpeed,recordingMode:state.recordingMode,recordingStartLevel:state.recordingStartLevel,shotPreset:state.shotPreset,captionLanguage:state.captionLanguage,captions:state.captions,reactiveScene:state.reactiveScene,outroMode:state.outroMode,predictionLeft,level:state.level,hintStep,timerEnabled:state.timer,showStopwatch:state.showStopwatch,playTime,endCard:state.endCard,finalHold:state.finalHold,clipCount:state.clipCount,outroName:state.outroName,filters:{...state.filters},...(finish?{resultCursor:{...P.project(pointer,state.level),visible:pointer.visible}}:{}),...(level.revision?{sceneRevision:level.revision,room:room.slice()}:{}),botPlan:legacyTopDrop?'legacy':'current',...(openingRoute?{openingOrigin:{...openingRoute.origin},openingPace:openingRoute.pacing,openingPlacement:openingRoute.placement||'legacy',openingLook}: {}),bot:state.bot,speed:state.speed,autoNext:state.autoNext,hud:state.hud,showCursor:state.showCursor,showBundle:state.showBundle,cinematic:state.cinematic,format:state.format,audio:state.audio,musicOffset:sound?.musicPosition()??0,elapsed,waiting,finish:finish?{...finish,earned:finish.earned.slice()}:null,winTime,objects:objects.map(p=>({...p})),selected,receiverFeedback:receiverFeedback.save()};}
function validateSnapshot(input){
 if(!input||typeof input!=='object'||Array.isArray(input))throw Error('Invalid Light snapshot');
 let s=input;
 if(s.sceneRevision==='harbor-1'&&Object.hasOwn(globalThis.LightLegacyHarborIds,s.level))s={...s,level:globalThis.LightLegacyHarborIds[s.level],sceneRevision:'campaign-216-1'};
 const target=L[s.level],settings=['bot','autoNext','hud','showCursor','showBundle','cinematic','audio'];
 if(!Number.isInteger(s.level)||!target||!legacyFormats.has(s.format)||!Number.isFinite(s.speed)||s.speed<.25||s.speed>4||
  !Number.isFinite(s.elapsed)||s.elapsed<0||s.elapsed>1e8||settings.some(k=>typeof s[k]!=='boolean')||
  !Array.isArray(s.objects)||s.objects.length!==target.solution.length)throw Error('Invalid Light snapshot');
 if(s.sceneRevision!==undefined&&s.sceneRevision!==target.revision)throw Error('Unsupported scene revision');
 if(s.snapshotVersion!==undefined&&(!Number.isInteger(s.snapshotVersion)||s.snapshotVersion<1||s.snapshotVersion>4))throw Error('Unsupported snapshot version');
 if(s.recordingMode!==undefined&&!D.isMode(s.recordingMode))throw Error('Invalid recording mode');
 if(s.creatorMode!==undefined&&(!D.isMode(s.creatorMode)||s.creatorMode==='custom'))throw Error('Invalid creator recording mode');
 if(s.creatorSpeed!==undefined&&(!Number.isFinite(s.creatorSpeed)||s.creatorSpeed<.25||s.creatorSpeed>4))throw Error('Invalid creator playback speed');
 if(s.recordingStartLevel!==undefined&&(!Number.isInteger(s.recordingStartLevel)||!L[s.recordingStartLevel]))throw Error('Invalid recording start level');
 if(s.shotPreset!==undefined&&!Object.hasOwn(S.presets,s.shotPreset))throw Error('Invalid shot preset');
 if(s.captionLanguage!==undefined&&!['th','en'].includes(s.captionLanguage))throw Error('Invalid caption language');
 if(s.captions!==undefined&&typeof s.captions!=='boolean'||s.reactiveScene!==undefined&&typeof s.reactiveScene!=='boolean')throw Error('Invalid visual presentation');
 if(s.outroMode!==undefined&&!['full','compact','none'].includes(s.outroMode))throw Error('Invalid outro mode');
 if(s.predictionLeft!==undefined&&(!Number.isFinite(s.predictionLeft)||s.predictionLeft<0||s.predictionLeft>S.presets.predict.predictSeconds||s.predictionLeft>0&&(!s.bot||!s.cinematic||s.shotPreset!=='predict'||!s.openingOrigin||s.elapsed!==0||s.finish)))throw Error('Invalid prediction countdown');
 if(s.endCard!==undefined&&typeof s.endCard!=='boolean')throw Error('Invalid star result setting');
 if(s.timerEnabled!==undefined&&typeof s.timerEnabled!=='boolean')throw Error('Invalid timer setting');
 if(s.showStopwatch!==undefined&&typeof s.showStopwatch!=='boolean')throw Error('Invalid stopwatch visibility');
 if(s.playTime!==undefined&&(!Number.isFinite(s.playTime)||s.playTime<0||s.playTime>1e8))throw Error('Invalid stopwatch time');
 if(s.outroName!==undefined&&!validLegacyOutroName(s.outroName))throw Error('Invalid outro name');
 if(s.clipCount!==undefined&&(!Number.isInteger(s.clipCount)||s.clipCount<1||s.clipCount>campaign))throw Error('Invalid clip count');
 if(s.openingOrigin!==undefined&&(!s.openingOrigin||![s.openingOrigin.x,s.openingOrigin.y].every(Number.isFinite)||s.openingOrigin.x<0||s.openingOrigin.x>P.W||s.openingOrigin.y<0||s.openingOrigin.y>P.H))throw Error('Invalid opening cursor');
 if(s.openingPace!==undefined&&!['classic','thoughtful','concise','brisk'].includes(s.openingPace))throw Error('Invalid opening pacing');
 if(s.openingPlacement!==undefined&&!['legacy','upright'].includes(s.openingPlacement))throw Error('Invalid mirror placement mode');
 if(s.openingLook!==undefined&&(!Number.isFinite(s.openingLook)||s.openingLook<0||s.openingLook>C.firstLookSeconds||s.openingLook>0&&(!s.bot||!s.openingOrigin||!['thoughtful','concise','brisk'].includes(s.openingPace)||s.elapsed!==0||s.finish)))throw Error('Invalid opening look');
 if(s.resultCursor!==undefined&&(!s.resultCursor||typeof s.resultCursor.visible!=='boolean'||![s.resultCursor.x,s.resultCursor.y].every(Number.isFinite)))throw Error('Invalid result cursor');
 if(s.finalHold!==undefined&&(!Number.isFinite(s.finalHold)||s.finalHold<2||s.finalHold>10))throw Error('Invalid final hold');
 if(s.filters!==undefined&&(!s.filters||typeof s.filters!=='object'||Array.isArray(s.filters)||
  Object.keys(s.filters).some(key=>!Object.hasOwn(filterDefaults,key))||
  Object.keys(filterDefaults).some(key=>!filterValues[key]().includes(s.filters[key]))))throw Error('Invalid puzzle filters');
 const savedTimer=s.timerEnabled??((s.snapshotVersion??1)<4);
 if(savedTimer&&s.elapsed>target.limit)throw Error('Timed snapshot exceeds scene limit');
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
  if(f.relaxed!==undefined&&typeof f.relaxed!=='boolean')throw Error('Invalid result pacing');
  if(!['solved','timeout'].includes(f.reason)||!Array.isArray(f.earned)||f.earned.length!==target.targets.length||f.earned.some(x=>typeof x!=='boolean')||
   f.stars!==f.earned.filter(Boolean).length||!Number.isFinite(f.time)||f.time<0||f.time>(savedTimer?target.limit:1e8)||s.waiting||
   f.reason==='solved'&&f.stars!==target.targets.length)throw Error('Invalid result');
 }
 return {s,restart};
}
function restore(input){
 // Validate the entire payload before closing a preview, resetting a level or
 // changing any setting. A rejected save must leave the current game intact.
 const {s,restart}=validateSnapshot(input);
 for(const k of ['bot','speed','autoNext','hud','showCursor','showBundle','cinematic','audio'])state[k]=s[k];
 state.recordingMode=s.recordingMode??'custom';state.recordingStartLevel=s.recordingStartLevel??s.level;recordingPlanCache=null;customPlanCache=null;
 creatorMode=s.creatorMode??(automaticRecording()?state.recordingMode:s.shotPreset==='predict'?'challenge':'short');creatorPlanCache=null;
 creatorSpeed=s.creatorSpeed??DEFAULT_SPEED;if(automaticRecording())state.speed=creatorSpeed;
 state.shotPreset=s.shotPreset??'classic';state.captionLanguage='en';state.captions=s.captions??false;state.reactiveScene=s.reactiveScene??false;state.outroMode=creditMode(s.outroMode??'full');previewFrame=null;
 state.timer=s.timerEnabled??((s.snapshotVersion??1)<4);state.showStopwatch=s.showStopwatch??true;state.endCard=s.endCard??true;state.finalHold=s.finalHold??3;state.clipCount=s.clipCount??1;state.outroName=validOutroName(s.outroName)?s.outroName.trim():OUTRO_NAME;clipRun=null;captureStop=null;outro=null;state.filters={...(s.filters||filterDefaults)};
 preview?.close();recordPrepared=false;setPause(true);sound?.setEnabled(state.audio);setFormat(s.format);reset(s.level,!!s.waiting,s.musicOffset);
 if(restart){syncUI();return;}
 legacyTopDrop=s.level===7&&s.bot&&s.botPlan!=='current';openingRoute=s.bot&&s.openingOrigin?C.openingFrom(state.level,s.openingOrigin,legacyTopDrop,s.openingPace||'classic',s.openingPlacement??'legacy'):null;openingLook=openingRoute?(s.openingLook??0):0;predictionLeft=s.predictionLeft??0;autoPacing=automaticRecording()&&state.bot?D.pace(openingRoute||{steps:C.stepsFor(state.level,legacyTopDrop)},level,state.recordingMode,state.speed):null;room=s.room?.slice()||R.initial(level);
 hintStep=Math.min(s.hintStep||0,level.hints?.length||0);activeWalls=R.walls(level,room);
 objects=s.objects.map(({id,type,x,y,a,placed},i)=>({...level.solution[i],id,type,x,y,a,placed}));
 selected=s.selected;elapsed=Math.min(s.elapsed,elapsedLimit());playTime=s.playTime??Math.min(1e8,(s.finish?.time??elapsed)/s.speed);intro=0;complete=false;changed();recalc();
 if(s.finish){
  finish={...s.finish,earned:s.finish.earned.slice()};if(s.resultCursor){setScreenCursor(s.resultCursor);pointer.visible=s.resultCursor.visible;}complete=finish.reason==='solved';if(state.bot)botDone=true;winTime=Math.min(s.winTime||0,30);
  phase=complete?(isCampaignFinale()?'Campaign complete':'Puzzle complete'):'Time expired';
  for(let i=0;i<level.targets.length;i++)for(let k=0;k<3;k++)if(winTime>=resultCue(i,k))starEvents.push(i*3+k);
 }
 roundSound=true;
 if(state.bot&&!finish&&!waiting){
  makePlan();botDone=elapsed>=(openingRoute?.duration??C.durationFor(state.level,legacyTopDrop));const pose=C.sample(elapsed,state.level,legacyTopDrop,openingRoute);
  pointer={...pose.cursor};selected=pose.selected;botStep=pose.index;updateRoom(pose.room,pose.roomPreview);changed();recalc();
 }else{job=null;queue=[];}
 if(s.receiverFeedback!==undefined)receiverFeedback.restore(s.receiverFeedback,receivers,opticalHits);else receiverFeedback.prime(receivers,opticalHits,{locked:!!s.finish});
 syncReceiverResult();visualFeedback.reset(level,room,roomSensors,result.hits);sparks=[];draw();syncUI();
}
const previewDialog=$('#level-preview');
if(previewDialog&&typeof previewDialog.querySelector==='function')preview=LightLevelPreview.create(previewDialog,{
 levels:L,order,campaign,detail:previewDetail,current:creatorRecordingLevel,paint:paintLevelPreview,
 onVisibility:()=>{last=0;syncPauseAudio();}
});
document.addEventListener?.('visibilitychange',()=>{last=0;});
initAudio();buildUI();reset();setFormat(state.format);syncUI();
const registration={canvas,scene:{get controls(){return getSceneControls();},setHostedUI},recording:{
 prepareRestart(){
  prepareCreatorRecording();
  recordPrepared=true;preview?.close();beginClip();setPause(true);
  reset(clipRun.ids[0]);recalc();draw();
 },
 launch(){
  preview?.close();
  // Studio's current-scene capture resumes existing optics and elapsed time.
  // Restart mode has already built and frozen its new take in prepareRestart.
  if(!recordPrepared&&!clipRun){prepareCreatorRecording();beginClip({fromCurrent:true});}
  recordPrepared=false;setPause(false);last=0;uiDirty=true;
 },
 onCaptureStart({requestStop}={}){
  if(typeof requestStop!=='function')return;
  if(!clipRun){prepareCreatorRecording();beginClip({fromCurrent:!recordPrepared});}
  // A callback belongs to this encoder only, including a current-scene capture
  // of an already finished take. Never retain the prior recorder's callback.
  // A new recording starting during/after an old credit must receive its own full credit.
   if(outro){clipRun.done=false;beginOutro();}
   captureStop=requestStop;stopRetry=0;uiDirty=true;
 }
},snapshot:{schema:'light-spectrum.v2',save,restore}};if(sound?.context&&sound.stream){registration.audioContext=sound.context;registration.audioStream=sound.stream;}window.SimVerse?.register(registration);
// Read-only diagnostics for local QA, not required by Studio.
window.LightGame={get controls(){return hosted?(sidePreview?hostedDockControls:hostedControls):controls;},getState:()=>({level:state.level,recordingMode:state.recordingMode,recordingStartLevel:state.recordingStartLevel,recordingPlan:recordingDetails(),autoPacing:autoPacing?{duration:autoPacing.duration,sourceDuration:autoPacing.sourceDuration,elapsed:D.wallTime(autoPacing,elapsed)}:null,speed:state.speed,clipCount:state.clipCount,outroName:state.outroName,outro:outro?{...outro,duration:outroDuration(),presentation:outroPresentation()}:null,clipRun:clipRun?{ids:clipRun.ids.slice(),index:clipRun.index,done:clipRun.done}:null,nextButton:{visible:resultNextVisible(),enabled:resultNextEnabled(),alpha:resultNextAlpha(),rect:nextRect(),pressed:nextPressed!==null,moving:nextMotion?.stage==='move'},openingLook,predictionLeft,shotPreset:state.shotPreset,captionLanguage:state.captionLanguage,captions:state.captions,reactiveScene:state.reactiveScene,outroMode:state.outroMode,story:story(),visualFeedback:visualFeedback.read(),entryMoving:!!entryMotion||!!(openingRoute&&!finish&&openingLook<=0&&predictionLeft<=0&&elapsed<openingRoute.firstMoveDuration),openingRoute:openingRoute?{origin:{...openingRoute.origin},target:{...openingRoute.target},duration:openingRoute.duration,firstMoveDuration:openingRoute.firstMoveDuration,pacing:openingRoute.pacing,placement:openingRoute.placement||'legacy'}:null,timerEnabled:state.timer,showStopwatch:state.showStopwatch,playTime,stopwatchText:stopwatchText(),endCard:state.endCard,finalHold:state.finalHold,autoNext:state.autoNext,filters:{...state.filters},filteredIds:collection(),catalog:puzzleMeta(),paused:state.paused,bot:state.bot,complete,hits:result.count,receivers:receivers.map((q,i)=>({energy:q.energy,bands:q.bands.slice(),guided:q.guided.slice(),dominant:q.dominant,purity:q.purity,hex:q.hex,minNm:q.minNm,maxNm:q.maxNm,eligible:!!q.eligible,alignment:q.alignment,nominalDistance:q.nominalDistance,coreEnergy:q.coreEnergy,bandEnergy:q.bandEnergy,bandWavelength:q.bandWavelength,centroidError:q.centroidError,focus:q.focus,thresholds:q.thresholds?{...q.thresholds}:null,...receiverVisuals[i]})),objects:objects.map(p=>({...p})),selected,phase,hosted,intro,elapsed,waiting,botStep,botDone,limit:level.limit,walls:activeWalls.map(w=>({...w})),room:room.slice(),sensors:roomSensors.map(q=>({controlIndex:q.controlIndex,sensorIndex:q.sensorIndex,lit:q.lit,energy:q.receiver.energy})),sources:activeSources.map(s=>({...s})),hintStep,undoDepth:undoStack.length,finish:finish?{...finish,earned:finish.earned.slice()}:null,winTime,presentation:resultPresentation(),pointer:{...pointer},recordPrepared,rendering:lightRenderer.getDiagnostics(),canvas:[canvas.width,canvas.height],portrait:{width:P.W,height:P.H,board:{...P.board},angle:P.angleFor(state.level),layout:{...layout},tray:objects.map((_,i)=>trayPos(i)),inventory:trayInventory().map((g,i,a)=>({type:g.type,count:g.available.length,total:g.tools.length,ids:g.tools.map(p=>p.id),availableIds:g.available.map(p=>p.id),...P.trayPos(i,a.length)})),pointer:P.project(pointer,state.level)}}),audioDiagnostics:()=>sound?.debug()?.music,registration};requestAnimationFrame(frame);
})();
