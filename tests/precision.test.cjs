const test=require('node:test');
const assert=require('node:assert/strict');
const O=require('../src/optics.js');
const L=require('../src/levels.js');
const required=l=>l.requiredTypes||l.solution.map(p=>p.type);
const bundle=(l,objects=l.solution,targets=l.targets,walls=l.walls)=>O.spectralBundle(O.sourcesFor(l),[...(l.fixed||[]),...objects],targets,walls,required(l));
const nudged=(l,prop,delta)=>l.solution.map(p=>p.id==='m'?{...p,[prop]:p[prop]+delta}:{...p});
const transportedLength=b=>b.samples.reduce((n,r)=>n+r.segments.filter(s=>s.dispersed&&!s.medium).reduce((v,s)=>v+O.dist(s.a,s.b)*r.weight*r.visibility*s.power,0),0);

// Dynamic campaign states are replayed in campaign.test.cjs; retain the exact
// precision calibration checks for every original scene and the Harbor rooms.
for(const l of L.filter(l=>!l.revision||l.displayNumber<=36))test(l.name+' satisfies the finite-band precision detector at its authored solution',()=>{
 const b=bundle(l);
 assert.equal(b.count,l.targets.length);
 for(const [i,t] of l.targets.entries()){
  const q=b.receivers[i],limits=q.thresholds;
  assert.equal(q.hit,true);assert.equal(q.eligible,true);assert.equal(b.hits[i],q.hit);assert.equal(q.contact,true);
  assert.equal(q.incidentStrength,q.energy);
  assert.ok(q.energy>=q.coreEnergy&&q.coreEnergy>=q.bandEnergy);
  assert.equal(limits.coreRadius,t.precision?.coreRadius??4);assert.equal(limits.nominalWindow,t.precision?.nominalWindow??10);assert.equal(limits.centroidTolerance,t.precision?.centroidTolerance??4);
  if(t.mode==='mixed'){
   assert.ok(q.mixedCore.every((p,k)=>p>=t.components[k].minEnergy));
   assert.ok(q.mixRatio>=t.ratio[0]&&q.mixRatio<=t.ratio[1]);
  }else if(t.mode==='broadband'){
   assert.ok(q.whiteCore.filter(p=>p>=limits.minBandEnergy).length>=(t.minBands??4));
   assert.ok(q.whiteCore.reduce((a,b)=>a+b,0)>=limits.minEnergy);
  }else{
   assert.equal(limits.nominalNm,O.colors[t.i].nm);
   assert.ok(q.purity>=(t.precision?.purity??.9)&&q.guided[t.i]>=1.2&&q.bandEnergy>=.45);
   assert.ok(q.centroidError<=limits.centroidTolerance);
   assert.ok(Math.abs(q.bandWavelength-O.colors[t.i].nm)<=limits.centroidTolerance);
   assert.ok(q.nominalDistance<1e-6,'the original exact nominal ray remains centered');
  }
  assert.ok(q.focus>0&&q.focus<=1&&q.alignment>=0&&q.alignment<=1);
 }
});

test('broad, pure color contact no longer substitutes for a correct narrow-band aim',()=>{
 const l=L[0],b=bundle(l,nudged(l,'a',Math.PI/180));
 // This complete optical arrangement used to earn five hits with a one-degree error.
 const legacyHits=b.receivers.map((q,i)=>q.guided[i]>=1&&q.bands[i]>Math.max(0,...q.bands.filter((_,j)=>j!==i)));
 assert.deepEqual(legacyHits,[true,true,true,true,true]);
 assert.ok(b.count<5);
 const weak=b.receivers.filter(q=>!q.hit);
 assert.ok(weak.length>0);
 for(const q of weak){
  assert.ok(q.contact&&q.energy>0&&q.purity>=.9,'real incident light remains visible');
  assert.ok(q.centroidError>q.thresholds.centroidTolerance||q.bandEnergy<q.thresholds.minBandEnergy);
 }
});

test('small physical alignment changes remain usable instead of demanding one exact wavelength',()=>{
 for(const l of L.slice(0,6))for(const degrees of [-.15,.15])assert.equal(bundle(l,nudged(l,'a',degrees*Math.PI/180)).count,5,l.name+' fine rotation '+degrees);
 // A finite sensor accepts photons from every source sample, even when the
 // center sample of the exact nominal wavelength misses the detector body.
 const b=bundle(L[0],nudged(L[0],'x',1.5)),red=b.receivers[0];
 assert.equal(red.nominalDistance,null);
 assert.ok(red.hit&&red.bandEnergy>=red.thresholds.minBandEnergy);
 assert.ok(b.count<5,'other wavelengths still expose the overall misalignment');
});

test('a wrong placement can illuminate all receivers without a complete precision score',()=>{
 for(const l of L.slice(0,6)){const b=bundle(l,nudged(l,'x',2));assert.ok(b.count<5,l.name);assert.ok(b.receivers.filter(q=>q.contact).length>=4,l.name+' still reports contact');}
});

test('an earlier absorbing detector blocks later precision and contact measurements',()=>{
 const l=L[0],targets=l.targets.map(t=>({...t}));
 targets[0]={x:105,y:430,r:12,i:0};
 const b=bundle(l,l.solution,targets);
 assert.ok(b.receivers[0].energy>0);
 assert.equal(b.count,0);
 for(const q of b.receivers.slice(1)){assert.equal(q.energy,0);assert.equal(q.bandEnergy,0);assert.equal(q.nominalDistance,null);assert.equal(q.hit,false);}
});

for(const l of L.slice(2,6))test(l.name+' uses actual absorbers to limit stray spectral transport',()=>{
 const stops=l.walls.filter(w=>w.id.startsWith('spectral-stop-'));
 assert.ok(stops.length>=3);
 assert.ok(stops.some(w=>w.shape==='circle')&&stops.some(w=>w.shape==='polygon'));
 const open=bundle(l,l.solution,l.targets,l.walls.filter(w=>!w.id.startsWith('spectral-stop-'))),shielded=bundle(l);
 assert.equal(shielded.count,5);
 assert.ok(transportedLength(shielded)<transportedLength(open)*.9,'absorbers remove transported light, not only painted brightness');
 assert.ok(shielded.samples.some(r=>r.segments.some(s=>s.termination==='wall'&&s.endSurface.startsWith('wall:spectral-stop-'))));
});
