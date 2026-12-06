/* Automatic creator takes. Retiming maps presentation time onto the existing
 * route; it never rewrites an optical action, placement, dependency or level.
 * Targets choose a complete final puzzle, never a cut in the middle of one.
 */
(function(root){'use strict';
const freeze=Object.freeze;
const common={openingSeconds:1,nextOpeningSeconds:.45,finalHold:2,outroSeconds:4.5,transitionSeconds:.35,predictSeconds:0};
const modes=freeze([
 freeze({...common,id:'short',single:true,targetSeconds:0,maxSeconds:90}),
 freeze({...common,id:'challenge',single:true,targetSeconds:0,maxSeconds:90,predictSeconds:2.4}),
 freeze({...common,id:'series',single:false,targetSeconds:60,maxSeconds:90}),
 freeze({...common,id:'episode',single:false,targetSeconds:180,maxSeconds:240}),
 freeze({...common,id:'custom',single:false,targetSeconds:0,maxSeconds:0})
]);
const byId=freeze(Object.fromEntries(modes.map(mode=>[mode.id,mode])));
const isMode=id=>typeof id==='string'&&Object.hasOwn(byId,id);
const getMode=id=>isMode(id)?byId[id]:byId.short;
const seconds=value=>Number.isFinite(value)?Math.max(0,value):0;

function pace(route,level,mode='short',speed=1){
 if(!Number.isFinite(speed)||speed<.25||speed>4)throw Error('Invalid playback speed');
 if(!route||!Array.isArray(route.steps)||!route.steps.length)throw Error('A recording needs a nonempty choreography route');
 const profile=getMode(typeof mode==='string'?mode:mode?.id);
 const complex=['hard','mega'].includes(level?.puzzle?.difficulty);
 let source=0,wall=0;
 const segments=route.steps.map((step,index)=>{
  const kind=step?.[0],duration=step?.[1];
  if(typeof kind!=='string'||!Number.isFinite(duration)||duration<=0)throw Error('Invalid recording action duration');
  // Empty reaches can be brisk. Keep the actual pickup, release, rotation,
  // switches, rails, and every authored hold at their original readable rate.
  // In particular, do not shorten the upright release or a sensor dependency.
  const nominalDuration=profile.id!=='custom'&&kind==='move'?Math.min(duration,Math.max(.22,duration*(complex?.8:.74))):duration;
  const wallDuration=nominalDuration/speed;
  const segment=freeze({index,kind,sourceStart:source,sourceEnd:source+duration,wallStart:wall,wallEnd:wall+wallDuration});
  source+=duration;wall+=wallDuration;return segment;
 });
 return freeze({mode:profile.id,duration:wall,sourceDuration:source,segments:freeze(segments)});
}

function remap(timeline,time,fromStart,fromEnd,toStart,toEnd,fromDuration,toDuration){
 const t=seconds(time);
 if(!timeline?.segments?.length)return t;
 if(t>=timeline[fromDuration])return timeline[toDuration]+t-timeline[fromDuration];
 let low=0,high=timeline.segments.length-1;
 while(low<high){const middle=(low+high)>>1;if(t>=timeline.segments[middle][fromEnd])low=middle+1;else high=middle;}
 const segment=timeline.segments[low],fraction=(t-segment[fromStart])/(segment[fromEnd]-segment[fromStart]);
 return segment[toStart]+fraction*(segment[toEnd]-segment[toStart]);
}
const sourceTime=(timeline,wallSeconds)=>remap(timeline,wallSeconds,'wallStart','wallEnd','sourceStart','sourceEnd','duration','sourceDuration');
const wallTime=(timeline,sourceSeconds)=>remap(timeline,sourceSeconds,'sourceStart','sourceEnd','wallStart','wallEnd','sourceDuration','duration');

function plan({mode='short',startLevel,order,levels,routeFor,clipCount=1,speed=1}={}){
 if(!Number.isInteger(startLevel)||!levels?.[startLevel]||!Array.isArray(order)||typeof routeFor!=='function')throw Error('Invalid recording plan');
 const profile=getMode(typeof mode==='string'?mode:mode?.id),start=order.indexOf(startLevel);
 // Archived scenes are still valid recording subjects, but never jump into
 // an unrelated current campaign when their old ordinal is not in the list.
 const available=start<0?[startLevel]:order.slice(start);
 const limit=profile.single?1:profile.id==='custom'?Math.max(1,Math.min(available.length,Number.isFinite(clipCount)?Math.floor(clipCount):1)):available.length;
 // The target and budget describe game content only; credits are appended afterward.
 const shots=[];let estimate=0;
 for(const id of available.slice(0,limit)){
  if(!levels[id])throw Error('Recording plan refers to an unknown level');
  const first=shots.length===0,route=routeFor(id),timing=pace(route,levels[id],profile,speed);
  const openingSeconds=first?profile.openingSeconds:profile.nextOpeningSeconds;
  const transitionSeconds=first?0:profile.transitionSeconds;
  const estimatedSeconds=openingSeconds+profile.predictSeconds+timing.duration+profile.finalHold+transitionSeconds;
  const candidate=estimate+estimatedSeconds;
  // Finite playlists stop at the nearest solved boundary. A short campaign
  // tail stays short; no repeats or artificial waits fill a duration target.
  if(shots.length&&profile.targetSeconds>0){
   if(candidate>profile.maxSeconds)break;
   if(candidate>=profile.targetSeconds&&Math.abs(estimate-profile.targetSeconds)<=Math.abs(candidate-profile.targetSeconds))break;
  }
  shots.push(freeze({id,number:start<0?null:order.indexOf(id)+1,openingSeconds,predictSeconds:profile.predictSeconds,finalHold:profile.finalHold,transitionSeconds,estimatedSeconds,timing}));
  estimate=candidate;
  if(profile.targetSeconds>0&&estimate>=profile.targetSeconds)break;
 }
 const ids=freeze(shots.map(shot=>shot.id));
 return freeze({mode:profile.id,speed,ids,shots:freeze(shots),contentSeconds:estimate,estimatedSeconds:estimate+profile.outroSeconds,targetSeconds:profile.targetSeconds,maxSeconds:profile.maxSeconds,outroSeconds:profile.outroSeconds,
  endsAtCampaignEnd:start>=0&&ids.at(-1)===order.at(-1),overBudget:profile.maxSeconds>0&&estimate>profile.maxSeconds});
}

const api=freeze({modes,isMode,getMode,pace,sourceTime,wallTime,plan});
root.LightRecordingDirector=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
