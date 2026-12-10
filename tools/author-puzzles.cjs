/* Build the video-first puzzle edition from calibrated v3 optical geometry.
 * Additions are accepted only after the real spectral/room solver confirms a
 * complete solve and verifies every added optic is necessary. Never alter the
 * archived v3 records: those remain the snapshot migration source of truth.
 */
'use strict';
const fs=require('node:fs'),path=require('node:path');
const O=require('../src/optics.js'),R=require('../src/room-controls.js'),L=require('../src/levels.js'),X=require('../src/campaign-replay.js');
const clone=o=>JSON.parse(JSON.stringify(o)), PI=Math.PI;
const {V,add,sub,mul,unit,dist}=O;
const theta=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x),direction=a=>V(Math.cos(a),Math.sin(a));
const centerInside=(p,pad=24)=>p.x>=O.B.x+pad&&p.x<=O.B.x+O.B.w-pad&&p.y>=O.B.y+pad&&p.y<=O.B.y+O.B.h-pad;
const inside=p=>centerInside(p,0);
const action=p=>({kind:'optic',id:p.id,x:p.x,y:p.y,a:p.a,placed:true});
const activeCount=l=>l.actions.filter(a=>a.kind!=='wait').length;
const tools=l=>[...(l.fixed||[]),...l.solution];
const changes=[];
function allPlacementWalls(l){const wallSets=[R.placementWalls(l,R.initial(l))];for(const c of l.controls||[])if(c.kind==='rail')for(let n=0;n<R.count(c);n++)wallSets.push(R.placementWalls(l,(l.controls||[]).map(k=>k===c?n:k.answer??k.initial??0)));return wallSets.flat();}
function legalTool(l,p){return centerInside(p,19)&&O.geom(p).every(inside)&&O.toolFits(p,allPlacementWalls(l))&&tools(l).every(q=>q.id===p.id||O.geom(q).every(v=>O.segmentDistance(v,...O.geom(p))>10)&&O.geom(p).every(v=>O.segmentDistance(v,...O.geom(q).slice(0,2))>10));}
function clearMarker(l,p,pad=23){return centerInside(p,pad)&&O.sourcesFor(l).every(s=>dist(p,s)>pad+16)&&(l.controls||[]).filter(c=>R.isInteractive(c)).every(c=>[...(c.stops||[]),...(c.anchor?[c.anchor]:[])].every(q=>dist(p,q)>pad+17))&&!allPlacementWalls(l).some(w=>!w.spectralFilter&&O.inWall(p,w,pad))&&tools(l).every(t=>dist(p,t)>50)&&l.targets.every(t=>dist(p,t)>t.r+pad+7)&&R.sensorDefinitions(l).every(s=>dist(p,s.target)>s.target.r+pad+5);}
function withoutControl(l,id){
 const trial=clone(l),c=trial.controls.find(c=>c.id===id);
 if(!c)return trial;
 if(R.isInteractive(c))trial.actions=trial.actions.filter(a=>a.kind!=='control'||a.id!==id);
 else {
  c.initial=0;
  // Mixed targets score individual component minima, not single-band precision.
  const dark=s=>({...s,...(s.mode==='mixed'?{components:s.components.map(b=>({...b,minEnergy:1e12}))}:{}),
   precision:{...(s.precision||{}),minEnergy:1e12,minBandEnergy:1e12}});
  if(c.sensor)c.sensor=dark(c.sensor);
  if(c.sensors)c.sensors=c.sensors.map(dark);
 }
 return trial;
}
function requiredDependencies(l){
 const controls=(l.controls||[]).filter(c=>X.replay(withoutControl(l,c.id)).result.bundle.count<l.targets.length).map(c=>c.id);
 const fixed=(l.fixed||[]).filter(p=>{const trial=clone(l);trial.fixed=trial.fixed.filter(t=>t.id!==p.id);return X.replay(trial).result.bundle.count<l.targets.length;}).map(p=>p.id);
 return {controls,fixed};
}
function valid(l,{omitted=[]}={}){
 let result;try{result=X.replay(l,{onStep(pose){if(!pose.result.stable)throw Error('unstable');const walls=R.placementWalls(l,pose.room);for(const p of pose.tools.filter(p=>p.placed))if(!O.toolFits(p,walls)||!O.geom(p).every(inside))throw Error('overlap');}});}catch{return false;}
 if(result.result.bundle.count!==l.targets.length||!result.tools.every(p=>p.placed))return false;
 for(const id of new Set([...omitted,...l.solution.map(t=>t.id)]))if(X.replay(l,{omitTool:id}).result.bundle.count===l.targets.length)return false;
 for(const id of l.requiredControlIds||[])if(X.replay(withoutControl(l,id)).result.bundle.count===l.targets.length)return false;
 for(const id of l.requiredFixedIds||[])if(l.fixed?.some(p=>p.id===id)){
  const trial=clone(l);trial.fixed=trial.fixed.filter(p=>p.id!==id);
  if(X.replay(trial).result.bundle.count===l.targets.length)return false;
 }
 return true;
}
function releaseHelpers(l){
 // Unbolt real, necessary parts of the existing optical route. Decoys remain
 // mounted: making an irrelevant prop mandatory would turn the film into chores.
 for(const p of [...(l.fixed||[])]){
  if(activeCount(l)>=3)break;
  if(!centerInside(p,19)||!O.geom(p).every(inside)||!O.toolFits(p,allPlacementWalls(l)))continue;
  const trial=clone(l),q=trial.fixed.find(t=>t.id===p.id);trial.fixed=trial.fixed.filter(t=>t.id!==p.id);delete q.mounted;trial.solution.unshift(q);trial.actions.unshift(action(q));
  if(valid(trial,{omitted:[q.id]})){Object.assign(l,trial);changes.push('release:'+p.id);}
 }
}
function branches(ray){return [ray,...(ray.children||[]).flatMap(branches)];}
function incoming(l,targetIndex){
 const t=l.targets[targetIndex],pose=X.replay(l),objects=[...(l.fixed||[]),...pose.tools],walls=pose.result.walls,nm=t.components?.[0]?.nm??t.nm??O.colors[t.i??2].nm;
 const candidates=[];
 for(const s of pose.result.sources){if(s.bandpass&&Math.abs(s.bandpass-nm)>30)continue;const root=O.traceTree(s,objects,nm,0,walls);
  for(const ray of branches(root))for(const seg of ray.segments||[]){
   const d=unit(sub(seg.b,seg.a)),projection=O.dot(sub(t,seg.a),d),off=O.segmentDistance(t,seg.a,seg.b);
   if(off<Math.max(1,t.r*.45)&&projection>65&&projection<dist(seg.a,seg.b)+.5)candidates.push({d,projection,seg,off});
  }
 }
 return candidates.sort((a,b)=>a.off-b.off||b.projection-a.projection);
}
function foldReceiver(l,sourceNumber,serial){
 // A planar fold reflects the receiver position as well as the ray bundle, so
 // converging rays retain their real focal point instead of getting fake power.
 const targetIndices=l.targets.map((_,i)=>i).sort((a,b)=>((a+sourceNumber)%l.targets.length)-((b+sourceNumber)%l.targets.length));
 for(const targetIndex of targetIndices){
  const t=l.targets[targetIndex];
  for(const inc of incoming(l,targetIndex).slice(0,3))for(const distance of [130,100,160,80,195,65]){
   if(distance>inc.projection-30)continue;const at=sub(t,mul(inc.d,distance));
   if(!clearMarker({...l,targets:l.targets.filter((_,i)=>i!==targetIndex)},at,24))continue;
   for(let step=0;step<16;step++){
    const turn=PI*(.375+((step+sourceNumber)%16)/8),outAngle=Math.atan2(inc.d.y,inc.d.x)+turn;
    const end=add(at,mul(direction(outAngle),distance)),id='route-'+serial;
    if(dist(end,t)<85||!clearMarker({...l,targets:l.targets.filter((_,i)=>i!==targetIndex)},end,Math.max(25,t.r+7)))continue;
    const p={id,type:'mirror',...at,a:(Math.atan2(inc.d.y,inc.d.x)+outAngle)/2-PI/2,placed:true,halfLength:42};
    if(!legalTool(l,p))continue;
    const trial=clone(l);trial.targets[targetIndex]={...trial.targets[targetIndex],...end,minReflections:(t.minReflections||0)+1};trial.solution.push(p);trial.actions.push(action(p));
    if(!valid(trial,{omitted:[id]}))continue;
    Object.assign(l,trial);changes.push('fold:'+targetIndex+':'+id);return true;
   }
  }
 }
 return false;
}
function feedRoute(l,sourceNumber,count){
 if((l.controls||[]).some(c=>c.kind==='source'&&(c.sourceIndex||0)===0))return false;
 const old=l.source,origin={x:old.x,y:old.y};if(!centerInside(origin,24))return false;
 const sources=O.sourcesFor(l),cluster=sources.map((s,i)=>({s,i})).filter(({s})=>dist(s,origin)<70&&Math.abs(O.angleDiff(old.a,s.a))<.32);
 if(cluster.some(({i})=>(l.controls||[]).some(c=>c.kind==='source'&&(c.sourceIndex||0)===i)))return false;
 const halfLength=Math.max(23,...cluster.map(({s})=>dist(s,origin)+23));
 const representatives=old.bandpass?[old.bandpass]:[410,530,650];
 for(let trialIndex=0;trialIndex<128;trialIndex++){
  const k=(trialIndex*37+sourceNumber*13)%128,ang=k/16*PI/4,span=[95,135,180,235][Math.floor(k/32)];
  const a=add(origin,mul(direction(ang),span)),q=count===1?a:add(a,mul(direction(ang+((k%2)?1:-1)*PI/2),[105,155,205][k%3]));
  if(!clearMarker(l,q,27)||count>1&&!clearMarker(l,a,26))continue;
  const ps=[],last={id:'feed-'+count,type:'mirror',...origin,a:(theta(a,origin)+old.a)/2-PI/2,placed:true,halfLength};
  if(count>1)ps.push({id:'feed-1',type:'mirror',...a,a:(theta(q,a)+theta(a,origin))/2-PI/2,placed:true,halfLength});ps.push(last);
  if(ps.some(p=>!legalTool(l,p)))continue;
  const backwards=p=>{let v={x:p.x,y:p.y},d=direction(p.a??old.a);for(const mirror of ps.slice().reverse()){const normal=direction(mirror.a);v=sub(v,mul(normal,2*O.dot(sub(v,mirror),normal)));d=O.reflect(d,normal);}return {...p,...v,a:Math.atan2(d.y,d.x)};};
  const virtualOrigin=backwards(old),shift=sub(q,virtualOrigin),relocated=new Map(cluster.map(({s,i})=>{const back=backwards(s);return [i,{...back,...add(back,shift)}];}));
  if([...relocated.values()].some(s=>!centerInside(s,22)||allPlacementWalls(l).some(w=>!w.spectralFilter&&O.inWall(s,w,18))))continue;
  const source=relocated.get(0);
  // Cheap center-ray rejection before the more expensive full spectral replay.
  const final=X.replay(l),combined=[...(l.fixed||[]),...l.solution,...ps],walls=final.result.walls;
  if(!representatives.every(nm=>{const r=O.trace(source,combined,nm,0,walls);return r.path.filter(t=>t==='mirror').length>=count;}))continue;
  const trial=clone(l);trial.source=source;trial.extraSources=sources.slice(1).map((s,i)=>relocated.get(i+1)||s);trial.solution.unshift(...ps);trial.actions.unshift(...ps.map(action));
  if(!valid(trial,{omitted:ps.map(p=>p.id)}))continue;
  Object.assign(l,trial);changes.push('feed:'+count);return true;
 }
 return false;
}
function directionalFeeds(l){
 // Dense focal chambers have no room for another mirror. Make the existing
 // emitters independently aimable: the receiver's original energy threshold
 // physically requires their contributions together. No extra light is added.
 for(const [index,s] of O.sourcesFor(l).entries()){
  if(activeCount(l)>=3)break;
  if(l.controls.some(c=>c.kind==='source'&&(c.sourceIndex||0)===index))continue;
  for(const turn of [PI/2,-PI/2,PI]){
   const trial=clone(l),id='feed-direction-'+index;
   const anchors=l.puzzleSourceNumber===49?[{x:715,y:200},{x:445,y:215}]:l.puzzleSourceNumber===39?[{x:310,y:500},{x:665,y:500}]:[];
   trial.controls.push({id,kind:'source',sourceIndex:index,initial:0,answer:1,angles:[s.a+turn,s.a],anchor:anchors[index]||{x:s.x,y:s.y}});
   trial.actions.unshift({kind:'control',id,value:1});trial.requiredControlIds.push(id);
   if(valid(trial)){Object.assign(l,trial);changes.push('aimable-source:'+index);break;}
  }
 }
}
const diagnosis=new Set([201,202,203,207,209]);
const manualTitles={1:['Signal Above the Shadow','สัญญาณเหนือเงา'],2:['The Far Shore','แสงอีกฝั่ง'],3:['Beneath the Last Awning','ใต้กันสาดสุดท้าย'],4:['The Unmarked Room','ห้องไร้รอยนำ'],5:['Code Beyond the Slit','รหัสหลังช่องแคบ'],6:['Reverse the Trail','ย้อนรอยแสงหาย'],7:['The Empty Relay','รีเลย์ที่ว่างเปล่า'],10:['The Broken Staircase','บันไดที่ขาดหาย'],13:['Two Windows, One Way','สองหน้าต่างหนึ่งทางรอด'],19:['The Moving Shadow','เงาที่ขวางทาง'],25:['The Missing Spectrum','สีที่หายไป'],26:['Opposite Ends','ปลายรุ้งคนละฝั่ง'],27:['Three Lost Colors','สามสีที่หลงทาง'],36:['The Broken Rainbow','รุ้งที่ขาดหาย'],37:['The Sunken Signal','สัญญาณก้นบ่อ'],40:['The Hidden Focus','จุดรวมที่ซ่อนอยู่'],46:['The Glass Relay','รีเลย์หลังม่านแก้ว'],73:['The Divided Sky','ฟ้าที่แยกออก'],76:['No Mark on the Deck','ดาดฟ้าไร้รอยนำ'],82:['Across the Shutters','แสงข้ามบานเกล็ด'],91:['Bridge of Light','สะพานทางแสง'],109:['The Dark Twin','ดวงแฝดในเงามืด'],115:['The Counterweight','น้ำหนักของทางออก'],145:['Red at the Crossroads','แดงกลางสี่แยก'],154:['The Contaminated Signal','สัญญาณสีปน'],181:['Watch Across the Harbor','เวรยามข้ามอ่าว'],215:['The Last Transmission','สัญญาณก่อนคืนสุดท้าย']};
const rooms=[],report=[];
for(let sourceNumber=1;sourceNumber<=216;sourceNumber++){
 const l=clone(L[215+sourceNumber]);changes.length=0;l.actions=clone(X.actionsFor(l));l.fixed??=[];l.controls??=[];l.walls??=[];
 const dependencies=requiredDependencies(l);l.requiredControlIds=dependencies.controls;l.requiredFixedIds=dependencies.fixed;
 for(const key of ['lesson','lessonId','objective','success','hints','guides','initialSelection','choreography','legacyHarborId','introduces'])delete l[key];
 if(manualTitles[sourceNumber]){l.name=manualTitles[sourceNumber][0];l.nameTh=manualTitles[sourceNumber][1];}
 l.revision='cinematic-216-1';l.limit=600;l.puzzleSourceNumber=sourceNumber;l.training=false;
 if(!diagnosis.has(sourceNumber)&&activeCount(l)<3){
  releaseHelpers(l);
  let serial=1;
  while(activeCount(l)<3&&serial<=3){
   const preferFeed=(sourceNumber%3===0&&serial===1);
   let changed=false;if(preferFeed)changed=feedRoute(l,sourceNumber,Math.min(2,3-activeCount(l)));
   if(!changed)changed=foldReceiver(l,sourceNumber,serial);
   if(!changed&&!l.solution.some(p=>p.id.startsWith('feed-')))changed=feedRoute(l,sourceNumber,Math.min(2,3-activeCount(l)));
   if(!changed)break;serial++;
  }
 }
 if(!diagnosis.has(sourceNumber)&&activeCount(l)<3)directionalFeeds(l);
 if(sourceNumber===36){
  const p=l.solution.find(t=>t.id==='p');l.starts={p:{x:p.x,y:p.y,a:p.a+.055,placed:true}};
  l.actions=[action(p),action(l.solution.find(t=>t.id==='edge')),{kind:'control',id:'switch-a',value:0}];changes.push('rainbow-opening-and-final-shutter');
 }
 // Never retain tutorial position ghosts. Multi-stage state and diagnostic
 // fault starts remain, because they are the question the viewer is solving.
 if(!diagnosis.has(sourceNumber)&&changes.length&&sourceNumber!==36){
  if(l.starts&&sourceNumber%3===1)changes.push('visible-fault-opening');
  else {delete l.starts;changes.push('unguided-start');}
 }
 if(!valid(l))throw Error('Invalid redesigned room '+sourceNumber);
 const initial=X.initial(l);X.resolve(l,initial);if(initial.result.bundle.count===l.targets.length&&initial.tools.every(p=>p.placed))throw Error('Already solved '+sourceNumber);
 l.designChanges=changes.length?changes.slice():['curated-physical-puzzle','remove-lesson-scaffolding'];
 const measured=[],routeBeats=[];let previous=null;
 X.replay(l,{onStep(pose,a,index){
  const now={count:pose.result.bundle.count,room:pose.room.slice(),segments:pose.result.bundle.samples.reduce((sum,s)=>sum+s.segments.length,0)};
  if(previous&&a&&a.kind!=='wait'&&!(now.count===l.targets.length&&pose.tools.every(t=>t.placed))){
   const opened=l.controls.filter((c,i)=>(c.kind==='latch'||c.kind==='dual')&&previous.room[i]===0&&now.room[i]===1).map(c=>c.id);
   if(opened.length||now.count>previous.count)measured.push({actionIndex:index,kind:opened.length?'gate-open':'receiver-lit',receivers:now.count,controls:opened});
   else if(now.segments>previous.segments+pose.result.bundle.samples.length*.35)routeBeats.push({actionIndex:index,kind:'route-extended',receivers:now.count,controls:[]});
  }
  previous=now;
 }});
 l.physicalBeats=measured.length?measured:routeBeats.slice(0,1);
 l.cinematicTurningPoints=[...new Set(l.physicalBeats.map(b=>b.actionIndex))];
 rooms.push(l);report.push({sourceNumber,title:l.nameTh,actions:activeCount(l),tools:l.solution.length,targets:l.targets.length,changes:l.designChanges});
 console.log(sourceNumber,l.name,activeCount(l),l.designChanges.join(', '));
}
// Independently authored transition rooms preserve the original 216 source records.
for(const l of require('./author-expansion.cjs')){
 if(!valid(l)||X.replay(l).result.bundle.count!==l.targets.length)throw Error('Invalid expansion room '+l.puzzleSourceNumber);
 const start=X.initial(l);X.resolve(l,start);if(start.result.bundle.count===l.targets.length)throw Error('Expansion already solved '+l.puzzleSourceNumber);
 const needed=requiredDependencies(l);
 if(JSON.stringify(needed.controls)!==JSON.stringify(l.requiredControlIds))throw Error('Expansion control dependency changed '+l.puzzleSourceNumber);
 rooms.push(l);report.push({sourceNumber:l.puzzleSourceNumber,title:l.nameTh,actions:activeCount(l),tools:l.solution.length,targets:l.targets.length,changes:l.designChanges});
}
const output='/* Generated by tools/author-puzzles.cjs; calibrated with the real optical solver. */\n(function(root){\'use strict\';\nconst rooms=[\n'+rooms.map(r=>' '+JSON.stringify(r)).join(',\n')+'\n];\nroot.LightCinematicPuzzles=rooms;if(typeof module!==\'undefined\')module.exports=rooms;\n})(globalThis);\n';
const destination=path.join(__dirname,'../src/cinematic-puzzles.js');
if(process.argv.includes('--check')){if(fs.readFileSync(destination,'utf8')!==output)throw Error('cinematic-puzzles.js does not match author source');console.log(rooms.length+' authored puzzles reproduce exactly');}
else fs.writeFileSync(destination,output);
fs.mkdirSync(path.join(__dirname,'../.qa-cinematic'),{recursive:true});fs.writeFileSync(path.join(__dirname,'../.qa-cinematic/author-report.json'),JSON.stringify(report,null,2));
console.log('SUMMARY',JSON.stringify({rooms:rooms.length,enhanced:report.filter(r=>r.changes.some(c=>c.startsWith('fold:')||c.startsWith('feed:')||c.startsWith('release:')||c.startsWith('aimable-source:'))).length,short:report.filter(r=>r.actions<3).map(r=>r.sourceNumber),tools:rooms.reduce((n,l)=>n+l.solution.length,0)}));
