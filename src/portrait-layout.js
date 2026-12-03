/* Portrait composition. Optical coordinates stay rigid; UI coordinates stay upright. */
(function(root){'use strict';
const O=root.LightOptics||(typeof require!=='undefined'?require('./optics.js'):null);
const W=640,H=W*16/9;
const board=Object.freeze({x:50,y:94,w:O.B.h,h:O.B.w});
const center=Object.freeze({x:board.x+board.w/2,y:board.y+board.h/2});
const opticalCenter={x:O.B.x+O.B.w/2,y:O.B.y+O.B.h/2};
// Scenes with a source on the right enter from the bottom after a clockwise turn.
const turns=Object.freeze([-1,-1,-1,1,-1,1]);
const turnFor=index=>turns[index]||-1;
const angleFor=index=>turnFor(index)*Math.PI/2;
function project(p,index=0){const t=turnFor(index),x=p.x-opticalCenter.x,y=p.y-opticalCenter.y;return {x:center.x-t*y,y:center.y+t*x};}
function unproject(p,index=0){const t=turnFor(index),x=p.x-center.x,y=p.y-center.y;return {x:opticalCenter.x+t*y,y:opticalCenter.y-t*x};}
function unprojectVector(p,index=0){const t=turnFor(index);return {x:t*p.y,y:-t*p.x};}
function apply(ctx,index=0){ctx.translate(center.x,center.y);ctx.rotate(angleFor(index));ctx.translate(-opticalCenter.x,-opticalCenter.y);}
function fit(width,height){const s=Math.min(width/W,height/H);return {s,x:(width-W*s)/2,y:(height-H*s)/2};}
function trayMetrics(count){const n=Math.max(1,count),gap=8,width=Math.min(112,(board.w-gap*(n-1))/n);return {width,gap,stride:width+gap};}
function trayPos(index,count){const {stride}=trayMetrics(count);return {x:W/2+(index-(count-1)/2)*stride,y:1036};}
function trayRect(index,count){const p=trayPos(index,count),{width}=trayMetrics(count);return {x:p.x-width/2,y:995,w:width,h:82};}
const trayBounds=Object.freeze({x:board.x,y:991,w:board.w,h:90});
const contains=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
function trayIndex(p,count){for(let i=0;i<count;i++)if(contains(p,trayRect(i,count)))return i;return -1;}
// Slots follow the first appearance of each optical type, not individual IDs.
 // Keep positions stable even when all copies are placed or one is held.
function trayGroups(tools,heldId=null){
 const groups=[],byType=new Map();
 for(const tool of tools){
  let group=byType.get(tool.type);
  if(!group){group={type:tool.type,tools:[],available:[]};byType.set(tool.type,group);groups.push(group);}
  group.tools.push(tool);
  if(!tool.placed&&tool.id!==heldId)group.available.push(tool);
 }
 return groups;
}
function toolTrayPos(index,tools){
 const groups=trayGroups(tools),slot=groups.findIndex(group=>group.type===tools[index]?.type);
 return trayPos(Math.max(0,slot),groups.length);
}
const restPoint=Object.freeze({x:600,y:1055});
const api={W,H,board,center,turns,angleFor,project,unproject,unprojectVector,apply,fit,trayMetrics,trayPos,trayRect,trayBounds,trayIndex,trayGroups,toolTrayPos,contains,restPoint};
root.LightPortrait=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
