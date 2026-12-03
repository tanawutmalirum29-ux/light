/* Reference play uses the same controls and optical solver as manual play. */
(function(root){'use strict';
const O=root.LightOptics||(typeof require!=='undefined'?require('./optics.js'):null);
const R=root.LightRoomControls||(typeof require!=='undefined'?require('./room-controls.js'):null);
function actionsFor(level){
 if(level.actions)return level.actions;
 const controls=(level.controls||[]).filter(c=>R.isInteractive(c)).map(c=>({kind:'control',id:c.id,value:c.answer}));
 const tools=level.solution.map(p=>({kind:'optic',id:p.id,x:p.x,y:p.y,a:p.a,placed:true}));
 return level.name==='Clear the Elbow'?[...tools,...controls]:[...controls,...tools];
}
function initial(level){
 return {room:R.initial(level),tools:level.solution.map(p=>({...p,x:0,y:0,a:0,placed:false,...level.starts?.[p.id]}))};
}
function resolve(level,pose){
 const result=R.resolve(level,pose.room,pose.tools);
 pose.room=result.state.slice();pose.result=result;return result;
}
function apply(level,pose,action,{omitTool=null}={}){
 if(action.kind==='wait')return resolve(level,pose);
 if(action.kind==='control'){
  const i=(level.controls||[]).findIndex(c=>c.id===action.id),c=level.controls?.[i];
  if(!c||!R.isInteractive(c))throw Error('Reference cannot set a sensor or an unknown control: '+action.id);
  if(!Number.isInteger(action.value)||action.value<0||action.value>=R.count(c))throw Error('Invalid reference control position');
  if(c.kind==='rail'||c.kind==='weight'){pose.room[i]=action.value;return resolve(level,pose);}
  // A color wheel may take several taps. Evaluate every intermediate position,
  // just as pointer/keyboard interaction does, so a latch cannot skip physics.
  let guard=R.count(c);
  while(pose.room[i]!==action.value&&guard-->0){pose.room[i]=R.nextValue(c,pose.room[i]);resolve(level,pose);}
  return pose.result||resolve(level,pose);
 }
 if(action.kind==='optic'){
  const p=pose.tools.find(p=>p.id===action.id),goal=level.solution.find(p=>p.id===action.id);
  if(!p||!goal)throw Error('Unknown reference optic: '+action.id);
  if(action.id!==omitTool)Object.assign(p,{...goal,...action,id:goal.id,type:goal.type,placed:action.placed!==false});
  delete p.kind;return resolve(level,pose);
 }
 throw Error('Unknown reference action: '+action.kind);
}
function replay(level,{omitTool=null,onStep=null}={}){
 const pose=initial(level);
 if(omitTool){const p=pose.tools.find(p=>p.id===omitTool);if(p)p.placed=false;}
 resolve(level,pose);onStep?.(pose,null,-1);
 actionsFor(level).forEach((action,i)=>{apply(level,pose,action,{omitTool});onStep?.(pose,action,i);});
 return pose;
}
const api={actionsFor,initial,resolve,apply,replay};
root.LightCampaignReplay=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
