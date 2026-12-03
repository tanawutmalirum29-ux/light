/* Two-state, physical room controls; renderer, collision and optics share geometry. */
(function(root){'use strict';
function initial(level){return (level.controls||[]).map(c=>c.initial);}
function center(c,value){
 const [a,b]=c.stops;return {x:a.x+(b.x-a.x)*value,y:a.y+(b.y-a.y)*value};
}
function progress(c,p){
 const [a,b]=c.stops,dx=b.x-a.x,dy=b.y-a.y;
 return Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy)));
}
function obstacle(c,v){
 if(c.kind==='gate')return c.doors[1-v].wall;
 const p=center(c,v);return {id:c.id,x:p.x-c.size.w/2,y:p.y-c.size.h/2,...c.size};
}
function walls(level,values,preview=null){
 if(!level.controls?.length)return level.walls;
 return [...level.walls,...level.controls.map((c,i)=>obstacle(c,preview?.index===i?preview.value:values[i]))];
}
function valid(level,values){return Array.isArray(values)&&values.length===(level.controls?.length||0)&&values.every(v=>v===0||v===1);}
const api={initial,center,progress,obstacle,walls,valid};
root.LightRoomControls=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
