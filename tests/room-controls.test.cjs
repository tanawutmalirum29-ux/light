const test=require('node:test'),assert=require('node:assert/strict');
const O=require('../src/optics.js'),R=require('../src/room-controls.js');
const near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} ≠ ${b}`);
const receiver=(x,y,i=2,extra={})=>({x,y,i,r:14,minReflections:0,...extra});
const door=(id,x=550,y=300,w=18,h=100)=>({wall:{id,x,y,w,h},center:{x:x+w/2,y:y+h/2}});
const room=(extra={})=>({source:{x:80,y:350,a:0,bandpass:530},solution:[],targets:[receiver(750,350)],walls:[],requiredTypes:[],...extra});
function latchRoom(){
 return room({solution:[O.P('aim','mirror',350,350,-Math.PI/4)],targets:[receiver(350,530)],controls:[
  {id:'key',kind:'latch',initial:0,answer:1,sensor:receiver(350,170),door:door('key-door',300,430,100,18)}
 ]});
}

test('every existing Harbor room keeps its original physical solution',()=>{
 for(const l of require('../src/harbor-levels.js')){
  const answer=(l.controls||[]).map(c=>c.answer),actual=R.resolve(l,answer,l.solution);
  assert.equal(actual.bundle.count,l.targets.length,l.name);
  assert.deepEqual(actual.state,answer,l.name);
  assert.ok(R.valid(l,R.initial(l)));
  for(const p of [...(l.fixed||[]),...l.solution])assert.ok(O.toolFits(p,R.placementWalls(l,answer)),`${l.name}: ${p.id} fits reserved doorways`);
 }
});

test('a light key opens from measured light, stays latched in darkness, and resets',()=>{
 const l=latchRoom(),tool=l.solution[0];
 const blocked=R.resolve(l,R.initial(l),[tool]);assert.deepEqual(blocked.state,[0]);assert.equal(blocked.bundle.count,0);
 const unlocked=R.resolve(l,blocked.state,[{...tool,a:Math.PI/4}]);
 assert.deepEqual(unlocked.state,[1]);assert.equal(unlocked.sensors[0].lit,true);assert.equal(unlocked.bundle.count,0);
 const finished=R.resolve(l,unlocked.state,[tool]);
 assert.deepEqual(finished.state,[1]);assert.equal(finished.sensors[0].lit,false);assert.equal(finished.bundle.count,1);
 assert.deepEqual(R.resolve(l,finished.state,[]).state,[1]);
 assert.deepEqual(R.resolve(l,R.initial(l),[tool]).state,[0]);
 assert.equal(R.isInteractive(l.controls[0]),false);assert.equal(R.nextValue(l.controls[0],0),0);
});

test('a colored light key rejects the wrong color and insufficient energy',()=>{
 const l=latchRoom(),tool={...l.solution[0],a:Math.PI/4};
 assert.equal(R.resolve({...l,source:{...l.source,bandpass:650}},[0],[tool]).state[0],0);
 assert.equal(R.resolve({...l,source:{...l.source,power:.13},controls:[{...l.controls[0],sensor:{...l.controls[0].sensor,precision:{minEnergy:5}}}]},[0],[tool]).state[0],0);
 assert.equal(R.resolve(l,[0],[tool]).state[0],1);
 // Reference metadata cannot override a sensor's actual measurement.
 assert.equal(R.resolve({...l,controls:[{...l.controls[0],answer:0}]},[0],[tool]).state[0],1);
});

test('sensor disks absorb upstream light but never add score stars',()=>{
 const l=latchRoom();l.targets=[receiver(350,120)];
 const result=R.resolve(l,[0],[{...l.solution[0],a:Math.PI/4}]);
 assert.equal(result.sensors[0].lit,true);assert.equal(result.bundle.count,0);
 assert.equal(result.bundle.hits.length,1);assert.equal(result.bundle.receivers.length,1);
 assert.equal(result.allTargets.length,2);
 assert.ok(result.bundle.samples.some(r=>r.segments.some(s=>s.endSurface==='receiver:1')));
 assert.equal(result.bundle.receivers[0].energy,0);
});

test('two live eyes require simultaneous light and close immediately after either feed is lost',()=>{
 const l=room({extraSources:[{x:80,y:180,a:0,bandpass:530},{x:80,y:520,a:0,bandpass:530}],controls:[
  {id:'both',kind:'dual',initial:0,answer:1,sensors:[receiver(350,180),receiver(350,520)],door:door('both-door')}
 ]});
 const open=R.resolve(l,[0],[]);assert.deepEqual(open.state,[1]);assert.equal(open.bundle.count,1);assert.deepEqual(open.sensors.map(s=>s.lit),[true,true]);
 const lost=R.resolve({...l,extraSources:[l.extraSources[0]]},open.state,[]);
 assert.deepEqual(lost.state,[0]);assert.equal(lost.bundle.count,0);assert.deepEqual(lost.sensors.map(s=>s.lit),[true,false]);
 assert.equal(R.isInteractive(l.controls[0]),false);
});

test('dependent light keys settle in physical order and a disconnected circuit stays closed',()=>{
 const first={id:'first',kind:'latch',initial:0,sensor:receiver(400,180),door:door('first-door',250,490,20,60)};
 const second={id:'second',kind:'latch',initial:0,sensor:receiver(400,520),door:door('second-door')};
 const l=room({extraSources:[{x:80,y:180,a:0,bandpass:530},{x:80,y:520,a:0,bandpass:530}],controls:[first,second]});
 const solved=R.resolve(l,[0,0],[]);assert.deepEqual(solved.state,[1,1]);assert.equal(solved.bundle.count,1);assert.equal(solved.stable,true);
 const dark=R.resolve({...l,extraSources:[]},[0,0],[]);assert.deepEqual(dark.state,[0,0]);assert.equal(dark.bundle.count,0);
});

test('a rotating tunnel transports a straight ray and stops the perpendicular or oblique ray',()=>{
 const c={id:'tube',kind:'tunnel',initial:1,answer:0,anchor:{x:400,y:350},length:100,width:80,aperture:24},l=room({controls:[c]});
 assert.equal(R.resolve(l,[0],[]).bundle.count,1);assert.equal(R.resolve(l,[1],[]).bundle.count,0);
 const skew=O.trace({x:250,y:297.5,a:Math.atan2(52.5,150)},[],530,0,R.walls(l,[0]));
 assert.match(skew.blockedBy,/tube-rim/);
 const point=O.P('m','mirror',400,350,Math.PI/2);
 assert.equal(O.toolFits(point,R.placementWalls(l,[0])),false,'tools cannot occupy the turning housing');
 assert.equal(R.nextValue(c,0),1);
});

test('a rail weight never blocks light and opens only the plate it occupies',()=>{
 const c={id:'weight',kind:'weight',initial:0,stops:[{x:200,y:350},{x:300,y:350},{x:400,y:350}],plates:[
  {stop:1,door:door('plate-one',550,300,18,100)},{stop:2,door:door('plate-two',550,130,18,100)}
 ]},l=room({controls:[c]});
 assert.equal(R.resolve(l,[0],[]).bundle.count,0);assert.equal(R.resolve(l,[1],[]).bundle.count,1);assert.equal(R.resolve(l,[2],[]).bundle.count,0);
 assert.deepEqual(R.walls(l,[1]).map(w=>w.id),['plate-two']);
 assert.deepEqual(R.walls(l,[2]).map(w=>w.id),['plate-one']);
 assert.equal(R.walls(l,[1],{index:0,value:1.4}).length,2,'lifting the weight off its plate closes the door');
 assert.equal(R.count(c),3);assert.equal(R.nextValue(c,2),0);
});

test('three-stop and bent rails project drag previews and validate saved parked positions',()=>{
 const c={id:'rail',kind:'rail',initial:2,stops:[{x:100,y:100},{x:200,y:100},{x:200,y:250}],size:{w:20,h:40}},l=room({controls:[c]});
 assert.deepEqual(R.center(c,1.5),{x:200,y:175});near(R.progress(c,{x:220,y:175}),1.5);
 near(R.progress(c,{x:150,y:70}),.5);assert.deepEqual(R.initial(l),[2]);
 assert.equal(R.valid(l,[2]),true);assert.equal(R.valid(l,[1.5]),false);assert.equal(R.valid(l,[3]),false);assert.equal(R.valid(l,[NaN]),false);
});

test('a hole cut in a sliding screen transmits only through the current physical opening',()=>{
 const c={id:'screen',kind:'rail',initial:0,stops:[{x:400,y:350},{x:400,y:390}],size:{w:30,h:120},holes:[{x:-15,y:-12,w:30,h:24}]},l=room({controls:[c]});
 assert.equal(R.walls(l,[0]).length,2);assert.equal(R.resolve(l,[0],[]).bundle.count,1);assert.equal(R.resolve(l,[1],[]).bundle.count,0);
 const preview=R.walls(l,[0],{index:0,value:.5});assert.equal(O.trace(l.source,[],530,0,preview).blockedBy,'screen-panel-0');
 assert.deepEqual(R.center(c,.5),{x:400,y:370});
});

test('filter windows pass existing wavelengths unchanged and absorb rejected bands',()=>{
 const c={id:'wheel',kind:'filter',initial:0,anchor:{x:430,y:450},window:{id:'pane',x:400,y:300,w:18,h:100}},l=room({controls:[c]});
 for(const [value,nm,passes] of [[0,530,true],[1,650,true],[1,530,false],[2,530,true],[2,650,false],[3,470,true],[3,530,false]]){
  const ray=O.trace(l.source,[],nm,0,R.walls(l,[value]));
  assert.equal(ray.blockedBy===null,passes,`${value}, ${nm}`);near(ray.power,1);assert.deepEqual(ray.d,{x:1,y:0});
  assert.ok(ray.segments.every(s=>s.nm===nm));
  if(passes)near(ray.segments.at(-1).b.x,O.B.x+O.B.w);
  else near(ray.segments.at(-1).b.x,400);
  if(value&&passes)assert.equal(ray.segments.at(-1).filters,1,'entering and exiting one pane counts once');
 }
 assert.equal(R.resolve(l,[2],[]).bundle.count,1);assert.equal(R.resolve(l,[1],[]).bundle.count,0);
 assert.equal(R.count(c),4);assert.equal(R.nextValue(c,3),0);
 assert.equal(O.toolFits(O.P('m','mirror',409,350),R.walls(l,[0])),false,'clear pane still occupies physical space');
});

test('filter segments cannot claim an optic that is only encountered farther downstream',()=>{
 const l=room({controls:[{id:'wheel',kind:'filter',initial:2,window:{id:'pane',x:250,y:300,w:18,h:100}}],
  solution:[O.P('unused','mirror',800,350)],targets:[receiver(650,350,2,{requiredTypes:['mirror']})]});
 assert.equal(R.resolve(l,[2],l.solution).bundle.count,0);
 l.targets[0].requiredTypes=[];assert.equal(R.resolve(l,[2],l.solution).bundle.count,1);
});

test('a source selector changes only its mounted emitter direction',()=>{
 const l=room({extraSources:[{x:200,y:150,a:0,bandpass:650}],controls:[{id:'head',kind:'source',initial:0,sourceIndex:0,angles:[Math.PI/2,0]}]});
 assert.equal(R.resolve(l,[0],[]).bundle.count,0);assert.equal(R.resolve(l,[1],[]).bundle.count,1);
 assert.equal(R.sources(l,[1])[1].a,0);assert.equal(l.source.a,0,'authored sources are immutable');
 assert.deepEqual(R.anchor(l.controls[0],0,l),l.source);
});

test('each receiver can require its own optical route through a split circuit',()=>{
 const splitter=O.P('split','beamSplitter',350,350,Math.PI/4),mirror=O.P('fold','mirror',580,350,-Math.PI/4);
 const l=room({solution:[splitter,mirror],requiredTypes:['beamSplitter','mirror'],targets:[
  receiver(350,150,2,{requiredTypes:['beamSplitter'],minReflections:1}),
  receiver(580,540,2,{requiredTypes:['beamSplitter','mirror'],minReflections:1})
 ]});
 assert.equal(R.resolve(l,[],l.solution).bundle.count,2);
 assert.equal(R.resolve(l,[],[splitter]).bundle.count,1);
});

test('short planar splitters and dichroics have the same collision and ray-intersection length',()=>{
 for(const type of ['mirror','beamSplitter','redDichroic','greenDichroic','blueDichroic']){
  const p={...O.P('small',type,350,350),halfLength:18};assert.deepEqual(O.geom(p),[{x:350,y:332},{x:350,y:368}]);
  const missed=O.trace({x:80,y:380,a:0},[p],530);assert.equal(missed.path.length,0);
  const hit=O.trace({x:80,y:350,a:0},[p],530);assert.ok(hit.path.includes(type));
 }
});

test('open door footprints remain reserved and state snapshots round-trip exactly',()=>{
 const l=latchRoom(),state=JSON.parse(JSON.stringify([1]));assert.equal(R.valid(l,state),true);
 const p=O.P('blocked','mirror',350,439,Math.PI/2);
 assert.equal(O.toolFits(p,R.walls(l,state)),true);assert.equal(O.toolFits(p,R.placementWalls(l,state)),false);
 assert.deepEqual(R.resolve(l,state,[]).state,state);
});
