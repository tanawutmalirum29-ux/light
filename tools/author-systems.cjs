/* Authoring source for campaign 109–216. Coordinates below use the portrait board.
 * All receivers and sensor transitions are checked with the production spectral tracer. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),O=require('../src/optics.js');
const plan=require('./campaign-systems-plan.json'), levels=[];
// Evaluate the immutable legacy catalog without loading the generated campaign.
// This also works in source archives without a Git history or prebuilt modules.
const legacyContext={},catalog=fs.readFileSync(path.join(__dirname,'../src/levels.js'),'utf8'),legacyEnd=catalog.indexOf('\nconst harbor=');
if(legacyEnd<0)throw Error('Legacy catalog boundary not found');
require('node:vm').runInNewContext(catalog.slice(0,legacyEnd)+'\n})(globalThis);',legacyContext);
const legacy=legacyContext.LightLevels;
const Q=(x,y)=>({x,y}),W=(x,y)=>({x:925-y,y:80+x}),U=p=>Q(p.y-80,925-p.x);
const A=(p,q)=>Math.atan2(q.y-p.y,q.x-p.x),P=(x,y)=>Q(x,y),clone=o=>JSON.parse(JSON.stringify(o));
const src=(x,y,tx,ty,i=2,power=1)=>({...W(x,y),a:A(Q(x,y),Q(tx,ty))+Math.PI/2,...(i===null?{}:{bandpass:O.colors[i].nm}),power});
const optical=(id,type,x,y,a)=>({id,type,...W(x,y),a,placed:true});
const bend=(id,type,p,q,r)=>optical(id,type,q.x,q.y,(A(p,q)+A(q,r))/2);
const mirror=(id,p,q,r)=>bend(id,'mirror',p,q,r);
const split=(id,p,q,r)=>bend(id,'beamSplitter',p,q,r);
const dich=(id,type,p,q,r)=>bend(id,type,p,q,r);
const lens=(id,type,p,q)=>optical(id,type,q.x,q.y,A(p,q)+Math.PI/2);
const rect=(id,x,y,w,h)=>({id,...W(x,y+h),w:h,h:w});
const door=(id,x,y,w,h)=>({wall:rect(id,x,y,w,h),center:W(x+w/2,y+h/2)});
function target(p,i=2,r=17,energy=2){return {...W(p.x,p.y),i,r,minReflections:0,precision:{coreRadius:r*.76,purity:.86,nominalWindow:14,centroidTolerance:12,minEnergy:energy,minBandEnergy:Math.min(energy*.65,1.3)}};}
function white(p,r=18,energy=8){return {...target(p,2,r,energy),mode:'broadband',minBands:4};}
function mixed(p,a,b,ratio=1,r=19){return {...target(p,a,r,1),mode:'mixed',components:[{nm:O.colors[a].nm,halfWidth:12,minEnergy:3},{nm:O.colors[b].nm,halfWidth:12,minEnergy:3}],componentPurity:.92,ratio:[ratio*.82,ratio*1.22]};}
const start=(p,da=.22,dx=0,dy=0)=>({x:p.x-dy,y:p.y+dx,a:p.a+da,placed:true});
const op=(p,extra={})=>({kind:'optic',id:p.id,x:p.x,y:p.y,a:p.a,placed:true,...extra});
const control=(id,value)=>({kind:'control',id,value});
const wait=()=>({kind:'wait',duration:.6});
function base(n,s,solution,targets,options={}){
 const p=plan.find(p=>p.n===n);if(!p)throw Error('Plan missing '+n);
 const l={revision:'campaign-216-1',displayNumber:n,name:p.name,nameTh:p.name,lesson:{id:p.lesson,chapter:p.chapter,focus:p.focus},objective:p.goal,hints:['ดูแนวแสงจากต้นทางจนถึงจุดที่หยุด แล้วอ่านสัญลักษณ์ที่ปลายทาง',p.focus,p.action],source:s,solution,targets,walls:[],requiredTypes:[],limit:n<145?180:n<181?210:240,...options};
 levels.push(l);return l;
}
function mount(l,p){p.mounted=true;(l.fixed??=[]).push(p);return p;}
function addSource(l,s){(l.extraSources??=[]).push(s);return l.extraSources.length;}
function addControl(l,c){(l.controls??=[]).push(c);return c;}
function weight(l,id,stops,d,plateStop=1,initial=0){return addControl(l,{id,kind:'weight',initial,answer:plateStop,stops:stops.map(p=>W(p.x,p.y)),plateStop,door:d});}
function rail(l,id,stops,size={w:24,h:70}){return addControl(l,{id,kind:'rail',initial:0,answer:1,stops:stops.map(p=>W(p.x,p.y)),size:{w:size.h,h:size.w}});}
function tunnel(l,id,p,initial,answer,vertical=false){return addControl(l,{id,kind:'tunnel',anchor:W(p.x,p.y),initial,answer,length:88,width:68,aperture:30,a:vertical?Math.PI:Math.PI/2});}
function filter(l,id,p,initial,answer,vertical=false){return addControl(l,{id,kind:'filter',anchor:W(p.x,p.y),initial,answer,window:vertical?rect(id+'-window',p.x-33,p.y-7,66,14):rect(id+'-window',p.x-7,p.y-33,14,66)});}
function latch(l,id,p,d,i=null){return addControl(l,{id,kind:'latch',initial:0,answer:1,sensor:i===null?{...white(p,16,3),minBands:1}:target(p,i,16,3),door:d});}
function dual(l,id,points,d,i=2){return addControl(l,{id,kind:'dual',initial:0,answer:1,sensors:points.map(p=>target(p,i,16,3)),door:d});}
function emitterSwitch(l,id,index,from,to,initial=0,answer=1){const s=index?l.extraSources[index-1]:l.source;return addControl(l,{id,kind:'source',initial,answer,sourceIndex:index,angles:[from+Math.PI/2,to+Math.PI/2],anchor:{x:s.x,y:s.y}});}
function aperture(l,id,x,y,vertical=false,gap=60,span=260){
 if(vertical){l.walls.push(rect(id+'-a',x-7,y-span/2,14,(span-gap)/2),rect(id+'-b',x-7,y+gap/2,14,(span-gap)/2));}
 else l.walls.push(rect(id+'-a',x-span/2,y-7,(span-gap)/2,14),rect(id+'-b',x+gap/2,y-7,(span-gap)/2,14));
}
function rayEnds(s,tools,nm){const out=[];function walk(r){if(r.segments.length)out.push(r.segments.at(-1));for(const c of r.children||[])walk(c);}walk(O.traceTree(s,tools,nm));return out;}
function alongSegment(seg,d){return O.add(seg.a,O.mul(O.unit(O.sub(seg.b,seg.a)),d));}
function through(seg,axis,value){const f=(value-seg.a[axis])/(seg.b[axis]-seg.a[axis]);return O.add(seg.a,O.mul(O.sub(seg.b,seg.a),f));}
function intersection(a,b){const d=O.sub(a.b,a.a),e=O.sub(b.b,b.a),t=O.cross(O.sub(b.a,a.a),e)/O.cross(d,e);return O.add(a.a,O.mul(d,t));}
function coloredEndpoint(s,tools,i,d=120,select=0){const seg=rayEnds(s,tools,O.colors[i].nm)[select];return U(alongSegment(seg,d));}
function copiedOptic(n,oldId,options={}){const old=legacy[oldId],l=base(n,clone(old.source),clone(old.solution),clone(old.targets),{walls:clone(old.walls||[]),fixed:clone(old.fixed||[]),extraSources:clone(old.extraSources||[]),...options});return l;}

// 109–114: the transmitted arm stays put; moving the plate changes the branch origin.
for(let n=109;n<=114;n++){
 let s,b,t,extra={};
 if(n===109){s=src(48,640,480,640,2);b=split('split',P(48,640),P(255,640),P(255,190));t=[target(P(480,640),2),target(P(255,190),2)];extra.starts={split:start(b,.27)};}
 if(n===110){s=src(333,70,333,805,0);b=split('split',P(333,70),P(333,405),P(80,405));t=[target(P(333,805),0),target(P(80,405),0)];}
 if(n===111){s=src(488,170,90,730,3);const at=P(310,420),end=P(90,730);s=src(488,170,at.x,at.y,3);b=split('split',P(488,170),at,P(105,270));t=[target(end,3),target(P(105,270),3)];t[0]={...target(U(alongSegment({a:W(at.x,at.y),b:W(90,730)},295)),3)};}
 if(n===112){s=src(45,690,490,690,1);b=split('split',P(45,690),P(330,690),P(330,205));t=[target(P(490,690),1),target(P(330,205),1)];extra.starts={split:start(b,0,-114,0)};}
 if(n===113){s=src(170,80,170,810,2);b=split('split',P(170,80),P(170,370),P(465,370));t=[target(P(170,810),2),target(P(465,370),2)];}
 if(n===114){s=src(70,790,390,175,3);const at=P(225,492);s=src(70,790,at.x,at.y,3);b=split('split',P(70,790),at,P(455,365));t=[target(U(alongSegment({a:W(70,790),b:W(at.x,at.y)},680)),3),target(P(455,365),3)];}
 const l=base(n,s,[b],t,extra);
 if(n===110)aperture(l,'balcony',211,405,true,62,260);
 if(n===111)l.walls.push({id:'triangular-pier',shape:'polygon',points:[W(398,367),W(455,332),W(460,465)]});
 if(n===112)aperture(l,'chimney',330,430,false,55,400);
 if(n===113){aperture(l,'upper-terrace',320,370,true,55,430);l.walls.push(rect('blind-terrace',410,535,65,14));}
 if(n===114){const q=P(455,365),p=P(225,492);for(const x of [320,390])aperture(l,'stagger-'+x,x,p.y+(q.y-p.y)*(x-p.x)/(q.x-p.x),true,46,215);}
}
// 115–117: a low floor weight never occludes light, even when its stop crosses a ray.
for(let n=115;n<=117;n++){
 const band=n===117?0:2,s=src(45,635,490,635,band),b=split('split',P(45,635),P(284,635),P(284,160));
 const l=base(n,s,n===115?[]:[b],[target(P(490,635),band),target(P(284,160),band)]);
 if(n===115)mount(l,b);if(n===117)l.starts={split:start(b,-.25)};
 const d=n===116?door('weight-door',395,593,16,84):door('weight-door',242,370,84,16);
 const w=weight(l,'weight',n===117?[P(90,720),P(375,635),P(425,570)]:[P(80,520),P(162,520)],d,n===117?1:1);
 if(n===117){w.initial=2;aperture(l,'upper-tunnel',284,285,false,48,210);}
 l.actions=[control('weight',1),...l.solution.map(p=>op(p))];
}
// 118–120: one movable mass visits two plates; light keys retain the first result.
for(let n=118;n<=120;n++){
 const s=src(50,650,485,650,2),b=split('split',P(50,650),P(260,650),P(260,200));
 const l=base(n,s,n===118?[]:[b],[target(P(480,650),2),...(n===118?[]:[target(P(260,820),2)])]);
 if(n===118)mount(l,b);
 const w=addControl(l,{id:'weight',kind:'weight',initial:2,answer:1,stops:[W(90,475),W(170,475),W(130,550)],plates:[{stop:0,door:door('sensor-plate-door',220,430,80,15)},{stop:1,door:door('work-plate-door',342,610,15,80)}]});
 latch(l,'key',P(260,220),door('latched-door',400,610,15,80),2);
 if(n!==118){const final=split('split',P(50,650),P(260,650),P(260,820));l.solution=[final];l.starts={split:start(b,.17)};l.actions=[control('weight',0),op(b),wait(),control('weight',1),op(final)];}
 else l.actions=[control('weight',0),wait(),control('weight',1)];
 if(n===120){ // A separate upstream mirror carries the same light to the working splitter.
  l.source=src(65,815,65,650,2);const feed=mirror('feed',P(65,815),P(65,650),P(260,650));l.solution.unshift(feed);l.actions.unshift(op(feed));l.walls.push(rect('central-pier',100,705,100,18));
 }
}
// 121–123: order of operations around the elbow changes which arm remains direct.
{
 let s=src(45,730,245,730,2),m=mirror('feed',P(45,730),P(245,730),P(245,400)),b=split('split',P(245,730),P(245,400),P(475,400));
 let l=base(121,s,[m,b],[target(P(245,115),2),target(P(475,400),2)]);aperture(l,'entry',245,575,false,62,390);
 s=src(45,700,480,700,1);b=split('split',P(45,700),P(240,700),P(240,300));m=mirror('exit',P(240,700),P(240,300),P(470,300));
 l=base(122,s,[b,m],[target(P(480,700),1),target(P(470,300),1)]);aperture(l,'canal',240,505,false,62,420);
 const f=mirror('feed',P(45,790),P(175,790),P(175,400));b=split('split',P(175,790),P(175,400),P(385,400));m=mirror('exit',P(175,400),P(385,400),P(385,190));
 l=base(123,src(45,790,175,790,0),[f,b,m],[target(P(175,130),0),target(P(385,190),0)]);l.walls.push(rect('island',245,530,180,17));
}
// 124–129: half-power work route and two quarter-power service routes.
function threeArms(n,{fixedFirst=false,weightDoor=false,fold=false}={}){
 const band=[2,0,3][(n-124)%3],s=src(45,700,480,700,band),a=split('split-a',P(45,700),P(190,700),P(190,150)),b=split('split-b',P(190,700),P(375,700),P(375,410));
 const high=target(P(190,150),band,18,7.5),l=base(n,s,fixedFirst?[b]:[a,b],[high,target(P(480,700),band,17,3.5),target(P(375,410),band,17,3.5)]);
 if(fixedFirst)mount(l,a);
 if(weightDoor){weight(l,'weight',[P(80,500),P(92,420)],door('powered-door',150,325,80,15));l.actions=[control('weight',1),...l.solution.map(p=>op(p))];}
 if(fold){const m=mirror('work-return',P(190,700),P(190,250),P(465,250));l.solution.push(m);l.targets[0]=target(P(465,250),band,18,7);l.walls.push(rect('work-pier',270,365,160,16));}
 return l;
}
threeArms(124,{fixedFirst:true});threeArms(125);threeArms(126,{fold:true});threeArms(127,{weightDoor:true});
{
 const sources=[src(250,840,250,500,2),src(290,840,290,500,2)],a=split('split-a',P(270,840),P(270,700),P(440,700)),b=split('split-b',P(270,700),P(440,700),P(440,825)),f=lens('focus','convexLens',P(270,700),P(270,500));
 // traceTree is needed for the transmitted focusing arm after the first split.
 const ends=sources.map(s=>rayEnds(s,[a,f],530).find(s=>s.startSurface.startsWith('optic:focus'))),at=intersection(...ends);
 const l=base(128,sources[0],[a,b,f],[{...target(U(at),2,13,14),precision:{...target(U(at),2,13,14).precision,minBandEnergy:12}},target(P(510,700),2,28,7),target(P(440,825),2,28,7)],{extraSources:[sources[1]]});
 l.targets[1].precision.coreRadius=25;l.targets[2].precision.coreRadius=25;
}
threeArms(129,{fold:true});
// 130–132: spectral selection on only one split branch.
function prismSplit(n,prismFirst=false){
 if(prismFirst){const old=require('../src/harbor-levels.js')[33],l=base(n,clone(old.source),[],[],{fixed:clone(old.fixed||[])}),p=l.fixed[0];
  const red=rayEnds(l.source,[p],650)[0],violet=rayEnds(l.source,[p],410)[0],q=U(alongSegment(red,210)),dir=U(red.a),b=split('split',dir,q,P(Math.min(475,q.x+160),q.y));
  b.halfLength=18;delete p.mounted;l.fixed=[];l.solution=[p,b];const redSegs=rayEnds(l.source,[p,b],650);l.targets=[...redSegs.filter(s=>s.startSurface.startsWith('optic:split')).map(s=>target(U(alongSegment(s,Math.min(115,O.dist(s.a,s.b)-24))),0,12)),target(U(alongSegment(violet,300)),4,12)];l.targets.forEach(t=>t.precision.purity=.6);return l;
 }
 const s=src(45,740,485,740,null),b=split('split',P(45,740),P(275,740),P(275,450)),p=lens('prism','prism',P(275,740),P(275,445)),all=[b,p];
 const l=base(n,s,all,[white(P(480,740))]);
 for(const i of n===132?[0,2]:[0,4]){const seg=rayEnds(s,all,O.colors[i].nm).find(s=>s.startSurface.startsWith('optic:prism')&&!s.medium);const end=U(alongSegment(seg,Math.min(i===2?315:255,O.dist(seg.a,seg.b)-28)));const t=target(end,i,n===132?8:13);t.precision.purity=.52;l.targets.push(t);}
 if(n===132){const m=mirror('white-fold',P(275,740),P(435,740),P(435,525));l.solution.push(m);l.targets[0]=white(P(435,525));}
 return l;
}
prismSplit(130);prismSplit(131,true);prismSplit(132);
// 133–135: a bright receiver must collect both real branches.
for(let n=133;n<=135;n++){
 const band=n===134?0:2,s=src(45,680,480,680,band),b=split('split-a',P(45,680),P(185,680),P(185,295)),f=mirror('upper-feed',P(185,680),P(185,295),P(430,295)),m=mirror('return',P(185,295),P(430,295),P(430,680));
 const l=base(n,s,[m],[target(P(430,680),band,19,n===135?12:16)]);mount(l,b);mount(l,f);
 if(n===134){const lower=mirror('lower-return',P(185,680),P(430,680),P(430,500));l.solution=[m,lower];l.targets=[target(P(430,500),band,19,16)];l.walls.push(rect('central-wall',305,405,18,190));}
 if(n===135){const b2=split('split-b',P(185,295),P(300,295),P(300,120));l.solution.unshift(b2);l.targets.push(target(P(300,120),band,17,3));}
}
// 136–138: the straight tunnel is shared in time; latch light is spent once.
{
 const l=base(136,src(45,680,485,680,2),[],[target(P(485,680),2),target(P(210,180),2)]);mount(l,split('split',P(45,680),P(210,680),P(210,180)));tunnel(l,'tunnel',P(375,680),1,0);l.actions=[control('tunnel',0)];
}
for(const n of [137,138]){
 const l=base(n,src(45,680,470,680,2),[],[target(P(470,680),2)]),b=split('split-feed',P(45,680),P(145,680),P(145,370));mount(l,b);
 mount(l,mirror('route-up',P(145,680),P(145,370),P(330,370)));mount(l,mirror('route-down',P(145,370),P(330,370),P(330,810)));
 tunnel(l,'tunnel',P(330,680),0,0);latch(l,'key',P(330,810),door('work-door',400,640,15,80),2);
 l.actions=[control('tunnel',1),wait(),control('tunnel',0)];
 if(n===138){const b2=split('split-work',P(330,680),P(460,680),P(460,465));b2.halfLength=40;l.solution=[b2];l.targets=[target(P(510,680),2,12),target(P(460,465),2)];l.actions.push(op(b2));}
}
// 139–141 use calibrated optical scenes, preserving genuinely refracted/reflected focus.
{
 const sources=[src(230,810,230,640,2),src(310,810,310,640,2)],f=lens('focus','convexLens',P(270,810),P(270,640)),b=split('split',P(270,640),P(270,580),P(440,580));b.halfLength=48;
 const rays=sources.map(s=>rayEnds(s,[f,b],530)),t=rays.map(ends=>ends.find(s=>s.startSurface.startsWith('optic:split')&&Math.abs(s.b.x-s.a.x)>Math.abs(s.b.y-s.a.y))),r=rays.map(ends=>ends.find(s=>s.startSurface.startsWith('optic:split')&&Math.abs(s.b.y-s.a.y)>Math.abs(s.b.x-s.a.x)));
 const l=base(139,sources[0],[f,b],[target(U(intersection(...t)),2,12,14),target(U(intersection(...r)),2,12,14)],{extraSources:[sources[1]]});
 l.targets.forEach(t=>t.precision.minBandEnergy=12);
}
{
 const sources=[src(45,650,480,650,2),src(45,690,480,690,2)],b=split('split',P(45,670),P(270,670),P(270,170)),f=lens('focus','convexLens',P(270,670),P(270,430));
 const rays=sources.map(s=>rayEnds(s,[b,f],530).find(s=>s.startSurface.startsWith('optic:focus'))),at=intersection(...rays);
 const l=base(140,sources[0],[b,f],[target(P(470,670),2,28,14),target(U(at),2,13,14)],{extraSources:[sources[1]]});l.targets[0].precision.coreRadius=25;l.targets[1].precision.minBandEnergy=12;aperture(l,'focal-window',270,U(at).y+30,false,36,230);
}
{
 const l=copiedOptic(141,162),[a,b,c]=l.targets,wide={...a,x:(a.x+b.x)/2,y:(a.y+b.y)/2,r:28,precision:{...a.precision,coreRadius:25,minEnergy:15,minBandEnergy:12}};l.targets=[wide,c];l.actions=l.solution.map(p=>op(p));
}
// 142–144: send the reflected arm to the key, then reassign it to a scored receiver.
for(let n=142;n<=144;n++){
 if(n===143){
  const source=src(45,700,485,700,null),b=split('mounted-split',P(45,700),P(260,700),P(260,430)),p=lens('prism','prism',P(260,700),P(260,430)),trial={...p,a:p.a+.12};
  const finalRay=rayEnds(source,[b,p],410).find(s=>s.startSurface.startsWith('optic:prism')),trialRay=rayEnds(source,[b,trial],410).find(s=>s.startSurface.startsWith('optic:prism'));
  const finalTarget=target(U(alongSegment(finalRay,Math.min(280,O.dist(finalRay.a,finalRay.b)-28))),4,12);finalTarget.precision.purity=.55;
  const l=base(143,source,[p],[white(P(485,700)),finalTarget],{fixed:[{...b,mounted:true}],starts:{prism:start(p,.2)}});
  const key=latch(l,'key',U(alongSegment(trialRay,Math.min(300,O.dist(trialRay.a,trialRay.b)-28))),door('white-latch',415,660,16,80),4);key.sensor.r=9;key.sensor.precision.coreRadius=6.75;key.sensor.precision.purity=.55;
  weight(l,'weight',[P(70,480),P(145,480)],door('white-plate',345,660,16,80));l.actions=[op(trial),wait(),control('weight',1),op(p)];continue;
 }
 const band=n===143?4:0,s=src(45,650,485,650,band),up=split('split',P(45,650),P(250,650),P(250,180)),down=split('split',P(45,650),P(250,650),P(250,815));
 const l=base(n,s,[down],[target(P(480,650),band,17,7),target(P(250,815),band,17,3)],{starts:{split:start(up,.17)}});
 latch(l,'key',P(250,180),door('latched-work',392,610,16,80),band);
 const w=weight(l,'weight',[P(65,420),P(135,420)],door('key-plate',210,360,80,15));
 l.actions=[control('weight',1),op(up),wait(),op(down)];
 if(n===144){w.initial=2;w.stops.push(W(100,500));w.plates=[{stop:0,door:w.door},{stop:1,door:door('lower-plate',210,735,80,14)}];delete w.door;delete w.plateStop;
  const b=split('split-small',P(250,650),P(250,810),P(475,810));l.solution.push(b);l.targets[1]=target(P(250,860),band,13,3);l.targets.push(target(P(475,810),band,17,3));l.actions=[control('weight',0),op(up),wait(),control('weight',1),op(down),op(b)];
 }
}

// 145–153: coatings route an existing color and preserve every transmitted band.
for(let n=145;n<=153;n++){
 let a,b,feed,at,ref,trans,type,fixed=[],sol=[],targets=[],s;
 const pairs={145:[0,2,'redDichroic'],146:[2,3,'greenDichroic'],147:[3,0,'blueDichroic'],148:[0,2,'redDichroic'],149:[2,3,'greenDichroic'],150:[3,0,'blueDichroic']};
 if(n<=150){[a,b,type]=pairs[n];
  if(n===145||n===148){feed=P(45,620);at=P(270,620);ref=P(270,160);trans=P(485,620);}
  if(n===146){feed=P(330,80);at=P(330,430);ref=P(70,430);trans=P(330,820);}
  if(n===147){feed=P(495,425);at=P(235,425);ref=P(235,800);trans=P(65,425);}
  if(n===149){feed=P(300,820);at=P(300,570);ref=P(70,570);trans=P(480,275);fixed=[mirror('mounted-elbow',at,P(300,275),trans)];}
  if(n===150){feed=P(65,175);at=P(270,425);ref=P(270,800);trans=P(451,646);}
  s=src(feed.x,feed.y,at.x,at.y,a);sol=[dich('coating',type,feed,at,ref)];targets=[target(ref,a)];if(n>=148)targets.push(target(trans,b));
  const l=base(n,s,sol,targets,{extraSources:[src(feed.x,feed.y,at.x,at.y,b)],fixed});
  if(n===145||n===148)l.starts={coating:start(sol[0],.25)};
  if(n===146)aperture(l,'bridge',215,430,true,64,260);
  if(n===147)aperture(l,'lower-slot',235,630,false,60,380);
  if(n===150)l.walls.push(rect('lower-wall-a',40,613,200,14),rect('lower-wall-b',300,613,100,14),rect('lower-wall-c',460,613,50,14));
  if(n<148)l.walls.push(rect('unused-light-dump',trans.x-13,trans.y-20,26,40));
 }else{
  if(n===151){feed=P(45,650);const r=dich('red','redDichroic',feed,P(175,650),P(175,160)),g=dich('green','greenDichroic',P(175,650),P(365,650),P(365,820));sol=[r,g];targets=[target(P(175,160),0),target(P(365,820),2),target(P(490,650),3)];}
  if(n===152){feed=P(175,810);const b=dich('blue','blueDichroic',feed,P(175,565),P(65,565)),g=dich('green','greenDichroic',P(175,340),P(350,340),P(350,700));sol=[b,g];fixed=[mirror('mounted-elbow',P(175,565),P(175,340),P(490,340))];targets=[target(P(65,565),3),target(P(350,700),2),target(P(490,340),0)];}
  if(n===153){feed=P(250,80);const g=dich('green','greenDichroic',feed,P(250,330),P(480,330)),r=dich('red','redDichroic',P(250,330),P(250,600),P(70,600));sol=[g,r];targets=[target(P(480,330),2),target(P(70,600),0),target(P(250,820),3)];}
  const to=U(sol[0]),l=base(n,src(feed.x,feed.y,to.x,to.y,0),sol,targets,{fixed,extraSources:[src(feed.x,feed.y,to.x,to.y,2),src(feed.x,feed.y,to.x,to.y,3)]});
  if(n===153){aperture(l,'high-port',385,330,true,62,200);aperture(l,'low-port',145,600,true,62,200);}
 }
}
// 154–159: filter wheels absorb unwanted colors, with choice before the split.
{
 let l=base(154,src(45,490,490,490,2),[],[target(P(490,490),2,22)],{extraSources:[src(45,490,490,490,3)]});filter(l,'wheel',P(265,490),0,2);l.actions=[control('wheel',2)];
 let m=mirror('turn',P(270,75),P(270,610),P(480,610));l=base(155,src(270,75,270,610,0),[m],[target(P(480,610),3)],{extraSources:[src(270,75,270,610,3)],starts:{turn:start(m,-.22)}});filter(l,'wheel',P(270,325),1,3,true);l.actions=[control('wheel',3),op(m)];
 const a=mirror('left-elbow',P(55,180),P(170,180),P(170,760)),b=mirror('right-elbow',P(485,395),P(380,395),P(380,760));
 l=base(156,src(55,180,170,180,0),[],[target(P(170,760),0),target(P(380,760),2)],{fixed:[{...a,mounted:true},{...b,mounted:true}],extraSources:[src(55,180,170,180,2),src(485,395,380,395,2),src(485,395,380,395,3)]});filter(l,'left-wheel',P(170,430),2,1,true);filter(l,'right-wheel',P(380,570),0,2,true);l.actions=[control('left-wheel',1),control('right-wheel',2)];
}
for(let n=157;n<=159;n++){
 const primary=n===158?3:0,other=n===157?3:2;
 let from=P(45,650),point=P(245,650),to=P(245,180),straight=P(485,650),fixed=[];
 if(n===158){from=P(490,650);point=P(300,650);to=P(300,180);straight=P(65,650);}
 if(n===159){from=P(175,810);point=P(350,430);to=P(350,780);straight=P(495,430);fixed=[mirror('entry-elbow',from,P(175,430),point)];}
 const incoming=n===159?P(175,430):from,b=split('split',incoming,point,to),s=src(from.x,from.y,n===159?175:point.x,n===159?430:point.y,primary);
 const l=base(n,s,[b],[target(straight,primary),target(to,other)],{fixed:fixed.map(p=>({...p,mounted:true})),extraSources:[src(from.x,from.y,n===159?175:point.x,n===159?430:point.y,other)]});
 const wp=P((point.x+straight.x)/2,(point.y+straight.y)/2),wr=P((point.x+to.x)/2,(point.y+to.y)/2);
 const fv=i=>i===0?1:i===2?2:3;
 filter(l,'straight-wheel',wp,0,fv(primary));filter(l,'branch-wheel',wr,0,fv(other),true);l.actions=[op(b),control('straight-wheel',fv(primary)),control('branch-wheel',fv(other))];
 if(n===158)aperture(l,'upper-shaft',300,290,false,60,300);
}
// 160–162: intersecting beams count only when both enter the receiver core.
{
 const m=mirror('green',P(55,500),P(200,500),P(410,700));let l=base(160,src(410,80,410,700,0),[m],[mixed(P(410,700),0,2)],{extraSources:[src(55,500,200,500,2)],starts:{green:start(m,.23)}});
 const g=mirror('green',P(160,80),P(160,365),P(330,690)),b=mirror('blue',P(490,380),P(390,380),P(330,690));l=base(161,src(160,80,160,365,2),[g,b],[mixed(P(330,690),2,3)],{extraSources:[src(490,380,390,380,3)]});aperture(l,'green-mouth',246,530,false,68,170);
 const blue=mirror('blue',P(60,310),P(195,310),P(415,715));l=base(162,src(415,80,415,715,0),[blue],[mixed(P(415,715),0,3)],{extraSources:[src(60,310,195,310,3)],starts:{blue:start(blue,.05,0,70)}});
}
// 163–165: recombine at a coating, then share the downstream path.
{
 const d=dich('red','redDichroic',P(270,810),P(270,520),P(485,520));let l=base(163,src(45,520,485,520,2),[d],[mixed(P(485,520),0,2)],{extraSources:[src(270,810,270,520,0)]});aperture(l,'merged-port',395,520,true,62,310);
 const g=dich('green','greenDichroic',P(485,360),P(260,360),P(260,805));l=base(164,src(260,80,260,805,3),[g],[mixed(P(260,805),2,3)],{extraSources:[src(485,360,260,360,2)]});tunnel(l,'tunnel',P(260,600),0,1);l.actions=[op(g),control('tunnel',1)];
 const b=dich('blue','blueDichroic',P(340,810),P(340,370),P(150,370)),f=mirror('mounted-elbow',P(340,370),P(150,370),P(150,725));l=base(165,src(490,370,150,370,0),[b],[mixed(P(150,725),0,3)],{extraSources:[src(340,810,340,370,3)],fixed:[{...f,mounted:true}]});l.walls.push(rect('blind-corner-a',230,490,70,16),rect('blind-corner-b',380,490,50,16));
}
// 166–168: measured ratios require splitting only the stronger component.
for(let n=166;n<=168;n++){
 const aa=n===167?2:0,bb=n===166?2:3,mixPoint=P(450,550),main=src(45,550,450,550,aa,n===166?2:1),side=src(450,80,450,550,bb),l=base(n,main,[],[mixed(mixPoint,aa,bb,n===166?1:2)],{extraSources:[side]});
 let b;if(n===166)b=split('balance',P(45,550),P(230,550),P(230,790));else b=split('balance',P(n===167?350:450,80),P(n===167?350:450,300),P(195,300));l.solution=[b];
 if(n===167){l.extraSources[0]=src(350,80,350,550,3);mount(l,dich('mounted-blue-merge','blueDichroic',P(350,80),P(350,550),P(450,550)));}
 if(n===168)l.targets.push(target(P(195,300),3,18,3));else l.walls.push(rect('spare-light-dump',n===166?205:130,n===166?755:280,n===166?50:20,n===166?20:40));
}
// 169–171: a mixed receiver rejects a third incident band.
{
 let d=dich('remove-blue','blueDichroic',P(45,600),P(250,600),P(250,200)),l=base(169,src(45,600,485,600,0),[d],[mixed(P(485,600),0,2)],{extraSources:[src(45,600,485,600,2),src(45,600,485,600,3)]});l.walls.push(rect('blue-dump',215,180,70,18));
 const m=mirror('right-feed',P(490,300),P(380,300),P(380,660));l=base(170,src(55,660,380,660,3),[],[mixed(P(380,660),2,3)],{fixed:[{...m,mounted:true}],extraSources:[src(490,300,380,300,0),src(490,300,380,300,2)]});filter(l,'wheel',P(380,470),0,2,true);l.actions=[control('wheel',2)];
 d=dich('green','greenDichroic',P(250,80),P(250,420),P(480,420));l=base(171,src(250,80,250,805,0),[d],[mixed(P(250,805),0,3),target(P(480,420),2)],{extraSources:[src(250,80,250,805,2),src(250,80,250,805,3)]});aperture(l,'green-ditch',390,420,true,56,300);
}
// 172–174: one scarce color powers two different mixtures simultaneously.
for(let n=172;n<=174;n++){
 const shared=n===172?2:n===173?0:3,first=n===172?0:n===173?2:0,second=n===172?3:n===173?3:2,
 b=split('shared',P(45,660),P(260,660),P(260,190)),right=P(480,660),top=P(260,190);
 const l=base(n,src(45,660,480,660,shared),[b],[mixed(right,first,shared,2),mixed(top,second,shared,2)],{extraSources:[src(480,90,480,660,first),src(65,190,260,190,second)]});
 // Equal nominal source power: half of the shared color reaches each mixture.
 if(n===173){const f=mirror('upper-turn',P(260,660),P(260,360),P(75,360));l.solution.push(f);l.targets[1]=mixed(P(75,360),second,shared,1.92);l.extraSources[1]=src(75,85,75,360,second);}
 if(n===174){rail(l,'screen',[P(365,660),P(365,490)],{w:24,h:72});l.starts={shared:start(b,.2)};l.actions=[control('screen',1),op(b)];}
}
// 175–177: reuse a single color after its key has already latched.
{
 const right=mirror('red',P(250,815),P(250,540),P(475,540)),left=mirror('red',P(250,815),P(250,540),P(75,540));let l=base(175,src(250,815,250,540,0),[right],[mixed(P(475,540),0,2)],{extraSources:[src(475,80,475,540,2)],starts:{red:start(right,.18)}});latch(l,'key',P(75,540),door('mix-door',370,500,16,80),0);l.actions=[op(left),wait(),op(right)];
 const pick=dich('blue','blueDichroic',P(45,620),P(245,620),P(245,195)),park={...pick,...W(400,350)};
 l=base(176,src(45,620,485,620,0),[park],[mixed(P(485,620),0,3)],{extraSources:[src(45,620,485,620,3)]});latch(l,'key',P(245,195),door('mix-door',380,580,16,80),3);l.actions=[op(pick),wait(),op(park)];
 const g=dich('green','greenDichroic',P(45,550),P(280,550),P(280,160));l=base(177,src(45,550,475,550,2),[g],[mixed(P(280,160),2,3)],{extraSources:[src(280,815,280,160,3)],starts:{green:start(g,0,105,0)}});latch(l,'key',P(475,550),door('mix-door',240,315,80,16),2);l.actions=[op({...g,...W(395,365)}),wait(),op(g)];
}
// 178–180: remove an unwanted band and reuse it in another recipe.
{
 const b=dich('blue','blueDichroic',P(45,640),P(270,640),P(270,170));let l=base(178,src(45,640,485,640,0),[b],[mixed(P(485,640),0,2),mixed(P(270,170),2,3)],{extraSources:[src(45,640,485,640,2),src(45,640,485,640,3),src(70,170,270,170,2)]});
 const r=dich('red','redDichroic',P(45,590),P(210,590),P(380,200)),blue=dich('blue','blueDichroic',P(380,820),P(380,590),P(485,590));l=base(179,src(45,590,485,590,0),[r,blue],[mixed(P(485,590),2,3),mixed(P(380,200),0,2)],{extraSources:[src(45,590,485,590,2),src(380,820,380,590,3),src(380,820,380,200,2)]});
 const cut=dich('blue','blueDichroic',P(45,690),P(185,690),P(185,340)),turn=mirror('blue-turn',P(185,690),P(185,340),P(440,340));l=base(180,src(45,690,485,690,0),[cut,turn],[mixed(P(485,690),0,2),mixed(P(440,340),0,3,.96)],{extraSources:[src(45,690,485,690,2),src(45,690,485,690,3),src(440,80,440,340,0),src(440,80,440,340,2)]});filter(l,'supplement-wheel',P(440,195),0,1,true);l.walls.push(rect('offset-partition',260,480,175,17));l.actions=[op(cut),op(turn),control('supplement-wheel',1)];
}

// 181–186: the source has two visible, fixed notches; key paths can be reused.
{
 let l=base(181,src(250,500,250,120,2),[],[target(P(430,790),2)]);mount(l,mirror('dock-turn',P(250,500),P(430,500),P(430,790)));emitterSwitch(l,'emitter',0,-Math.PI/2,0);l.walls.push(rect('calibration-stop',215,165,70,16));l.actions=[control('emitter',1)];
 const m=mirror('boat-turn',P(140,200),P(140,610),P(480,610));l=base(182,src(140,200,50,200,1),[m],[target(P(480,610),1)]);emitterSwitch(l,'emitter',0,Math.PI,Math.PI/2);aperture(l,'canopy',330,610,true,64,250);l.actions=[control('emitter',1),op(m)];
 l=base(183,src(180,650,480,650,2),[],[target(P(450,820),2)]);mount(l,mirror('buoy-turn',P(180,650),P(450,650),P(450,820)));emitterSwitch(l,'emitter',0,-Math.PI/2,0,1,1);latch(l,'key',P(180,180),door('buoy-door',330,610,16,80),2);l.actions=[control('emitter',0),wait(),control('emitter',1)];
 l=base(184,src(100,690,480,690,0),[],[target(P(440,820),0)]);mount(l,mirror('inspection-turn',P(100,690),P(100,295),P(480,295)));mount(l,mirror('work-turn',P(100,690),P(440,690),P(440,820)));emitterSwitch(l,'emitter',0,-Math.PI/2,0,1,1);latch(l,'key',P(480,295),door('work-door',300,650,16,80),0);aperture(l,'inspection-window',310,295,true,62,250);l.actions=[control('emitter',0),wait(),control('emitter',1)];
 const m2=mirror('inspection',P(100,650),P(100,310),P(440,310));l=base(185,src(100,650,480,650,2),[m2],[target(P(480,650),2)]);emitterSwitch(l,'emitter',0,-Math.PI/2,0,1,1);latch(l,'key',P(440,310),door('work-door',340,610,16,80),2);l.walls.push(rect('inspection-pier',240,435,70,65));l.actions=[op(m2),control('emitter',0),wait(),control('emitter',1)];
 const p=lens('mounted-prism','prism',P(270,790),P(270,460)),s=src(270,790,270,460,null),seg=rayEnds(s,[p],650)[0],key=U(alongSegment(seg,Math.min(280,O.dist(seg.a,seg.b)-30))),screen=U(alongSegment(seg,80));
 l=base(186,src(270,790,485,790,null),[],[white(P(485,790))]);mount(l,p);emitterSwitch(l,'emitter',0,-Math.PI/2,0,1,1);const k=latch(l,'key',key,door('work-door',380,750,16,80),0);k.sensor.precision.purity=.54;rail(l,'screen',[screen,P(450,490)],{w:24,h:28});l.actions=[control('screen',1),control('emitter',0),wait(),control('emitter',1)];
}
// 187–192: both eyes must remain illuminated. A service beam cannot substitute for a missing eye.
{
 const m=mirror('second-eye',P(210,680),P(210,330),P(475,330));let l=base(187,src(45,680,480,680,2),[m],[target(P(480,510),2,17,16)],{extraSources:[src(60,510,480,510,2)],starts:{'second-eye':start(m,.19)}});mount(l,split('fixed-split',P(45,680),P(210,680),P(210,330)));dual(l,'two-eyes',[P(480,680),P(475,330)],door('service-door',355,470,16,80));
 const turn=mirror('lower-eye',P(65,680),P(260,680),P(260,420));l=base(188,src(65,250,475,250,2),[turn],[target(P(400,160),1)],{extraSources:[src(65,680,260,680,2),src(400,810,400,160,1)]});dual(l,'two-eyes',[P(475,250),P(260,420)],door('service-door',360,540,80,16));rail(l,'screen',[P(270,250),P(270,110)],{w:24,h:65});l.actions=[control('screen',1),op(turn)];
}
function shiftDuty(n,whiteFeed=false){
 const m=mirror('relief-eye',P(230,450),P(230,220),P(420,220)),l=base(n,src(420,700,420,220,2),[m],[target(P(80,700),2,17,16)],{extraSources:[src(50,450,480,450,whiteFeed?null:2)]});
 mount(l,split('relief-split',P(50,450),P(230,450),P(230,220)));emitterSwitch(l,'emitter',0,-Math.PI/2,Math.PI,0,1);
 const d=dual(l,'two-eyes',[P(480,450),P(420,220)],door('work-door',270,660,16,80));if(whiteFeed)d.sensors=d.sensors.map(t=>({...t,mode:'broadband',minBands:1}));
 l.actions=[op(m),control('emitter',1)];return l;
}
shiftDuty(189);
function pump(n,firstFixed=false,foldWork=false){
 const a=split('work-split',P(45,700),P(190,700),P(190,350)),b=split('eye-split',P(190,700),P(190,350),P(480,350)),l=base(n,src(45,700,480,700,2),firstFixed?[]:[a],[target(P(480,700),2,18,7.5)]);mount(l,b);if(firstFixed)mount(l,a);
 let workDoor=door('work-door',365,660,16,80);
 if(foldWork){const m=mirror('work-turn',P(190,700),P(415,700),P(415,465));l.solution.push(m);l.targets=[target(P(415,465),2,18,7.5)];workDoor=door('work-door',375,555,80,16);l.walls.push(rect('straight-stop',480,660,16,80));}
 dual(l,'two-eyes',[P(190,125),P(480,350)],workDoor);return l;
}
pump(190);pump(191,true,true);shiftDuty(192,true);
// 193–195: trace each color before changing its wheel.
{
 const r=dich('red-tap','redDichroic',P(45,650),P(260,650),P(260,170));let l=base(193,src(45,650,485,650,null),[],[target(P(260,170),0),target(P(485,650),2)]);mount(l,r);filter(l,'wheel',P(390,650),0,2);l.actions=[control('wheel',2)];
 l=base(194,src(45,650,485,650,null),[clone(r)],[target(P(260,170),0),target(P(485,650),2)]);filter(l,'wheel',P(390,650),2,2);aperture(l,'red-overtake',260,420,false,60,350);
 const merge=dich('red-merge','redDichroic',P(280,810),P(280,560),P(485,560));l=base(195,src(45,560,485,560,2),[merge],[mixed(P(485,560),0,2)],{extraSources:[src(280,810,280,560,0)]});filter(l,'green-wheel',P(150,560),1,2);filter(l,'red-wheel',P(280,720),2,1,true);l.actions=[control('green-wheel',2),control('red-wheel',1),op(merge)];
}
// 196–200: visible dependency chains combine permanent keys and live service gates.
{
 let l=base(196,src(150,700,490,700,2),[],[target(P(490,480),2)],{extraSources:[src(65,480,490,480,2)]});mount(l,split('eye-split',P(150,700),P(350,700),P(350,170)));emitterSwitch(l,'emitter',0,-Math.PI/2,0,1,1);latch(l,'key',P(150,170),door('feed-door',245,660,16,80),2);dual(l,'two-eyes',[P(490,700),P(350,170)],door('service-door',425,440,16,80));l.actions=[control('emitter',0),wait(),control('emitter',1)];
 const splitter=split('eye-split',P(45,250),P(250,250),P(250,500));l=base(197,src(100,700,480,700,2),[splitter],[target(P(480,700),2)],{extraSources:[src(45,250,480,250,2)],starts:{'eye-split':start(splitter,.22)}});emitterSwitch(l,'emitter',0,-Math.PI/2,0,1,1);dual(l,'two-eyes',[P(480,250),P(250,500)],door('inspection-door',60,390,80,16));latch(l,'key',P(100,145),door('work-door',350,660,16,80),2);l.actions=[op(splitter),control('emitter',0),wait(),control('emitter',1)];
 const work=mirror('work-turn',P(250,740),P(450,740),P(450,490));l=base(198,src(110,740,490,740,2),[work],[target(P(450,490),2,17,7.5)]);mount(l,split('work-split',P(110,740),P(250,740),P(250,400)));mount(l,split('eye-split',P(250,740),P(250,400),P(485,400)));emitterSwitch(l,'emitter',0,-Math.PI/2,0,1,1);latch(l,'key',P(110,160),door('latched-work',410,560,80,16),2);dual(l,'two-eyes',[P(250,165),P(485,400)],door('live-work',410,635,80,16));l.actions=[control('emitter',0),wait(),control('emitter',1),op(work)];
 l=base(199,src(410,800,80,800,2),[],[target(P(80,800),2)],{extraSources:[src(45,650,480,650,2)]});mount(l,split('eye-split',P(45,650),P(180,650),P(180,180)));emitterSwitch(l,'emitter',0,-Math.PI/2,Math.PI,1,1);latch(l,'key',P(410,330),door('eye-latch',140,450,80,16),2);tunnel(l,'tunnel',P(325,650),1,0);dual(l,'two-eyes',[P(180,180),P(480,650)],door('service-door',250,760,16,80));l.actions=[control('tunnel',0),control('emitter',0),wait(),control('emitter',1)];
 l=base(200,src(45,470,485,470,null),[],[target(P(270,170),0),target(P(485,470),2),target(P(480,790),2)],{extraSources:[src(90,790,480,790,2)]});mount(l,dich('warehouse-tap','redDichroic',P(45,470),P(270,470),P(270,170)));weight(l,'weight',[P(70,610),P(155,610)],door('warehouse-door',145,430,16,80));filter(l,'wheel',P(390,470),0,2);emitterSwitch(l,'emitter',1,-Math.PI/2,0,1,1);latch(l,'key',P(90,200),door('last-trip-door',330,750,16,80),2);l.actions=[control('weight',1),control('wheel',2),control('emitter',0),wait(),control('emitter',1)];
}
// 201–203: one lit station provides a comparison; diagnose the missing branch.
{
 let l=base(201,src(495,650,65,650,2),[],[target(P(65,650),2),target(P(255,170),2)]);mount(l,split('storm-split',P(495,650),P(255,650),P(255,170)));tunnel(l,'tunnel',P(255,410),0,1);l.actions=[control('tunnel',1)];
 const old=legacy[28];l=base(202,clone(old.source),[],clone(old.targets),{extraSources:clone(old.extraSources),walls:clone(old.walls),fixed:old.solution.map(p=>({...clone(p),mounted:true}))});
 addControl(l,{id:'screen',kind:'rail',initial:0,answer:1,stops:[{x:500,y:480},{x:425,y:480}],size:{w:25,h:26}});addSource(l,{x:100,y:150,a:0,bandpass:530});l.targets.push({...target(P(70,575),2),x:350,y:150});l.actions=[control('screen',1)];
 const turn=mirror('green-route',P(45,450),P(230,450),P(230,700));l=base(203,src(480,700,230,700,0),[],[target(P(300,150),0),mixed(P(230,700),0,2,.96)],{fixed:[{...turn,mounted:true}],extraSources:[src(45,450,230,450,2),src(45,150,300,150,0)]});filter(l,'wheel',P(135,450),3,2);l.actions=[control('wheel',2)];
}
// 204–206: supply the old job before assigning a source to new work.
{
 const down=split('handover',P(45,620),P(250,620),P(250,810)),up=split('handover',P(45,620),P(250,620),P(250,170));let l=base(204,src(45,620,480,620,2),[down],[target(P(250,170),2),target(P(250,810),2)],{extraSources:[src(480,170,250,170,2)],starts:{handover:start(up,0)}});filter(l,'relief-wheel',P(375,170),3,2);l.walls.push(rect('straight-dump',455,580,16,80));l.actions=[control('relief-wheel',2),op(down)];
 const green=dich('relief-green','greenDichroic',P(45,400),P(230,400),P(230,170));l=base(205,src(230,700,230,170,2),[green],[target(P(230,170),2),mixed(P(475,700),0,2)],{extraSources:[src(45,400,230,400,null),src(475,80,475,700,0)]});emitterSwitch(l,'emitter',0,-Math.PI/2,0,0,1);l.actions=[op(green),control('emitter',1)];
 l=base(206,src(430,780,430,300,2),[],[target(P(80,780),2,18,14)],{extraSources:[src(100,80,100,300,2),src(260,300,430,300,2,.4)]});emitterSwitch(l,'emitter',0,-Math.PI/2,Math.PI,0,1);dual(l,'two-eyes',[P(100,300),P(430,300)],door('long-work-door',250,740,16,80));weight(l,'weight',[P(80,540),P(165,540)],door('relief-door',330,260,16,80));l.actions=[control('weight',1),control('emitter',1)];
}
// 207–209: choose a physical optical position based on the space the bundle needs.
{
 const old=legacy[143],l=base(207,clone(old.source),[clone(old.solution[2])],clone(old.targets),{extraSources:clone(old.extraSources),fixed:old.solution.slice(0,2).map(p=>({...clone(p),mounted:true})),walls:clone(old.walls),starts:{d3:{...clone(old.solution[2]),x:429,y:305,placed:true}}});
 const old2=legacy[69],l2=base(208,clone(old2.source),clone(old2.solution),clone(old2.targets),{extraSources:clone(old2.extraSources),walls:clone(old2.walls)});addControl(l2,{id:'screen',kind:'rail',initial:0,answer:1,stops:[{x:470,y:398},{x:730,y:500}],size:{w:22,h:46}});l2.actions=[control('screen',1),...l2.solution.map(p=>op(p))];
 const s=src(65,830,300,585,null),f=lens('mounted-lens','convexLens',P(65,830),P(180,710)),p=lens('prism','prism',P(65,830),P(300,585)),all=[f,p],targets=[0,4].map(i=>{const seg=rayEnds(s,all,O.colors[i].nm).at(-1),t=target(U(alongSegment(seg,Math.min(260,O.dist(seg.a,seg.b)-28))),i,12);t.precision.purity=.55;return t;});
 const l3=base(209,s,[p],targets,{fixed:[{...f,mounted:true}],starts:{prism:start(p,0,-70,73)}});l3.walls.push(rect('deck-pier',430,370,65,45));
}
// 210–212: the same tunnel or mirror serves different branches at different times.
{
 const up=mirror('relay',P(45,620),P(350,620),P(350,175)),down=mirror('relay',P(45,620),P(350,620),P(350,820));let l=base(210,src(45,620,350,620,2),[down],[target(P(350,820),2)],{starts:{relay:start(down,.15)}});tunnel(l,'tunnel',P(190,620),0,0);latch(l,'key',P(350,175),door('exit-door',310,730,80,16),2);l.actions=[op(up),wait(),op(down)];
 l=base(211,src(45,500,485,500,2),[],[target(P(485,500),2)],{extraSources:[src(270,80,270,800,2)]});tunnel(l,'tunnel',P(270,500),1,0);latch(l,'key',P(270,800),door('exit-door',405,460,16,80),2);rail(l,'screen',[P(270,285),P(110,285)],{w:65,h:22});l.actions=[control('screen',1),wait(),control('tunnel',0)];
 const feed=P(45,740),pivot=P(200,740),prismPoint=P(380,480),final=mirror('relay',feed,pivot,prismPoint),p=lens('mounted-prism','prism',pivot,prismPoint),s=src(45,740,200,740,null),all=[final,p];
 const rays=[0,4].map(i=>rayEnds(s,all,O.colors[i].nm).at(-1)),targets=rays.map((seg,i)=>{const t=target(U(alongSegment(seg,Math.min(225,O.dist(seg.a,seg.b)-28))),i===0?0:4,12);t.precision.purity=.55;return t;});
 l=base(212,s,[final],targets,{fixed:[{...p,mounted:true}]});
 for(const [i,key] of [P(200,175),P(65,430)].entries()){const w=alongSegment(rays[i],i?135:80);latch(l,'key-'+i,key,{wall:{id:'spectral-door-'+i,x:w.x-11,y:w.y-11,w:22,h:22},center:w});}
 l.actions=[op(mirror('relay',feed,pivot,P(200,175))),wait(),op(mirror('relay',feed,pivot,P(65,430))),wait(),op(final)];
}
// 213–214: a complementary shutter cannot power both rooms without a second path.
{
 let l=base(213,src(45,650,485,650,2),[],[target(P(485,650),2)]);mount(l,split('fork',P(45,650),P(250,650),P(250,175)));addControl(l,{id:'lever',kind:'gate',initial:1,answer:1,anchor:W(130,420),doors:[door('lever-key',210,420,80,16),door('lever-work',345,610,16,80)]});latch(l,'key',P(250,175),door('retained-work',415,610,16,80),2);l.actions=[control('lever',0),wait(),control('lever',1)];
 const m=mirror('balcony-relief',P(45,300),P(250,300),P(250,175));l=base(214,src(45,650,485,650,2),[m],[target(P(250,175),2),target(P(485,650),2)],{extraSources:[src(45,300,250,300,2)]});mount(l,split('fork',P(45,650),P(250,650),P(250,175)));addControl(l,{id:'lever',kind:'gate',initial:0,answer:1,anchor:W(130,440),doors:[door('lever-upper',210,450,80,16),door('lever-right',370,610,16,80)]});l.actions=[op(m),control('lever',1)];
}
// 215–216: complete lighthouse commissioning. Every transition comes from real light.
{
 let l=base(215,src(180,740,490,740,2),[],[target(P(490,740),2),target(P(370,175),2)]);mount(l,split('tower-fork',P(180,740),P(370,740),P(370,175)));weight(l,'weight',[P(70,600),P(145,600)],door('maintenance-door',140,480,80,16));emitterSwitch(l,'emitter',0,-Math.PI/2,0,1,1);latch(l,'key',P(180,190),door('tower-door',280,700,16,80),2);tunnel(l,'tunnel',P(370,420),0,1);l.actions=[control('weight',1),control('emitter',0),wait(),control('emitter',1),control('tunnel',1)];
 const tap=dich('red-tap','redDichroic',P(270,820),P(270,560),P(80,560)),red=mirror('balcony-red',P(480,470),P(480,140),P(270,140));
 l=base(216,src(270,820,270,140,null),[tap,red],[target(P(80,560),0,19,12),mixed(P(270,140),0,2,1,21)],{extraSources:[src(480,470,480,140,0,3)],finale:true});
 emitterSwitch(l,'emitter',0,Math.PI,-Math.PI/2,1,1);latch(l,'key',P(70,820),door('tower-latch',230,700,80,16));filter(l,'green-wheel',P(270,350),0,2,true);weight(l,'weight',[P(80,680),P(155,680)],door('balcony-door',440,310,80,16));
 l.targets[1].components[1].halfWidth=32;
 l.actions=[control('emitter',0),wait(),control('emitter',1),op(tap),control('green-wheel',2),control('weight',1),op(red)];
 l.hints=['อ่านสายจากทุ่นแดงและยอดหอ แล้วย้อนหาว่าสีใดขาดอยู่','ปลดสลักก่อนเปลี่ยนหัวฉายกลับมาเลี้ยงแกนหอ จากนั้นแยกแดงออกไปที่ทุ่น','ล้อบนแกนหอเลือก G จอดตุ้มเปิดระเบียง แล้วใช้กระจกบนระเบียงส่ง R เข้ากลางยอดหอพร้อม G'];
}

// Explicit reference actions make every temporal step reviewable and reproducible.
for(const l of levels){if(!l.actions)l.actions=l.solution.map(p=>op(p));if(l.starts&&l.solution.length)l.initialSelection=l.solution.find(p=>l.starts[p.id])?.id||null;}
if(levels.length!==108||levels.some((l,i)=>l.displayNumber!==109+i))throw Error('Campaign systems ordering');
function write(){fs.writeFileSync(path.join(__dirname,'../src/campaign-systems.js'),'/* Generated by tools/author-systems.cjs; calibrated with the production ray tracer. */\n(function(root){\'use strict\';\nconst levels='+JSON.stringify(levels,null,1)+';\nroot.LightSystemsCampaign=levels;if(typeof module!==\'undefined\')module.exports=levels;\n})(globalThis);\n');}
if(require.main===module){write();console.log('Wrote '+levels.length+' campaign rooms109–216');}

module.exports=levels;
