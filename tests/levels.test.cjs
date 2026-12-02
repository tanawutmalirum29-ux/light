const test=require('node:test');
const assert=require('node:assert/strict');
const O=require('../src/optics.js');
const L=require('../src/levels.js');
const C=require('../src/choreography.js');

const required=l=>l.requiredTypes||l.solution.map(p=>p.type);
const inBoard=p=>p.x>=O.B.x&&p.x<=O.B.x+O.B.w&&p.y>=O.B.y&&p.y<=O.B.y+O.B.h;

test('fourteen authored scenes include separate return paths and several optical tool types',()=>{
 assert.equal(L.length,14);
 assert.equal(new Set(L.map(l=>l.name)).size,14);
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

for(let i=2;i<L.length;i++){
 const l=L[i], total=l.targets.length;
 const bundle=(tools,sources=O.sourcesFor(l))=>O.spectralBundle(sources,[...(l.fixed||[]),...tools],l.targets,l.walls,required(l));
 test(l.name+' collects every required spectral band and needs every tool',()=>{
  const solved=bundle(l.solution);
  assert.equal(solved.count,total);
  for(const [index,target] of l.targets.entries()){
   const band=target.i,q=solved.receivers[index];
   assert.equal(q.dominant,band);
   assert.ok(q.guided[band]>=1);
   assert.ok(q.purity>.5);
   assert.ok(q.maxNm>q.minNm,'finite spectral bandwidth reaches each receiver');
  }
  for(const p of l.solution){
   assert.ok(O.geom(p).every(inBoard),'full '+p.id+' geometry inside board');
   assert.ok(O.toolFits(p,l.walls),'tool does not cross obstacle');
   assert.ok(bundle(l.solution.filter(q=>q.id!==p.id)).count<total,'removing '+p.id+' loses a receiver');
  }
  assert.equal(bundle([]).count,0);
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
