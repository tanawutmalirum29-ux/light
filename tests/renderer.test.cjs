const test=require('node:test');
const assert=require('node:assert/strict');
const R=require('../src/light-renderer.js');

// Inspect the actual generated irradiance pixels without a browser dependency.
// Canvas drawing/compositing is covered separately by visual QA; this harness
// verifies spectral mixing, endpoint support, cache and the soft profile.
function harness(){
 const canvases=[];
 function context(canvas){
  return {canvas,save(){},restore(){},scale(){},translate(){},beginPath(){},arc(){},moveTo(){},lineTo(){},closePath(){},fill(){},fillRect(){},clearRect(){},drawImage(){},createPattern(){return {};},
   createImageData(w,h){return {width:w,height:h,data:new Uint8ClampedArray(w*h*4)};},
   putImageData(image){canvas.image={...image,data:image.data.slice()};}};
 }
 const doc={createElement(){const canvas={width:0,height:0};const ctx=context(canvas);canvas.getContext=()=>ctx;canvases.push(canvas);return canvas;}};
 const renderer=R.create(doc,120,100),output=context({});
 return {renderer,output,canvases,pixel(x,y){const a=canvases[0].image,i=(Math.floor(y/2.5)*a.width+Math.floor(x/2.5))*4;return Array.from(a.data.slice(i,i+4));}};
}
function ray(nm,xyz,a={x:10,y:50},b={x:90,y:50},surfaces={}){
 return {nm,xyz,offset:0,weight:1,segments:[{a,b,power:1,dispersed:true,pathDistance:0,startSurface:'optic:p:exit',endSurface:'wall:stop:0',termination:'wall',...surfaces}]};
}
const brightness=p=>Math.max(...p.slice(0,3));
const violetXYZ=[.04930633849759968,.0026914307587138113,.20506110783135761];

test('radiance has a continuous soft transverse profile and stops at its actual endpoint',()=>{
 const h=harness();h.renderer.setField([ray(550,[.5,1,.1])]);h.renderer.draw(h.output,0,true);
 assert.ok(brightness(h.pixel(50,50))>brightness(h.pixel(50,52.5)));
 assert.ok(brightness(h.pixel(50,52.5))>0);
 assert.equal(brightness(h.pixel(50,57.5)),0);
 assert.equal(brightness(h.pixel(50,65)),0);
 assert.equal(brightness(h.pixel(100,50)),0);
 assert.ok(brightness(h.pixel(85,50))>brightness(h.pixel(90,50)));
});

test('spectral samples mix in linear XYZ before conversion and retain total energy',()=>{
 const a=harness(),b=harness();
 a.renderer.setField([ray(500,[.3,.7,.5]),ray(501,[.8,.2,.1])]);
 b.renderer.setField([ray(500,[1.1,.9,.6])]);
 a.renderer.draw(a.output,0,false);b.renderer.draw(b.output,0,false);
 assert.deepEqual(a.canvases[0].image.data,b.canvases[0].image.data);
 assert.equal(a.renderer.getDiagnostics().rawSegments,2);
 assert.equal(a.renderer.getDiagnostics().segments,1);
});

test('weak stray radiance recedes smoothly while dense beams remain bright',()=>{
 const values=[.1,1,10].map(power=>{const h=harness();const sample=ray(550,[.5,1,.1]);sample.segments[0].power=power;h.renderer.setField([sample]);h.renderer.draw(h.output,0,false);return brightness(h.pixel(50,50));});
 assert.ok(values[0]>0,'the display shoulder should not impose a hard transport cutoff');
 assert.ok(values[1]>values[0]&&values[2]>values[1]);
 assert.ok(values[0]<values[1]*.1,'sparse light should not be amplified into a luminous sheet');
 assert.ok(values[2]>120,'dense main beams must remain readable');
});

test('dim chromatic beam stays traceable while sparse stray light stays faint',()=>{
 const h=harness(),sample=ray(410,violetXYZ);h.renderer.setField([sample]);h.renderer.draw(h.output,0,false);
 const core=h.pixel(50,50);assert.ok(core[2]>=25&&core[2]<=50,`violet core ${core}`);
 assert.ok(core[0]>0&&core[0]<core[2]&&core[1]===0,'the chromatic hue must be retained');
 assert.equal(brightness(h.pixel(50,65)),0);assert.equal(brightness(h.pixel(100,50)),0);
 sample.segments[0].power=.05;h.renderer.setField([sample]);h.renderer.draw(h.output,0,false);
 assert.ok(brightness(h.pixel(50,50))<5,'low-power stray light must not become a bright trace');
});

test('chromatic display response is monotonic through the compensation transitions',()=>{
 const h=harness(),sample=ray(410,violetXYZ);let previous=-1;
 for(const power of [.025,.05,.1,.15,.2,.3,.5,.75,1,1.5,2,3,4,6,8,12,20,32,64,100]){
  sample.segments[0].power=power;h.renderer.setField([sample]);h.renderer.draw(h.output,0,false);
  const value=brightness(h.pixel(50,50));assert.ok(value>=previous,`power ${power}: ${value} < ${previous}`);previous=value;
 }
});

test('equivalent split-ray quadrature preserves compensated color, power and support',()=>{
 const a=harness(),b=harness(),whole=ray(410,violetXYZ);
 const first=ray(410,violetXYZ),second=ray(410,violetXYZ);first.weight=second.weight=.5;
 // Different sample identifiers deliberately prevent geometry coalescing.
 first.offset=-1;second.offset=1;
 a.renderer.setField([whole]);b.renderer.setField([first,second]);a.renderer.draw(a.output,0,false);b.renderer.draw(b.output,0,false);
 assert.deepEqual(a.canvases[0].image.data,b.canvases[0].image.data);
});

test('display radiance never favors a target color or receiver-bound path',()=>{
 for(const color of [[.5,1,.1],violetXYZ]){
  const a=harness(),b=harness();
  a.renderer.setField([ray(530,color,undefined,undefined,{termination:'wall',endSurface:'wall:stop:0'})]);
  b.renderer.setField([ray(650,color,undefined,undefined,{termination:'receiver',endSurface:'receiver:0'})]);
  a.renderer.draw(a.output,0,true);b.renderer.draw(b.output,0,true);
  assert.deepEqual(a.canvases[0].image.data,b.canvases[0].image.data);
 }
});

test('different endpoints and disconnected paths are never filled across the gap',()=>{
 const h=harness();
 h.renderer.setField([
  ray(550,[.5,1,.1],{x:10,y:50},{x:40,y:50},{endSurface:'wall:left:0'}),
  ray(551,[.5,1,.1],{x:60,y:50},{x:90,y:50},{startSurface:'optic:m:exit',endSurface:'receiver:0'})
 ]);
 h.renderer.draw(h.output,0,true);
 assert.equal(brightness(h.pixel(50,50)),0);
 assert.equal(h.renderer.getDiagnostics().segments,2);
});

test('atmospheric motion leaves cached optical energy and geometry unchanged',()=>{
 const h=harness();h.renderer.setField([ray(550,[.5,1,.1])]);h.renderer.draw(h.output,0,true);
 const image=h.canvases[0].image.data.slice();
 h.renderer.draw(h.output,4,true);h.renderer.draw(h.output,4,false);
 assert.equal(h.renderer.getDiagnostics().rebuilds,1);
 assert.deepEqual(h.canvases[0].image.data,image);
 h.renderer.setField([ray(550,[.5,1,.1],{x:10,y:30},{x:90,y:30})]);h.renderer.draw(h.output,4,true);
 assert.equal(h.renderer.getDiagnostics().rebuilds,2);
 assert.equal(brightness(h.pixel(50,50)),0);
 assert.ok(brightness(h.pixel(50,30))>0);
});

test('a DOM-only host can run scene tests without a raster canvas',()=>{
 const r=R.create({createElement:()=>({})});r.setField([]);r.draw({},0,true);
 assert.equal(r.getDiagnostics().available,false);
});
