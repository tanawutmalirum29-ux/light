/* Fixed stage directions: coordinates in board units, angles in radians, times in simulation seconds. */
(function(root){'use strict';
const steps=[
 ['hold',.8,'Looking at the board'],
 ['move',1.15,'Choosing prism',402,658],
 ['hold',.35,'Inspecting prism'],
 ['drag',2.1,'Picking up prism','p',402,658,235,445,0],
 ['hold',.95,'Observing the beam'],
 ['move',.55,'Finding prism handle',318,445],
 ['rotate',1,'Testing prism rotation','p',235,445,0,-.17],
 ['hold',.95,'Watching the light'],
 ['move',.55,'Selecting prism again',235,445],
 ['drag',1.2,'Adjusting prism position','p',235,445,250,430,-.17],
 ['move',.55,'Reaching prism handle',331.803,415.958],
 ['rotate',1.4,'Testing opposite angle','p',250,430,-.17,.12],
 ['hold',.7,'Comparing dispersion'],
 ['rotate',1,'Aligning prism','p',250,430,.12,0],
 ['hold',.8,'Examining blocked spectrum'],
 ['move',1.3,'Choosing concave mirror',558,658],
 ['hold',.4,'Inspecting mirror'],
 ['lift',2.8,'Picking up and placing mirror','m',558,658,425,310,0],
 ['hold',.7,'Checking reflected light'],
 ['move',.6,'Finding mirror handle',508,310],
 ['rotate',2,'Turning mirror toward gaps','m',425,310,0,-1.6],
 ['hold',1,'Looking at the apertures'],
 ['move',.55,'Selecting mirror again',425,310],
 ['drag',1.1,'Fine mirror placement','m',425,310,411.66127067102923,288.8742266767846,-1.6],
 ['move',.6,'Reaching mirror handle',409.237709,205.909609],
 ['rotate',1.3,'Testing another reflection','m',411.66127067102923,288.8742266767846,-1.6,-2.04],
 ['hold',1.15,'Checking five receivers'],
 ['rotate',1.8,'Fine alignment','m',411.66127067102923,288.8742266767846,-2.04,-1.9716483067145165],
 ['hold',1,'Verifying spectrum'],
 ['move',.8,'Moving cursor aside',480,600],
 ['hold',.45,'Confirming result']
];
const duration=steps.reduce((a,s)=>a+s[1],0),mix=(a,b,t)=>a+(b-a)*t;
// Minimum-jerk motion with a slight asymmetric acceleration, curved reach and settling.
const ease=u=>u*u*u*(10+u*(-15+6*u));
function reach(x0,y0,x1,y1,u,bend){const t=ease(u),dx=x1-x0,dy=y1-y0,len=Math.hypot(dx,dy)||1,arc=bend*Math.sin(Math.PI*t)**2;return {x:mix(x0,x1,t)-dy/len*arc,y:mix(y0,y1,t)+dx/len*arc};}
function sample(time){let cursor={x:480,y:658,visible:true,down:false},selected=null,index=-1,phase='Ready',kind='hold',rest=Math.max(0,time);
 const tools={p:{id:'p',type:'prism',x:0,y:0,a:0,placed:false},m:{id:'m',type:'concaveMirror',x:0,y:0,a:0,placed:false}};
 for(let i=0;i<steps.length;i++){const [k,d,label,...a]=steps[i],u=Math.min(1,rest/d),e=ease(u),done=u>=1;index=i;phase=label;kind=k;cursor.down=false;delete cursor.liftScale;
 if(k==='move'){Object.assign(cursor,reach(cursor.x,cursor.y,a[0],a[1],u,(i%2?1:-1)*Math.min(22,Math.hypot(a[0]-cursor.x,a[1]-cursor.y)*.10)));}
 if(k==='hold'&&!cursor.down){const envelope=Math.sin(Math.PI*u)**2;cursor.x+=envelope*(2.2*Math.sin(u*5+i)+1.1*Math.sin(u*12));cursor.y+=envelope*1.8*Math.sin(u*7+i);}
 // One continuous curved pickup: the mirror gains size while clearing the lower baffle.
 if(k==='lift'){const [id,x0,y0,x1,y1,angle]=a,p=tools[id],s=1-e;
  cursor.x=s*s*s*x0+3*s*s*e*490+3*s*e*e*415+e*e*e*x1;
  cursor.y=s*s*s*y0+3*s*s*e*646+3*s*e*e*540+e*e*e*y1;
  selected=id;cursor.down=!done;cursor.liftScale=.25+.75*ease(Math.max(0,Math.min(1,(658-cursor.y)/110)));
  p.a=angle;if(cursor.y<=548||done){p.x=cursor.x;p.y=cursor.y;p.placed=true;}
 }
 if(k==='drag'||k==='carry'){const [id,x0,y0,x1,y1,angle=0]=a,p=tools[id];selected=id;Object.assign(cursor,reach(x0,y0,x1,y1,u,k==='carry'?0:(i%2?1:-1)*2));cursor.down=k==='carry'||!done;p.a=angle;if(k==='drag'&&(p.placed||cursor.y<602||done)){p.x=cursor.x;p.y=cursor.y;p.placed=true;}}
 if(k==='rotate'){const [id,x,y,a0,a1]=a,p=tools[id];selected=id;p.x=x;p.y=y;p.a=mix(a0,a1,e)+Math.sign(a1-a0)*Math.min(.012,Math.abs(a1-a0)*.08)*Math.sin(2*Math.PI*u)*Math.sin(Math.PI*u)**2;p.placed=true;cursor.x=x+83*Math.cos(p.a);cursor.y=y+83*Math.sin(p.a);cursor.down=!done;}
 if(!done)break;rest-=d;
 }
 return {tools:Object.values(tools),cursor,selected,index,phase,kind,done:time>=duration};
}
const api={steps,duration,sample};root.LightChoreography=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
