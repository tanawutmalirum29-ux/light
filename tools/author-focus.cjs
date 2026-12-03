/* Author campaign rooms 037–108 in portrait coordinates; calibrate with the real
 * spectral engine. Re-run with --check to replay every physical action. */
const fs=require('node:fs');
const O=require('../src/optics.js'), R=require('../src/room-controls.js');
const {V,add,sub,mul,unit,dist,cross}=O, PI=Math.PI;
const W=p=>V(925-p.y,80+p.x), U=p=>V(p.y-80,925-p.x), pt=(x,y)=>V(x,y);
const angle=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x), dir=a=>V(Math.cos(a),Math.sin(a));
const toward=(a,b,d)=>add(a,mul(unit(sub(b,a)),d));
const src=(x,y,a=0,i=2,power=1)=>({...W(pt(x,y)),a:a+PI/2,bandpass:O.colors[i].nm,power});
const tool=(id,type,x,y,a=0,extra={})=>({id,type,...W(pt(x,y)),a:a+PI/2,placed:true,...extra});
const plane=(id,from,at,to,extra={})=>({id,type:'mirror',...W(at),a:(angle(from,at)+angle(at,to))/2,placed:true,halfLength:30,...extra});
const rect=(id,x,y,w,h)=>({id,x:925-y-h,y:80+x,w:h,h:w});
const bar=(id,a,b,th=12)=>{const d=unit(sub(b,a)),n=mul(V(-d.y,d.x),th/2);return {id,shape:'polygon',points:[add(a,n),add(b,n),sub(b,n),sub(a,n)].map(W)};};
const target=(p,i=2,r=15,power=1)=>({...W(p),r,i,minReflections:0,precision:{coreRadius:r*.8,nominalWindow:14,centroidTolerance:12,purity:.78,minEnergy:power,minBandEnergy:power}});
const pose=t=>({x:t.x,y:t.y,a:t.a,placed:t.placed!==false});
const optic=(t,over={})=>({kind:'optic',id:t.id,...pose(t),...over});
const control=(id,value)=>({kind:'control',id,value});
const wait=()=>({kind:'wait',duration:.5});
const levels=[];
function room(n,sources,solution=[],fixed=[]){
 const l={displayNumber:n,revision:'campaign-216-1',name:'Room '+n,nameTh:'',source:sources[0],extraSources:sources.slice(1),solution,fixed,targets:[],walls:[],controls:[],requiredTypes:[],limit:n<55?160:240,hints:[],actions:[]};
 levels.push(l);return l;
}
const all=l=>[...l.fixed,...l.solution];
function ray(s,objects,i=2){const r=O.trace(s,objects,O.colors[i].nm);const seg=r.segments.at(-1);if(!seg)throw Error('No terminal ray');return {a:U(seg.a),b:U(seg.b),ray:r};}
function terminal(l,sourceIndex=0,i=2,objects=all(l)){return ray(O.sourcesFor(l)[sourceIndex],objects,i);}
function intersection(a,b){const da=sub(a.b,a.a),db=sub(b.b,b.a),den=cross(da,db);if(Math.abs(den)<1e-7)throw Error('Parallel rays have no focus');return add(a.a,mul(da,cross(sub(b.a,a.a),db)/den));}
function focus(l,indices=[0,1],objects=all(l),i=2){return intersection(terminal(l,indices[0],i,objects),terminal(l,indices[1],i,objects));}
function onRay(l,index,d,i=2,objects=all(l)){const r=terminal(l,index,i,objects);return toward(r.a,r.b,d);}
function atAxis(l,index,value,axis='x',i=2,objects=all(l)){const r=terminal(l,index,i,objects),u=(value-r.a[axis])/(r.b[axis]-r.a[axis]);return add(r.a,mul(sub(r.b,r.a),u));}
function addTarget(l,p,i=2,r=15,power=1){const t=target(p,i,r,power);l.targets.push(t);return t;}
function start(l,t,dx=0,dy=0,da=.18){(l.starts??={})[t.id]={...pose(t),x:t.x-dy,y:t.y+dx,a:t.a+da};l.initialSelection=t.id;}
function finish(l){if(!l.actions.length)l.actions=l.solution.map(t=>optic(t));l.actions.push(wait());return l;}
function aperture(l,id,a,b,p,width=46){const axis=unit(sub(b,a)),c=O.dot(sub(p,a),axis),len=dist(a,b),lo=Math.max(0,c-width/2),hi=Math.min(len,c+width/2);if(lo>0)l.walls.push(bar(id+'-a',a,add(a,mul(axis,lo))));if(hi<len)l.walls.push(bar(id+'-b',add(a,mul(axis,hi)),b));}
function crossAperture(l,id,p,horizontal=true,width=45,span=150){const v=horizontal?pt(span/2,0):pt(0,span/2);aperture(l,id,sub(p,v),add(p,v),p,width);}
function door(l,id,p,axis='v',size=65){const wall=axis==='v'?rect(id+'-door',p.x-7,p.y-size/2,14,size):rect(id+'-door',p.x-size/2,p.y-7,size,14);return {wall,center:W(p)};}
function latch(l,id,sensor,doorAt,options={}){const c={id,kind:'latch',initial:0,answer:1,sensor:target(sensor,options.i??2,options.r??17,options.power??1),door:door(l,id,doorAt,options.axis??'v',options.size??66)};l.controls.push(c);return c;}
function rail(l,id,stops,w=40,h=55,initial=0,answer=1,holes){const c={id,kind:'rail',initial,answer,stops:stops.map(W),size:{w:h,h:w}};if(holes)c.holes=holes.map(h=>({x:-h.y-h.h/2,y:h.x-h.w/2,w:h.h,h:h.w}));l.controls.push(c);return c;}
function gate(l,id,ports,initial,answer,anchor,axis='v'){const c={id,kind:'gate',initial,answer,anchor:W(anchor),doors:ports.map((p,j)=>door(l,id+'-'+j,p,axis,66))};l.controls.push(c);return c;}
function tunnel(l,id,p,initial=1,answer=0,a=0,ap=28){const c={id,kind:'tunnel',initial,answer,anchor:W(p),a:a+PI/2,length:76,width:62,aperture:ap};l.controls.push(c);return c;}
function pairSources(p,a,gap=26,i=2,count=2,distance=190){const d=dir(a),n=pt(-d.y,d.x),base=sub(p,mul(d,distance)),offsets=count===3?[-gap,0,gap]:[-gap,gap];return offsets.map(k=>{const v=add(base,mul(n,k));return src(v.x,v.y,a,i)});}
function curved(n,type,p,a=0,{gap=26,i=2,count=2,tilt=0,fixed=false,sourceDistance=190}={}){const t=tool('curve',type,p.x,p.y,a+(type.endsWith('Mirror')?PI:0)+tilt);const l=room(n,pairSources(p,a,gap,i,count,sourceDistance),fixed?[]:[t],fixed?[{...t,mounted:true}]:[]);return {l,t};}
function focused(n,type,p,a=0,options={}){const {l,t}=curved(n,type,p,a,options);const f=focus(l,[0,options.count===3?2:1],all(l),options.i??2);addTarget(l,f,options.i??2,options.radius??14,options.count===3?43:26);return {l,t,f};}
function spread(n,type,p,a=0,options={}){const {l,t}=curved(n,type,p,a,options);const distances=options.distances??[options.distance??150,options.distance??150];for(let j=0;j<l.extraSources.length+1;j++)addTarget(l,onRay(l,j,distances[j]??distances[0],options.i??2),options.i??2,options.radius??13,3);return {l,t};}
function oneRoute(n,points,i=2,{fixed=[]}={}){const p=points.map(v=>pt(...v)),opts=p.slice(1,-1).map((q,j)=>plane('m'+j,p[j],q,p[j+2]));const l=room(n,[src(p[0].x,p[0].y,angle(p[0],p[1]),i)],opts.filter((_,j)=>!fixed.includes(j)),opts.filter((_,j)=>fixed.includes(j)).map(t=>({...t,mounted:true})));addTarget(l,p.at(-1),i,17,1);return l;}
function addSideLight(l,p,q,i=2){const s=src(p.x,p.y,angle(p,q),i);l.extraSources.push(s);return O.sourcesFor(l).length-1;}
function moveMirrorTo(l,t,from,at,to){return plane(t.id,from,at,to,{halfLength:t.halfLength??30});}

// 037–042: the position and face of a returning focus.
{
 let {l,t}=focused(37,'concaveMirror',pt(390,390),0,{tilt:.2,radius:18});start(l,t,0,0,-.24);finish(l);
 ({l,t}=focused(38,'concaveMirror',pt(268,630),PI/2,{tilt:-.25}));l.walls.push(rect('balcony',65,722,405,15));finish(l);
 ({l,t}=focused(39,'concaveMirror',pt(145,415),PI,{tilt:.22,gap:32}));l.walls.push({id:'island',shape:'circle',...W(pt(313,510)),r:36});start(l,t,0,-60,0);finish(l);
 ({l,t}=focused(40,'concaveMirror',pt(391,495),0,{i:1,tilt:.12}));start(l,t,-80,0,0);l.guides=[W(pt(311,495)),W(pt(351,495)),W(pt(391,495))];finish(l);
 ({l,t}=focused(41,'concaveMirror',pt(351,550),.35,{tilt:-.22,sourceDistance:240}));l.walls.push(rect('long-basin',68,665,400,15));finish(l);
 // The two parallel beams turn together at a long mounted mirror.
 ({l,t}=focused(42,'concaveMirror',pt(292,580),PI/2,{tilt:.2}));
 {const before=pt(70,310),at=pt(292,310),to=pt(292,580),m=plane('ceiling',before,at,to,{mounted:true,halfLength:65});l.fixed.push(m);l.source=src(70,284,0);l.extraSources=[src(70,336,0)];l.targets=[target(intersection(...O.sourcesFor(l).map(s=>{const z=O.trace(s,all(l),530).segments.find(z=>z.startSurface.startsWith('optic:curve'));return {a:U(z.a),b:U(z.b)};})),2,15,26)];start(l,t,0,65,0);finish(l);}
}

// 043–045: fold a converging reflected bundle before it reaches its focus.
function foldedFocus(n,p,a,turn,fixedCurve=true){
 const {l,t}=curved(n,'concaveMirror',p,a,{gap:20,tilt:.32,fixed:fixedCurve});
 for(const tilt of [.2,.25,.3,.35,.4,.45,.55,.65])for(const gap of [6,10,15,20,25])for(const divergence of [0,.04,.08,.12,.18,.24])for(const distance of [12,18,24,30,40,50,60,70,85])for(const half of [18,24,30])for(const heading of [turn,turn+.3,turn-.3,turn+PI/2,turn-PI/2,turn+PI*.75,turn-PI*.75]){
  const c={...t,a:a+3*PI/2+tilt},sources=pairSources(p,a,gap).map((s,j)=>({...s,a:s.a+(j===0?-divergence:divergence)})),rays=sources.map(s=>ray(s,[c])),f=intersection(...rays),center=mul(add(rays[0].a,rays[1].a),.5),at=toward(center,f,distance),to=add(at,mul(dir(heading),100)),m=plane('fold',center,at,to,{halfLength:half});
  if(!fixedCurve&&dist(U(c),at)<48)continue;const rr=sources.map(s=>ray(s,[c,m]));if(rr.some(r=>r.ray.path.join(',')!=='concaveMirror,mirror'))continue;
  const end=intersection(...rr);if(dist(end,at)<45||end.x<40||end.x>500||end.y<60||end.y>830||rr.some(r=>O.dot(sub(end,r.a),sub(r.b,r.a))<0))continue;
  const t0=target(end,2,13,25),solved=O.spectralBundle(sources,[c,m],[t0]);if(solved.count!==1||O.spectralBundle(sources,[c],[t0]).count===1)continue;
  l.source=sources[0];l.extraSources=sources.slice(1);l.fixed=fixedCurve?[{...c,mounted:true}]:[];l.solution=fixedCurve?[m]:[c,m];l.targets=[t0];return {l,t:c,m};
 }
 throw Error('Could not calibrate folded focus '+n);
}
{
 let {l,m}=foldedFocus(43,pt(393,427),0,-PI/2);finish(l);
 ({l,m}=foldedFocus(44,pt(165,527),PI,PI/2));start(l,m,0,-90,0);finish(l);
 ({l,m}=foldedFocus(45,pt(290,645),PI/2,0,false));finish(l);
}

// 046–051: transmitted focus; one or more real windows along the bundle.
{
 let {l,t}=focused(46,'convexLens',pt(243,413),0,{gap:28,radius:17});start(l,t,0,66,0);finish(l);
 ({l,t}=focused(47,'convexLens',pt(273,520),PI/2,{gap:28,count:3}));crossAperture(l,'bridge',pt(273,594),true,50,360);finish(l);
 ({l,t}=focused(48,'convexLens',pt(284,500),-.35,{gap:27,sourceDistance:160}));
 {const incoming=pt(120,560),m=plane('relay',pt(120,790),incoming,pt(284,500),{mounted:true,halfLength:65});l.fixed.push(m);const a=angle(incoming,pt(284,500));l.source=src(95,810,-PI/2);l.extraSources=[src(145,810,-PI/2)];l.targets=[target(focus(l),2,17,25)];l.walls.push(rect('angled-window-edge',365,571,90,16));finish(l);}
 ({l,t}=focused(49,'convexLens',pt(245,345),0,{gap:30,count:3,radius:17}));crossAperture(l,'pinhole',toward(U(t),U(l.targets[0]),78),false,31,210);start(l,t,-55,0,0);finish(l);
 ({l,t}=focused(50,'convexLens',pt(272,460),PI/2,{gap:29,radius:25}));const f=U(l.targets[0]);crossAperture(l,'twin-first',pt(f.x,f.y-24),true,28,380);crossAperture(l,'twin-second',pt(f.x,f.y+28),true,31,380);l.targets=[target(pt(f.x,f.y+115),2,45,26)];finish(l);
 ({l,t}=focused(51,'convexLens',pt(250,620),-PI/2,{gap:28,radius:21}));const slot=U(l.targets[0]);rail(l,'slot-panel',[pt(slot.x+45,slot.y+48),pt(slot.x,slot.y+48)],118,18,0,1,[{x:0,y:0,w:40,h:26}]);l.actions=[control('slot-panel',1),optic(t)];finish(l);
}

// 052–054: choose whether the useful focus returns or continues through glass.
{
 let {l,t}=focused(52,'concaveMirror',pt(393,410),0,{tilt:.25,gap:22});
 // A mounted lens narrows the approaching pair; derive the returning focus anew.
 l.fixed.push(tool('entry-lens','convexLens',188,410,0,{mounted:true}));l.source=src(45,388,0);l.extraSources=[src(45,432,0)];t.a+=.2;l.targets=[target(focus(l),2,15,24)];finish(l);
 ({l,t}=focused(53,'convexLens',pt(280,445),PI/2,{gap:27}));
 // The mounted return mirror supplies two diverging rays after their crossing.
 {const mirror=tool('return','concaveMirror',280,235,-PI/2+PI,{mounted:true});l.fixed.push(mirror);l.source=src(253,364,-PI/2);l.extraSources=[src(307,364,-PI/2)];l.targets=[target(focus(l),2,18,23)];finish(l);}
 const top=focused(54,'concaveMirror',pt(386,248),0,{gap:24,tilt:.22});
 const low=focused(-54,'convexLens',pt(244,660),0,{gap:27});levels.pop();
 l=top.l;low.t.id='lens';l.solution.push(low.t);l.extraSources.push(low.l.source,...low.l.extraSources);l.targets.push(...low.l.targets);l.walls.push(rect('two-halls',20,430,495,16));finish(l);
}

// 055–060: store a physical light pulse, then reuse the same optic.
function latchRoute(n,{p=pt(245,510),source=pt(50,510),key=pt(245,245),end=pt(465,390),i=2,keys=1}={}){
 const final=plane('aim',source,p,end,{halfLength:36}),l=room(n,[src(source.x,source.y,angle(source,p),i)],[final]);addTarget(l,end,i,19,1);
 const first=plane('aim',source,p,key,{halfLength:36});const dp=toward(p,end,dist(p,end)*.66);latch(l,'key-1',key,dp,{i,axis:Math.abs(end.x-p.x)>Math.abs(end.y-p.y)?'v':'h'});
 l.actions=[optic(first),wait()];
 if(keys>1){const k2=pt(410,585);latch(l,'key-2',k2,toward(p,end,dist(p,end)*.83),{i,axis:'v'});l.actions.push(optic(plane('aim',source,p,k2,{halfLength:36})),wait());}
 l.actions.push(optic(final));return {l,final,first,p,key,end,source};
}
{
 let x=latchRoute(55);start(x.l,x.final,0,0,.25);finish(x.l);
 x=latchRoute(56,{p:pt(295,585),source:pt(50,585),key:pt(164,254),end:pt(429,755)});
 // A pinned ceiling relay is used only during the key pulse.
 {const relayAt=pt(163,360),relay=plane('relay',x.p,relayAt,x.key,{mounted:true});x.l.fixed.push(relay);x.l.actions[0]=optic(plane('aim',x.source,x.p,relayAt,{halfLength:36}));finish(x.l);}
 // The concave mirror opens the gate and is then parked to free the lens feed.
 const {l,t}=curved(57,'concaveMirror',pt(360,365),0,{gap:26,tilt:.4});const key=focus(l);const lens=tool('lens','convexLens',335,365,0);const parked={...t,...W(pt(400,730))};l.solution=[parked,lens];const f=focus(l,[0,1],[lens]);addTarget(l,f,2,17,26);latch(l,'focus-key',key,pt(f.x-28,f.y),{power:26,r:16});l.actions=[optic(t),wait(),optic(parked),optic(lens)];finish(l);
 x=latchRoute(58,{p:pt(235,475),key:pt(178,232),end:pt(478,400),keys:2});
 // Key two is physically hidden by the first door.
 x.l.controls[0].door=door(x.l,'key-1',toward(x.p,pt(410,585),100),'v',70);finish(x.l);
 x=latchRoute(59,{p:pt(260,485),source:pt(58,485),key:pt(134,245),end:pt(119,730),keys:2});x.l.controls[1].door=door(x.l,'key-2',toward(x.p,x.end,170),'h',74);{const relayAt=pt(410,580),secondKey=pt(455,735);x.l.fixed.push(plane('east-relay',x.p,relayAt,secondKey,{mounted:true,halfLength:24}));x.l.controls[0].door=door(x.l,'key-1',toward(x.p,relayAt,100),'v',72);x.l.controls[1].sensor=target(secondKey,2,17,1);x.l.actions[2]=optic(plane('aim',x.source,x.p,relayAt,{halfLength:36}));}finish(x.l);
 x=latchRoute(60,{p:pt(185,535),source:pt(60,535),key:pt(185,210),end:pt(448,410),keys:2});
 {const relayAt=pt(401,689),k=pt(401,815),relay=plane('relay',x.p,relayAt,k,{mounted:true});x.l.fixed.push(relay);x.l.controls[1].sensor=target(k,2,18,1);x.l.actions[2]=optic(plane('aim',x.source,x.p,relayAt));x.l.controls[0].door=door(x.l,'key-1',toward(x.p,relayAt,120),'h',70);finish(x.l);}
}

// 061–066: a reversible shutter remembers nothing; the light latch does.
{
 let x=latchRoute(61,{p:pt(213,505),key:pt(432,260),end:pt(435,700)});gate(x.l,'shutters',[toward(x.p,x.key,130),toward(x.p,x.end,130)],1,1,pt(292,510),'v');x.l.actions.unshift(control('shutters',0));x.l.actions.splice(3,0,control('shutters',1));finish(x.l);
 x=latchRoute(62,{p:pt(270,340),source:pt(270,100),key:pt(110,550),end:pt(430,680)});gate(x.l,'bypass',[toward(x.p,x.key,145),toward(x.p,x.end,145)],1,1,pt(274,488),'h');x.l.actions.unshift(control('bypass',0));x.l.actions.splice(3,0,control('bypass',1));x.l.fixed.push(plane('bypass-pin',x.p,x.key,pt(110,750),{mounted:true,halfLength:25}));x.l.controls[0].sensor=target(pt(110,750),2,17,1);finish(x.l);
 // One physical lens serves two independent, gated parallel feeds.
 {const up=focused(63,'convexLens',pt(230,280),0,{gap:24});const l=up.l,key=U(l.targets[0]);l.targets=[];const down={...up.t,...W(pt(230,650))};l.solution=[down];l.extraSources.push(src(40,626,0),src(40,674,0));const f=focus(l,[2,3],[down]);addTarget(l,f,2,16,26);latch(l,'loan-key',key,pt(f.x-25,f.y),{power:25});gate(l,'loan-shutter',[pt(140,280),pt(140,650)],1,1,pt(90,465),'v');l.actions=[control('loan-shutter',0),optic(up.t),wait(),control('loan-shutter',1),optic(down)];finish(l);}
 {const {l,t}=focused(64,'convexLens',pt(270,660),0,{gap:26});const p=pt(210,260),s=pt(45,260),key=pt(210,110),m=plane('signal',s,p,key);l.solution.push(m);l.extraSources.push(src(s.x,s.y,0,1));latch(l,'canal-key',key,pt(U(l.targets[0]).x-30,U(l.targets[0]).y),{i:1});l.walls.push(rect('canal',24,405,490,18));l.actions=[optic(m),wait(),optic(t)];finish(l);}
 {const {l,t}=focused(65,'convexLens',pt(255,605),0,{gap:26});const key=pt(450,275);l.extraSources.push(src(45,275,0));latch(l,'upper-key',key,pt(U(l.targets[0]).x-30,U(l.targets[0]).y));rail(l,'screen',[pt(140,275),pt(140,605)],35,100,0,0);l.actions=[control('screen',1),wait(),control('screen',0),optic(t)];finish(l);}
 {const up=focused(66,'concaveMirror',pt(390,280),0,{gap:26,tilt:.2});const low=focused(-66,'convexLens',pt(265,650),0,{gap:26});levels.pop();const l=up.l,key=U(l.targets[0]);l.targets=low.l.targets;low.t.id='lens';l.solution.push(low.t);l.extraSources.push(low.l.source,...low.l.extraSources);latch(l,'upper-focus-key',key,pt(U(l.targets[0]).x-30,U(l.targets[0]).y),{power:25});l.walls.push(rect('floor',25,445,490,14));l.actions=[optic(up.t),wait(),optic(low.t)];finish(l);}
}

// Spectral rooms use positions calculated from white light dispersed by a prism.
function prismFeed(n,{p=pt(245,630),a=-PI/4,fixed=true}={}){const s=sub(p,mul(dir(a),Math.min(190,(850-p.y)/Math.max(.01,-Math.sin(a)))));const source={...src(s.x,s.y,a),bandpass:undefined};const prism=tool('prism','prism',p.x,p.y,a);const l=room(n,[source],fixed?[]:[prism],fixed?[{...prism,mounted:true}]:[]);return {l,prism};}
function spectralPoint(l,i,d=230){return onRay(l,0,d,i);}
{
 let {l}=prismFeed(67);const red=spectralPoint(l,0,200),blue=spectralPoint(l,3,320),key=add(red,pt(65,40));const m=plane('red-arm',terminal(l,0,0).a,red,key,{halfLength:16});l.solution.push(m);addTarget(l,blue,3,12,1);l.targets[0].precision.purity=.55;latch(l,'red-key',key,toward(terminal(l,0,3).a,blue,270),{i:0,r:14});l.controls[0].sensor.precision.purity=.55;l.actions=[optic(m),wait()];finish(l);
 ({l}=prismFeed(68,{p:pt(245,660),fixed:false}));const violet=spectralPoint(l,4,260),rp=spectralPoint(l,0,220),end=add(rp,pt(80,60)),m2=plane('red-turn',terminal(l,0,0).a,rp,end,{halfLength:15});l.solution.push(m2);addTarget(l,end,0,13,1).precision.purity=.55;latch(l,'violet-key',violet,toward(rp,end,52),{i:4,r:14});l.controls[0].sensor.precision.purity=.55;l.actions=[optic(l.solution[0]),wait(),optic(m2)];finish(l);
 ({l}=prismFeed(69,{p:pt(260,650),fixed:false}));const p=l.solution[0],old={...p,a:p.a-.027},green=spectralPoint(l,2,340);const amber=onRay(l,0,340,1,[old]);l.solution=[old];addTarget(l,amber,1,5,1).precision.purity=.55;latch(l,'green-key',green,toward(terminal(l,0,1,[old]).a,amber,260),{i:2,r:7});l.controls[0].sensor.precision.purity=.55;const amberRay=terminal(l,0,1),turnAt=onRay(l,0,285,1),amberEnd=pt(450,turnAt.y-15),turn=plane('amber-turn',amberRay.a,turnAt,amberEnd,{halfLength:14});l.solution.push(turn);l.targets=[target(amberEnd,1,8,1)];l.targets[0].precision.purity=.55;l.controls[0].door=door(l,'green-key',toward(turnAt,amberEnd,90));crossAperture(l,'shared-color-port',pt(280,480),true,66,260);l.actions=[optic(p),wait(),optic(old),optic(turn)];finish(l);
 ({l}=prismFeed(70,{p:pt(260,635),fixed:false}));const final=l.solution[0],first={...final,...W(pt(200,695))},fanKey=onRay(l,0,340,2,[first]);for(const i of [0,4])addTarget(l,spectralPoint(l,i,335),i,13,1).precision.purity=.55;latch(l,'fan-key',fanKey,pt(260,370),{axis:'h',size:75,i:2,r:7});l.controls[0].sensor.precision.purity=.55;l.actions=[optic(first),wait(),optic(final)];finish(l);
 {const up=focused(71,'concaveMirror',pt(390,280),0,{gap:26,tilt:.4});const keyPose={...up.t,a:up.t.a-.4},key=focus(up.l,[0,1],[keyPose]);const low=focused(-71,'convexLens',pt(235,655),0,{gap:26});levels.pop();l=up.l;low.t.id='lens';l.solution.push(low.t);l.extraSources.push(low.l.source,...low.l.extraSources);l.targets.push(...low.l.targets);latch(l,'night-key',key,pt(U(low.l.targets[0]).x-30,U(low.l.targets[0]).y),{power:25,r:17});l.actions=[optic(keyPose),wait(),optic(up.t),optic(low.t)];finish(l);}
 {const top=focused(72,'convexLens',pt(340,265),0,{gap:26});l=top.l;l.source=src(69,400,-PI/2);l.extraSources=[src(121,400,-PI/2)];const signal=plane('signal-mirror',pt(95,400),pt(95,265),pt(300,265),{halfLength:45});l.solution.push(signal);const keyLens={...top.t,...W(pt(170,265))},key=focus(l,[0,1],[signal,keyLens]);const color=prismFeed(-72,{p:pt(280,725),fixed:false});levels.pop();color.prism.id='prism';l.solution.push(color.prism);l.extraSources.push(color.l.source);for(const i of [0,4]){const r=ray(color.l.source,[color.prism],i);addTarget(l,toward(r.a,r.b,290),i,10,1).precision.purity=.55;}latch(l,'late-key',key,pt(205,590),{axis:'h',size:185,power:25});rail(l,'night-screen',[pt(230,265),pt(400,265)],28,40,0,0);l.actions=[control('night-screen',1),optic(signal),optic(keyLens),wait(),control('night-screen',0),optic(top.t),optic(color.prism)];finish(l);}
}

// 073–078: reflected fans, near/far width, and receivers at unequal distances.
{
 let {l,t}=spread(73,'convexMirror',pt(385,415),0,{gap:23,distance:150});start(l,t,0,0,.18);finish(l);
 ({l,t}=spread(74,'convexMirror',pt(270,640),PI/2,{gap:25,distance:220}));l.walls.push(rect('left-awning',55,366,110,14),rect('right-awning',375,366,110,14));finish(l);
 ({l,t}=spread(75,'convexMirror',pt(270,320),-PI/2,{gap:23,count:3,distance:240,tilt:.12}));finish(l);
 ({l,t}=spread(76,'convexMirror',pt(400,500),0,{gap:26,distance:230}));start(l,t,-80,0,0);l.guides=[W(pt(320,500)),W(pt(360,500)),W(pt(400,500))];finish(l);
 ({l,t}=spread(77,'convexMirror',pt(165,455),PI,{gap:22,distance:130}));start(l,t,-80,0,0);finish(l);
 ({l,t}=spread(78,'convexMirror',pt(160,535),PI,{gap:24,distances:[130,265],tilt:.09}));finish(l);
}

// 079–081: catch one fan branch, leaving the other branches intact.
function branchFan(n,{type='convexMirror',p=pt(270,310),a=-PI/2,count=2,index=1,to=pt(435,580),fixed=true}={}){
 const {l,t}=curved(n,type,p,a,{gap:23,count,fixed,sourceDistance:180,tilt:count===3?.4:0});const targets=[];
 for(let j=0;j<count;j++)if(j!==index)targets.push(target(onRay(l,j,190),2,14,3));
 const r=terminal(l,index),at=toward(r.a,r.b,135),m=plane('branch',r.a,at,to,{halfLength:21});l.solution.push(m);l.targets=targets;addTarget(l,to,2,14,3);return {l,t,m,at};
}
{
 let {l}=branchFan(79,{to:pt(450,590)});l.walls.push(rect('right-pier',392,669,18,120));finish(l);
 ({l}=branchFan(80,{p:pt(270,635),a:PI/2,to:pt(108,590),index:0,fixed:false}));finish(l);
 ({l}=branchFan(81,{p:pt(360,310),count:3,index:1,to:pt(450,560)}));l.walls.push(rect('ell-wall',445,625,75,15));finish(l);
}

// 082–087: transmitted fans and where the fan has room to open.
{
 let {l,t}=spread(82,'concaveLens',pt(235,460),0,{gap:24,distance:190});start(l,t,0,-75,0);finish(l);
 ({l,t}=spread(83,'concaveLens',pt(270,575),-PI/2,{gap:25,distance:240}));l.walls.push(rect('island',245,372,50,92));finish(l);
 ({l,t}=spread(84,'concaveLens',pt(300,415),PI,{gap:22,count:3,distance:200}));
 for(let j=0;j<3;j++){const p=atAxis(l,j,173);crossAperture(l,'louvre-'+j,p,false,37,53);}finish(l);
 ({l,t}=spread(85,'concaveLens',pt(280,560),-PI/2,{gap:23,distance:270}));l.walls.push(rect('narrow-left',192,633,12,210),rect('narrow-right',354,633,12,210));start(l,t,0,130,0);finish(l);
 ({l,t}=spread(86,'concaveLens',pt(200,450),0,{gap:23,distance:270}));const p0=atAxis(l,0,410),p1=atAxis(l,1,410);crossAperture(l,'upper-door',p0,false,40,100);crossAperture(l,'lower-door',p1,false,40,100);start(l,t,110,0,0);finish(l);
 ({l,t}=spread(87,'concaveLens',pt(270,470),PI/2,{gap:22,distance:240}));crossAperture(l,'throat',pt(270,380),true,72,430);for(let j=0;j<2;j++)crossAperture(l,'beam-slot-'+j,atAxis(l,j,620,'y'),true,42,100);finish(l);
}

// 088–090: a diverging lens meets a converging feed before its crossing.
function coupled(n,{p=pt(240,450),a=0,spacing=67,gap=26}={}){
 const first=tool('converger','convexLens',p.x,p.y,a,{mounted:true}),next=add(p,mul(dir(a),spacing)),second=tool('adjuster','concaveLens',next.x,next.y,a);
 const l=room(n,pairSources(p,a,gap,2,2,180),[second],[first]);return {l,first,second};
}
{
 let {l,second}=coupled(88,{p:pt(270,565),a:-PI/2,spacing:32,gap:30});for(let j=0;j<2;j++){const distance=j===0?140:225;addTarget(l,onRay(l,j,distance),2,11,3);const r=terminal(l,j),d=unit(sub(r.b,r.a)),n=pt(-d.y,d.x);for(const side of [-1,1])l.walls.push(bar('straight-channel-'+j+'-'+side,add(toward(r.a,r.b,40),mul(n,side*14)),add(toward(r.a,r.b,distance-35),mul(n,side*14)),5));}start(l,second,0,90,0);finish(l);
 ({l,second}=coupled(89,{p:pt(270,350),a:PI/2,spacing:57,gap:28}));addTarget(l,focus(l),2,17,24);finish(l);
 ({l,second}=coupled(90,{p:pt(270,640),a:-PI/2,spacing:36,gap:30}));for(let j=0;j<2;j++)addTarget(l,onRay(l,j,j===0?140:260),2,14,3);l.walls.push(rect('island',264,520,12,48));finish(l);
}

// 091–099: tunnels are physical straight channels; feed them along their axis.
{
 let l=oneRoute(91,[[55,455],[480,455]]);tunnel(l,'bridge',pt(270,455));l.actions=[control('bridge',0)];finish(l);
 l=oneRoute(92,[[268,80],[268,580],[450,580]]);tunnel(l,'sky-port',pt(268,365),0,1);l.actions=[control('sky-port',1),optic(l.solution[0])];finish(l);
 l=oneRoute(93,[[65,740],[190,450],[475,450]]);tunnel(l,'entry',pt(337,450));l.actions=[optic(l.solution[0]),control('entry',0)];finish(l);
 {const x=spread(94,'concaveLens',pt(333,455),0,{gap:9,distance:165,sourceDistance:280,radius:10});l=x.l;tunnel(l,'before-fan',pt(185,455),1,0,0,32);l.actions=[control('before-fan',0),optic(x.t)];finish(l);}
 {const x=spread(95,'convexMirror',pt(270,310),-PI/2,{gap:9,distance:190,sourceDistance:420,radius:12});l=x.l;tunnel(l,'north-port',pt(270,585),0,1,0,32);l.actions=[control('north-port',1),optic(x.t)];finish(l);}
 {const x=spread(96,'concaveLens',pt(225,455),0,{gap:26,count:3,distance:190,radius:11});l=x.l;l.targets=[target(onRay(l,0,85),2,11,3),target(onRay(l,1,190),2,11,3),target(onRay(l,2,85),2,11,3)];tunnel(l,'middle-port',pt(351,455),1,0,0,28);l.actions=[optic(x.t),control('middle-port',0)];finish(l);}
 {const x=branchFan(97,{type:'concaveLens',p:pt(180,440),a:0,to:pt(342,800),index:1});l=x.l;l.source.y+=20;l.extraSources[0].y+=20;const end=U(l.targets.at(-1));end.x=x.at.x;l.targets[l.targets.length-1]=target(end,2,14,3);const r=terminal(l,1,2,l.fixed);const m=plane('branch',r.a,x.at,end,{halfLength:21});l.solution=[m];tunnel(l,'south-port',pt(end.x,668),0,1);l.actions=[optic(m),control('south-port',1)];finish(l);}
 {const x=branchFan(98,{p:pt(395,480),a:0,to:pt(70,260),index:0});l=x.l;const end=pt(60,x.at.y);l.targets[l.targets.length-1]=target(end,2,13,3);const r=terminal(l,0,2,l.fixed),m=plane('branch',r.a,x.at,end,{halfLength:21});l.solution=[m];tunnel(l,'west-port',pt(128,end.y),1,0);l.actions=[optic(m),control('west-port',0)];finish(l);}
 {const x=curved(99,'concaveLens',pt(180,450),0,{gap:25,fixed:true,sourceDistance:130});l=x.l;for(let j=0;j<2;j++){const r=terminal(l,j),at=toward(r.a,r.b,145),end=j===0?pt(at.x,160):pt(488,at.y),m=plane('branch-'+j,r.a,at,end,{halfLength:22});l.solution.push(m);addTarget(l,end,2,14,3);tunnel(l,'tower-'+j,j===0?pt(at.x,255):pt(427,at.y),j===0?0:1,j===0?1:0);l.actions.push(optic(m),control('tower-'+j,j===0?1:0));}finish(l);}
}

// 100–102: the same screen alternately admits the key branch and the work branch.
function alternateScreen(n,{type='concaveLens',p=pt(200,440),a=0,fixed=true}={}){
 const {l,t}=curved(n,type,p,a,{gap:24,fixed});const key=onRay(l,0,190),end=onRay(l,1,230);addTarget(l,end,2,15,3);const keyPath=onRay(l,0,100),workPath=onRay(l,1,100);rail(l,'screen',[keyPath,workPath],35,45,0,0);latch(l,'stored-light',key,toward(terminal(l,1).a,end,185),{r:16});l.actions=[...(fixed?[]:[optic(t)]),control('screen',1),wait(),control('screen',0)];return {l,t};
}
{
 let {l}=alternateScreen(100);finish(l);
 ({l}=alternateScreen(101,{type:'convexMirror',p:pt(270,325),a:-PI/2,fixed:false}));finish(l);
 // Dispersed red opens the shutter before violet is admitted to its final branch.
 ({l}=prismFeed(102,{p:pt(260,720)}));const key=spectralPoint(l,0,430),v=spectralPoint(l,4,340),end=pt(435,v.y),m=plane('violet-turn',terminal(l,0,4).a,v,end,{halfLength:15});l.solution.push(m);addTarget(l,end,4,14,1).precision.purity=.55;const kPath=spectralPoint(l,0,270),vPath=spectralPoint(l,4,270);rail(l,'color-screen',[kPath,vPath],24,30,0,0);latch(l,'red-store',key,toward(v,end,100),{i:0,r:13});l.controls.at(-1).sensor.precision.purity=.55;l.controls.at(-1).door=door(l,'red-store',pt(405,end.y));tunnel(l,'violet-channel',pt(355,end.y),1,0);l.actions=[control('color-screen',1),wait(),control('color-screen',0),control('violet-channel',0),optic(m)];finish(l);
}

// 103–105: open a stored gate on one tunnel axis, then use the other axis.
{
 let l=room(103,[src(55,405,0),src(270,105,PI/2)]);addTarget(l,pt(270,785),2,18,1);tunnel(l,'crossing',pt(270,405),1,1);latch(l,'east-key',pt(480,405),pt(270,635),{axis:'h'});l.actions=[control('crossing',0),wait(),control('crossing',1)];finish(l);
 l=oneRoute(104,[[55,730],[270,730],[270,175]]);l.targets=[target(pt(477,405),2,18,1)];const first=l.solution[0],final=plane('m0',pt(55,730),pt(117,730),pt(117,405));const bend=plane('return-relay',pt(117,730),pt(117,405),pt(477,405),{mounted:true});l.fixed.push(bend);l.solution=[final];tunnel(l,'shared-axis',pt(270,405),0,0);latch(l,'north-key',pt(270,175),pt(405,405));l.actions=[control('shared-axis',1),optic(first),wait(),optic(final),control('shared-axis',0)];finish(l);
 {const spectrum=prismFeed(105,{p:pt(380,650)});l=spectrum.l;const rp=atAxis(l,0,410,'y',0),vp=atAxis(l,0,500,'y',4),key=pt(60,410),corner=pt(270,500),end=pt(270,160);l.fixed.push(plane('red-relay',terminal(l,0,0).a,rp,key,{mounted:true,halfLength:12}),plane('violet-relay',terminal(l,0,4).a,vp,corner,{mounted:true,halfLength:12}),plane('tower-relay',vp,corner,end,{mounted:true,halfLength:15}));addTarget(l,end,4,13,1).precision.purity=.55;tunnel(l,'color-crossing',pt(270,410),1,1);latch(l,'red-key',key,pt(270,265),{axis:'h',i:0,r:13});l.controls.at(-1).sensor.precision.purity=.55;l.actions=[control('color-crossing',0),wait(),control('color-crossing',1)];finish(l);}
}

// 106–108: multiple final receivers, persistent gates and a reused central shaft.
{
 const {l,t}=spread(106,'concaveLens',pt(270,575),PI/2,{gap:9,distance:195,sourceDistance:440,radius:13});l.extraSources.push(src(55,395,0));tunnel(l,'garden-shaft',pt(270,395),1,1,0,32);latch(l,'garden-key',pt(480,395),pt(270,495),{axis:'h',size:80});l.actions=[control('garden-shaft',0),wait(),control('garden-shaft',1),optic(t)];finish(l);
 const x=branchFan(107,{p:pt(270,260),a:-PI/2,to:pt(470,500),index:1,fixed:false});const m=x.l.solution.find(t=>t.id==='branch');x.l.source=src(261,800,-PI/2);x.l.extraSources=[src(279,800,-PI/2),src(55,600,0)];
 // Recalibrate both endpoints for the narrow feed used by the shared shaft.
 x.l.targets=[target(onRay(x.l,0,215,2,[x.t]),2,13,3)];const r=ray(x.l.extraSources[0],[x.t]),at=toward(r.a,r.b,160),end=pt(466,at.y+60),branch=plane('branch',r.a,at,end,{halfLength:18});x.l.solution=[x.t,branch];x.l.targets.push(target(end,2,14,3));tunnel(x.l,'upper-shaft',pt(270,600),0,1,0,32);latch(x.l,'upper-key',pt(480,600),pt(270,465),{axis:'h',size:80});x.l.actions=[control('upper-shaft',0),wait(),control('upper-shaft',1),optic(x.t),optic(branch)];finish(x.l);
 const y=spread(108,'concaveLens',pt(270,330),-PI/2,{gap:9,distance:180,sourceDistance:440,radius:13});y.l.extraSources.push(src(55,552,0),src(55,606,0));tunnel(y.l,'observatory-axis',pt(270,579),1,1,0,70).width=102;rail(y.l,'inspection-screen',[pt(145,552),pt(145,606)],25,26,0,0);latch(y.l,'upper-store',pt(480,552),pt(270,465),{axis:'h',size:80,r:11});latch(y.l,'lower-store',pt(480,606),pt(270,400),{axis:'h',size:80,r:11});y.l.actions=[control('observatory-axis',0),control('inspection-screen',1),wait(),control('inspection-screen',0),wait(),control('observatory-axis',1),optic(y.t)];finish(y.l);
}

// Localized, authored objectives come from the supplied specification.
const planPath=new URL('../docs/CAMPAIGN-REDESIGN-216.th.md','file://'+__filename);
if(fs.existsSync(planPath)){
 const lines=fs.readFileSync(planPath,'utf8').split('\n');let lesson=null;
 for(const line of lines){const heading=line.match(/^### (\d+)–(\d+) · (.+)$/);if(heading)lesson={id:'lesson-'+heading[1],chapter:+heading[1]<=72?'ห้องรวมแสง':'หอสังเกตการณ์',focus:heading[3]};const row=line.match(/^\| (\d{3}) · ([^|]+)\|([^|]+)\|([^|]+)\|([^|]+)\|/);if(!row)continue;const l=levels.find(x=>x.displayNumber===+row[1]);if(!l)continue;l.nameTh=row[2].trim();l.name=l.nameTh;l.lesson={...lesson};l.objective=row[5].trim();l.hints=[lesson.focus,row[4].trim(),row[5].trim()];}
}
for(const l of levels){if(!l.nameTh){l.nameTh=l.name;l.lesson={id:'lesson-'+(37+3*Math.floor((l.displayNumber-37)/3)),chapter:l.displayNumber<=72?'ห้องรวมแสง':'หอสังเกตการณ์',focus:l.name};}l.description=l.objective??l.lesson.focus;}
function replay(l){let state=R.initial(l),objects=l.solution.filter(t=>l.starts?.[t.id]?.placed).map(t=>({...t,...l.starts[t.id]}));let result=R.resolve(l,state,objects);const initial=result.bundle.count===l.targets.length;state=result.state;const phases=[];for(const a of l.actions){if(a.kind==='optic'){const base=l.solution.find(t=>t.id===a.id),p={...base,...a};delete p.kind;if(p.placed===false)objects=objects.filter(x=>x.id!==p.id);else{const at=objects.findIndex(x=>x.id===p.id);if(at<0)objects.push(p);else objects[at]=p;}}else if(a.kind==='control'){const i=l.controls.findIndex(c=>c.id===a.id);if(l.controls[i]?.kind==='latch'||l.controls[i]?.kind==='dual')throw Error('Illegal controller action');state[i]=a.value;}result=R.resolve(l,state,objects);state=result.state;phases.push(result.bundle.hits);}return {initial,result,objects,phases};}
function check(){
 let failed=0;
 const board=p=>p.x>=O.B.x+2&&p.x<=O.B.x+O.B.w-2&&p.y>=O.B.y+2&&p.y<=O.B.y+O.B.h-2;
 for(const l of levels){
  const problems=[];
  try{
   const r=replay(l),reserved=R.placementWalls(l);
   if(r.initial)problems.push('START SOLVED');
   if(r.result.bundle.count!==l.targets.length)problems.push('unsolved '+JSON.stringify(r.result.bundle.hits)+' states '+r.result.state);
   const positions=[...l.solution,...l.fixed,
    ...Object.entries(l.starts||{}).map(([id,p])=>({...l.solution.find(t=>t.id===id),...p})),
    ...l.actions.filter(a=>a.kind==='optic'&&a.placed!==false).map(a=>({...l.solution.find(t=>t.id===a.id),...a}))];
   for(const p of positions){if(!O.geom(p).every(board))problems.push('outside '+p.id);if(!O.toolFits(p,reserved))problems.push('collision '+p.id);}
   if(O.sourcesFor(l).some(s=>!board(s)))problems.push('source outside');
   for(const t of l.targets){if(!board(t))problems.push('target outside');if(r.result.walls.some(w=>O.inWall(t,w,t.r+3)))problems.push('target clearance');}
   for(const t of l.solution){
    const omit={...l,solution:l.solution.filter(p=>p.id!==t.id),actions:l.actions.filter(a=>a.kind!=='optic'||a.id!==t.id)};
    if(replay(omit).result.bundle.count===l.targets.length)problems.push('unneeded tool '+t.id);
   }
   for(const [i,c]of l.controls.entries()){
    const omit=structuredClone(l);
    if(c.kind==='latch'){omit.controls[i].sensor.precision.minEnergy=1e6;omit.controls[i].sensor.precision.minBandEnergy=1e6;}
    else omit.actions=omit.actions.filter(a=>a.kind!=='control'||a.id!==c.id);
    if(replay(omit).result.bundle.count===l.targets.length)problems.push('unneeded control '+c.id);
   }
   if(problems.length)failed++;
   console.log(l.displayNumber,l.name,problems.length?problems.join(' | '):'OK');
  }catch(e){failed++;console.log(l.displayNumber,'ERROR',e.stack);}
 }
 console.log('Focus campaign: '+(levels.length-failed)+'/'+levels.length+' verified from the initial state.');
 if(failed)process.exitCode=1;
 return failed;
}
if(process.argv.includes('--check'))check();
else if(process.argv.includes('--inspect')){const number=+(process.argv.at(-1));const l=levels.find(l=>l.displayNumber===number);console.log(JSON.stringify(l,null,2));}
else fs.writeFileSync(new URL('../src/campaign-focus.js','file://'+__filename),'/* Generated from tools/author-focus.cjs; physical reference actions, 037–108. */\n(function(root){\'use strict\';\nconst levels='+JSON.stringify(levels,null,1)+';\nroot.LightFocusCampaign=levels;if(typeof module!==\'undefined\')module.exports=levels;\n})(globalThis);\n');
module.exports={levels,replay,check};
