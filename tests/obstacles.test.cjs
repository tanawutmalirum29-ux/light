const test=require('node:test');
const assert=require('node:assert/strict');
const O=require('../src/optics.js');
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);

test('round obstacles absorb at the exact circle surface, including an oblique hit',()=>{
 const wall={id:'pillar',shape:'circle',x:250,y:350,r:30};
 for(const offset of [0,15,29]){
  const ray=O.trace({x:65,y:350,a:0},[],530,offset,[wall]);
  assert.equal(ray.blockedBy,'pillar');
  const end=ray.segments.at(-1);
  near(end.b.x,250-Math.sqrt(900-offset*offset));
  near(end.b.y,350+offset);
  assert.equal(end.termination,'wall');
 }
 assert.equal(O.trace({x:65,y:350,a:0},[],530,31,[wall]).blockedBy,null);
 assert.equal(O.spectralBundle({x:65,y:350,a:0},[],[{x:350,y:350,r:9}],[wall]).receivers[0].energy,0);
});

test('polygon islands use their silhouette, not their bounding rectangle',()=>{
 const wall={id:'island',shape:'polygon',points:[{x:220,y:280},{x:280,y:350},{x:220,y:420},{x:190,y:350}]};
 const ray=O.trace({x:65,y:350,a:0},[],530,0,[wall]);
 near(ray.segments[0].b.x,190);
 assert.equal(ray.blockedBy,'island');
 assert.ok(!O.inWall({x:195,y:285},wall));
 assert.ok(O.inWall({x:230,y:350},wall));
 assert.equal(O.trace({x:65,y:282,a:0},[],530,0,[wall]).blockedBy,'island');
 assert.equal(O.trace({x:65,y:275,a:0},[],530,0,[wall]).blockedBy,null);
});

test('tool placement checks circle interiors, polygon crossings and four-unit clearance',()=>{
 const disk={id:'disk',shape:'circle',x:250,y:350,r:8};
 assert.ok(!O.toolFits(O.P('p','prism',250,350),[disk]));
 assert.ok(!O.toolFits(O.P('m','mirror',260,350),[disk]));
 assert.ok(O.toolFits(O.P('m','mirror',263,350),[disk]));
 const barrier={id:'diagonal',shape:'polygon',points:[{x:200,y:300},{x:210,y:300},{x:280,y:400},{x:270,y:400}]};
 assert.ok(!O.toolFits(O.P('m','mirror',240,350),[barrier]));
 assert.ok(O.toolFits(O.P('m','mirror',310,350),[barrier]));
});

test('transport metadata identifies real endpoint surfaces and absorbing receivers',()=>{
 const mirror=O.P('m','mirror',250,350,Math.PI/2);
 const rays=O.spectralBundle({x:65,y:350,a:0},[],[{x:450,y:350,r:9}]);
 for(const r of rays.samples){
  assert.equal(r.xyz.length,3);
  const s=r.segments.at(-1);
  assert.equal(s.startSurface,'source');
  assert.equal(s.endSurface,'receiver:0');
  assert.equal(s.termination,'receiver');
  assert.equal(s.pathDistance,0);
 }
 const path=O.trace({x:65,y:400,a:0},[mirror],530);
 for(let i=0;i<path.segments.length;i++){
  const s=path.segments[i];
  assert.ok(s.endSurface);
  assert.ok(Number.isFinite(s.pathDistance));
  if(i)assert.ok(s.pathDistance>path.segments[i-1].pathDistance);
 }
});

test('curved mirror normals follow the exact circle continuously, without facet bands',()=>{
 for(const type of ['concaveMirror','convexMirror']){
  const mirror=O.P('m',type,250,350,Math.PI),source={x:65,y:350,a:0};
  let previous=null;
  for(let offset=14;offset<=16;offset+=.02){
   const ray=O.trace(source,[mirror],530,offset),u=offset/160;
   near(ray.d.x,-1+2*u*u);
   near(ray.d.y,(type==='concaveMirror'?-1:1)*2*u*Math.sqrt(1-u*u));
   assert.equal(ray.segments[0].endSurface,'optic:m:arc');
   if(previous){const delta=O.dist(ray.d,previous);assert.ok(delta>1e-5&&delta<.001);}
   previous=ray.d;
  }
 }
});

test('lens intersections stay on exact circular surfaces and obey Snell at entry',()=>{
 const source={x:65,y:350,a:0},base=Math.sqrt(108*108-62*62);
 for(const type of ['convexLens','concaveLens']){
  const lens=O.P('l',type,250,350),ray=O.trace(source,[lens],530,15);
  const hit=ray.segments[0].b,center={x:250+(type==='convexLens'?base-6:-(25+base)),y:350};
  near(O.dist(hit,center),108);
  const n=O.unit(O.sub(hit,center)),incoming=O.unit(O.sub(hit,ray.segments[0].a)),inside=O.unit(O.sub(ray.segments[1].b,ray.segments[1].a));
  near(Math.abs(O.cross(incoming,n)),O.glass(type,530)*Math.abs(O.cross(inside,n)));
  assert.equal(ray.segments[0].endSurface,'optic:l:side-1');
  assert.equal(ray.segments[1].endSurface,'optic:l:side1');
 }
});
