const test=require('node:test'),assert=require('node:assert/strict');
const O=require('../src/optics.js'),R=require('../src/room-controls.js'),F=require('../src/visual-feedback.js');
const target=(x,y)=>({x,y,i:2,r:14,minReflections:0});
const door={wall:{id:'key-door',x:300,y:430,w:100,h:18},center:{x:350,y:439}};
const latchRoom=()=>({source:{x:80,y:350,a:0,bandpass:530},solution:[O.P('aim','mirror',350,350,-Math.PI/4)],targets:[target(350,530)],walls:[],controls:[{id:'key',kind:'latch',sensor:target(350,170),door}],requiredTypes:[]});
function context(){
 const operations=[],stack=[];let ctx;
 const base={globalAlpha:1,operations,save(){stack.push(1);},restore(){assert.ok(stack.length,'balanced canvas save');stack.pop();},measureText:s=>({width:s.length*6}),createRadialGradient(...args){const gradient={kind:'radial-gradient',args,stops:[]};operations.push(gradient);return {addColorStop(offset,color){gradient.stops.push({offset,color});}};},fillText(text,x,y){operations.push({kind:'text',text,x,y});}};
 ctx=new Proxy(base,{get(object,key){if(key in object)return object[key];return (...args)=>operations.push({kind:key,args});},set(object,key,value){object[key]=value;return true;}});
 return {ctx,operations,stack};
}
function freeze(value){if(value&&typeof value==='object'){Object.freeze(value);for(const child of Object.values(value))freeze(child);}return value;}
test('latch presentation preserves stored state when its real incident light disappears',()=>{
 const scene=latchRoom(),tool=scene.solution[0],feedback=F.create();
 const closed=R.resolve(scene,[0],[tool]);feedback.reset(scene,closed.state,closed.sensors,closed.bundle.hits);
 const opened=R.resolve(scene,closed.state,[{...tool,a:Math.PI/4}]);feedback.sync(scene,opened.state,opened.sensors,opened.bundle.hits);
 assert.equal(feedback.read().controls[0].open,true);assert.equal(feedback.read().controls[0].litCount,1);assert.equal(feedback.read().controls[0].openAge,0);
 feedback.advance(.1);
 const stored=R.resolve(scene,opened.state,[tool]);feedback.sync(scene,stored.state,stored.sensors,stored.bundle.hits);
 const c=feedback.read().controls[0];assert.equal(c.open,true);assert.equal(c.litCount,0);assert.equal(c.openAge,.1);
 const {ctx,operations,stack}=context();feedback.drawForeground(ctx,{scene,placed:[tool],walls:stored.walls,angle:-Math.PI/2});
 assert.ok(operations.some(op=>op.kind==='text'&&op.text==='STORED'));assert.equal(stack.length,0);
});
test('live dual count loses an eye immediately and never keeps a false open state',()=>{
 const scene={source:{x:80,y:350,a:0,bandpass:530},extraSources:[{x:80,y:180,a:0,bandpass:530},{x:80,y:520,a:0,bandpass:530}],targets:[target(750,350)],walls:[],controls:[{id:'eyes',kind:'dual',sensors:[target(350,180),target(350,520)],door:{wall:{x:550,y:300,w:18,h:100}}}]};
 const on=R.resolve(scene,[0],[]),feedback=F.create();feedback.reset(scene,on.state,on.sensors,on.bundle.hits);
 assert.equal(feedback.read().controls[0].litCount,2);
 // Use the same authored scene with a measured loss, as the production frame
 // does while its movable optics interrupt one of the source paths.
 const loss=R.resolve({...scene,extraSources:[scene.extraSources[0]]},on.state,[]);feedback.sync(scene,loss.state,loss.sensors,loss.bundle.hits);
 assert.equal(feedback.read().controls[0].open,false);assert.equal(feedback.read().controls[0].litCount,1);
 const {ctx,operations}=context();feedback.drawForeground(ctx,{scene,angle:-Math.PI/2,walls:loss.walls});
 assert.ok(operations.some(op=>op.kind==='text'&&op.text==='1 / 2'));
 // A cyclic or fail-closed room resolver remains authoritative even if all
 // reported sensors happen to be lit in its final diagnostic sample.
 feedback.sync(scene,[0],on.sensors,[]);assert.equal(feedback.read().controls[0].open,false);
});
test('only genuine target hits drive environmental glow, never receiver energy or passive sensors',()=>{
 const scene=latchRoom(),opened=R.resolve(scene,[0],[{...scene.solution[0],a:Math.PI/4}]),feedback=F.create();
 feedback.reset(scene,opened.state,opened.sensors,[false]);feedback.advance(1);
 assert.deepEqual(feedback.read().receiverGlows,[0]);
 const {ctx,operations}=context();feedback.drawBackground(ctx,{scene,room:opened.state,sensors:opened.sensors,hits:[false],receivers:[{energy:1e8,hex:'#55ef9d'}]});
 const targetGlow=operations.filter(op=>op.kind==='fillRect').filter(op=>op.args[0]===scene.targets[0].x-116);assert.equal(targetGlow.length,0);
 feedback.sync(scene,opened.state,opened.sensors,[true]);feedback.advance(.5);assert.ok(feedback.read().receiverGlows[0]>.9);
 feedback.sync(scene,opened.state,opened.sensors,[false]);const dark=context();feedback.drawBackground(dark.ctx,{scene});
 assert.equal(dark.operations.some(op=>op.kind==='fillRect'&&op.args[0]===scene.targets[0].x-116),false,'stale bloom cannot imply a still-valid hit');
});
test('mixed and broadband ambience uses measured spectral color instead of a bookkeeping band',()=>{
 const mixed=require('../src/cinematic-puzzles.js').find(scene=>scene.puzzleSourceNumber===179);
 const broadband={source:{x:80,y:350,a:0},targets:[{...target(500,350),mode:'broadband'}],walls:[],controls:[]};
 const simple={...broadband,source:{...broadband.source,bandpass:530},targets:[target(500,350)]};
 for(const scene of [mixed,broadband,simple]){
  const simulation=R.resolve(scene,(scene.controls||[]).map(c=>c.answer??c.initial??0),scene.solution||[]);
  assert.ok(simulation.bundle.hits.every(Boolean),'the ambient source is a genuinely solved optical scene');
  const feedback=F.create({reducedMotion:true});feedback.reset(scene,simulation.state,simulation.sensors,simulation.bundle.hits);
  const {ctx,operations}=context();feedback.drawBackground(ctx,{scene,receivers:simulation.bundle.receivers});
  for(const [i,t] of scene.targets.entries()){
   const gradient=operations.find(op=>op.kind==='radial-gradient'&&op.args[0]===t.x&&op.args[1]===t.y&&op.args[5]===116);
   assert.ok(gradient,'a true hit creates local ambience');
   const measured=t.mode==='mixed'||t.mode==='broadband';
   const hex=measured?simulation.bundle.receivers[i].hex:O.colors[t.i].hex;
   const rgb=[1,3,5].map(offset=>parseInt(hex.slice(offset,offset+2),16));
   assert.equal(gradient.stops[0].color,`rgba(${rgb.join(',')},0.105)`);
   if(measured)assert.notEqual(hex,O.colors[t.i].hex,'the fixture distinguishes measured spectrum from target indexing');
  }
 }
});
test('repeated solver synchronizations do not restart activation animations',()=>{
 const scene=latchRoom(),feedback=F.create(),off=R.resolve(scene,[0],[scene.solution[0]]),on=R.resolve(scene,[0],[{...scene.solution[0],a:Math.PI/4}]);
 feedback.reset(scene,off.state,off.sensors);feedback.sync(scene,on.state,on.sensors);feedback.advance(.3);
 for(let i=0;i<20;i++)feedback.sync(scene,on.state,on.sensors);
 assert.equal(feedback.read().controls[0].sensors[0].signalAge,.3);
 feedback.advance(2);assert.ok(feedback.read().controls[0].sensors[0].signalAge>.92);
 feedback.reset(scene,on.state,on.sensors);assert.equal(feedback.read().controls[0].openAge,99,'restoring a snapshot does not replay its achievement');
});
test('drawing a different scene is stateless and cannot leak preview state into play',()=>{
 const live=latchRoom(),feedback=F.create(),off=R.resolve(live,[0],[live.solution[0]]);feedback.reset(live,off.state,off.sensors);
 const before=feedback.read(),preview={...latchRoom(),name:'preview'},on=R.resolve(preview,[0],[{...preview.solution[0],a:Math.PI/4}]);
 const {ctx,stack}=context();feedback.draw(ctx,{scene:preview,room:on.state,sensors:on.sensors,hits:on.bundle.hits,placed:preview.solution});
 assert.deepEqual(feedback.read(),before);assert.equal(stack.length,0);
 feedback.sync(preview,on.state,on.sensors,on.bundle.hits);assert.equal(feedback.read().controls[0].openAge,99,'new scene resets stale animation');
});
test('a partial draw override preserves the synchronized room state',()=>{
 const scene=latchRoom(),feedback=F.create(),on=R.resolve(scene,[0],[{...scene.solution[0],a:Math.PI/4}]);feedback.reset(scene,on.state,on.sensors,[]);
 const {ctx,operations}=context();feedback.drawForeground(ctx,{scene,hits:[false],angle:-Math.PI/2});
 assert.ok(operations.some(op=>op.kind==='text'&&op.text==='STORED'));
});
test('feedback accepts frozen optical inputs and returns independent snapshots',()=>{
 const scene=latchRoom(),simulation=R.resolve(scene,[0],[{...scene.solution[0],a:Math.PI/4}]);
 freeze(scene);freeze(simulation);const feedback=F.create();feedback.reset(scene,simulation.state,simulation.sensors,simulation.bundle.hits);
 feedback.sync(scene,simulation.state,simulation.sensors,simulation.bundle.hits);feedback.advance(.2);
 const snapshot=feedback.read();snapshot.controls[0].door.x=-1;snapshot.controls[0].sensors[0].target.x=-1;snapshot.hits[0]=true;
 const {ctx,stack}=context();feedback.draw(ctx,{scene,room:simulation.state,sensors:simulation.sensors,hits:simulation.bundle.hits,placed:scene.solution,walls:simulation.walls});
 assert.equal(feedback.read().controls[0].door.x,350);assert.equal(feedback.read().controls[0].sensors[0].target.x,350);assert.equal(feedback.read().hits[0],false);assert.equal(stack.length,0);
});
test('reduced motion keeps status while suppressing moving packets and door celebration',()=>{
 const scene=latchRoom(),feedback=F.create({reducedMotion:true,language:'th'}),off=R.resolve(scene,[0],[scene.solution[0]]),on=R.resolve(scene,[0],[{...scene.solution[0],a:Math.PI/4}]);
 feedback.reset(scene,off.state,off.sensors);feedback.sync(scene,on.state,on.sensors);feedback.advance(.2);
 const a=context(),b=context();feedback.draw(a.ctx,{scene,angle:-Math.PI/2});feedback.advance(.2);feedback.draw(b.ctx,{scene,angle:-Math.PI/2});
 assert.deepEqual(a.operations,b.operations);assert.ok(a.operations.some(op=>op.kind==='text'&&op.text==='เก็บแล้ว'));
});
test('dense or edge-adjacent rooms never force status panels over real tools or targets',()=>{
 const scene=latchRoom();scene.targets=[{x:350,y:439,r:240,i:2}];
 const feedback=F.create(),measurement=[{controlIndex:0,sensorIndex:0,target:scene.controls[0].sensor,lit:false}];feedback.reset(scene,[0],measurement);
 const {ctx,operations}=context();feedback.drawForeground(ctx,{scene,angle:-Math.PI/2});
 assert.equal(operations.some(op=>op.kind==='text'),false,'suppresses a badge when every nearby location covers the receiver');
});
