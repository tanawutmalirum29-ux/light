const test=require('node:test');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const O=require('../src/optics.js');
const L=require('../src/levels.js');
const C=require('../src/choreography.js');

const required=l=>l.requiredTypes||l.solution.map(p=>p.type);
const inBoard=p=>p.x>=O.B.x&&p.x<=O.B.x+O.B.w&&p.y>=O.B.y&&p.y<=O.B.y+O.B.h;

test('the 216 new campaign scenes append to 216 stable legacy identities',()=>{
 assert.equal(L.length,432);
 assert.equal(globalThis.LightCampaignLength,216);
 assert.equal(new Set(L.slice(0,216).map(l=>l.name)).size,216);
 assert.deepEqual(Array.from(globalThis.LightCampaignOrder),Array.from({length:216},(_,i)=>216+i));
 assert.equal(globalThis.LightLevelOrder.length,232);
 const types=new Set(L.slice(2).flatMap(l=>l.solution.map(p=>p.type)));
 for(const type of ['prism','mirror','concaveMirror','convexMirror','convexLens'])assert.ok(types.has(type));
 for(const l of L.slice(2,6)){
  // Receiver centers may move inward along their calibrated beams to leave room
  // for the larger portrait housing/glow. Still require broad two-axis coverage.
  assert.ok((Math.max(...l.targets.map(t=>t.x))-Math.min(...l.targets.map(t=>t.x)))/O.B.w>=.65,l.name+' spans at least 65% of the long board axis');
  assert.ok((Math.max(...l.targets.map(t=>t.y))-Math.min(...l.targets.map(t=>t.y)))/O.B.h>=.65,l.name+' spans at least 65% of the short board axis');
  assert.ok(l.spacing>150,l.name+' separates receiver stations');
  assert.ok(l.walls.some(w=>w.shape==='circle'));
  assert.ok(l.walls.some(w=>w.shape==='polygon'));
 }
});

test('all original scene lessons remain paired with their restored legacy geometry',()=>{
 const lessons=Object.fromEntries(Array.from({length:216},(_,id)=>[id,globalThis.LightLevelLessons[id]]));
 // The original 216-stage release, before Harbor replaced its first 36 menu
 // entries (commit 65134d4). Old saves must retain their original instructions.
 const hash=crypto.createHash('sha256').update(JSON.stringify(lessons)).digest('hex');
 assert.equal(hash,'935b10d7e5d72dd28bbc839b45abf583d6e09a79338a31d48741234101574b95');
 assert.equal(globalThis.LightLevelLessons[20].introduces,'prism');
 assert.equal(globalThis.LightLevelLessons[20].focus,'Turn the mounted-fed prism toward red and violet');
});

for(let i=2;i<L.length;i++){
 const l=L[i], total=l.targets.length;
 if(l.revision)continue; // redesigned rooms are covered by harbor.test.cjs
 const bundle=(tools,sources=O.sourcesFor(l))=>O.spectralBundle(sources,[...(l.fixed||[]),...tools],l.targets,l.walls,required(l));
 test(l.name+' collects every required spectral band and needs every tool',()=>{
  const solved=bundle(l.solution);
  assert.equal(solved.count,total);
  for(const [index,target] of l.targets.entries()){
   const band=target.i,q=solved.receivers[index];
   if(target.mode==='broadband'){
    assert.ok(q.whiteCore.filter(p=>p>=q.thresholds.minBandEnergy).length>=(target.minBands??4));
   }else if(target.mode==='mixed'){
    assert.ok(q.mixedCore.every((p,k)=>p>=target.components[k].minEnergy));
   }else{
    assert.equal(q.dominant,band);
    assert.ok(q.guided[band]>=1);
    assert.ok(q.purity>.5);
   }
   assert.ok(q.maxNm>q.minNm,'finite spectral bandwidth reaches each receiver');
  }
  for(const p of l.solution){
   assert.ok(O.geom(p).every(inBoard),'full '+p.id+' geometry inside board');
   assert.ok(O.toolFits(p,l.walls),'tool does not cross obstacle');
   assert.ok(bundle(l.solution.filter(q=>q.id!==p.id)).count<total,'removing '+p.id+' loses a receiver');
  }
  assert.equal(bundle([]).count,['Gather or Spread','Filter Versus Prism'].includes(l.name)?1:0,'only the mounted comparison may light a receiver before pickup');
  if(l.extraSources)for(const source of O.sourcesFor(l))assert.ok(bundle(l.solution,[source]).count<total,'both emitters are needed');
  for(const t of l.targets)assert.ok(!l.walls.some(w=>O.inWall(t,w,t.r+2)));
 });
 test(l.name+' bot follows a continuous collision-free route and finishes within time',()=>{
  const duration=C.durationFor(i);
  assert.ok(duration<l.limit-3);
  let previous=C.sample(0,i);
  for(let time=.005;time<=duration;time+=.005){
   const pose=C.sample(time,i);
   assert.ok(O.dist(pose.cursor,previous.cursor)<5,'cursor teleports at '+time);
   for(const p of pose.tools)if(p.placed){
    assert.ok(O.toolFits(p,l.walls),p.id+' touches obstacle at '+time);
    assert.ok(O.geom(p).every(inBoard),p.id+' exits board at '+time);
   }
   previous=pose;
  }
  const final=C.sample(duration,i);
  assert.ok(final.done);
  for(let j=0;j<l.solution.length;j++)for(const k of ['x','y','a'])assert.ok(Math.abs(final.tools[j][k]-l.solution[j][k])<1e-9);
  assert.equal(bundle(final.tools).count,total);
 });
}

test('First Reflection is a forgiving first step without accepting the wrong optical path',()=>{
 const l=L[14],p=l.solution[0];
 const solve=(tools,fixed=l.fixed)=>O.spectralBundle(l.source,[...fixed,...tools],l.targets,l.walls,l.requiredTypes);
 assert.equal(l.solution.length,1);
 assert.deepEqual(l.targets.map(t=>t.i),[0,4]);
 for(const [dx,dy,deg] of [[0,0,0],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){
  assert.equal(solve([{...p,x:p.x+dx,y:p.y+dy,a:p.a+deg*Math.PI/180}]).count,2);
 }
 assert.equal(solve([{...p,a:p.a+5*Math.PI/180}]).count,0);
 assert.equal(solve([],l.fixed).count,0);
 assert.equal(solve([p],[]).count,0);
 assert.ok(l.targets.every(t=>!l.walls.some(w=>O.inWall(t,w,t.r+2))));
});

test('Light Bend requires moving white light around the physical stop before splitting it',()=>{
 const l=L[15],f=l.solution[0],solve=(tools, fixed=l.fixed)=>O.spectralBundle(l.source,[...tools,...fixed],l.targets,l.walls,l.requiredTypes);
 assert.equal(O.trace(l.source,l.fixed,650,0,l.walls).blockedBy,'straight-path-stop');
 assert.equal(solve([]).count,0);assert.equal(solve([f],[]).count,0);
 for(const deg of [-.1,0,.1])assert.equal(solve([{...f,a:f.a+deg*Math.PI/180}]).count,2);
 for(const deg of [-1,1])assert.equal(solve([{...f,a:f.a+deg*Math.PI/180}]).count,0);
 assert.deepEqual(O.trace(l.source,[f,...l.fixed],650,0,l.walls).path.slice(0,2),['mirror','prism']);
});
test('Side Corridor tuning accepts small final-mirror offsets without accepting a wrong route',()=>{
 const l=L[6],solve=deg=>O.spectralBundle(l.source,l.solution.map((p,i)=>i===2?{...p,a:p.a+deg*Math.PI/180}:p),l.targets,l.walls,l.requiredTypes);
 for(const deg of [-.15,0,.15])assert.equal(solve(deg).count,3);
 for(const deg of [-.5,.5])assert.ok(solve(deg).count<3);
});

test('Green Focus concentrates three parallel beams and rejects an ordinary flat reflection',()=>{
 const l=L[23],p=l.solution[0],sources=O.sourcesFor(l),band=l.targets[0].i;
 const solve=(mirror=p,emitters=sources,types=l.requiredTypes)=>O.spectralBundle(emitters,[mirror],l.targets,l.walls,types);
 assert.equal(sources.length,3);
 assert.equal(solve({...p,...l.starts.m}).count,0);
 for(const deg of [-1,0,1])assert.equal(solve({...p,a:p.a+deg*Math.PI/180}).count,1);
 for(const deg of [-6,6])assert.equal(solve({...p,a:p.a+deg*Math.PI/180}).count,0);
 for(const source of sources)assert.equal(solve(p,sources.filter(e=>e!==source)).count,0);
 const flat=solve({...p,type:'mirror'},sources,[]);
 assert.equal(flat.count,0);assert.ok(flat.receivers[0].guided[band]<l.targets[0].precision.minEnergy);
 const reverse=solve(p,[...sources].reverse());assert.equal(reverse.count,1);
 assert.equal(reverse.receivers[0].nominalDistance,solve().receivers[0].nominalDistance);
});

test('Amber Confluence needs placing one curved mirror to capture two skew rays at a shared focus',()=>{
 const l=L[24],p=l.solution[0],emitters=O.sourcesFor(l);
 const solve=(mirror=p,sources=emitters,types=l.requiredTypes)=>O.spectralBundle(sources,[mirror],l.targets,l.walls,types);
 assert.notEqual(emitters[0].a,emitters[1].a);assert.equal(l.starts,undefined);
 for(const deg of [-.75,0,.75])assert.equal(solve({...p,a:p.a+deg*Math.PI/180}).count,1);
 for(const deg of [-5,5])assert.equal(solve({...p,a:p.a+deg*Math.PI/180}).count,0);
 for(const dy of [-1,1])assert.equal(solve({...p,y:p.y+dy}).count,1);
 assert.equal(solve({...p,y:p.y+60}).count,0);
 for(const e of emitters)assert.equal(solve(p,[e]).count,0);
 assert.equal(solve({...p,type:'mirror'},emitters,[]).count,0);
});

test('Blue Scatter needs a convex surface to separate parallel same-color inputs',()=>{
 const l=L[25],p=l.solution[0],sources=O.sourcesFor(l),targets=l.targets;
 const solve=(mirror=p,emitters=sources,required=l.requiredTypes)=>O.spectralBundle(emitters,[mirror],targets,l.walls,required);
 assert.equal(sources[0].a,sources[1].a);
 assert.ok(O.dist(...targets)>5*O.dist(...sources));
 for(const angle of [-1,0,1])assert.equal(solve({...p,a:p.a+angle*Math.PI/180}).count,2);
 for(const angle of [-4,4])assert.equal(solve({...p,a:p.a+angle*Math.PI/180}).count,0);
 assert.equal(solve({...p,...l.starts.v}).count,0);
 for(const source of sources)assert.equal(solve(p,[source]).count,1);
 for(const type of ['mirror','concaveMirror'])assert.equal(solve({...p,type},sources,[]).count,0);
});

test('Chromatic Fork sends two differently colored inputs off the same convex mirror',()=>{
 const l=L[26],p=l.solution[0],sources=O.sourcesFor(l);
 const solve=(m=p,emitters=sources,types=l.requiredTypes)=>O.spectralBundle(emitters,[m],l.targets,l.walls,types);
 assert.notEqual(sources[0].a,sources[1].a);
 assert.deepEqual(sources.map(s=>s.bandpass),[590,470]);assert.equal(l.starts,undefined);
 for(const angle of [-1,0,1])assert.equal(solve({...p,a:p.a+angle*Math.PI/180}).count,2);
 for(const angle of [-5,5])assert.equal(solve({...p,a:p.a+angle*Math.PI/180}).count,0);
 for(const source of sources)assert.equal(solve(p,[source]).count,1);
 assert.equal(solve(p,[{...sources[0],bandpass:470},{...sources[1],bandpass:590}]).count,0);
 for(const type of ['mirror','concaveMirror'])assert.equal(solve({...p,type},sources,[]).count,0);
});

test('Lens Window focuses transmitted beams without crediting unprocessed light or a diverging lens',()=>{
 const l=L[27],p=l.solution[0],sources=O.sourcesFor(l),t=l.targets[0];
 const solve=(tools,input=sources,types=l.requiredTypes)=>O.spectralBundle(input,tools,l.targets,l.walls,types);
 assert.equal(t.minReflections,0);
 const direct=solve([]);assert.ok(direct.receivers[0].energy>0);assert.equal(direct.count,0);
 assert.equal(solve([{...p,...l.starts.l}]).count,0);
 for(const dy of [-5,0,5])assert.equal(solve([{...p,y:p.y+dy}]).count,1);
 for(const e of sources)assert.equal(solve([p],sources.filter(x=>x!==e)).count,0);
 assert.equal(solve([{...p,type:'concaveLens'}],sources,[]).count,0);
 assert.equal(O.spectralBundle(sources,[p],[{...t,minReflections:1}],l.walls,l.requiredTypes).count,0);
});

test('Golden Aperture focuses two otherwise blocked beams through a physical slot',()=>{
 const l=L[28],p=l.solution[0],sources=O.sourcesFor(l);
 const solve=(tool=p,emitters=sources,types=l.requiredTypes)=>O.spectralBundle(emitters,[tool],l.targets,l.walls,types);
 assert.equal(l.starts,undefined);
 assert.deepEqual(sources.map(e=>O.trace(e,[],590,0,l.walls).blockedBy),['left-edge','right-edge']);
 for(const dx of [-4,0,4])assert.equal(solve({...p,x:p.x+dx}).count,1);
 for(const dy of [-5,5])assert.equal(solve({...p,y:p.y+dy}).count,1);
 for(const dy of [-35,35])assert.equal(solve({...p,y:p.y+dy}).count,0);
 for(const source of sources)assert.equal(solve(p,[source]).count,0);
 assert.equal(solve({...p,type:'concaveLens'},sources,[]).count,0);
});

test('Azure Divergence spreads transmitted beams around the divider using a concave lens',()=>{
 const l=L[29],p=l.solution[0],sources=O.sourcesFor(l);
 const solve=(tool=p,emitters=sources,types=l.requiredTypes)=>O.spectralBundle(emitters,[tool],l.targets,l.walls,types);
 assert.ok(O.dist(...l.targets)>4*O.dist(...sources));
 assert.deepEqual(sources.map(e=>O.trace(e,[],470,0,l.walls).blockedBy),['diverging-divider','diverging-divider']);
 assert.equal(solve({...p,...l.starts.l}).count,0);
 for(const dy of [-4,0,4])assert.equal(solve({...p,y:p.y+dy}).count,2);
 for(const dy of [-25,25])assert.equal(solve({...p,y:p.y+dy}).count,0);
 for(const source of sources)assert.equal(solve(p,[source]).count,1);
 assert.equal(solve({...p,type:'convexLens'},sources,[]).count,0);
});

test('Split Descent needs independent concave-lens placement to get the two colors around the cap',()=>{
 const l=L[30],p=l.solution[0],inputs=O.sourcesFor(l),solve=(tool=p,s=inputs,req=l.requiredTypes)=>O.spectralBundle(s,[tool],l.targets,l.walls,req);
 assert.equal(l.starts,undefined);assert.deepEqual(inputs.map(e=>e.bandpass),[650,410]);
 assert.deepEqual(inputs.map(e=>O.trace(e,[],e.bandpass,0,l.walls).blockedBy),['straight-cap','straight-cap']);
 for(const dy of [-3,0,3])assert.equal(solve({...p,y:p.y+dy}).count,2);
 for(const dx of [-5,5])assert.equal(solve({...p,x:p.x+dx}).count,2);
 for(const dy of [-28,28])assert.equal(solve({...p,y:p.y+dy}).count,0);
 for(const source of inputs)assert.equal(solve(p,[source]).count,1);
 assert.equal(solve({...p,type:'convexLens'},inputs,[]).count,0);
});

test('Twin Turn needs the mirror to change heading before the concave lens widens the two-color fan',()=>{
 const l=L[31],mirror=l.solution[0],lens=l.solution[1],sources=O.sourcesFor(l);
 const solve=(optics,input=sources)=>O.spectralBundle(input,optics,l.targets,l.walls,l.requiredTypes);
 for(const e of sources)assert.deepEqual(O.trace(e,l.solution,e.bandpass,0,l.walls).path.slice(0,3),['mirror','concaveLens','concaveLens']);
 assert.equal(solve([mirror]).count,0);assert.equal(solve([lens]).count,0);
 for(const d of [-.5,0,.5])assert.equal(solve([{...mirror,a:mirror.a+d*Math.PI/180},lens]).count,2);
 for(const dy of [-30,30])assert.equal(solve([mirror,{...lens,y:lens.y+dy}]).count,0);
 assert.equal(solve([mirror,{...lens,type:'convexLens'}]).count,0);
 for(const e of sources)assert.equal(solve(l.solution,[e]).count,1);
});

test('Crossover Slit crosses colors at a shared aperture before widening onto opposite exits',()=>{
 const l=L[32], [positive,negative]=l.solution, sources=O.sourcesFor(l);
 // Deliberately omit type gates here: geometry alone should require both lenses.
 const solve=(optics,input=sources)=>O.spectralBundle(input,optics,l.targets,l.walls);
 const crossY=(ray,x)=>{
  const s=ray.segments.find(({a,b})=>a.x>x&&b.x<x);
  assert.ok(s);
  return s.a.y+(s.b.y-s.a.y)*(x-s.a.x)/(s.b.x-s.a.x);
 };
 for(const [i,source] of sources.entries()){
  const ray=O.trace(source,l.solution,source.bandpass,0,l.walls);
  assert.deepEqual(ray.path,['convexLens','convexLens','concaveLens','concaveLens']);
  for(const x of [562,577])assert.ok(Math.abs(crossY(ray,x)-350)<18);
  assert.equal(Math.sign(crossY(ray,310)-350),i===0?-1:1);
  assert.equal(solve(l.solution,[source]).count,1);
  assert.match(O.trace(source,[negative],source.bandpass,0,l.walls).blockedBy,/^slit-/);
 }
 assert.equal(solve([positive]).count,0);
 assert.equal(solve([negative]).count,0);
 assert.equal(solve([{...positive,type:'concaveLens'},{...negative,type:'convexLens'}]).count,0);
 for(const p of l.solution)for(const delta of [-2,2])for(const axis of ['x','y','a']){
  const moved=l.solution.map(q=>q===p?{...p,[axis]:p[axis]+delta*(axis==='a'?Math.PI/180:1)}:q);
  assert.equal(solve(moved).count,2);
 }
});

test('Folded Focus blends two amber feeds only after two distinct reflections',()=>{
 const l=L[33], [flat,curve]=l.solution, sources=O.sourcesFor(l);
 const solve=(optics,input=sources,targets=l.targets)=>O.spectralBundle(input,optics,targets,l.walls);
 for(const source of sources){
  assert.deepEqual(O.trace(source,l.solution,590,0,l.walls).path,['mirror','concaveMirror']);
  assert.equal(O.trace(source,[],590,0,l.walls).blockedBy,'straight-stop');
  const alone=solve(l.solution,[source]);
  assert.ok(alone.receivers[0].contact);
  assert.equal(alone.count,0);
 }
 const open=l.targets.map(t=>({...t,minReflections:0}));
 for(const p of [[flat],[curve],[flat,{...curve,type:'mirror'}]])assert.equal(solve(p,sources,open).count,0);
 for(const p of l.solution){
  for(const delta of [-1,1])for(const axis of ['x','y','a']){
   const moved=l.solution.map(q=>q===p?{...p,[axis]:p[axis]+delta*(axis==='a'?Math.PI/180:1)}:q);
   assert.equal(solve(moved).count,1);
  }
  assert.equal(solve(l.solution.map(q=>q===p?{...p,a:p.a+8*Math.PI/180}:q)).count,0);
 }
});

test('Forked Relay has two independently steerable branches downstream of a shared convex mirror',()=>{
 const l=L[34], [spread,red,green]=l.solution, sources=O.sourcesFor(l);
 const solve=(optics,targets=l.targets)=>O.spectralBundle(sources,optics,targets,l.walls);
 const nominal=solve(l.solution);
 assert.deepEqual(nominal.hits,[true,true]);
 for(const [i,e] of sources.entries()){
  const ray=O.trace(e,l.solution,e.bandpass,0,l.walls);
  assert.deepEqual(ray.path,['convexMirror','mirror']);
  assert.match(ray.segments[1].endSurface,i===0?/^optic:r:/u:/^optic:g:/u);
  assert.equal(O.trace(e,[],e.bandpass,0,l.walls).blockedBy,'spill-stop');
 }
 const targets=l.targets.map(t=>({...t,minReflections:0}));
 assert.deepEqual(solve([red,green],targets).hits,[false,false]);
 assert.deepEqual(solve([spread,red],targets).hits,[true,false]);
 assert.deepEqual(solve([spread,green],targets).hits,[false,true]);
 assert.equal(solve([{...spread,type:'mirror'},red,green],targets).count,0);
 for(const p of l.solution)for(const n of [-.5,.5])
  assert.equal(solve(l.solution.map(q=>q===p?{...p,a:p.a+n*Math.PI/180}:q)).count,2);
});

test('Spectrum Branches separates white light before steering each endpoint independently',()=>{
 const l=L[35], [prism,violet,red]=l.solution;
 const solve=(tools,targets=l.targets)=>O.spectralBundle(l.source,[...l.fixed,...tools],targets,l.walls);
 for(const [nm,id] of [[650,'r'],[410,'v']]){
  const ray=O.trace(l.source,[...l.fixed,...l.solution],nm,0,l.walls);
  assert.deepEqual(ray.path.slice(0,4),['mirror','prism','prism','mirror']);
  assert.match(ray.segments[3].endSurface,new RegExp('^optic:'+id+':'));
 }
 const open=l.targets.map(t=>({...t,minReflections:0}));
 assert.deepEqual(solve([prism,red],open).hits,[true,false]);
 assert.deepEqual(solve([prism,violet],open).hits,[false,true]);
 assert.equal(solve([violet,red],open).count,0);
 for(const p of l.solution)for(const d of [-.5,.5]){
  const moved=l.solution.map(q=>p===q?{...p,a:p.a+d*Math.PI/180}:q);
  assert.equal(solve(moved).count,2);
 }
});


test('legacy lesson metadata and archive order remain available after the append-only redesign',()=>{
 const order=globalThis.LightLegacyLevelOrder,lesson=globalThis.LightLevelLessons;
 assert.deepEqual([...order].sort((a,b)=>a-b),L.slice(0,216).map((_,i)=>i));
 const chapters=new Set();
 for(const id of order){
  assert.ok(lesson[id].chapter&&lesson[id].focus);
  chapters.add(lesson[id].chapter);
 }
 assert.equal(chapters.size,11);
 assert.equal(new Set(order.slice(0,200).map(id=>lesson[id].chapter)).size,9);
 assert.equal(L[order[199]].name,'The Spectrum Lab');
 assert.equal(order.at(-1),5,'Perimeter still ends the archive, outside the campaign');
});

test('the new curriculum introduces each optical family in a prepared lesson before tray pickup',()=>{
 const order=globalThis.LightCampaignOrder,normalize=type=>O.isDichroic(type)?'dichroic':type;
 const expected=[['mirror',1,5],['prism',25,27],['concaveMirror',37,38],['convexLens',46,47],
  ['convexMirror',73,74],['concaveLens',82,83],['beamSplitter',109,110],['dichroic',145,146]];
 const first=new Map();
 for(const [i,id] of order.entries())for(const tool of [...(L[id].fixed||[]),...L[id].solution]){
  const type=normalize(tool.type);if(!first.has(type))first.set(type,i+1);
 }
 assert.deepEqual([...first],expected.map(([type,number])=>[type,number]));
 for(const [type,intro,pickup] of expected){
  const lesson=L[order[intro-1]],practice=L[order[pickup-1]];
  assert.equal(lesson.solution.length,1);
  assert.ok(lesson.starts?.[lesson.solution[0].id]?.placed,type+' arrives on the board');
  assert.deepEqual(practice.solution.map(p=>normalize(p.type)),[type]);
  assert.ok(!practice.starts?.[practice.solution[0].id]?.placed,type+' later requires a tray pickup');
 }
});

test('Top Drop keeps the old hardware and saves while only asking beginners to add a lens',()=>{
 const l=L[7], optics=l.solution, seed=optics.filter(p=>l.starts[p.id]?.placed), lens=optics.find(p=>p.type==='convexLens');
 assert.deepEqual(seed.map(p=>p.id),['tool1','tool2','tool4']);
 const solve=(p)=>O.spectralBundle(l.source,p,l.targets,l.walls);
 assert.ok(solve(seed).count<3);
 for(const d of [-1,0,1])assert.equal(solve([...seed,{...lens,a:lens.a+d*Math.PI/180}]).count,3);
 assert.ok(C.durationFor(7)<C.durationFor(7,true));
 assert.ok(C.sample(0,7,true).tools.every(p=>!p.placed));
 assert.equal(C.sample(0,7).tools.filter(p=>p.placed).length,3);
});

test('concave roadmap 41–64 has the exact inventory and each curved surface is necessary',()=>{
 const order=globalThis.LightLegacyLevelOrder,chapter=order.slice(40,64).map(id=>L[id]);
 const expected=[
  [0,0,1,''],[0,0,1,'mirror'],[0,0,1,''],[0,0,1,'prism'],
  [0,0,1,''],[0,0,1,''],[0,0,1,''],[0,0,1,''],
  [1,0,1,''],[1,0,1,''],[0,1,1,''],[0,1,1,''],
  [1,1,1,''],[1,1,1,''],[1,1,1,''],[0,0,2,''],
  [2,0,1,''],[2,1,1,''],[1,1,2,''],[2,1,1,''],
  [2,0,1,''],[1,1,2,''],[2,1,1,''],[2,1,2,'']
 ];
 const kinds=['mirror','prism','concaveMirror'];
 assert.deepEqual(chapter.map(l=>[...kinds.map(k=>l.solution.filter(p=>p.type===k).length),(l.fixed||[]).map(p=>p.type).join(',')]),expected);
 assert.equal(L[order[64]].name,'Parallel Fan');
 for(const [i,l] of chapter.entries()){
  const ss=O.sourcesFor(l),all=[...(l.fixed||[]),...l.solution],open=l.targets.map(t=>({...t,minReflections:0}));
  const solve=(z=l.solution)=>O.spectralBundle(ss,[...(l.fixed||[]),...z],l.targets,l.walls,required(l));
  const natural=z=>O.spectralBundle(ss,z,open,l.walls).count;
  const r=solve();
  assert.equal(r.count,l.targets.length);
  for(const q of r.receivers)assert.ok(q.nominalDistance!==null&&q.nominalDistance<1e-6,l.name+' has precise nominal rays');
  for(const p of all){
   assert.ok(natural(all.filter(q=>q!==p))<l.targets.length,l.name+' physically needs '+p.id);
   if(p.type==='concaveMirror'){
    const flat=all.map(q=>q===p?{...p,type:'mirror'}:q);
    assert.ok(natural(flat)<l.targets.length,l.name+' requires actual curvature in '+p.id);
   }
  }
  if(order[i+40]>=69)for(const p of l.solution)for(const step of [-.05,.05]){
   assert.equal(solve(l.solution.map(q=>q===p?{...p,a:p.a+step*Math.PI/180}:q)).count,l.targets.length,
    l.name+' accepts a fine adjustment on '+p.id);
  }
 }
});

test('concave exercises cover position, focal distance, divergence and separate curved paths',()=>{
 const q=n=>L[globalThis.LightLegacyLevelOrder[n-1]], optics=l=>[...(l.fixed||[]),...l.solution];
 const l=q(41),p=l.solution[0],seed=l.starts[p.id];
 assert.equal(seed.a,p.a);assert.ok(O.dist(seed,p)>35);
 assert.equal(O.spectralBundle(O.sourcesFor(l),[{...p,...seed}],l.targets,l.walls,l.requiredTypes).count,0);
 assert.deepEqual([...new Set(O.sourcesFor(q(42)).map(p=>p.a))].length,1);
 assert.ok(O.dist(q(46).solution[0],q(46).targets[0])>1.6*O.dist(q(45).solution[0],q(45).targets[0]));
 const spread=q(47),legs=O.sourcesFor(spread).map(e=>O.trace(e,spread.solution,e.bandpass,0,spread.walls).segments[1]);
 const d=O.unit(O.sub(legs[0].b,legs[0].a)),e=O.unit(O.sub(legs[1].b,legs[1].a));
 const distance=O.cross(O.sub(legs[1].a,legs[0].a),e)/O.cross(d,e),meet=O.add(legs[0].a,O.mul(d,distance));
 assert.ok(Number.isFinite(distance)&&distance>30);
 for(const [i,t] of spread.targets.entries())assert.ok(O.dist(legs[i].a,t)>O.dist(legs[i].a,meet)+70);
 const route=(l,b)=>O.trace(l.source,optics(l),O.colors[b].nm,0,l.walls).segments.flatMap(s=>s.endSurface.startsWith('optic:')?[s.endSurface.split(':')[1]]:[]).filter((v,i,a)=>i===0||v!==a[i-1]);
 assert.deepEqual(route(q(56),3).slice(0,2),['c1','c2']);
 assert.notEqual(route(q(59),0).at(-1),route(q(59),4).at(-1));
 assert.deepEqual(route(q(62),4).slice(-2),['c1','c2']);
 assert.equal(route(q(64),4).length,5);
 for(const n of [41,42,45,46,48,50,56,57,61]){
  const l=q(n),opt=optics(l),t=l.targets[0];
  for(const omit of O.sourcesFor(l).keys()){
   assert.equal(O.spectralBundle(O.sourcesFor(l).filter((_,i)=>i!==omit),opt,[t],l.walls,required(l)).count,0,
    l.name+' needs a third contribution, not just a single reflection');
  }
 }
});

test('convex roadmap 65–88 has exact optics, including a review without the new tool',()=>{
 const ids=globalThis.LightLegacyLevelOrder,chapter=ids.slice(64,88).map(i=>L[i]);
 const kinds=['mirror','prism','concaveMirror','convexMirror'];
 const expected=[
 [0,0,0,1,'mirror'],[0,0,0,1,''],[0,0,0,1,'concaveMirror'],[0,0,0,1,''],
 [0,0,0,1,''],[0,0,0,1,''],[0,0,0,1,'prism'],[0,0,0,1,''],
 [1,0,0,1,''],[1,0,0,1,''],[0,1,0,1,''],[0,0,1,1,''],
 [0,0,1,1,''],[1,0,1,1,''],[1,1,0,1,''],[1,1,1,1,''],
 [0,0,0,2,''],[2,0,0,1,''],[1,1,1,0,''],[1,1,1,1,''],
 [2,0,1,1,''],[2,1,0,1,''],[1,1,1,1,''],[2,1,1,1,'']
 ];
 assert.deepEqual(chapter.map(l=>[...kinds.map(k=>l.solution.filter(p=>p.type===k).length),(l.fixed||[]).map(p=>p.type).join(',')]),expected);
 assert.equal(L[ids[88]].name,'Slide Into Focus');
 for(const [i,l] of chapter.entries()){
  const ss=O.sourcesFor(l),all=[...(l.fixed||[]),...l.solution],open=l.targets.map(t=>({...t,minReflections:0}));
  const solve=(z,ts=l.targets,types=l.requiredTypes||[])=>O.spectralBundle(ss,z,ts,l.walls,types);
  assert.equal(solve(all).count,l.targets.length);
  for(const q of solve(all).receivers)assert.ok(q.nominalDistance!==null&&q.nominalDistance<1e-6,l.name+' has a physical center ray');
  for(const p of all){
   assert.ok(solve(all.filter(q=>q!==p),open,[]).count<l.targets.length,l.name+' needs '+p.id+' even with the type rules off');
   if(p.type==='convexMirror')assert.ok(solve(all.map(q=>q===p?{...p,type:'mirror'}:q),open,[]).count<l.targets.length,l.name+' needs convexity on '+p.id);
  }
  if(ids[i+64]>=85)for(const p of l.solution)for(const a of [-.05,.05]){
   assert.equal(solve(all.map(q=>q===p?{...p,a:p.a+a*Math.PI/180}:q)).count,l.targets.length,l.name+' tolerates a fine step on '+p.id);
  }
 }
});

test('convex exercises really widen light and distinguish the narrow and wide branches',()=>{
 const stage=n=>L[globalThis.LightLegacyLevelOrder[n-1]];
 const optics=l=>[...(l.fixed||[]),...l.solution], trace=(l,e,nm=e.bandpass)=>O.trace(e,optics(l),nm,0,l.walls);
 const at=(p)=>Math.atan2(p.b.y-p.a.y,p.b.x-p.a.x);
 const width=(z,i)=>Math.abs(O.angleDiff(at(z[0].segments.at(i)),at(z[1].segments.at(i))));
 const slide=stage(66),p=slide.solution[0],seed=slide.starts[p.id];
 assert.equal(seed.a,p.a);assert.ok(O.dist(p,seed)>60);
 assert.equal(O.spectralBundle(O.sourcesFor(slide),[{...p,...seed}],slide.targets,slide.walls).count,0);
 const compare=stage(67),r=O.sourcesFor(compare).map(e=>trace(compare,e));
 assert.ok(O.dist(r[0].segments[1].b,r[1].segments[1].b)<O.dist(r[0].segments[0].b,r[1].segments[0].b));
 assert.ok(width(r,-1)>width(r,-2)*1.5);
 assert.equal(stage(68).walls.filter(w=>w.id.startsWith('twin-windows')).length,3);
 const spectrum=stage(75),f=[650,410].map(nm=>trace(spectrum,spectrum.source,nm));
 assert.ok(width(f,-1)>width(f,-2)*2);
 const catchOne=stage(76),c=O.sourcesFor(catchOne).map(e=>trace(catchOne,e));
 assert.ok(c.some(x=>x.path.join()==='convexMirror')&&c.some(x=>x.path.includes('concaveMirror')));
 assert.equal(stage(79).walls.filter(w=>w.id.startsWith('color-windows')).length,4);
 const double=stage(81),two=O.sourcesFor(double).map(e=>trace(double,e));
 assert.ok(two.every(x=>x.path.join()==='convexMirror,convexMirror'));
 assert.ok(width(two,-1)>width(two,-2)*2);
 const mixed=stage(85), sources=O.sourcesFor(mixed);
 const onlyOneBlue=sources.filter((_,i)=>i!==2);
 assert.equal(O.spectralBundle(onlyOneBlue,mixed.solution,mixed.targets,mixed.walls).count,1);
 assert.deepEqual(trace(mixed,sources[0]).path,['mirror','convexMirror']);
 const twoSources=stage(86);
 assert.equal(O.sourcesFor(twoSources).length,2);
 assert.deepEqual(trace(twoSources,twoSources.extraSources[0]).path,['mirror']);
 assert.deepEqual(trace(stage(88),stage(88).source,530).path,['mirror','mirror','prism','prism','concaveMirror','convexMirror']);
});

test('convex-lens roadmap 89–112 uses the exact inventory and each optic has a physical role',()=>{
 const ids=globalThis.LightLegacyLevelOrder,chapter=ids.slice(88,112).map(i=>L[i]), kinds=['mirror','prism','concaveMirror','convexMirror','convexLens'];
 const expected=[
 [0,0,0,0,1,'mirror'],[0,0,0,0,1,''],[0,0,0,0,1,'concaveMirror'],[0,0,0,0,1,''],
 [0,0,0,0,1,''],[0,0,0,0,1,''],[0,0,0,0,1,'prism'],[0,0,0,0,1,''],
 [1,0,0,0,1,''],[1,0,0,0,1,''],[0,0,1,0,1,''],[0,0,0,1,1,''],
 [0,1,0,0,1,''],[0,0,0,0,2,''],[1,1,0,0,1,''],[1,0,1,0,1,''],
 [1,0,0,1,1,''],[2,1,0,0,1,''],[1,1,1,1,0,''],[1,1,0,1,1,''],
 [2,0,1,0,1,''],[0,1,1,1,1,''],[2,1,0,0,2,''],[1,1,1,1,1,'']
 ];
 assert.deepEqual(chapter.map(l=>[...kinds.map(k=>l.solution.filter(p=>p.type===k).length),(l.fixed||[]).map(p=>p.type).join(',')]),expected);
 assert.equal(L[ids[112]].name,'First Transmitted Fan');
 for(const [i,l] of chapter.entries()){
  const s=O.sourcesFor(l),o=[...(l.fixed||[]),...l.solution],open=l.targets.map(t=>({...t,minReflections:0}));
  const solve=(p,t=l.targets,types=l.requiredTypes||[])=>O.spectralBundle(s,p,t,l.walls,types);
  const b=solve(o);
  assert.equal(b.count,l.targets.length,l.name);
  assert.ok(b.receivers.every(q=>q.nominalDistance!==null&&q.nominalDistance<1e-6),l.name+' has an exact nominal ray');
  for(const p of o)assert.ok(solve(o.filter(q=>q!==p),open,[]).count<l.targets.length,l.name+' needs '+p.id+' even without the route gates');
  if(ids[i+88]>=107)for(const p of l.solution)for(const d of [-.05,.05]){
   assert.equal(solve(o.map(q=>q===p?{...p,a:p.a+d*Math.PI/180}:q)).count,l.targets.length,l.name+' accepts a fine rotation step on '+p.id);
  }
 }
});

test('positive lenses transmit and refocus on both sides of a crossover, including two-lens trains',()=>{
 const stage=n=>L[globalThis.LightLegacyLevelOrder[n-1]],optic=l=>[...(l.fixed||[]),...l.solution];
 const trace=(l,e,b=e.bandpass)=>O.trace(e,optic(l),b,0,l.walls);
 const q=stage(89),p=q.solution[0],start=q.starts[p.id];
 assert.equal(start.a,p.a);assert.ok(O.dist(start,p)>40);
 assert.equal(O.spectralBundle(O.sourcesFor(q),[...q.fixed,{...p,...start}],q.targets,q.walls).count,0);
 const l=stage(90),r=O.sourcesFor(l).map(e=>trace(l,e).segments.at(-1));
 const d=r.map(s=>O.unit(O.sub(s.b,s.a))),a=O.cross(O.sub(r[1].a,r[0].a),d[1])/O.cross(d[0],d[1]),f=O.add(r[0].a,O.mul(d[0],a));
 assert.ok(a>30&&O.dot(O.sub(f,r[1].a),d[1])>20);
 assert.ok(O.dot(O.sub(l.targets[0],f),d[0])<-10);
 assert.ok(O.dot(O.sub(l.targets[1],f),d[1])>70);
 const transmission=stage(96);
 assert.ok(transmission.targets.every(t=>t.minReflections===0));
 assert.ok(O.sourcesFor(transmission).every(e=>trace(transmission,e).path.join()==='convexLens,convexLens'));
 for(const [n,order] of [[97,['mirror','convexLens','convexLens']],[98,['convexLens','convexLens','mirror']]]){
  const l=stage(n);assert.deepEqual(trace(l,l.source).path.slice(0,3),order);
 }
 for(const n of [102,111]){
  const l=stage(n),lens=l.solution.filter(p=>p.type==='convexLens');
  assert.equal(lens.length,2);
  const r=n===102?trace(l,l.source):trace(l,l.source,O.colors[l.targets[0].i].nm);
  assert.deepEqual([...new Set(r.segments.filter(p=>p.endSurface.startsWith('optic:l')).map(p=>p.endSurface.split(':')[1]))],lens.map(p=>p.id));
 }
 const selective=stage(105);
 assert.ok(O.sourcesFor(selective).some(e=>trace(selective,e).path.join()==='mirror,convexMirror'));
 assert.ok(O.sourcesFor(selective).some(e=>trace(selective,e).path.join()==='mirror,convexMirror,convexLens,convexLens'));
 assert.equal(stage(109).walls.filter(w=>/^(focal-gate|room-entry)/.test(w.id)).length,4);
 const end=stage(112);
 assert.deepEqual([...new Set(trace(end,end.source,O.colors[end.targets[0].i].nm).path)],['mirror','prism','concaveMirror','convexMirror','convexLens']);
});

test('concave-lens roadmap 113–136 uses the planned inventories, with no unused hardware',()=>{
 const ids=globalThis.LightLegacyLevelOrder, kinds=['mirror','prism','concaveMirror','convexMirror','convexLens','concaveLens'];
 const expected=[
  ['000001','mirror'],['000001',''],['000001','convexLens'],['000001',''],
  ['000001',''],['000001',''],['000001','prism'],['000001',''],
  ['100001',''],['000101',''],['001001',''],['000011',''],
  ['000011',''],['010001',''],['110001',''],['100011',''],
  ['000002',''],['201001',''],['111010',''],['110011',''],
  ['001111',''],['210101',''],['111011',''],['111111','']
 ];
 assert.deepEqual(ids.slice(112,136).map(id=>{
  const l=L[id];return [kinds.map(k=>l.solution.filter(p=>p.type===k).length).join(''),(l.fixed||[]).map(p=>p.type).join(',')];
 }),expected);
 assert.equal(ids[115],30,'Split Descent retains its save ID');
 assert.equal(ids[120],31,'Twin Turn retains its save ID');
 assert.equal(globalThis.LightLevelLessons[ids[136]].chapter,'7 · Beam splitting');
 for(const id of ids.slice(112,136)){
  const l=L[id],o=[...(l.fixed||[]),...l.solution],s=O.sourcesFor(l);
  const solve=(tools,t=l.targets,types=l.requiredTypes||[])=>O.spectralBundle(s,tools,t,l.walls,types);
  assert.ok(solve(o).receivers.every(q=>q.hit&&q.purity>.5&&q.nominalDistance!==null&&q.nominalDistance<1e-6),l.name);
  const open=l.targets.map(t=>({...t,minReflections:0}));
  for(const p of o)assert.ok(solve(o.filter(q=>q!==p),open,[]).count<l.targets.length,l.name+' genuinely needs '+p.id);
  if(id>=130)for(const p of l.solution)for(const d of [-.05,.05]){
   assert.equal(solve(o.map(q=>q===p?{...q,a:q.a+d*Math.PI/180}:q)).count,l.targets.length,l.name+' allows a fine adjustment '+p.id);
  }
 }
});

test('negative lenses change the measured spread rather than just meeting a type gate',()=>{
 const stage=n=>L[globalThis.LightLegacyLevelOrder[n-1]],all=l=>[...(l.fixed||[]),...l.solution];
 const rays=(l,o=all(l),s=O.sourcesFor(l))=>s.map(e=>O.trace(e,o,e.bandpass,0,l.walls));
 const measure=(l,complete,other,dist)=>{
  const axis=O.unit(O.add(complete[0].d,complete[1].d));
  const plane=O.add(l.solution.at(-1),O.mul(axis,dist));
  const width=rs=>O.dist(...rs.map(r=>{
   const seg=r.segments.at(-1);
   return O.add(seg.a,O.mul(r.d,O.dot(O.sub(plane,seg.a),axis)/O.dot(r.d,axis)));
  }));
  return [width(complete),width(other)];
 };
 const first=stage(113),feeds=O.sourcesFor(first);
 assert.equal(feeds[0].a,feeds[1].a);
 assert.deepEqual(rays(first).map(r=>r.path),Array.from({length:2},()=>['mirror','concaveLens','concaveLens']));
 const [wide,straight]=measure(first,rays(first),rays(first,first.fixed),120);
 assert.ok(wide>2*straight);
 const slide=stage(114),p=slide.solution[0],at=slide.starts[p.id],shifted=rays(slide,[{...p,...at}]);
 assert.ok(shifted.every(r=>r.path.join()==='concaveLens,concaveLens'));
 const [setWidth,earlyWidth]=measure(slide,rays(slide),shifted,150);
 assert.ok(earlyWidth-setWidth>50,'the unrotated slide alters the fan width');
 const compare=stage(115);
 assert.deepEqual(rays(compare).map(r=>r.path[0]),['concaveLens','concaveLens','convexLens','convexLens']);
 assert.deepEqual(O.spectralBundle(O.sourcesFor(compare),compare.fixed,compare.targets,compare.walls).hits,[false,false,true]);
 const transmission=stage(120);
 assert.ok(transmission.targets.every(t=>t.minReflections===0));
 assert.ok(rays(transmission).every(r=>r.path.join()==='concaveLens,concaveLens'));
 const beforeFocus=stage(123),mirrorOnly=rays(beforeFocus,beforeFocus.solution.slice(0,1));
 const [open,converged]=measure(beforeFocus,rays(beforeFocus),mirrorOnly,110);
 assert.ok(open>converged+18,'diverging glass opens the bundle near the concave mirror focal point');
 const compound=stage(124);
 const [regulated,original]=measure(compound,rays(compound),rays(compound,compound.solution.slice(0,1)),120);
 assert.ok(regulated<original*.35,'the lens pair reduces exit divergence in the near field');
 const gather=stage(125);
 assert.ok(rays(gather).every(r=>r.path.join()==='concaveLens,concaveLens,convexLens,convexLens'));
 const multi=stage(129),ids=multi.solution.map(p=>p.id);
 assert.ok(rays(multi).every(r=>[...new Set(r.segments.filter(v=>v.endSurface.startsWith('optic:')).map(v=>v.endSurface.split(':')[1]))].join()===ids.join()));
 const [spreadTwice,spreadOnce]=measure(multi,rays(multi),rays(multi,multi.solution.slice(0,1)),120);
 assert.ok(spreadTwice>1.5*spreadOnce);
});

test('wall-window exercises put actual barriers across the intended light routes',()=>{
 const stage=n=>L[globalThis.LightLegacyLevelOrder[n-1]];
 // Bridge a window from its first bank through its last. The beams must stop,
 // not simply pass over decorative marks in the board art.
 function seal(l,data){
  const a=data[0].points,b=data.at(-1).points;
  const stop={id:'closed-window',shape:'polygon',points:[a[0],b[1],b[2],a[3]]};
  return O.spectralBundle(O.sourcesFor(l),[...(l.fixed||[]),...l.solution],l.targets,[...l.walls,stop]).count;
 }
 for(const [n,parts] of [[117,['double-port']],[128,['focus-gate']],[130,['lower-s-window','upper-s-window']],[132,['thin-white-slot','wide-color-slot']],[141,['straight-window','reflected-window']],[149,['focal-window']],[152,['middle-door','upper-door']],[159,['network-TT','network-TR']],[174,['focus-slot']]]){
  const l=stage(n);
  for(const p of parts){
   const wall=l.walls.filter(w=>w.id.startsWith(p));
   assert.equal(wall.length,n===117?3:2);
   assert.ok(seal(l,wall)<l.targets.length,l.name+' actually threads '+p);
  }
 }
});

test('beam splitter roadmap 137–160 matches each planned inventory and each optic changes the physical result',()=>{
 const at=n=>L[globalThis.LightLegacyLevelOrder[n-1]];
 const kinds=['mirror','prism','concaveMirror','convexMirror','convexLens','concaveLens','beamSplitter'];
 const expected=[
  ['0000001',''],['0000001','mirror'],['0000001','convexLens'],['0000001',''],
  ['0000001',''],['0000001',''],['0000002',''],['0000001','mirror'],
  ['1000001',''],['0100001',''],['0010001',''],['0001001',''],
  ['0000101',''],['0000011',''],['1100001',''],['2000002',''],
  ['0000111',''],['0011001',''],['1110110',''],['1100101',''],
  ['1000102',''],['1111001',''],['2000112',''],['1111111','']
 ];
 assert.deepEqual(expected,Array.from({length:24},(_,i)=>{
  const l=at(137+i);return [kinds.map(k=>l.solution.filter(p=>p.type===k).length).join(''),(l.fixed||[]).map(p=>p.type).join(',')];
 }));
 for(let n=137;n<=160;n++){
  const l=at(n),s=O.sourcesFor(l),o=[...(l.fixed||[]),...l.solution],open=l.targets.map(t=>({...t,minSplits:0,minReflections:0}));
  const solve=(p,t=l.targets)=>O.spectralBundle(s,p,t,l.walls);
  assert.equal(solve(o).count,l.targets.length,l.name);
  for(const p of o)assert.ok(solve(o.filter(q=>q!==p),open).count<l.targets.length,l.name+' physically needs '+p.id);
  for(const p of l.solution)for(const deg of [-.05,.05])
   assert.equal(solve(o.map(q=>p===q?{...q,a:q.a+deg*Math.PI/180}:q)).count,l.targets.length,l.name+' tolerates a fine turn');
 }
 const first=at(137),p=first.solution[0];
 assert.deepEqual(O.spectralBundle(first.source,[{...p,...first.starts[p.id]}],first.targets,first.walls).hits,[true,false]);
 for(const n of [139,147,149,157]){
  const l=at(n),s=O.sourcesFor(l),o=[...(l.fixed||[]),...l.solution],t=l.targets.find(t=>t.precision.minEnergy>10.5);
  assert.ok(t,'focused target requires more than one half-power feed');
  assert.equal(O.spectralBundle(s,o,[t],l.walls).count,1);
  for(const e of s)assert.equal(O.spectralBundle(e,o,[t],l.walls).count,0);
 }
 for(const n of [143,152,157,159]){
  const l=at(n);assert.deepEqual(l.targets.map(t=>t.minSplits).sort(),[1,2,2]);
 }
});

test('color selection roadmap 161–184 uses the exact hardware, with physically distinct jobs',()=>{
 const at=n=>L[globalThis.LightLegacyLevelOrder[n-1]],k=['mirror','prism','concaveMirror','convexMirror','convexLens','concaveLens','beamSplitter'];
 const plan=[
  ['00000001','mirror'],['00000001',''],['00000001','prism'],['00000001',''],
  ['00000001',''],['00000001',''],['00000002',''],['00000001','mirror'],
  ['10000001',''],['01000001',''],['01000001',''],['00100001',''],
  ['00010001',''],['00001001',''],['00000101',''],['00000011',''],
  ['10000002',''],['10000002',''],['10001002',''],['11001010',''],
  ['10000012',''],['01110001',''],['10001111',''],['11111111','']
 ];
 assert.deepEqual(plan,Array.from({length:24},(_,i)=>{
  const l=at(161+i);return [[...k.map(type=>l.solution.filter(p=>p.type===type).length),l.solution.filter(p=>O.isDichroic(p.type)).length].join(''),(l.fixed||[]).map(p=>p.type).join(',')];
 }));
 assert.equal(at(165).solution[0].type,'greenDichroic');
 assert.equal(at(166).solution[0].type,'blueDichroic');
 assert.equal(globalThis.LightLevelLessons[globalThis.LightLegacyLevelOrder[184]].chapter,'9 · Synthesis and finale');
 for(let n=161;n<=184;n++){
  const l=at(n),s=O.sourcesFor(l),o=[...(l.fixed||[]),...l.solution],open=l.targets.map(t=>({...t,minSplits:0,minFilters:0,minReflections:0}));
  const solve=(p,t=l.targets)=>O.spectralBundle(s,p,t,l.walls);
  assert.equal(solve(o).count,l.targets.length,l.name);
  for(const p of o)assert.ok(solve(o.filter(q=>q!==p),open).count<l.targets.length,l.name+' physically needs '+p.id);
  for(const p of l.solution)for(const d of [-.05,.05]){
   assert.equal(solve(o.map(q=>q===p?{...q,a:q.a+d*Math.PI/180}:q)).count,l.targets.length,l.name+' accepts fine rotation');
  }
 }
 const before=at(170),after=at(171);
 for(const [level,band,first,last] of [[before,470,'redDichroic','prism'],[after,530,'prism','greenDichroic']]){
  const path=O.trace(level.source,level.solution,band,0,level.walls).path;
  assert.ok(path.indexOf(first)>=0&&path.indexOf(first)<path.lastIndexOf(last));
 }
});

test('campaign 185–200 matches the syllabus and every optic does physical work',()=>{
 const at=n=>L[globalThis.LightLegacyLevelOrder[n-1]];
 const kinds=['mirror','prism','concaveMirror','convexMirror','convexLens','concaveLens','beamSplitter'];
 const plan=['30000000','01101000','10010100','00101100','21000001','20000020','01000012','10111100',
  '21001001','10001022','21110000','10101110','21000012','11111100','21001111','11111111'];
 assert.deepEqual(plan,Array.from({length:16},(_,i)=>{
  const a=at(185+i).solution;
  return [...kinds.map(k=>a.filter(p=>p.type===k).length),a.filter(p=>O.isDichroic(p.type)).length].join('');
 }));
 const order=globalThis.LightLegacyLevelOrder;
 assert.equal(new Set(order).size,216);
 assert.deepEqual(order.slice(184,200),Array.from({length:16},(_,i)=>200+i));
 assert.deepEqual(order.slice(200),[29,32,15,6,35,23,25,27,7,3,8,11,4,10,13,5]);
 for(let n=185;n<=200;n++){
  const l=at(n),s=O.sourcesFor(l),o=l.solution,open=l.targets.map(t=>({...t,minSplits:0,minFilters:0,minReflections:0}));
  const solve=(p,t=l.targets)=>O.spectralBundle(s,p,t,l.walls);
  for(const p of o){
   assert.ok(solve(o.filter(q=>q!==p),open).count<l.targets.length,l.name+' physically needs '+p.id);
   for(const d of [-.05,.05])assert.equal(solve(o.map(q=>q===p?{...q,a:q.a+d*Math.PI/180}:q)).count,l.targets.length,l.name+' accepts fine rotation on '+p.id);
  }
 }
});

test('synthesis challenges use two slits, finite branch energy, additive yellow and independent final arms',()=>{
 const at=n=>L[globalThis.LightLegacyLevelOrder[n-1]];
 for(const [n,ids] of [[187,['aperture-2','second-aperture']],[193,['aperture-2']]]){
  const l=at(n);
  for(const id of ids){
   const [a,b]=l.walls.filter(w=>w.id.startsWith(id)).map(w=>w.points);
   assert.equal(O.spectralBundle(O.sourcesFor(l),l.solution,l.targets,[...l.walls,{id:'sealed',shape:'polygon',points:[a[0],b[1],b[2],a[3]]}]).count,1,id+' carries one required path');
  }
 }
 const b=at(190),loads=O.spectralBundle(b.source,b.solution,b.targets,b.walls).receivers.map(r=>r.bandEnergy);
 assert.deepEqual(b.targets.map(t=>t.minSplits),[1,2,2]);
 assert.ok(loads[0]>loads[1]*1.8&&loads[0]>loads[2]*1.8);
 assert.ok(loads[0]>b.targets[0].precision.minEnergy&&loads[1]<b.targets[0].precision.minEnergy&&loads[2]<b.targets[0].precision.minEnergy);
 const y=at(194),mix=O.spectralBundle(O.sourcesFor(y),y.solution,y.targets,y.walls).receivers[0];
 assert.ok(mix.mixedCore.every((p,i)=>p>=y.targets[0].components[i].minEnergy));
 assert.ok(mix.mixRatio>2.5&&mix.mixRatio<2.8);
 assert.match(mix.hex,/^#ff[fF][0-9a-f]00$/);
 const x=at(197);assert.equal(new Set(O.sourcesFor(x).map(e=>e.bandpass)).size,3);
 const f=at(200),forms=O.sourcesFor(f);
 const flatten=n=>[n,...n.children.flatMap(flatten)];
 const ids=(e,nm,arm)=>[...new Set(flatten(O.traceTree(e,f.solution,nm,0,f.walls)).find(n=>n.branch===arm).segments
  .map(p=>p.endSurface.split(':')).filter(([kind])=>kind==='optic').map(([,id])=>id))];
 assert.deepEqual(ids(forms[0],530,'R'),['c3','d4']);
 assert.deepEqual(ids(forms[0],410,'T'),['k5','p7','l8']);
 for(const e of forms)assert.deepEqual(ids(e,650,'T'),['k5','v6']);
 assert.deepEqual(O.spectralBundle(forms,f.solution,f.targets,f.walls).hits,[true,true,true,true]);
});
