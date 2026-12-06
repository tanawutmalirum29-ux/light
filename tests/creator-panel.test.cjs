'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {create}=require('./game-harness.cjs');
const primary=['recordingMode','level','recordingSummary','playClip','pause','audio','audioStatus','advancedControls'];
const thai=/[\u0e00-\u0e7f]/;
const visible=h=>h.registration.scene.controls;
const ids=h=>Array.from(visible(h),c=>c.id);
function renderedControls(node,hidden=false){
 const blocked=hidden||node.hidden===true,result=[];
 if(!blocked&&node.id?.startsWith('ctrl-'))result.push(node.id.slice(5));
 for(const child of node.children||[])result.push(...renderedControls(child,blocked));
 return result;
}

test('production entry has two selectors, one preview action and eight Thai controls',()=>{
 const h=create({defaults:true});
 assert.equal(h.get().recordingMode,'short');
 assert.deepEqual(ids(h),primary);
 assert.equal(visible(h).filter(c=>c.kind==='select').length,2);
 assert.deepEqual(Array.from(visible(h).filter(c=>c.kind==='action'),c=>c.id),['playClip']);
 assert.deepEqual(renderedControls(h.g.document.querySelector('#ui')),primary);
 const level=visible(h).find(c=>c.id==='level');
 assert.equal(level.options.length,220);
 assert.deepEqual(Array.from(level.options,o=>Number(o.value)),Array.from(h.g.LightCampaignOrder));
 for(const control of visible(h)){
  assert.match(control.label,thai,control.id);assert.match(control.group,thai,control.id);
  for(const option of control.options||[])assert.match(option.label,thai,control.id);
 }
 assert.equal(visible(h).find(c=>c.id==='advancedControls').read(),false);
 assert.ok(!ids(h).some(id=>['start','restart','startAfterSix','previous','next','speed','clipCount'].includes(id)));
});

test('advanced options reveal existing controls and collapse without changing the take',()=>{
 const h=create({defaults:true});h.set('pause',true);
 const before=JSON.stringify(h.registration.snapshot.save());
 h.set('advancedControls',true);h.step();
 for(const id of ['speed','clipCount','finalHold','outroName','volume','previewLevels','pack'])assert.ok(ids(h).includes(id),id);
 for(const id of ['start','restart','startAfterSix','shotDuration','twoShotDuration','clipTotal'])assert.ok(!ids(h).includes(id),'retired duplicate '+id);
 assert.equal(new Set(ids(h)).size,ids(h).length);
 assert.ok(renderedControls(h.g.document.querySelector('#ui')).includes('speed'));
 h.set('advancedControls',false);h.step();
 assert.deepEqual(ids(h),primary);
 assert.deepEqual(renderedControls(h.g.document.querySelector('#ui')),primary);
 assert.equal(JSON.stringify(h.registration.snapshot.save()),before);
 assert.ok(h.controls.find(c=>c.id==='startAfterSix'),'legacy integration commands remain addressable');
});

test('hosted numeric selection reaches all 220 levels without a truncated dropdown',()=>{
 const h=create({defaults:true});h.registration.scene.setHostedUI(true,{sidePreview:true});
 assert.deepEqual(ids(h),primary.map(id=>id==='level'?'levelNumber':id));
 const number=visible(h).find(c=>c.id==='levelNumber');
 assert.equal(number.input,'keypad');assert.equal(number.min,1);assert.equal(number.max,220);
 assert.ok(visible(h).every(c=>!c.options||c.options.length<=20));
 const order=Array.from(h.g.LightCampaignOrder);
 for(let index=0;index<order.length;index++){
  number.apply(index+1);
  assert.equal(h.get().level,order[index]);assert.equal(number.read(),index+1);
 }
 for(const invalid of [0,221,7.5,NaN])number.apply(invalid);
 assert.equal(number.read(),220);
 h.set('advancedControls',true);
 for(const id of ['previewStart','previewNumber','previewSolved','previewFrame'])assert.equal(ids(h).filter(value=>value===id).length,1,id);
 for(const control of visible(h)){assert.match(control.label,thai,control.id);assert.match(control.group,thai,control.id);}
 h.set('advancedControls',false);assert.equal(visible(h).length,8);
 h.registration.scene.setHostedUI(false);assert.equal(visible(h).find(c=>c.id==='level').options.length,220);
});

test('changing an advanced timing setting clearly selects custom mode',()=>{
 const h=create({defaults:true});h.set('advancedControls',true);
 h.set('clipCount',3);
 assert.equal(h.get().recordingMode,'custom');assert.equal(h.get().clipCount,3);
 h.set('recordingMode','series');h.set('audio',false);h.set('pause',true);h.set('cursor',false);
 assert.equal(h.get().recordingMode,'series','sound, pausing and cursor appearance do not change the timing mode');
 h.set('speed',1.5);assert.equal(h.get().recordingMode,'custom');
 assert.equal(h.get().speed,1.5);
});

test('starting selectors keep the chosen first level while a multi-level preview advances',()=>{
 const h=create({defaults:true}),order=Array.from(h.g.LightCampaignOrder);
 h.set('level',String(order[6]));h.set('recordingMode','series');h.set('playClip');
 let frames=0;
 while(h.get().level===order[6]&&frames++<2500)h.step();
 assert.equal(h.get().level,order[7],'the preview reaches the second level');
 assert.equal(visible(h).find(c=>c.id==='level').read(),String(order[6]));
 h.registration.scene.setHostedUI(true);
 assert.equal(visible(h).find(c=>c.id==='levelNumber').read(),7);
});

test('preparing capture locks compact and advanced configuration commands',()=>{
 const h=create({defaults:true});h.set('advancedControls',true);h.set('recordingMode','series');
 h.registration.recording.prepareRestart();
 const before=JSON.stringify(h.registration.snapshot.save()),controls=ids(h);
 for(const [id,value] of [['recordingMode','episode'],['advancedControls',false],['level',String(h.g.LightCampaignOrder[20])],['clipCount',9],['speed',4]])h.set(id,value);
 assert.deepEqual(ids(h),controls);assert.equal(JSON.stringify(h.registration.snapshot.save()),before);
 for(const c of visible(h).filter(c=>c.apply)){assert.equal(c.lockDuringRecording,true,c.id);assert.equal(c.disabled(),true,c.id);}
 h.registration.recording.launch();
});
