// Author in portrait board units (540 × 890), then calibrate to the optics engine.
const fs=require('node:fs'), O=require('../src/optics.js'), V=O.V, {add,sub,mul,unit,dist}=O;
const W=(x,y)=>V(925-y,80+x), A=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x), Y=(x,y)=>V(x,y);
const source=(p,q,i)=>({...W(p.x,p.y),a:A(p,q)+Math.PI/2,...(i==null?{}:{bandpass:O.colors[i].nm})});
const mirror=(id,p,q,r,mounted=false,halfLength)=>({...W(q.x,q.y),id,type:'mirror',a:(A(p,q)+A(q,r))/2,placed:true,...(mounted?{mounted}:{}),...(halfLength?{halfLength}:{})});
const prism=(id,p,q,mounted=false)=>({...W(q.x,q.y),id,type:'prism',a:A(p,q)+Math.PI/2,placed:true,...(mounted?{mounted}:{})});
const un=p=>Y(p.y-80,925-p.x), along=(p,q,d)=>add(p,mul(unit(sub(q,p)),d));
const rect=(id,x,y,w,h)=>({id,x:925-y-h,y:80+x,w:h,h:w});
const bar=(id,p,q,th=15)=>{const d=unit(sub(q,p)),n=mul(Y(-d.y,d.x),th/2);return {id,shape:'polygon',points:[add(p,n),add(q,n),sub(q,n),sub(p,n)].map(p=>W(p.x,p.y))};};
const round=(id,x,y,r)=>({id,shape:'circle',...W(x,y),r});
const target=(p,i,refl=0,r=13)=>({...W(p.x,p.y),i,r,minReflections:refl,precision:{coreRadius:r*.8,purity:.77,nominalWindow:14,centroidTolerance:12,minEnergy:1.25,minBandEnergy:.5}});
const placed=(p,a=p.a,x=p.x,y=p.y)=>({x,y,a,placed:true});
const levels=[];
function addLevel(name,src,solution,targets,opt={}){
 const d={revision:'harbor-1',name,source:src,solution,targets,walls:[],requiredTypes:[],limit:60,...opt};
 if(solution.length&&d.starts)d.initialSelection=solution.find(p=>d.starts[p.id])?.id??null;
 levels.push(d);return d;
}
function route(name,points,i,opt={}){
 const p=points.map(a=>Y(...a)), n=p.length-2, fixedSet=new Set(opt.fixed||[]);
 const all=Array.from({length:n},(_,k)=>mirror('m'+(k+1),p[k],p[k+1],p[k+2],fixedSet.has(k)));
 const fixed=all.filter(t=>t.mounted), solved=all.filter(t=>!t.mounted), starts={};
 for(const [k,val] of Object.entries(opt.start||{})){
  const t=all[k];const [da,dx=0,dy=0]=val; starts[t.id]=placed(t,t.a+da,t.x-dy,t.y+dx);
 }
 return addLevel(name,source(p[0],p[1],i),solved,[target(p.at(-1),i,n,opt.r||16)],{
  ...(fixed.length?{fixed}:{}),...(Object.keys(starts).length?{starts}:{}),...opt.extra
 });
}
const hint=(x,y,a=null)=>({...W(x,y),a});
function gate(level,id,p,q,holes,initial,handle,span=44){
 // p → q are along the wall; holes are distances from p, centered on each port.
 const at=d=>along(p,q,d), len=dist(p,q), slots=holes.map(d=>[d-span/2,d+span/2]);
 const ordered=slots.slice().sort((a,b)=>a[0]-b[0]);let start=0;
 for(const [k,[lo,hi]] of ordered.entries()){
  if(lo>start)level.walls.push(bar(id+'-bank-'+k,at(start),at(lo)));
  start=hi;
 }
 if(start<len)level.walls.push(bar(id+'-bank-end',at(start),q));
 (level.controls??=[]).push({id,kind:'gate',initial,answer:1-initial,anchor:W(...handle),
  doors:slots.map(([a,b],j)=>({wall:bar(id+'-door-'+j,at(a),at(b),17),center:W(at((a+b)/2).x,at((a+b)/2).y)}))});
}
const horizontal=(l,id,y,holes,i,h,s)=>gate(l,id,Y(0,y),Y(540,y),holes,i,h,s);
const vertical=(l,id,x,holes,i,h,s)=>gate(l,id,Y(x,0),Y(x,890),holes,i,h,s);
function rail(l,id,stops,w,h){
 (l.controls??=[]).push({id,kind:'rail',initial:0,answer:1,
  stops:stops.map(a=>W(...a)),size:{w:h,h:w}});
}
function aperture(l,id,p,q,center,width){
 const a=along(p,q,center-width/2),b=along(p,q,center+width/2);
 l.walls.push(bar(id+'-left',p,a),bar(id+'-right',b,q));
}
let l;
route('Ceiling Dot',[[42,470],[252,470],[252,192]],2,{start:{0:[.18]},r:25,extra:{limit:48}});
route('Turn Right',[[236,97],[236,411],[478,411]],1,{start:{0:[-.22]},r:21,extra:{guides:[hint(236,411,-Math.PI/4)]}});
l=route('Under the Awning',[[500,480],[361,480],[106,204]],0,{start:{0:[.19]},r:19});
aperture(l,'awning',Y(0,352),Y(520,352),243,69);
route('Move into the Mark',[[42,525],[259,525],[259,230]],2,{start:{0:[0,0,-66]},r:20,extra:{guides:[hint(259,525)]}});
l=route('Pickup at the Port',[[52,590],[317,590],[317,266]],1,{r:18});
aperture(l,'high-window',Y(0,454),Y(540,454),317,63);
l=route('Look Back from the Receiver',[[58,613],[256,613],[453,267]],0,{r:19});
{const a=Y(256,613),b=Y(453,267),d=unit(sub(b,a)),n=mul(Y(-d.y,d.x),44),start=along(a,b,126),end=along(a,b,333);
 for(const k of [-1,1])l.walls.push(bar('tunnel-'+k,add(start,mul(n,k)),add(end,mul(n,k))));}
route('Mounted Helper',[[46,646],[169,646],[169,252],[454,252]],2,{start:{0:[.18]},fixed:[1]});
l=route('Behind the Folding Wall',[[411,825],[411,429],[141,429],[140,187]],4,{fixed:[1]});l.walls.push(bar('folding-screen',Y(231,200),Y(231,375)));
l=route('Two Relay Pins',[[49,558],[212,558],[386,660],[386,796]],2,{fixed:[1]});
l.fixed.push(mirror('decoy',Y(212,558),Y(380,373),Y(468,350),true));
l.walls.push(rect('decoy-stop',484,302,14,84),rect('nook-divider',317,493,198,15));
l=route('Two-Step Stair',[[54,658],[203,658],[203,293],[475,293]],1,{start:{0:[.18],1:[-.2]},extra:{guides:[hint(203,658),hint(203,293)]}});
l.walls.push(rect('stair-low',275,468,215,19),rect('stair-high',284,350,153,17));
l=route('Way Back Home',[[54,665],[410,665],[410,296],[83,296]],0,{extra:{guides:[hint(410,665)]}});
l.walls.push(rect('central-divider',0,474,335,18));
l=route('Offset Platforms',[[143,826],[143,562],[377,369],[377,139]],2);
aperture(l,'lower-platform',Y(0,703),Y(540,703),143,67);
aperture(l,'upper-platform',Y(0,253),Y(540,253),377,65);
l=route('Who Shut the Window?',[[54,552],[479,552]],2,{r:21});
vertical(l,'switch-a',276,[345,552],0,[259,449],52);
l=route('The Other Room',[[53,595],[150,595],[473,240]],1);
vertical(l,'switch-a',288,[443.3,647],1,[286,537],60);l.walls.push(rect('dead-end',355,607,18,85));
l=route('Handle on the Far Side',[[92,790],[92,610],[413,610],[413,338]],0,{fixed:[0]});
vertical(l,'switch-a',262,[610,777],1,[168,728],61);
l=route('Near a Dead End',[[50,631],[128,631],[401,573],[439,316]],2,{fixed:[1]});
vertical(l,'switch-a',273,[336,600.2],0,[260,466],63);l.walls.push(rect('blind-alley',318,293,18,91));
l=route('Two Shutter Layers',[[136,824],[136,492],[413,492],[413,119]],1,{fixed:[0,1]});
horizontal(l,'switch-a',674,[136,394],1,[277,716],63);
horizontal(l,'switch-b',318,[123,413],0,[282,283],63);
l=route('Hourglass',[[48,647],[162,647],[398,546],[429,254]],4,{fixed:[1]});
vertical(l,'switch-a',274,[357,599.1],0,[250,481],56);l.walls.push(round('hourglass-pillar',350,357,34));
l=route('Push the Screen',[[55,544],[476,544]],2,{r:20});rail(l,'rail-a',[[271,544],[271,368]],28,83);
l=route('Clear the Elbow',[[48,624],[244,624],[439,252]],1,{start:{0:[.17]}});
rail(l,'rail-a',[[354,414],[155,414]],84,23);
l=route('Parking Bay',[[49,680],[165,680],[319,590],[319,272],[459,272]],0,{start:{0:[-.15]},fixed:[1,2]});
rail(l,'rail-a',[[260,624],[260,390]],18,42);l.walls.push(rect('bay-rim',206,327,18,104),rect('long-divider',367,383,17,305));
l=route('Two Stops at One Window',[[55,347],[479,347]],1,{r:19});
vertical(l,'switch-a',216,[347,603],1,[195,474],55);
rail(l,'rail-a',[[342,347],[342,603]],33,84);
l=route('Cross the Levels',[[47,644],[382,644],[382,263]],0,{fixed:[0]});
vertical(l,'switch-a',205,[349,644],0,[182,489],53);
rail(l,'rail-a',[[382,440],[254,490]],81,25);
l=route('Park Behind the Pier',[[248,822],[248,690],[401,426],[402,212]],2,{fixed:[1],start:{0:[.12]}});
horizontal(l,'switch-a',533,[127,339],0,[248,566],64);
rail(l,'rail-a',[[315,575],[128,625]],60,24);l.walls.push(round('park-pier',270,367,33));
function prismRoom(name,raw,colors,opt={}){
 const path=raw.map(a=>Y(...a)), at=path.at(-1), before=path.at(-2);
 const p=prism('p',before,at,!!opt.mountedPrism),src=source(path[0],path[1],null);
 const f=path.slice(1,-1).map((q,k)=>mirror('feed'+k,path[k],q,path[k+2],opt.fixedFeed!==false));
 const optics=[...f,p], beam=i=>{
  const ray=O.trace(src,optics,O.colors[i].nm), seg=ray.segments.at(-1);
  if(!ray.path.includes('prism')||seg.medium)throw new Error(name+' does not disperse '+i);
  return [un(seg.a),un(seg.b)];
 };
 const pick=(i,value,axis='y')=>{const [a,b]=beam(i);if(axis==='d')return along(a,b,value);
  const u=(value-a[axis])/(b[axis]-a[axis]);if(u<0||u>1)throw new Error(name+' target beyond board '+i+' '+u);return add(a,mul(sub(b,a),u));
 };
 const fxd=f.filter(t=>t.mounted),sol=f.filter(t=>!t.mounted),starts={};
 if(p.mounted)fxd.push(p);else sol.push(p);
 if(opt.slide){const from=along(at,before,opt.slide);starts.p=placed(p,p.a,...Object.values(W(from.x,from.y)));}
 if(opt.offset)starts.p=placed(p,p.a+opt.offset);
 if(opt.feedStart){const m=sol[0];starts[m.id]=placed(m,m.a+opt.feedStart);}
 const targets=colors.map(([i,n,axis,size])=>{const r=target(pick(i,n,axis),i,0,size||opt.r||12);
  r.precision={...r.precision,coreRadius:r.r*.72,purity:.55,minEnergy:1.2,minBandEnergy:.42};return r;});
 let branch,branchPoint,branchTarget;
 if(opt.branch){
  const [i,y,end]=opt.branch,[a]=beam(i);branchPoint=pick(i,y);
  branchTarget=Y(...end);branch=mirror('edge',a,branchPoint,branchTarget,false,19);sol.push(branch);
  const t=target(branchTarget,i,1,14);t.precision.purity=.55;targets.push(t);
 }
 const d=addLevel(name,src,sol,targets,{
  limit:opt.limit||80,...(fxd.length?{fixed:fxd}:{}),...(Object.keys(starts).length?{starts}:{}),...(opt.guides?{guides:opt.guides}:{}),
 });
 return {l:d,p,f,beam,pick,branchPoint,branchTarget};
}
prismRoom('Edge of the Rainbow',[[47,574],[203,574]],[[0,484,'x']],{offset:.045,r:19});
prismRoom('Two Ends of the Fan',[[65,825],[257,636]],[[0,230],[4,230]],{offset:-.073});
let s=prismRoom('Three Marks at the Window',[[95,159],[95,740],[266,575]],[[0,154],[2,194,undefined,10],[4,173]],{guides:[hint(266,575)]});
s.l.walls.push(rect('ceiling-feed-colonnade',11,315,14,184));
s=prismRoom('Near the Screen',[[48,860],[258,648]],[[0,352],[4,352]],{slide:118,guides:[hint(175,732),hint(258,648)],r:10});
s=prismRoom('Wide Wall',[[58,850],[232,679]],[[0,158],[3,158]],{slide:-132});
s.l.walls.push(round('wide-wall-pier',373,323,52));
prismRoom('Two Balconies',[[63,826],[258,638]],[[0,147],[2,266],[4,147]],{r:10});
s=prismRoom('Kitchen Beyond the Hall',[[48,711],[426,711],[426,536]],[[0,54,'x'],[2,54,'x']],{fixedFeed:false,mountedPrism:true,r:11});
aperture(s.l,'kitchen-pass',Y(0,605),Y(540,605),426,80);
s=prismRoom('Shutter at the Shaft',[[55,741],[174,741],[308,580]],[[0,177],[4,177]],{fixedFeed:false,feedStart:.14});
horizontal(s.l,'switch-a',662,[240,419],1,[395,708],64);
s=prismRoom('Rail Before the Stage',[[55,766],[183,766],[316,583]],[[0,128],[2,165,undefined,11],[4,143]],{fixedFeed:false});
rail(s.l,'rail-a',[[265,654],[418,654]],74,24);
s.l.walls.push(rect('stage-bend',352,716,176,18));
s=prismRoom('Send Red Upstairs',[[54,826],[257,626]],[[4,180]],{mountedPrism:true,branch:[0,235,[437,233]]});
s=prismRoom('Shadow on the Rail',[[57,820],[269,620]],[[2,171]],{mountedPrism:true,branch:[4,255,[88,249]]});
rail(s.l,'rail-a',[[180,252],[180,402]],29,77);
const slotY=s.branchPoint.y+(s.branchTarget.y-s.branchPoint.y)*((135-s.branchPoint.x)/(s.branchTarget.x-s.branchPoint.x));
aperture(s.l,'side-port',Y(135,65),Y(135,514),slotY-65,56);
s=prismRoom('Two-Story Projection House',[[391,843],[391,647]],[[0,60,'x'],[2,60,'x']],{branch:[4,498,[346,349]],r:10,limit:100});
const exitX=s.branchPoint.x+(s.branchTarget.x-s.branchPoint.x)*((407-s.branchPoint.y)/(s.branchTarget.y-s.branchPoint.y));
gate(s.l,'switch-a',Y(247,407),Y(540,407),[exitX-247,181],1,[391,375],54);
s.l.walls.push(rect('blind-booth',401,335,79,15));

const R=require('../src/room-controls.js');
function evaluate(l,tools=l.solution,states=(l.controls||[]).map(c=>c.answer)){
 const walls=R.walls(l,states);
 return O.spectralBundle(O.sourcesFor(l),[...(l.fixed||[]),...tools],l.targets,walls,l.requiredTypes);
}
if(process.argv.includes('--check')){
 for(const [i,l] of levels.entries()){
  const k=l.controls||[], fixed=l.fixed||[], start=l.solution.filter(t=>l.starts?.[t.id]).map(t=>({...t,...l.starts[t.id]}));
  const answer=k.map(c=>c.answer), base=k.map(c=>c.initial), solved=evaluate(l);
  const walls=R.walls(l,answer);
  const inBoard=p=>p.x>=O.B.x&&p.x<=O.B.x+O.B.w&&p.y>=O.B.y&&p.y<=O.B.y+O.B.h;
  const failures=[];
  if(solved.count!==l.targets.length)failures.push('solution='+solved.hits+' '+JSON.stringify(solved.receivers.map(({purity,bandEnergy,coreEnergy,centroidError})=>[purity,bandEnergy,coreEnergy,centroidError].map(x=>x?.toFixed(2)))));
  if(evaluate(l,start,base).count===l.targets.length)failures.push('already solved');
  for(const t of [...l.solution,...fixed,...start])if(!O.geom(t).every(inBoard)||!O.toolFits(t,walls))failures.push('geometry '+t.id+'@'+JSON.stringify(un(t))+' '+walls.filter(w=>!O.toolFits(t,[w])).map(w=>w.id));
  for(const t of l.solution)if(evaluate(l,l.solution.filter(x=>x!==t)).count===l.targets.length)failures.push('unneeded tool '+t.id);
  for(let j=0;j<k.length;j++){const wrong=answer.slice();wrong[j]=base[j];if(evaluate(l,l.solution,wrong).count===l.targets.length)failures.push('unneeded control '+k[j].id);}
  if(l.targets.some(t=>!inBoard(t)||walls.some(w=>O.inWall(t,w,t.r+3))))failures.push('receiver clearance');
  console.log(i+1,l.name,failures.join(' | ')||'OK');if(failures.length)process.exitCode=1;
 }
}else{
 fs.writeFileSync(new URL('../src/harbor-levels.js','file://'+__filename),'/* Generated by tools/author-harbor.cjs. */\n(function(root){\'use strict\';\nconst levels=[\n'+levels.map(l=>' '+JSON.stringify(l)).join(',\n')+'\n];\nroot.LightHarborLevels=levels;if(typeof module!==\'undefined\')module.exports=levels;\n})(globalThis);\n');
}
