const test=require('node:test'),assert=require('node:assert/strict');const O=require('../src/optics.js'),L=require('../src/levels.js');const {V,dist,unit,reflect,refract,glass,trace,score,P}=O;
const close=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
test('reflection preserves incident angle and unit length',()=>{const d=unit(V(1,1)),n=V(-1,0),r=reflect(d,n);close(r.x,-d.x);close(r.y,d.y);close(O.len(r),1);});
test('Snell law at 30 degrees',()=>{const d=V(Math.cos(Math.PI/6),Math.sin(Math.PI/6));let r=refract(d,V(-1,0),1,1.5);close(r.y,Math.sin(Math.PI/6)/1.5);close(O.len(r),1);});
test('normal incidence preserves direction',()=>{let r=refract(V(1,0),V(-1,0),1,1.5);close(r.x,1);close(r.y,0);});
test('total internal reflection above critical angle',()=>assert.equal(refract(V(.5,Math.sqrt(.75)),V(-1,0),1.5,1),null));
test('violet index exceeds red index',()=>{assert.ok(glass('prism',410)>glass('prism',650));assert.ok(glass('convexLens',410)>glass('convexLens',650));});
test('converging and diverging lenses bend off-axis ray in opposite directions',()=>{let s={x:65,y:350,a:0};let c=trace(s,[P('l','convexLens',250,350)],530,15),d=trace(s,[P('l','concaveLens',250,350)],530,15);assert.ok(c.d.y<0);assert.ok(d.d.y>0);});
test('curved mirrors reflect off-axis rays differently',()=>{let s={x:65,y:350,a:0};let c=trace(s,[P('m','concaveMirror',250,350,Math.PI)],530,15),d=trace(s,[P('m','convexMirror',250,350,Math.PI)],530,15);assert.ok(c.d.x<0&&d.d.x<0);assert.ok(c.d.y<0&&d.d.y>0);});
for(const l of L.filter(level=>!level.revision))test(l.name+' — nominal detector rays require a guided path',()=>{
 const sources=O.sourcesFor(l),optics=[...(l.fixed||[]),...l.solution];
 const r=score(sources,optics,l.targets,l.walls);
 const spectral=l.targets.some(t=>t.mode==='broadband'||t.mode==='mixed')?O.spectralBundle(sources,optics,l.targets,l.walls,l.requiredTypes||[]):null;
 assert.equal((spectral||r).count,l.targets.length);
 assert.equal(score(sources,[],l.targets,l.walls).count,0);
 if(l.targets.length>1)assert.ok(l.spacing>13);
 // Colors not collected by this puzzle may deliberately strike a wall
 // or miss a branch reflector. Check the path only up to each actual receiver.
 for(const [i,target] of l.targets.entries()){
  if(target.mode==='mixed'){assert.ok(spectral.receivers[i].mixedCore.every(x=>x>0));continue;}
  if(target.mode==='broadband'){
   assert.ok(spectral.receivers[i].whiteCore.filter(p=>p>=spectral.receivers[i].thresholds.minBandEnergy).length>=(target.minBands??4));
   continue;
  }
  const band=O.colors[target.i??i].nm,types=l.requiredTypes||l.solution.map(p=>p.type);
  assert.ok(r.rays.some(ray=>ray.segments.some((s,j)=>s.nm===band&&!s.medium&&
   O.segmentDistance(target,s.a,s.b)<=target.r&&types.every(type=>ray.path.slice(0,j+ray.depth).includes(type)))),
   'the nominal color reaches detector '+i+' in air after the necessary optics');
 }
});

test('opaque rectangle absorbs light before a detector',()=>{const s={x:65,y:350,a:0},w={id:'wall',x:180,y:300,w:12,h:100};const r=trace(s,[],530,0,[w]);assert.equal(r.blockedBy,'wall');close(r.segments.at(-1).b.x,180);assert.ok(!O.toolFits(P('m','mirror',185,350),[w]));assert.ok(O.toolFits(P('m','mirror',250,350),[w]));});
for(const l of L.filter(level=>!level.revision))test(l.name+' — mandatory mirror, solid obstacles, distinct targets',()=>{
 const sources=O.sourcesFor(l),optics=[...(l.fixed||[]),...l.solution];
 assert.ok(l.walls.length>0);
 if(l.targets.length>1)assert.ok(l.spacing>=20);
 const evaluate=l.targets.some(t=>t.mode==='broadband'||t.mode==='mixed')?O.spectralBundle:score;
 assert.equal(evaluate(sources,optics,l.targets,l.walls).count,l.targets.length);
 if(l.targets.some(t=>(t.minReflections??1)>0))assert.ok(evaluate(sources,optics.filter(p=>!O.isMirror(p.type)),l.targets,l.walls).count<l.targets.length);
 assert.ok(optics.every(p=>O.toolFits(p,l.walls)));
 for(const t of l.targets)assert.ok(!l.walls.some(w=>O.inWall(t,w,t.r)));
 assert.equal(new Set(l.targets.map(t=>Math.round(t.x)+','+Math.round(t.y))).size,l.targets.length);
});

test('fixed choreography has no wall overlap and reaches five colors',()=>{const C=require('../src/choreography.js');assert.equal(L.length,432);assert.ok(C.duration<L[0].limit);for(let t=0;t<=C.duration;t+=.06)for(const p of C.sample(t).tools)if(p.placed)assert.ok(O.toolFits(p,L[0].walls));assert.equal(score(L[0].source,C.sample(C.duration).tools,L[0].targets,L[0].walls).count,5);});

test('spectral physics uses vacuum nm and preserves frequency',()=>{assert.equal(O.spectrum.length,401);assert.equal(O.spectrum[0].nm,380);assert.equal(O.spectrum.at(-1).nm,780);for(let i=1;i<O.spectrum.length;i++)assert.equal(O.spectrum[i].nm-O.spectrum[i-1].nm,1);const a=O.spectralPhysics(550),b=O.spectralPhysics(550,1.5);close(b.mediumNm,550/1.5);close(a.frequencyHz,b.frequencyHz);close(b.phaseSpeed,299792458/1.5);close(O.fresnel(V(1,0),V(-1,0),1,1.5),.04);for(const c of O.spectrum)assert.match(c.hex,/^#[0-9a-f]{6}$/);});
test('human motion remains collision free at 5ms samples',()=>{const C=require('../src/choreography.js'),l=L[0];for(let t=0;t<=C.duration;t+=.005)for(const p of C.sample(t).tools)if(p.placed)assert.ok(O.toolFits(p,l.walls));assert.equal(score(l.source,C.sample(C.duration).tools,l.targets,l.walls).count,5);});

test('mirror pickup is one continuous curved move, clears the baffles and preserves final pose',()=>{const C=require('../src/choreography.js'),l=L[0],i=C.steps.findIndex(s=>s[0]==='lift'),start=C.steps.slice(0,i).reduce((s,x)=>s+x[1],0),d=C.steps[i][1];assert.ok(i>=0);let before=C.sample(start);for(let k=1;k<=560;k++){const p=C.sample(start+d*k/560);assert.ok(O.dist(p.cursor,before.cursor)<3);if(k<560)assert.ok(p.cursor.down);for(const q of p.tools)if(q.placed)assert.ok(O.toolFits(q,l.walls));before=p;}assert.equal(C.sample(C.duration).tools[1].a,l.solution[1].a);});
test('absorbing receivers collect actual spectral energy and own band dominates',()=>{const l=L[0],s=O.spectralBundle(l.source,l.solution,l.targets,l.walls);assert.equal(s.samples.length,1203);assert.equal(s.count,5);for(let i=0;i<5;i++){const q=s.receivers[i];assert.equal(q.dominant,i);assert.ok(q.purity>.5);assert.ok(q.energy>0);assert.ok(q.maxNm>q.minNm);assert.ok(q.guided[i]>=1);assert.match(q.hex,/^#[0-9a-f]{6}$/);}assert.equal(O.spectralBundle(l.source,[],l.targets,l.walls).count,0);assert.equal(O.spectralBundle(l.source,[l.solution[0]],l.targets,l.walls).count,0);});
test('receivers stop light at the physical entry and walls block transport',()=>{const a=V(0,0),b=V(10,0);close(O.receiverEntry(a,b,{x:5,y:0,r:2}),.3);assert.equal(O.receiverEntry(a,b,{x:5,y:3,r:2}),null);const s={x:65,y:350,a:0},target={x:250,y:350,r:8.5};const open=O.spectralBundle(s,[],[target]);assert.ok(open.receivers[0].energy>0);assert.equal(open.count,0);assert.equal(O.spectralBundle(s,[],[target],[{id:'wall',x:180,y:300,w:12,h:100}]).receivers[0].energy,0);});

test('level 2 requires all three optical tools and own spectral band',()=>{const l=L[1],types=l.solution.map(p=>p.type),b=O.spectralBundle(l.source,l.solution,l.targets,l.walls,types);assert.equal(l.walls.length,18);assert.equal(b.count,5);for(let i=0;i<5;i++){assert.equal(b.receivers[i].dominant,i);assert.ok(b.receivers[i].purity>.5);assert.ok(b.receivers[i].guided[i]>=1);}for(const p of l.solution)assert.equal(O.spectralBundle(l.source,l.solution.filter(q=>q.id!==p.id),l.targets,l.walls,types).count,0);});
test('level 2 bot clears walls, reaches exact pose and solves within limit',()=>{const C=require('../src/choreography.js'),l=L[1],d=C.durationFor(1);assert.ok(d<l.limit);for(let time=0;time<=d;time+=.005){const pose=C.sample(time,1);for(const p of pose.tools)if(p.placed)assert.ok(O.toolFits(p,l.walls));}const pose=C.sample(d,1);for(let i=0;i<3;i++){close(pose.tools[i].x,l.solution[i].x);close(pose.tools[i].y,l.solution[i].y);close(pose.tools[i].a,l.solution[i].a);}assert.equal(O.spectralBundle(l.source,pose.tools,l.targets,l.walls,l.solution.map(p=>p.type)).count,5);});

test('splitter has one common feed and two equal-power branches at every wavelength',()=>{
 const p=O.P('b','beamSplitter',360,350,Math.PI/4),s={x:110,y:350,a:0,bandpass:530};
 for(const nm of [410,530,650]){
  const tree=O.traceTree(s,[p],nm);
  assert.equal(tree.segments.length,1);
  assert.equal(tree.segments[0].power,1);
  assert.deepEqual(tree.children.map(r=>r.branch),['T','R']);
  assert.deepEqual(tree.children.map(r=>r.segments[0].power),[.5,.5]);
  assert.deepEqual(tree.children.map(r=>r.segments[0].reflections),[0,1]);
  assert.deepEqual(tree.children[0].d,{x:1,y:0});
  assert.ok(Math.abs(tree.children[1].d.x)<1e-9&&tree.children[1].d.y<-.999);
  const move=O.traceTree(s,[{...p,a:p.a+.16}],nm);
  assert.deepEqual(move.children[0].d,tree.children[0].d);
  assert.ok(O.dist(move.children[1].d,tree.children[1].d)>.28);
  assert.ok(Math.min(...tree.children.map(r=>r.segments[0].pathDistance))>249);
 }
 const second=O.P('b2','beamSplitter',575,350,-Math.PI/4),two=O.traceTree(s,[p,second],530);
 const leaves=[two.children[1],...two.children[0].children];
 assert.deepEqual(leaves.map(x=>x.branch),['R','TT','TR']);
 assert.deepEqual(leaves.map(x=>x.power),[.5,.25,.25]);
});
test('a detector or a wall upstream stops both arms, while a blocked arm does not stop its sibling',()=>{
 const p=O.P('b','beamSplitter',360,350,Math.PI/4),s={x:110,y:350,a:0,bandpass:530};
 const t={x:560,y:350,i:2,r:16,minReflections:0,minSplits:1},r={x:360,y:190,i:2,r:16,minReflections:1,minSplits:1};
 const good=O.spectralBundle(s,[p],[t,r]);
 assert.deepEqual(good.hits,[true,true]);
 assert.deepEqual(good.receivers.map(q=>q.energy),[10.5,10.5]);
 assert.equal(good.samples.filter(q=>q.nm===530&&q.offset===0).length,3,'renderer gets one feed, not a duplicate per leaf');
 const impossible=O.spectralBundle(s,[p],[{...t,minReflections:1},r]);
 assert.deepEqual(impossible.hits,[false,true],'a transmitted plate encounter is not a reflection');
 const before={...t,x:250,minSplits:0};
 const eaten=O.spectralBundle(s,[p],[before,t,r]);
 assert.deepEqual(eaten.hits,[true,false,false]);assert.ok(eaten.samples.every(q=>!q.branch));
 assert.deepEqual(O.spectralBundle(s,[p],[t,r],[{id:'upstream',x:250,y:320,w:16,h:60}]).hits,[false,false]);
 assert.deepEqual(O.spectralBundle(s,[p],[t,r],[{id:'one-arm',x:355,y:250,w:15,h:18}]).hits,[true,false]);
});
test('white receiver qualifies broadband light but rejects a narrowband lookalike',()=>{
 const p=O.P('b','beamSplitter',360,350,Math.PI/4),s={x:110,y:350,a:0};
 const t={x:560,y:350,i:2,r:16,minReflections:0,minSplits:1,mode:'broadband',precision:{coreRadius:10,minEnergy:110,minBandEnergy:12}};
 assert.equal(O.spectralBundle(s,[p],[t]).count,1);
 assert.equal(O.spectralBundle({...s,bandpass:530},[p],[t]).count,0);
 assert.equal(O.spectralBundle(s,[],[t]).count,0);
});

test('fixed dichroic coatings reflect only their selected wavelengths and conserve ideal power',()=>{
 const e={x:105,y:350,a:0};
 const variants=[['redDichroic',650,530],['greenDichroic',530,470],['blueDichroic',470,650]];
 for(const [type,selected,passed] of variants){
  const p=P('coat',type,420,350,Math.PI/4),r=trace(e,[p],selected),t=trace(e,[p],passed);
  assert.equal(r.segments[1].nm,selected);assert.equal(t.segments[1].nm,passed);
  assert.equal(r.segments[1].reflections,1);assert.equal(t.segments[1].reflections,0);
  assert.equal(r.segments[1].filters,1);assert.equal(t.segments[1].filters,1);
  close(r.d.x,0);close(r.d.y,-1);close(t.d.x,1);close(t.d.y,0);
  close(r.power,1);close(t.power,1);
  let y=O.traceTree(e,[P('split','beamSplitter',250,350,-Math.PI/4),p],selected).children[0];
  assert.equal(y.branch,'T');assert.equal(y.segments.at(-1).reflections,1);assert.equal(y.segments.at(-1).filters,1);close(y.power,.5);
 }
});

test('mixed detector accepts red and green together, not a yellow wavelength or a wrong ratio',()=>{
 for(const n of [178,179]){
  const l=L[globalThis.LightLegacyLevelOrder[n-1]],s=O.sourcesFor(l),o=l.solution,t=l.targets;
  const calc=e=>O.spectralBundle(e,o,t,l.walls),q=calc(s).receivers[0];
  assert.ok(q.hit&&q.mixRatio>=2.58&&q.mixRatio<=2.75);
  const c=q.hex.match(/[a-f0-9]{2}/gi).map(v=>parseInt(v,16));
  assert.ok(c[0]>=240&&c[1]>=240&&c[2]<20,'displayed yellow comes from summed XYZ, not a label');
  assert.ok(calc(s.filter(e=>e.bandpass===650)).count===0);
  assert.ok(calc(s.filter(e=>e.bandpass===530)).count===0);
  assert.equal(calc(s.map(e=>e.bandpass===650?{...e,power:e.power*.67}:e)).count,0);
  assert.equal(calc(s.map(e=>e.bandpass===650?{...e,power:e.power*1.45}:e)).count,0);
  const first=s[0],amber={...first,bandpass:590,power:3};
  assert.equal(calc([amber,...s.slice(1)]).count,0);
  assert.ok(calc(s).samples.every(sample=>sample.nm>=640&&sample.nm<=660||sample.nm>=520&&sample.nm<=540));
 }
});
