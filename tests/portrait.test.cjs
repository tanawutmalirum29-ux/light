const test = require('node:test');
const assert = require('node:assert/strict');
const O = require('../src/optics.js');
const P = require('../src/portrait-layout.js');
const L = require('../src/levels.js');
const C = require('../src/choreography.js');
const close=(a,b,tolerance=1e-9)=>assert.ok(Math.abs(a-b)<tolerance,a+' != '+b);

test('portrait camera fills the vertical composition without distorting optical distances',()=>{
  close(P.W/P.H,9/16);
  const fit=P.fit(1080,1920);
  close(fit.x,0);close(fit.y,0);close(fit.s,1.6875);
  const boardHeight=P.board.h*fit.s, boardArea=P.board.w*P.board.h*fit.s**2;
  assert.ok(boardHeight/1920>.75,'the actual board should use most of the portrait height');
  assert.ok(boardArea/(1001.25*607.5)>2,'the playing area should exceed twice the former portrait composition');
  for(let index=0;index<L.length;index++){
    const corners=[{x:O.B.x,y:O.B.y},{x:O.B.x+O.B.w,y:O.B.y},{x:O.B.x,y:O.B.y+O.B.h},{x:O.B.x+O.B.w,y:O.B.y+O.B.h}].map(point=>P.project(point,index));
    close(Math.min(...corners.map(p=>p.x)),P.board.x);close(Math.max(...corners.map(p=>p.x)),P.board.x+P.board.w);
    close(Math.min(...corners.map(p=>p.y)),P.board.y);close(Math.max(...corners.map(p=>p.y)),P.board.y+P.board.h);
    const points=[L[index].source,...L[index].targets,...L[index].solution];
    for(const point of points){const projected=P.project(point,index),roundTrip=P.unproject(projected,index);close(roundTrip.x,point.x);close(roundTrip.y,point.y);assert.ok(P.contains(projected,P.board));}
    for(let i=1;i<points.length;i++)close(O.dist(P.project(points[0],index),P.project(points[i],index)),O.dist(points[0],points[i]));
    const right=P.unprojectVector({x:1,y:0},index),up=P.unprojectVector({x:0,y:-1},index),origin=P.project({x:0,y:0},index);
    const rightPoint=P.project(right,index),upPoint=P.project(up,index);
    close(rightPoint.x-origin.x,1);close(rightPoint.y-origin.y,0);
    close(upPoint.x-origin.x,0);close(upPoint.y-origin.y,-1);
  }
});

test('expansion emitters launch from their authored screen edges and corners',()=>{
  const expected=[
    [[0,.5,0]], [[.5,0,90]], [[1,.5,180]], [[0,1,-61]],
    [[.5,1,-90]], [[1,1,-125]], [[0,.85,-50]], [[.5,1,-90],[0,.5,0]]
  ];
  for(const [offset,ports] of expected.entries()){
    const index=offset+6,sources=O.sourcesFor(L[index]);
    assert.equal(sources.length,ports.length);
    sources.forEach((source,i)=>{
      const [x,y,degrees]=ports[i],p=P.project(source,index);
      assert.ok(Math.abs((p.x-P.board.x)/P.board.w-x)<.1);
      assert.ok(Math.abs((p.y-P.board.y)/P.board.h-y)<.1);
      close(O.angleDiff(source.a+P.angleFor(index),degrees*Math.PI/180),0);
    });
  }
});

test('upright tool trays fit below the board for one through five tools with distinct hit regions',()=>{
  for(let count=1;count<=5;count++){
    let previous;
    for(let i=0;i<count;i++){
      const center=P.trayPos(i,count),rect=P.trayRect(i,count);
      assert.ok(rect.y>P.board.y+P.board.h,'tray cannot cover the optical board');
      assert.ok(rect.x>=P.board.x&&rect.x+rect.w<=P.board.x+P.board.w);
      assert.ok(rect.y+rect.h<P.H);
      assert.equal(P.trayIndex(center,count),i);
      assert.ok(P.contains(center,P.trayBounds));
      if(previous)assert.ok(rect.x>previous.x+previous.w,'neighboring tool regions do not overlap');
      previous=rect;
    }
    assert.equal(P.trayIndex(P.center,count),-1,'the board is never treated as a tray');
  }
});

for(let index=0;index<L.length;index++)test('level '+(index+1)+' picks up each tool from the visible portrait tray without a release jump',()=>{
  const steps=C.stepsFor(index),level=L[index];let start=0,pickups=0;const picked=new Set();
  for(const step of steps){
    const [kind,duration,,...args]=step;
    if((kind==='drag'||kind==='lift')&&args[2]===658){
      const id=args[0],toolIndex=level.solution.findIndex(p=>p.id===id),tray=P.toolTrayPos(toolIndex,level.solution);
      const begin=C.sample(start+1e-7,index),held=C.sample(start+duration*.5,index),before=C.sample(start+duration-1e-5,index),after=C.sample(start+duration+1e-5,index);
      const beginTool=begin.tools[toolIndex],endTool=after.tools[toolIndex];
      assert.equal(begin.selected,id);assert.ok(begin.cursor.down);assert.equal(beginTool.placed,false);
      assert.ok(O.dist(P.project(begin.cursor,index),tray)<.01,'pickup must start on the displayed tool icon');
      close(O.angleDiff(0,beginTool.a+P.angleFor(index)),0,1e-6);
      assert.ok(begin.cursor.liftScale>=.2&&begin.cursor.liftScale<.4);
      assert.ok(held.cursor.liftScale>begin.cursor.liftScale&&held.cursor.liftScale<=1);
      assert.equal(held.tools[toolIndex].placed,false,'lifted hardware must not cast a beam from an overhead carry path');
      assert.equal(endTool.placed,true);assert.ok(O.toolFits(endTool,level.walls));
      assert.ok(O.dist(before.cursor,after.cursor)<.02,'release cannot jump to a separate placement coordinate');
      assert.ok(O.dist(before.tools[toolIndex],endTool)<.02,'held hardware must settle exactly on its physical pose');
      close(O.angleDiff(before.tools[toolIndex].a,endTool.a),0,1e-5);
      pickups++;picked.add(id);
    }
    start+=duration;
  }
  const trayTools=level.solution.filter(p=>!level.starts?.[p.id]?.placed);
  if(level.actions)assert.ok(trayTools.every(p=>picked.has(p.id)),'each tool originally in the tray is picked up, including return-and-replace actions');
  else assert.equal(pickups,trayTools.length,'each tool originally in the tray has an authored pickup');
  const final=C.sample(C.durationFor(index),index);
  for(let i=0;i<level.solution.length;i++)for(const key of ['x','y','a'])close(final.tools[i][key],level.solution[i][key]);
});


test('grouped inventory counts copies, held tools and returns without shifting any slot',()=>{
 const tools=[{id:'m1',type:'mirror',placed:false},{id:'p',type:'prism',placed:false},{id:'m2',type:'mirror',placed:false},{id:'m3',type:'mirror',placed:false}];
 const groups=()=>P.trayGroups(tools),counts=held=>P.trayGroups(tools,held).map(g=>g.available.length);
 assert.deepEqual(groups().map(g=>g.type),['mirror','prism']);
 assert.deepEqual(counts(),[3,1]);
 const pos=P.toolTrayPos(0,tools);
 assert.deepEqual(P.toolTrayPos(2,tools),pos);assert.deepEqual(P.toolTrayPos(3,tools),pos);
 assert.deepEqual(counts('m1'),[2,1]);
 tools[0].placed=true;assert.deepEqual(counts(),[2,1]);assert.deepEqual(counts('m2'),[1,1]);
 tools[2].placed=tools[3].placed=true;assert.deepEqual(counts(),[0,1]);
 assert.deepEqual(P.toolTrayPos(0,tools),pos);assert.equal(groups()[0].available.length,0);
 tools[2].placed=false;assert.deepEqual(counts(),[1,1]);assert.equal(groups()[0].available[0].id,'m2');
});
