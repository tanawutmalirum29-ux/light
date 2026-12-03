const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const O=require('../src/optics.js'),P=require('../src/portrait-layout.js'),R=require('../src/room-controls.js');
const L=require('../src/levels.js'),X=require('../src/campaign-replay.js'),D=require('../src/cinematic-director.js');
const C=require('../src/choreography.js');
const close=(a,b,e=1e-8)=>assert.ok(Math.abs(a-b)<e,`${a} != ${b}`);

function cinematic(source,extra={}){
 const level=structuredClone(L[source]);
 Object.assign(level,{revision:'cinematic-216-1',puzzle:{theme:'observatory',difficulty:'medium',opening:'เส้นทางที่ขาด',turningPoint:'ทางใหม่เปิดแล้ว',ending:'แสงครบทุกจุด'},cinematic:{openingHold:.72,finalHold:3.4,turningPoints:[0]},...extra});
 const levels=L.slice();levels.push(level);
 const g={LightLevels:levels,LightOptics:O,LightPortrait:P,LightRoomControls:R,LightCampaignReplay:X,LightCinematicDirector:D};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../src/choreography.js'),'utf8'),g);
 return {level,id:levels.length-1,C:g.LightChoreography};
}

test('legacy recordings keep their authored timelines and poses',()=>{
 for(const [id,duration] of [[0,31.6],[7,12.4],[216,6.6],[228,6.4],[252,8.3],[300,8.7],[360,7.8],[402,7.8],[431,26.72]])close(C.durationFor(id),duration);
});

test('first frame does not collision-check hundreds of unopened scenes and revisits reuse the plan',()=>{
 let collisionChecks=0;
 const optics={...O,toolFits(...args){collisionChecks++;return O.toolFits(...args);}};
 const g={LightLevels:L.slice(),LightOptics:optics,LightPortrait:P,LightRoomControls:R,LightCampaignReplay:X,LightCinematicDirector:D};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../src/choreography.js'),'utf8'),g);
 assert.equal(collisionChecks,0,'loading the director must leave unselected collision scans deferred');
 const choreography=g.LightChoreography,first=choreography.stepsFor(431),duration=choreography.durationFor(431),count=collisionChecks;
 assert.ok(count>0,'selecting a scene still validates its movement paths');
 assert.equal(choreography.stepsFor(431),first);close(choreography.durationFor(431),duration);
 assert.equal(collisionChecks,count,'revisiting an unchanged scene reuses its verified path');
 assert.equal(choreography.stepsFor(99999),choreography.steps);
 close(choreography.durationFor(99999),choreography.duration);
 const unknown=choreography.sample(choreography.duration,99999),known=choreography.sample(choreography.duration,0);
 assert.deepEqual(JSON.parse(JSON.stringify(unknown.tools)),JSON.parse(JSON.stringify(known.tools)));
});

test('cinematic timing follows distance and angle, with finite bounded values',()=>{
 for(const kind of ['move','lift','drag','rail']){
  const short=D.timing(kind,{distance:20}),medium=D.timing(kind,{distance:200}),long=D.timing(kind,{distance:900});
  assert.ok(short<=medium&&medium<=long,kind+' should read as a longer move');
  assert.ok(long<=1.85);
  assert.ok(Number.isFinite(D.timing(kind,{distance:NaN})));
 }
 assert.ok(D.timing('rotate',{angle:.05})<D.timing('rotate',{angle:1}));
 assert.ok(D.timing('hold',{critical:true})>=.45);
 assert.ok(D.timing('hold',{critical:false})<D.timing('hold',{critical:true}));
 assert.throws(()=>D.timing('teleport'),/Unknown cinematic action/);
});

test('profile honors authored scene beats and keeps invalid overrides usable',()=>{
 const p=D.profile({puzzle:{difficulty:'mega',theme:'lighthouse'},cinematic:{openingHold:-2,finalHold:Infinity,cadence:NaN,turningPoints:[0,-1,2.5,'4',4]}});
 assert.equal(p.openingHold,.45);assert.equal(p.finalHold,4.5);assert.equal(p.cadence,1.04);
 assert.deepEqual(p.turningPoints,[0,4]);assert.equal(p.palette.id,'lighthouse');
 for(const key of ['background','board','border','accent','muted','grid'])assert.match(p.palette[key],/^#[0-9a-f]{6,8}$/i);
 assert.ok(Object.isFrozen(p)&&Object.isFrozen(p.palette));
 assert.equal(D.themeFor({puzzle:{sourceNumber:209}}).id,'lighthouse');
});

test('cinematic pickups show the real portrait tray and release only at the authored pose',()=>{
 const {C:cin,id,level}=cinematic(431),steps=cin.stepsFor(id);let time=0,lifts=0;
 for(const [kind,duration,,...a] of steps){
  if(kind==='lift'){
   const i=level.solution.findIndex(p=>p.id===a[0]),tray=P.toolTrayPos(i,level.solution);
   const before=cin.sample(time+duration*.5,id),start=cin.sample(time+1e-7,id),after=cin.sample(time+duration+1e-6,id);
   assert.ok(O.dist(P.project(start.cursor,id),tray)<.001);
   assert.equal(before.tools[i].placed,false,'a carried tool cannot create a false beam');
   assert.equal(after.tools[i].placed,true);
   close(after.tools[i].x,a[3]);close(after.tools[i].y,a[4]);close(after.tools[i].a,a[5]);
   assert.ok(duration<2,'pickup is faster than the former fixed 2.25 seconds');lifts++;
  }
  time+=duration;
 }
 assert.ok(lifts>=2);assert.ok(cin.durationFor(id)<C.durationFor(431));
 const final=cin.sample(cin.durationFor(id)+.01,id);
 for(const [i,p] of level.solution.entries())for(const key of ['x','y','a'])close(final.tools[i][key],p[key]);
});

test('authored waits and every filter position survive cinematic shortening',()=>{
 const source=431,level=structuredClone(L[source]),actions=X.actionsFor(level);
 const first=actions.find(a=>a.kind==='control'&&level.controls.find(c=>c.id===a.id)?.kind==='filter');
 assert.ok(first,'fixture includes a real filter wheel');
 actions.unshift({kind:'wait',duration:1.75,label:'physical dependency'});
 const {C:cin,id}=cinematic(source,{actions});
 const steps=cin.stepsFor(id),wait=steps.find(s=>s[2]==='physical dependency');
 assert.equal(wait[1],1.75);
 const controlIndex=level.controls.findIndex(c=>c.id===first.id),c=level.controls[controlIndex];
 let value=c.initial;const expected=[];
 while(value!==first.value){value=R.nextValue(c,value);expected.push(value);}
 const actual=steps.filter(s=>s[0]==='switch'&&s[3]===controlIndex).map(s=>s[4]);
 assert.deepEqual(Array.from(actual.slice(0,expected.length)),expected);
 for(const s of steps.filter(s=>s[0]==='switch'||s[0]==='rail'))assert.ok(R.isInteractive(level.controls[s[3]]),'director cannot command a passive latch');
});

test('short cinematic turns never oscillate past the commanded target',()=>{
 const {C:cin,id}=cinematic(216),steps=cin.stepsFor(id);let start=0,rotations=0;
 for(const [kind,duration,,...a] of steps){
  if(kind==='rotate'){
   let previous=a[3];
   for(let n=0;n<=50;n++){
    const angle=cin.sample(start+duration*n/50+1e-8,id).tools.find(p=>p.id===a[0]).a;
    assert.ok(angle>=Math.min(a[3],a[4])-1e-7&&angle<=Math.max(a[3],a[4])+1e-7);
    assert.ok((angle-previous)*Math.sign(a[4]-a[3])>=-1e-7);previous=angle;
   }
   rotations++;
  }
  start+=duration;
 }
 assert.ok(rotations>0);
});

test('editorial timeline is deterministic and distinguishes shot estimate from physical success',()=>{
 const {C:cin,id,level}=cinematic(431),a=cin.timelineFor(id),b=cin.timelineFor(id);
 assert.deepEqual(a,b);close(a.duration,cin.durationFor(id),.0001);
 close(a.estimatedClipDuration,Math.round((a.duration+D.profile(level).finalHold)*100)/100,.001);
 for(let i=1;i<a.beats.length;i++)close(a.beats[i].start,a.beats[i-1].start+a.beats[i-1].duration,.00011);
 assert.equal(a.beats[0].duration,level.cinematic.openingHold);
 assert.ok(a.beats.some(s=>s.kind==='hold'&&s.duration>=D.profile(level).turningHold));
});
