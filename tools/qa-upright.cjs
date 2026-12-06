// Capture real controller states for upright mirror placement. Native Canvas
// checks the production painter, not browser layout, WebAudio or Studio capture.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const assert=require('node:assert/strict');
const {create}=require('../tests/game-harness.cjs');
const output=path.resolve(process.env.LIGHT_QA_OUTPUT||'docs/previews/upright');
const physical=create(),paint=create({render:true,renderScale:.5});
const {g}=physical,O=g.LightOptics,P=g.LightPortrait,C=g.LightChoreography;
const sourceFiles=['src/choreography.js','src/game.js','src/portrait-layout.js','src/shot-profiles.js','src/visual-feedback.js','src/puzzle-catalog.js'];
const sourceHashes=Object.fromEntries(sourceFiles.map(file=>[file,crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname,'..',file))).digest('hex')]));
const drawnTexts=new Set(),context=paint.canvas.getContext('2d'),originalFillText=context.fillText;
context.fillText=function(text,...args){
 const value=String(text);
 assert.ok(!/[\u0e00-\u0e7f]/u.test(value),'A native preview attempted to paint Thai text: '+value);
 if(value.trim())drawnTexts.add(value);
 return originalFillText(text,...args);
};
fs.mkdirSync(output,{recursive:true});

function setup(number){
 physical.set('shotPreset','short');physical.set('audio',false);
 const id=g.LightCampaignOrder[number-1];physical.set('level',String(id));
 const saved=physical.registration.snapshot.save();
 assert.equal(saved.openingPlacement,'upright');
 return {id,scene:g.LightLevels[id],route:C.openingFrom(id,saved.openingOrigin,false,saved.openingPace,saved.openingPlacement)};
}
function capture(spec,shot,route,id){
 for(let frame=0;physical.get().elapsed+1e-9<shot.time&&frame<6000;frame++){
  assert.equal(physical.get().complete,false,'The requested physical state must occur before the puzzle ends');
  physical.step(1,1000/60);
 }
 const state=physical.get(),saved=physical.registration.snapshot.save();
 const tool=state.objects.find(p=>p.id===spec.tool),pose=C.sample(state.elapsed,id,false,route);
 const screenAngle=O.angleDiff(0,tool.a+P.angleFor(id));
 if(tool.placed)assert.ok(O.toolFits(tool,state.walls),'The recorded tool intersects an active wall');
 if(shot.label==='held-upright'){
  assert.equal(tool.placed,false);assert.equal(pose.kind,'lift');assert.ok(Math.abs(screenAngle)<1e-9);
 }else if(shot.label==='placed-upright'){
  assert.equal(tool.placed,true);assert.ok(Math.abs(screenAngle)<1e-9);assert.equal(pose.cursor.down,false);
 }else if(shot.label==='handle-turn'){
  assert.equal(tool.placed,true);assert.equal(pose.kind,'rotate');assert.equal(pose.cursor.down,true);
  const handle={x:tool.x+83*Math.cos(tool.a),y:tool.y+83*Math.sin(tool.a)};
  assert.ok(O.dist(pose.cursor,handle)<1e-6,'The cursor must stay on the actual handle while rotating');
 }
 paint.registration.snapshot.restore(saved);
 const filename=String(spec.number).padStart(3,'0')+'-'+shot.label+'.png';
 fs.writeFileSync(path.join(output,filename),paint.canvas.toBuffer('image/png'));
 return {label:shot.label,file:filename,elapsed:state.elapsed,playTime:state.playTime,
  screenAngleDegrees:screenAngle*180/Math.PI,tool:{id:tool.id,type:tool.type,x:tool.x,y:tool.y,a:tool.a,placed:tool.placed},
  cursor:{x:pose.cursor.x,y:pose.cursor.y,down:pose.cursor.down},room:Array.from(state.room),hits:state.hits,
  complete:state.complete,openingPlacement:saved.openingPlacement};
}
function sceneShots(spec){
 const {id,scene,route}=setup(spec.number);let time=0;
 const steps=route.steps.map((step,index)=>{const result={kind:step[0],duration:step[1],args:step.slice(3),start:time,index};time+=step[1];return result;});
 const lift=steps.find(step=>step.kind==='lift'&&step.args[0]===spec.tool);
 assert.ok(lift,'Missing upright lift for '+spec.number+'/'+spec.tool);
 const turn=steps.find(step=>step.index>lift.index&&step.kind==='rotate'&&step.args[0]===spec.tool);
 assert.ok(turn,'Missing visible handle turn for '+spec.number+'/'+spec.tool);
 const drag=steps.find(step=>step.index>turn.index&&step.kind==='drag'&&step.args[0]===spec.tool);
 const shots=[
  {label:'held-upright',time:lift.start+lift.duration*.52},
  {label:'placed-upright',time:lift.start+lift.duration+.07},
  {label:'handle-turn',time:turn.start+turn.duration*.52}
 ];
 if(spec.staging){assert.ok(drag,'Expected aligned slide after safe staging');shots.push({label:'aligned-placement',time:drag.start+drag.duration+.02});}
 const actual=shots.map(shot=>capture(spec,shot,route,id));
 const stage={x:lift.args[3],y:lift.args[4]},goal=scene.solution.find(tool=>tool.id===spec.tool);
 for(let frame=0;!physical.get().complete&&frame<6000;frame++)physical.step(1,1000/60);
 const finished=physical.get();
 assert.equal(finished.complete,true,'The sampled puzzle must also complete through its real receivers');
 assert.equal(finished.hits,scene.targets.length);
 const activePlacement=(route.placements||[]).find(window=>finished.elapsed>=window.start&&finished.elapsed<window.end);
 assert.equal(activePlacement,undefined,'The puzzle cannot finish inside an unfinished mirror-placement bundle');
 const reference=g.LightCampaignReplay.replay(scene),errors=finished.objects.filter(tool=>O.isMirror(tool.type)).map(tool=>{
  const target=reference.tools.find(other=>other.id===tool.id);
  return {id:tool.id,distance:O.dist(tool,target),angle:Math.abs(O.angleDiff(tool.a,target.a))};
 });
 for(const error of errors){assert.ok(error.distance<1e-6,'A mirror finished at its temporary staging point');assert.ok(error.angle<1e-6,'A mirror finished before its final handle rotation');}
 console.log('Rendered upright sequence '+spec.number+' / '+spec.tool);
 return {number:spec.number,internalId:id,title:scene.puzzle.titleEn,toolId:spec.tool,staging:!!spec.staging,
  stage,goal:{x:goal.x,y:goal.y,a:goal.a},stageDistance:Math.hypot(stage.x-goal.x,stage.y-goal.y),shots:actual,
  completion:{elapsed:finished.elapsed,hits:finished.hits,expectedHits:scene.targets.length,placementActive:false,mirrorPoseErrors:errors}};
}
async function sheet(file,scenes,columns){
 const tileWidth=300,tileHeight=566,canvas=paint.native.createCanvas(columns*tileWidth,scenes.length*tileHeight),ctx=canvas.getContext('2d');
 ctx.fillStyle='#07121e';ctx.fillRect(0,0,canvas.width,canvas.height);
 for(const [row,scene] of scenes.entries())for(const [column,shot] of scene.shots.entries()){
  const x=column*tileWidth,y=row*tileHeight,img=await paint.native.loadImage(path.join(output,shot.file));
  ctx.drawImage(img,x+3,y+35,tileWidth-6,(tileWidth-6)*16/9);
  ctx.fillStyle='#d9edf2';ctx.font='12px "Light Latin", sans-serif';
  ctx.fillText('LEVEL '+scene.number+' / '+shot.label.replaceAll('-',' ').toUpperCase(),x+9,y+14);
  ctx.fillStyle='#82b7c1';ctx.font='10px "Light Latin", sans-serif';
  ctx.fillText('Screen angle '+shot.screenAngleDegrees.toFixed(1)+' deg',x+9,y+29);
 }
 fs.writeFileSync(path.join(output,file),canvas.toBuffer('image/jpeg',92));
}
async function main(){
 const scenes=[{number:7,tool:'split'},{number:8,tool:'route-1'},{number:9,tool:'coating'},
  {number:144,tool:'m2',staging:true},{number:57,tool:'aim',staging:true}].map(sceneShots);
 await sheet('upright-sequence-7-9.jpg',scenes.slice(0,3),3);
 await sheet('upright-staging-144-57.jpg',scenes.slice(3),4);
 const report={engine:'Production controller and native Canvas',raster:[540,960],logicalCanvas:[1080,1920],language:'English',
  languageCheck:'Every Canvas fillText call in the targeted captures was checked for Thai characters; none were painted.',
  limitations:['Native output does not validate browser layout, WebAudio, hardware input or actual Studio capture.'],
  sourceHashes,scenes,drawnTexts:Array.from(drawnTexts).sort()};
 fs.writeFileSync(path.join(output,'upright-report.json'),JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({output,scenes:scenes.length,paintedTextSamples:drawnTexts.size}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
