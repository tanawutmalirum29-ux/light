/* Fixed optical stage directions: world coordinates, radians and simulation seconds.
   Portrait tray pickups are presentation paths; placed tools retain their calibrated world paths. */
(function(root){'use strict';
const levels=root.LightLevels||(typeof require!=='undefined'?require('./levels.js'):[]);
const portrait=root.LightPortrait||(typeof require!=='undefined'?require('./portrait-layout.js'):null);
const roomControls=root.LightRoomControls||(typeof require!=='undefined'?require('./room-controls.js'):null);
const replay=root.LightCampaignReplay||(typeof require!=='undefined'?require('./campaign-replay.js'):null);
const optics=root.LightOptics||(typeof require!=='undefined'?require('./optics.js'):null);
const director=root.LightCinematicDirector||(typeof require!=='undefined'?require('./cinematic-director.js'):null);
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
// Level 2 has its own deliberate choreography and three-tool tray.
const F={x:140,y:530,a:1.4457963267948966},P={x:285.3368632565967,y:492.8894061118216,a:-.25},M={x:407.0574014462888,y:316.15525289352365,a:-2.1616483067145};
const handle=(x,y,a)=>[x+83*Math.cos(a),y+83*Math.sin(a)];
const secondSteps=[
 ['hold',.8,'Looking at folded optical path'],
 ['move',.9,'Selecting plane mirror',324,658],
 ['hold',.25,'Inspecting first mirror'],
 ['drag',1.9,'Placing plane mirror','f',324,658,F.x,F.y,0],
 ['move',.6,'Reaching first mirror handle',...handle(F.x,F.y,0)],
 ['rotate',1.65,'Redirecting source','f',F.x,F.y,0,1.35],
 ['hold',.6,'Checking reflected beam'],
 ['rotate',.85,'Fine source alignment','f',F.x,F.y,1.35,F.a],
 ['hold',.55,'Inspecting source direction'],
 ['move',1.05,'Selecting prism',480,658],
 ['hold',.25,'Inspecting prism'],
 ['drag',1.95,'Placing prism','p',480,658,295,500,0],
 ['move',.55,'Reaching prism handle',...handle(295,500,0)],
 ['rotate',1.2,'Aligning with reflected beam','p',295,500,0,-.18],
 ['hold',.65,'Comparing dispersion'],
 ['move',.45,'Selecting prism center',295,500],
 ['drag',.95,'Adjusting prism position','p',295,500,P.x,P.y,-.18],
 ['move',.55,'Reaching prism handle',...handle(P.x,P.y,-.18)],
 ['rotate',.85,'Fine prism alignment','p',P.x,P.y,-.18,P.a],
 ['hold',.75,'Checking separated wavelengths'],
 ['move',1.15,'Selecting concave mirror',636,658],
 ['hold',.35,'Inspecting curved mirror'],
 ['lift',3.05,'Lifting mirror around baffles','m',636,658,425,340,0,552,652,434,530],
 ['move',.6,'Finding mirror handle',...handle(425,340,0)],
 ['rotate',2.1,'Directing spectrum toward gates','m',425,340,0,-1.9],
 ['hold',.85,'Watching apertures'],
 ['move',.55,'Selecting mirror center',425,340],
 ['drag',1.15,'Adjusting curved mirror','m',425,340,M.x,M.y,-1.9],
 ['move',.55,'Finding mirror handle',...handle(M.x,M.y,-1.9)],
 ['rotate',1.1,'Checking gate alignment','m',M.x,M.y,-1.9,-2.22],
 ['hold',.85,'Comparing receiver intensity'],
 ['rotate',1.5,'Final fine alignment','m',M.x,M.y,-2.22,M.a],
 ['hold',1.2,'Verifying all wavelengths'],
 ['move',.85,'Moving cursor aside',480,600],
 ['hold',.45,'Confirming result']
];
// Each authored scene has a fixed, smoothly curved pickup and a deliberate alignment pass.
const additionalPlans=[
 [
  ["hold",0.75,"Reading the optical path"],
  ["move",1.07,"Choosing prism",324,658],
  ["hold",0.25,"Inspecting the tool"],
  ["lift",2.63,"Lifting and placing prism","p",324,658,250,430,0.13,320,620,270,530,0],
  ["hold",0.6,"Watching the beam"],
  ["move",0.55,"Reaching the rotation handle",332.29963717832743,440.75963383743465],
  ["rotate",1.15,"Adjusting the optical path","p",250,430,0.13,-0.0325],
  ["hold",0.7,"Comparing the receivers"],
  ["rotate",0.9,"Fine alignment","p",250,430,-0.0325,0],
  ["hold",0.7,"Checking the light"],
  ["move",1.22,"Choosing concaveMirror",480,658],
  ["hold",0.25,"Inspecting the tool"],
  ["lift",2.93,"Lifting and placing concaveMirror","m",480,658,411.66127067102923,288.8742266767846,-2.0916483067145166,560,630,555,365,0],
  ["hold",0.6,"Watching the beam"],
  ["move",0.55,"Reaching the rotation handle",370.3588669504983,216.88039744881345],
  ["rotate",1.15,"Adjusting the optical path","m",411.66127067102923,288.8742266767846,-2.0916483067145166,-1.9416483067145165],
  ["hold",0.7,"Comparing the receivers"],
  ["rotate",0.9,"Fine alignment","m",411.66127067102923,288.8742266767846,-1.9416483067145165,-1.9716483067145165],
  ["hold",0.7,"Checking the light"],
  ["move",1.29,"Choosing mirror",636,658],
  ["hold",0.25,"Inspecting the tool"],
  ["lift",3.07,"Lifting and placing mirror","f",636,658,679.9591075252995,222.29693673003663,0.03,820,630,835,350,0],
  ["hold",0.6,"Watching the beam"],
  ["move",0.55,"Reaching the rotation handle",762.9217603264655,224.78656324684377],
  ["rotate",1.15,"Adjusting the optical path","f",679.9591075252995,222.29693673003663,0.03,-0.1325],
  ["hold",0.7,"Comparing the receivers"],
  ["rotate",0.9,"Fine alignment","f",679.9591075252995,222.29693673003663,-0.1325,-0.1],
  ["hold",0.7,"Checking the light"],
  ["move",1.2,"Moving cursor aside",480,600],
  ["hold",0.8,"Confirming the receivers"]
 ],
 [
  ["hold",0.75,"Reading the optical path"],
  ["move",1.42,"Choosing prism",324,658],
  ["hold",0.25,"Inspecting the tool"],
  ["lift",3.34,"Lifting and placing prism","p",324,658,673.4165151044726,222.04492557328194,-2.982679498246533,820,625,825,370,0],
  ["hold",0.6,"Watching the beam"],
  ["move",0.55,"Reaching the rotation handle",591.4623271883357,208.91057812064753],
  ["rotate",1.15,"Adjusting the optical path","p",673.4165151044726,222.04492557328194,-2.982679498246533,-3.145179498246533],
  ["hold",0.7,"Comparing the receivers"],
  ["rotate",0.9,"Fine alignment","p",673.4165151044726,222.04492557328194,-3.145179498246533,-3.112679498246533],
  ["hold",0.7,"Checking the light"],
  ["move",1.1,"Choosing convexMirror",480,658],
  ["hold",0.25,"Inspecting the tool"],
  ["lift",2.69,"Lifting and placing convexMirror","m",480,658,474.6814323007295,390.6764830538053,-2.0226381085599456,480,620,490,485,0],
  ["hold",0.6,"Watching the beam"],
  ["move",0.55,"Reaching the rotation handle",438.44170483397846,316.00599254292405],
  ["rotate",1.15,"Adjusting the optical path","m",474.6814323007295,390.6764830538053,-2.0226381085599456,-1.8726381085599457],
  ["hold",0.7,"Comparing the receivers"],
  ["rotate",0.9,"Fine alignment","m",474.6814323007295,390.6764830538053,-1.8726381085599457,-1.9026381085599458],
  ["hold",0.7,"Checking the light"],
  ["move",1.34,"Choosing mirror",636,658],
  ["hold",0.25,"Inspecting the tool"],
  ["lift",3.19,"Lifting and placing mirror","f",636,658,226.4940228867025,391.4616120988403,0.13,380,625,265,500,0],
  ["hold",0.6,"Watching the beam"],
  ["move",0.55,"Reaching the rotation handle",308.79366006502994,402.22124593627495],
  ["rotate",1.15,"Adjusting the optical path","f",226.4940228867025,391.4616120988403,0.13,-0.0325],
  ["hold",0.7,"Comparing the receivers"],
  ["rotate",0.9,"Fine alignment","f",226.4940228867025,391.4616120988403,-0.0325,0],
  ["hold",0.7,"Checking the light"],
  ["move",1.2,"Moving cursor aside",480,600],
  ["hold",0.8,"Confirming the receivers"]
 ],
 [
  ["hold",0.75,"Reading the optical path"],
  ["move",1.03,"Choosing prism",246,658],
  ["hold",0.25,"Inspecting the tool"],
  ["lift",2.57,"Lifting and placing prism","p",246,658,280,450,0.13,265,620,285,530,0],
  ["hold",0.6,"Watching the beam"],
  ["move",0.55,"Reaching the rotation handle",362.29963717832743,460.75963383743465],
  ["rotate",1.15,"Adjusting the optical path","p",280,450,0.13,-0.0325],
  ["hold",0.7,"Comparing the receivers"],
  ["rotate",0.9,"Fine alignment","p",280,450,-0.0325,0],
  ["hold",0.7,"Checking the light"],
  ["move",1.19,"Choosing concaveMirror",402,658],
  ["hold",0.25,"Inspecting the tool"],
  ["lift",2.88,"Lifting and placing concaveMirror","m",402,658,441.66127067102923,308.8742266767846,-2.0916483067145166,520,620,500,390,0],
  ["hold",0.6,"Watching the beam"],
  ["move",0.55,"Reaching the rotation handle",400.3588669504983,236.88039744881345],
  ["rotate",1.15,"Adjusting the optical path","m",441.66127067102923,308.8742266767846,-2.0916483067145166,-1.9416483067145165],
  ["hold",0.7,"Comparing the receivers"],
  ["rotate",0.9,"Fine alignment","m",441.66127067102923,308.8742266767846,-1.9416483067145165,-1.9716483067145165],
  ["hold",0.7,"Checking the light"],
  ["move",1.24,"Choosing convexLens",558,658],
  ["hold",0.25,"Inspecting the tool"],
  ["lift",2.98,"Lifting and placing convexLens","l",558,658,657.1623965725303,276.4493974740617,0.5180273533985018,550,620,600,380,0],
  ["hold",0.6,"Watching the beam"],
  ["move",0.55,"Reaching the rotation handle",729.2726023085706,317.5482810197972],
  ["rotate",1.15,"Adjusting the optical path","l",657.1623965725303,276.4493974740617,0.5180273533985018,0.35552735339850183],
  ["hold",0.7,"Comparing the receivers"],
  ["rotate",0.9,"Fine alignment","l",657.1623965725303,276.4493974740617,0.35552735339850183,0.38802735339850186],
  ["hold",0.7,"Checking the light"],
  ["move",1.31,"Choosing mirror",714,658],
  ["hold",0.25,"Inspecting the tool"],
  ["lift",3.12,"Lifting and placing mirror","f",714,658,604.242042134389,211.46062681276044,-0.12,520,640,500,350,0],
  ["hold",0.6,"Watching the beam"],
  ["move",0.55,"Reaching the rotation handle",686.6451589102599,201.52451360778014],
  ["rotate",1.15,"Adjusting the optical path","f",604.242042134389,211.46062681276044,-0.12,0.03],
  ["hold",0.7,"Comparing the receivers"],
  ["rotate",0.9,"Fine alignment","f",604.242042134389,211.46062681276044,0.03,0],
  ["hold",0.7,"Checking the light"],
  ["move",1.2,"Moving cursor aside",480,600],
  ["hold",0.8,"Confirming the receivers"]
 ],
 [
  ["hold",0.75,"Reading the optical path"],
  ["move",1.38,"Choosing mirror",168,658],
  ["hold",0.25,"Inspecting the tool"],
  ["lift",3.25,"Lifting and placing mirror","f",168,658,160,140,0.9153981633974483,175,620,165,285,0],
  ["hold",0.6,"Watching the beam"],
  ["move",0.55,"Reaching the rotation handle",210.5864214884535,205.8028415875221],
  ["rotate",1.15,"Adjusting the optical path","f",160,140,0.9153981633974483,0.7528981633974483],
  ["hold",0.7,"Comparing the receivers"],
  ["rotate",0.9,"Fine alignment","f",160,140,0.7528981633974483,0.7853981633974483],
  ["hold",0.7,"Checking the light"],
  ["move",1.11,"Choosing mirror",324,658],
  ["hold",0.25,"Inspecting the tool"],
  ["lift",2.72,"Lifting and placing mirror","g",324,658,160,430,-0.9053981633974483,330,615,180,545,0],
  ["hold",0.6,"Watching the beam"],
  ["move",0.55,"Reaching the rotation handle",211.2419096372465,364.70630431099596],
  ["rotate",1.15,"Adjusting the optical path","g",160,430,-0.9053981633974483,-0.7553981633974483],
  ["hold",0.7,"Comparing the receivers"],
  ["rotate",0.9,"Fine alignment","g",160,430,-0.7553981633974483,-0.7853981633974483],
  ["hold",0.7,"Checking the light"],
  ["move",1.1,"Choosing prism",480,658],
  ["hold",0.25,"Inspecting the tool"],
  ["lift",2.71,"Lifting and placing prism","p",480,658,330,430,0.13,325,625,330,520,0],
  ["hold",0.6,"Watching the beam"],
  ["move",0.55,"Reaching the rotation handle",412.29963717832743,440.75963383743465],
  ["rotate",1.15,"Adjusting the optical path","p",330,430,0.13,-0.0325],
  ["hold",0.7,"Comparing the receivers"],
  ["rotate",0.9,"Fine alignment","p",330,430,-0.0325,0],
  ["hold",0.7,"Checking the light"],
  ["move",1.24,"Choosing concaveMirror",636,658],
  ["hold",0.25,"Inspecting the tool"],
  ["lift",2.98,"Lifting and placing concaveMirror","m",636,658,491.66127067102923,288.8742266767846,-2.0916483067145166,755,625,720,380,0],
  ["hold",0.6,"Watching the beam"],
  ["move",0.55,"Reaching the rotation handle",450.3588669504983,216.88039744881345],
  ["rotate",1.15,"Adjusting the optical path","m",491.66127067102923,288.8742266767846,-2.0916483067145166,-1.9416483067145165],
  ["hold",0.7,"Comparing the receivers"],
  ["rotate",0.9,"Fine alignment","m",491.66127067102923,288.8742266767846,-1.9416483067145165,-1.9716483067145165],
  ["hold",0.7,"Checking the light"],
  ["move",1.28,"Choosing mirror",792,658],
  ["hold",0.25,"Inspecting the tool"],
  ["lift",3.06,"Lifting and placing mirror","r",792,658,721.010260902036,231.4066758436209,0.33,750,620,710,400,0],
  ["hold",0.6,"Watching the beam"],
  ["move",0.55,"Reaching the rotation handle",799.5317754148921,258.30224720039496],
  ["rotate",1.15,"Adjusting the optical path","r",721.010260902036,231.4066758436209,0.33,0.1675],
  ["hold",0.7,"Comparing the receivers"],
  ["rotate",0.9,"Fine alignment","r",721.010260902036,231.4066758436209,0.1675,0.2],
  ["hold",0.7,"Checking the light"],
  ["move",1.2,"Moving cursor aside",480,600],
  ["hold",0.8,"Confirming the receivers"]
 ]
];
// Each expansion scene supplies the calibrated pose and optical order of its tray.
function alignmentPlan(level){
 const plan=[['hold',.8,'Reading the board']];
 for(const [i,p] of level.solution.entries()){
  // Exact preset poses keep familiar optics out of the pickup choreography.
  if(level.starts?.[p.id]?.placed)continue;
  const trayX=480+(i-(level.solution.length-1)/2)*156;
  const approach=p.a+(i%2?-.035:.035);
  plan.push(
   ['move',2.3,'Choosing a tool',trayX,658],
   ['lift',3.25,'Placing the optic',p.id,trayX,658,p.x,p.y,approach],
   ['hold',.55,'Watching the beam'],
   ['move',.65,'Reaching the handle',p.x+83*Math.cos(approach),p.y+83*Math.sin(approach)],
   ['rotate',1.2,'Aligning the beam',p.id,p.x,p.y,approach,p.a],
   ['hold',.65,'Checking the receivers']
  );
 }
 plan.push(['move',2.2,'Moving cursor aside',480,600],['hold',.8,'Confirming the receivers']);
 return plan;
}
function firstBouncePlan(level){
 const p=level.solution[0],start=level.starts[p.id].a,trial=p.a-.065;
 return [
  ['hold',.7,'Following the incoming beam'],
  ['move',1.55,'Reaching the mirror handle',...handle(p.x,p.y,start)],
  ['rotate',1.6,'Trying the direction of reflection',p.id,p.x,p.y,start,trial],
  ['hold',.55,'Checking the angle'],
  ['rotate',.82,'Settling on the receiver',p.id,p.x,p.y,trial,p.a],
  ['hold',.6,'Watching the receiver lock'],
  ['move',1.5,'Moving the cursor aside',480,600],
  ['hold',.6,'Confirming the result']
 ];
}
function lensShiftPlan(level){
 const p=level.solution[0],start=level.starts[p.id];
 return [
  ['hold',.9,'Finding the lens and the parallel beams'],
  ['move',1.6,'Reaching the displaced lens',start.x,start.y],
  ['drag',1.65,'Sliding the lens toward the beam center',p.id,start.x,start.y,p.x,p.y+19,p.a],
  ['hold',.75,'Checking the partial focus'],
  ['drag',1.1,'Centering the transmitted light',p.id,p.x,p.y+19,p.x,p.y,p.a],
  ['hold',.75,'Watching the receiver lock'],
  ['move',1.45,'Moving aside',480,600],
  ['hold',.6,'Confirming the result']
 ];
}
function shiftMirrorPlan(level){
 const p=level.solution[0],start=level.starts[p.id],grip=handle(p.x,p.y,start.a);
 return [
  ['hold',.8,'Reading the beam and the misplaced mirror'],
  ['move',1.65,'Reaching the mirror',start.x,start.y],
  ['drag',1.65,'Sliding the mirror into the beam',p.id,start.x,start.y,p.x,p.y,start.a],
  ['hold',.55,'Following the new reflection'],
  ['move',.70,'Reaching the rotation handle',...grip],
  ['rotate',1.35,'Turning the mirror toward the receiver',p.id,p.x,p.y,start.a,p.a],
  ['hold',.65,'Watching the receiver lock']
 ];
}
function slideFocusPlan(level){
 const p=level.solution[0],start=level.starts[p.id],spreads=p.type==='convexMirror';
 return [
  ['hold',.85,spreads?'Comparing the spread at different distances':'Reading the converging reflected beams'],
  ['move',1.6,'Reaching the curved mirror',start.x,start.y],
  ['drag',2.1,spreads?'Sliding the convex mirror to widen the fan':'Sliding the curved mirror toward focus',p.id,start.x,start.y,p.x,p.y,p.a],
  ['hold',.66,spreads?'Watching the two receivers lock':'Watching the focal spot and receiver']
 ];
}
function slidePositiveLensPlan(level){
 const p=level.solution[0],start=level.starts[p.id];
 return [
  ['hold',.8,'Following the light through the prepared arc'],
  ['move',1.6,'Reaching the convex lens',start.x,start.y],
  ['drag',2.2,'Sliding the glass to set the transmitted focus',p.id,start.x,start.y,p.x,p.y,p.a],
  ['hold',.68,'Watching the transmitted rays settle at the receivers']
 ];
}
function slideNegativeLensPlan(level){
 const p=level.solution[0],start=level.starts[p.id];
 const x=(start.x+p.x)/2,y=(start.y+p.y)/2;
 return [
  ['hold',.85,'Following the incoming rays'],
  ['move',1.5,'Reaching the concave lens',start.x,start.y],
  ['drag',1.65,'Sliding the lens and changing the spread',p.id,start.x,start.y,x,y,p.a],
  ['hold',.58,'Comparing the width at the receivers'],
  ['drag',1.15,'Setting the transmitted fan',p.id,x,y,p.x,p.y,p.a],
  ['hold',.68,'Watching both sides of the fan']
 ];
}
function dichroicPlan(level){
 const p=level.solution[0],start=level.starts[p.id];
 return [
  ['hold',.85,'Following the existing colors in the feed'],
  ['move',1.55,'Reaching the coated mirror handle',...handle(p.x,p.y,start.a)],
  ['rotate',2.15,'Steering only the reflected band',p.id,p.x,p.y,start.a,p.a],
  ['hold',.72,'Comparing the reflected and transmitted colors']
 ];
}
function splitterPlan(level){
 const p=level.solution[0],start=level.starts[p.id];
 const move=level.choreography==='slideSplitter';
 return [
  ['hold',.9,'Reading the transmitted beam'],
  ['move',1.55,move?'Reaching the beam splitter':'Reaching the splitter handle',...(move?[start.x,start.y]:handle(p.x,p.y,start.a))],
  move?['drag',2.1,'Sliding the point where the light splits',p.id,start.x,start.y,p.x,p.y,p.a]
      :['rotate',2.25,'Steering the reflected branch',p.id,p.x,p.y,start.a,p.a],
  ['hold',.75,'Watching both branches']
 ];
}
function slidePrismPlan(level){
 const p=level.solution[0], start=level.starts[p.id];
 return [
  ['hold',.85,'Comparing the white beam with the prepared prism'],
  ['move',1.5,'Reaching the prism',start.x,start.y],
  ['drag',2.15,'Sliding the prism into the white beam',p.id,start.x,start.y,p.x,p.y,p.a],
  ['hold',.62,'Watching the color spacing and the receivers']
 ];
}
function prismPrimerPlan(level){
 const p=level.solution[0], start=level.starts[p.id].a, trial=p.a-.038;
 return [
  ['hold',.8,'Reading the incoming white beam'],
  ['move',1.55,'Reaching the prism handle',...handle(p.x,p.y,start)],
  ['rotate',1.5,'Comparing the color spread',p.id,p.x,p.y,start,trial],
  ['hold',.65,'Looking at the receivers'],
  ['rotate',.95,'Settling the prism',p.id,p.x,p.y,trial,p.a],
  ['hold',.65,'Watching both colors lock'],
  ['move',1.55,'Moving the cursor aside',480,600],
  ['hold',.6,'Confirming the result']
 ];
}
function lightBendPlan(level){
 const p=level.solution[0], approach=p.a-.115, near=p.a+.018;
 return [
  ['hold',1,'Checking where the source stops'],
  ['move',1.4,'Reaching for the flat mirror',480,658],
  ['lift',2.6,'Lifting the flat mirror into the white beam',p.id,480,658,p.x,p.y,approach],
  ['hold',.7,'Watching the first bounce'],
  ['move',.6,'Reaching the mirror handle',...handle(p.x,p.y,approach)],
  ['rotate',1.15,'Folding the beam toward the prism',p.id,p.x,p.y,approach,near],
  ['hold',.6,'Checking the fan after the bend'],
  ['rotate',.75,'Refining the angle',p.id,p.x,p.y,near,p.a],
  ['hold',.7,'Checking both receivers'],
  ['move',1.6,'Moving the cursor aside',480,600],
  ['hold',.6,'Confirming the result']
 ];
}
function firstReflectionPlan(level){
 const p=level.solution[0], firstAngle=p.a+.095, nearAngle=p.a+.027;
 return [
  ['hold',1.05,'Reading the split beam'],
  ['move',1.45,'Choosing the curved mirror',480,658],
  ['hold',.28,'Inspecting the mirror'],
  ['lift',2.65,'Lifting the mirror into the spectrum',p.id,480,658,p.x,p.y,firstAngle],
  ['hold',.6,'Watching the reflected fan'],
  ['move',.65,'Reaching the mirror handle',...handle(p.x,p.y,firstAngle)],
  ['rotate',1.12,'Turning toward the receivers',p.id,p.x,p.y,firstAngle,nearAngle],
  ['hold',.58,'Comparing the two colors'],
  ['rotate',.82,'Settling the mirror',p.id,p.x,p.y,nearAngle,p.a],
  ['hold',.75,'Checking both colors'],
  ['move',1.65,'Moving the cursor out of the way',480,600],
  ['hold',.62,'Confirming the result']
 ];
}
function harborPlan(level){
 const plan=[['hold',.8,'Reading the board']];
 const device=(c,i)=>{
  if(c.kind==='gate'){
   plan.push(['move',1.6,'Finding the paired shutters',c.anchor.x,c.anchor.y],['switch',.35,'Flipping the shutter lever',i,c.answer],['hold',.65,'Watching the opening']);
  }else{
   const a=c.stops[c.initial],b=c.stops[c.answer];
   plan.push(['move',1.45,'Reaching the screen handle',a.x,a.y],['rail',1.2,'Sliding the screen into its berth',i,a.x,a.y,b.x,b.y],['hold',.55,'Checking the open route']);
  }
 };
 // Solve a rotation-only lesson before moving its screen; elsewhere clear the access path first.
 const deferred=level.name==='Clear the Elbow';
 if(!deferred)(level.controls||[]).forEach(device);
 for(const [i,p] of level.solution.entries()){
  const at=level.starts?.[p.id];
  if(at?.placed){
   if(Math.hypot(at.x-p.x,at.y-p.y)>.01)plan.push(
    ['move',1.4,'Reaching the prepared optic',at.x,at.y],
    ['drag',1.45,'Sliding along the beam',p.id,at.x,at.y,p.x,p.y,at.a],['hold',.55,'Checking the beam']);
   if(Math.abs(at.a-p.a)>.001)plan.push(
    ['move',.8,'Reaching the rotation handle',...handle(p.x,p.y,at.a)],
    ['rotate',1.45,'Aiming the prepared optic',p.id,p.x,p.y,at.a,p.a],['hold',.55,'Watching the receiver']);
  }else{
   const trayX=480+(i-(level.solution.length-1)/2)*156,a=p.a+.035;
   plan.push(['move',2.1,'Reaching into the tray',trayX,658],
    ['lift',2.45,'Placing the optic',p.id,trayX,658,p.x,p.y,a],
    ['hold',.48,'Checking the path'],['move',.75,'Reaching the rotation handle',...handle(p.x,p.y,a)],
    ['rotate',1.12,'Aiming the optic',p.id,p.x,p.y,a,p.a],['hold',.56,'Checking the light']);
  }
 }
 if(deferred)(level.controls||[]).forEach(device);
 plan.push(['move',2.2,'Moving cursor aside',480,600],['hold',.8,'Confirming the receivers']);
 return plan;
}
function campaignPlan(level){
 const plan=[['hold',.8,'อ่านเส้นทางแสงและจุดที่ติดขัด']],pose=replay.initial(level);
 const words={gate:'สลับคันโยก',rail:'เลื่อนแผงบังแสง',weight:'ย้ายตุ้มไปยังแผ่นกด',tunnel:'หมุนช่องอุโมงค์',filter:'เลือกช่องสีที่หน้าต่าง',source:'เปลี่ยนทิศหัวฉาย'};
 for(const action of replay.actionsFor(level)){
  if(action.kind==='wait'){plan.push(['hold',Math.max(.5,action.duration||.6),action.label||'สังเกตสลักและกำลังแสง']);continue;}
  if(action.kind==='control'){
   const i=level.controls.findIndex(c=>c.id===action.id),c=level.controls[i];
   if(!c||!roomControls.isInteractive(c))throw Error('Bot cannot set a sensor: '+action.id);
   const from=pose.room[i],to=action.value;
   if(from===to)continue;
   if(c.kind==='rail'||c.kind==='weight'){
    const a=roomControls.center(c,from),b=roomControls.center(c,to);
    plan.push(['move',1.5,'แตะด้ามบนราง',a.x,a.y],['rail',1.5,words[c.kind],i,a.x,a.y,b.x,b.y,from,to],['hold',.6,'ดูช่องทางหลังย้าย']);
   }else{
    const a=roomControls.anchor(c,from,level);plan.push(['move',1.5,'ตามสายมาที่ตัวควบคุม',a.x,a.y]);
    let value=from,guard=roomControls.count(c);
    while(value!==to&&guard-->0){value=roomControls.nextValue(c,value);plan.push(['switch',.38,words[c.kind],i,value],['hold',.55,'ตรวจผลของการแตะ']);}
   }
   pose.room[i]=to;continue;
  }
  if(action.kind!=='optic')continue;
  const i=level.solution.findIndex(p=>p.id===action.id),p=pose.tools[i],goal={...level.solution[i],...action};
  const trayX=480+(i-(level.solution.length-1)/2)*156;
  if(goal.placed===false){
   if(p.placed)plan.push(['move',1.3,'เลือกเครื่องมือที่ใช้เสร็จแล้ว',p.x,p.y],['return',.5,'คืนเครื่องมือเข้าถาด',p.id]);
   p.placed=false;continue;
  }
  const moved=Math.hypot(p.x-goal.x,p.y-goal.y)>.001,turned=Math.abs(p.a-goal.a)>.000001;
  const walls=roomControls.placementWalls(level,pose.room);
  const clearPath=p.placed&&Array.from({length:25},(_,k)=>k/24).every(t=>
   optics.toolFits({...p,x:p.x+(goal.x-p.x)*t,y:p.y+(goal.y-p.y)*t},walls));
  const clearRotation=Array.from({length:25},(_,k)=>k/24).every(t=>
   optics.toolFits({...goal,a:p.a+(goal.a-p.a)*t},walls));
  if(p.placed&&((moved&&!clearPath)||(turned&&!clearRotation))){
   plan.push(['move',1.3,'เลือกเครื่องมือเพื่อย้ายห้อง',p.x,p.y],['return',.5,'ยกกลับถาดก่อนย้ายผ่านผนัง',p.id]);p.placed=false;
  }
  if(!p.placed){
   plan.push(['move',1.9,'หยิบเครื่องมือจากถาด',trayX,658],['lift',2.25,'วางเครื่องมือบนทางแสง',p.id,trayX,658,goal.x,goal.y,goal.a],['hold',.6,'ดูทางแสงหลังวาง']);
  }else{
   if(moved)plan.push(['move',1.3,'แตะกึ่งกลางเครื่องมือ',p.x,p.y],['drag',1.65,'เลื่อนจุดติดตั้ง',p.id,p.x,p.y,goal.x,goal.y,p.a],['hold',.45,'ตรวจระยะ']);
   if(turned)plan.push(['move',.9,'จับด้ามหมุน',...handle(goal.x,goal.y,p.a)],['rotate',1.45,'ปรับทิศแสง',p.id,goal.x,goal.y,p.a,goal.a],['hold',.65,'ตรวจตัวรับและสลัก']);
  }
  Object.assign(p,goal,{placed:true});
 }
 plan.push(['hold',1,'ตรวจตัวรับทุกจุดพร้อมกัน'],['move',2.2,'วางมือข้างสนาม',480,600],['hold',.8,'ยืนยันผล']);
 return plan;
}
// Keep the authored v4 timeline intact for old saves. Only the live creator
// route can extend marked decision beats; authored waits are never retimed.
const decisionHolds=new WeakMap(),placementEnds=new WeakMap(),FIRST_LOOK_SECONDS=1.6;
// New takes place mirrors upright before reaching for their real rotation
// handle. Near a wall or board edge, turn at a safe staging point, then slide
// the aligned mirror into its authored position. Never rotate in the air.
function arcBounds(from,to,radius){
 const lo=Math.min(from,to),hi=Math.max(from,to),angles=[lo,hi];
 for(let k=Math.ceil(lo/(Math.PI/2));k<=Math.floor(hi/(Math.PI/2));k++)angles.push(k*Math.PI/2);
 const xs=angles.map(a=>radius*Math.cos(a)),ys=angles.map(a=>radius*Math.sin(a));
 return {minX:Math.min(...xs),maxX:Math.max(...xs),minY:Math.min(...ys),maxY:Math.max(...ys)};
}
function turnCenterBounds(tool,from,to){
 const hand=arcBounds(from,to,83),knob=14;
 const shapes=optics.geom({...tool,x:0,y:0,a:0}).map(q=>{
  const angle=Math.atan2(q.y,q.x);return arcBounds(from+angle,to+angle,Math.hypot(q.x,q.y));
 });
 const minX=Math.min(hand.minX-knob,...shapes.map(q=>q.minX)),maxX=Math.max(hand.maxX+knob,...shapes.map(q=>q.maxX));
 const minY=Math.min(hand.minY-knob,...shapes.map(q=>q.minY)),maxY=Math.max(hand.maxY+knob,...shapes.map(q=>q.maxY));
 const b=optics.B;
 return {x0:Math.max(b.x+18,b.x-minX),x1:Math.min(b.x+b.w-18,b.x+b.w-maxX),
  y0:Math.max(b.y+18,b.y-minY),y1:Math.min(b.y+b.h-18,b.y+b.h-maxY)};
}
function handleIsFree(tool,angle,level,room){
 const [x,y]=handle(tool.x,tool.y,angle),point={x,y};
 return !(level.controls||[]).some((c,i)=>{
  if(!roomControls.isInteractive(c))return false;
  // Manual hit dispatch gives controls priority over a mirror's handle.
  if(optics.dist(point,roomControls.anchor(c,room[i],level))<30)return true;
  if(c.kind!=='tunnel')return false;
  const knob=optics.add(c.anchor,optics.rot(optics.V(0,-(c.width||70)*.5-12),(c.a||0)+Math.round(room[i])*Math.PI/2));
  return optics.dist(point,knob)<19;
 });
}
function nearbyWalls(walls,x0,y0,x1,y1){
 // toolFits reserves four units around walls. This five-unit broad phase
 // includes that margin; excluding distant obstacles cannot admit a collision.
 return walls.filter(w=>{const b=optics.wallBounds(w);return b.x+b.w>=x0-5&&b.x<=x1+5&&b.y+b.h>=y0-5&&b.y<=y1+5;});
}
function clearTurn(tool,from,to,walls,degrees){
 const radius=Math.max(...optics.geom({...tool,x:0,y:0,a:0}).map(q=>Math.hypot(q.x,q.y)));
 walls=nearbyWalls(walls,tool.x-radius,tool.y-radius,tool.x+radius,tool.y+radius);
 if(!walls.length)return true;
 const intervals=Math.max(1,Math.ceil(Math.abs(to-from)/(degrees*Math.PI/180)));
 for(let i=0;i<=intervals;i++)if(!optics.toolFits({...tool,a:from+(to-from)*i/intervals},walls))return false;
 return true;
}
function clearSlide(tool,goal,walls,spacing){
 const shape=optics.geom(tool),xs=shape.map(q=>q.x),ys=shape.map(q=>q.y),dx=goal.x-tool.x,dy=goal.y-tool.y;
 walls=nearbyWalls(walls,Math.min(...xs)+Math.min(0,dx),Math.min(...ys)+Math.min(0,dy),Math.max(...xs)+Math.max(0,dx),Math.max(...ys)+Math.max(0,dy));
 if(!walls.length)return true;
 const intervals=Math.max(1,Math.ceil(Math.hypot(goal.x-tool.x,goal.y-tool.y)/spacing));
 for(let i=0;i<=intervals;i++)if(!optics.toolFits({...tool,x:tool.x+(goal.x-tool.x)*i/intervals,y:tool.y+(goal.y-tool.y)*i/intervals},walls))return false;
 return true;
}
function uprightPlacement(goal,from,level,room,walls){
 if(Math.abs(goal.a-from)<1e-7)return goal;
 // Exact arc extrema keep both the whole mirror and its handle on screen;
 // translation at a fixed angle then stays inside the convex board bounds.
 const b=turnCenterBounds(goal,from,goal.a),epsilon=1e-6;
 const accepts=point=>point.x>=b.x0-epsilon&&point.x<=b.x1+epsilon&&point.y>=b.y0-epsilon&&point.y<=b.y1+epsilon&&
  handleIsFree(point,from,level,room)&&clearSlide(point,goal,walls,2)&&clearTurn(point,from,goal.a,walls,1)&&
  // A coarse angular check alone misses thin corners, notably in puzzle 144.
  clearTurn(point,from,goal.a,walls,.1)&&clearSlide(point,goal,walls,.25);
 const clamped={...goal,x:optics.clamp(goal.x,b.x0,b.x1),y:optics.clamp(goal.y,b.y0,b.y1)};
 if(accepts(clamped))return clamped;
 // Deterministic nearest-first search; cached with the current scene's plan.
 for(let radius=4;radius<=360;radius+=4)for(let i=0;i<48;i++){
  const angle=i*Math.PI/24,point={...goal,x:goal.x+radius*Math.cos(angle),y:goal.y+radius*Math.sin(angle)};
  if(accepts(point))return point;
 }
 throw Error('No upright mirror placement for '+level.id+'/'+goal.id);
}
function cinematicPlan(level,index,placement='legacy'){
 const p=director.profile(level),pose=replay.initial(level),plan=[['hold',p.openingHold,level.puzzle?.opening||'ดูเส้นทางที่ยังขาด']];
 const actions=replay.actionsFor(level),words={gate:'เปิดทางเชื่อม',rail:'เลื่อนช่องทางแสง',weight:'ถ่วงประตูไว้',tunnel:'หมุนทางผ่าน',filter:'แยกสีที่ต้องการ',source:'ส่งแสงไปอีกห้อง'};
 let cursor=portrait.unproject(portrait.trayPos(0,1),index);
 const timing=(kind,values={})=>director.timing(kind,{level,...values});
 const move=(x,y,label,trayIndex=-1)=>{
  const destination=trayIndex<0?{x,y}:portrait.unproject(portrait.toolTrayPos(trayIndex,level.solution),index);
  const distance=Math.hypot(destination.x-cursor.x,destination.y-cursor.y);
  if(distance>.5)plan.push(['move',timing('move',{distance}),label,x,y]);
  cursor=destination;
 };
 const hold=(critical,label)=>{const step=['hold',timing('hold',{critical}),label|| (critical?'ดูผลของจุดเปลี่ยน':'แสงเดินทางต่อ')];decisionHolds.set(step,critical);plan.push(step);};
 for(const [actionIndex,action] of actions.entries()){
  const critical=p.turningPoints.includes(actionIndex);
  if(action.kind==='wait'){
   // Authored waits can be an actual dependency. Never compress them into the
   // short editorial settle used between ordinary tool moves.
   plan.push(['hold',Math.max(.5,Number.isFinite(action.duration)?action.duration:.6),action.label||'รอให้เส้นทางใหม่ทำงาน']);continue;
  }
  if(action.kind==='control'){
   const i=level.controls.findIndex(c=>c.id===action.id),c=level.controls[i];
   if(!c||!roomControls.isInteractive(c))throw Error('Bot cannot set a sensor: '+action.id);
   const from=pose.room[i],to=action.value;
   if(from===to)continue;
   if(c.kind==='rail'||c.kind==='weight'){
    const a=roomControls.center(c,from),b=roomControls.center(c,to),distance=Math.hypot(b.x-a.x,b.y-a.y);
    move(a.x,a.y,'จับด้ามเลื่อน');
    plan.push(['rail',timing('rail',{distance}),action.label||words[c.kind],i,a.x,a.y,b.x,b.y,from,to]);
    cursor={...b};
   }else{
    const a=roomControls.anchor(c,from,level);move(a.x,a.y,'ไปยังตัวควบคุม');
    let value=from,guard=roomControls.count(c);
    while(value!==to&&guard-->0){
     value=roomControls.nextValue(c,value);
     plan.push(['switch',timing('switch'),action.label||words[c.kind],i,value]);
     // Every filter position is physically evaluated, including positions on
     // the way to the chosen color. A latch may respond to an intermediate one.
     if(value!==to)plan.push(['hold',.24,'ผ่านช่องสีถัดไป']);
    }
   }
   pose.room[i]=to;hold(critical||c.kind==='source'||c.kind==='tunnel',action.label);continue;
  }
  if(action.kind!=='optic')throw Error('Unknown cinematic action: '+action.kind);
  const i=level.solution.findIndex(tool=>tool.id===action.id),tool=pose.tools[i];
  if(!tool)throw Error('Unknown cinematic optic: '+action.id);
  const goal={...level.solution[i],...action},trayX=480+(i-(level.solution.length-1)/2)*156;
  if(goal.placed===false){
   if(tool.placed){move(tool.x,tool.y,'ยกเครื่องมือที่ใช้เสร็จ');plan.push(['return',timing('return'),'คืนเครื่องมือเข้าถาด',tool.id]);}
   tool.placed=false;continue;
  }
  const moved=Math.hypot(tool.x-goal.x,tool.y-goal.y)>.001,turned=Math.abs(tool.a-goal.a)>.000001;
  const walls=roomControls.placementWalls(level,pose.room);
  const clearPath=!tool.placed||!moved||Array.from({length:41},(_,k)=>k/40).every(t=>optics.toolFits({...tool,x:tool.x+(goal.x-tool.x)*t,y:tool.y+(goal.y-tool.y)*t},walls));
  const clearRotation=!tool.placed||!turned||Array.from({length:41},(_,k)=>k/40).every(t=>optics.toolFits({...goal,a:tool.a+(goal.a-tool.a)*t},walls));
  if(tool.placed&&((moved&&!clearPath)||(turned&&!clearRotation))){
   move(tool.x,tool.y,'ยกเครื่องมือข้ามฉากกั้น');
   plan.push(['return',timing('return'),'ยกออกจากทางแสงก่อนย้าย',tool.id]);tool.placed=false;
  }
  if(!tool.placed){
   move(trayX,658,'หยิบเครื่องมือ',i);
   if(placement==='upright'&&optics.isMirror(tool.type)){
    const angle=uprightAngle(goal.a,index),stage=uprightPlacement(goal,angle,level,pose.room,walls);
    const distance=Math.hypot(stage.x-cursor.x,stage.y-cursor.y);
    const pickup=['lift',timing('lift',{distance}),'Place the mirror upright',tool.id,trayX,658,stage.x,stage.y,angle];
    let placementEnd=pickup;
    plan.push(pickup,['hold',.16,'Release the upright mirror']);
    cursor={x:stage.x,y:stage.y};
    if(Math.abs(goal.a-angle)>1e-7){
     move(...handle(stage.x,stage.y,angle),'Reach the mirror handle');
     placementEnd=['rotate',timing('rotate',{angle:goal.a-angle}),'Turn the mirror toward the light',tool.id,stage.x,stage.y,angle,goal.a];
     plan.push(placementEnd);
     const [x,y]=handle(stage.x,stage.y,goal.a);cursor={x,y};
    }
    const slide=Math.hypot(stage.x-goal.x,stage.y-goal.y);
    if(slide>1e-6){
     move(stage.x,stage.y,'Reach the mirror center');
     placementEnd=['drag',timing('drag',{distance:slide}),'Slide the aligned mirror into place',tool.id,stage.x,stage.y,goal.x,goal.y,goal.a];
     plan.push(placementEnd);
     cursor={x:goal.x,y:goal.y};
    }
    placementEnds.set(pickup,placementEnd);
   }else{
    const distance=Math.hypot(goal.x-cursor.x,goal.y-cursor.y);
    plan.push(['lift',timing('lift',{distance}),action.label||'ต่อเส้นทางแสง',tool.id,trayX,658,goal.x,goal.y,goal.a]);
    cursor={x:goal.x,y:goal.y};
   }
  }else{
   if(moved){
    move(tool.x,tool.y,'จับกึ่งกลางเครื่องมือ');
    const distance=Math.hypot(goal.x-tool.x,goal.y-tool.y);
    plan.push(['drag',timing('drag',{distance}),action.label||'เลื่อนไปยังจุดเชื่อม',tool.id,tool.x,tool.y,goal.x,goal.y,tool.a]);
    cursor={x:goal.x,y:goal.y};
   }
   if(turned){
    move(...handle(goal.x,goal.y,tool.a),'จับด้ามหมุน');
    plan.push(['rotate',timing('rotate',{angle:goal.a-tool.a}),action.label||'เล็งแสงให้ตรงทาง',tool.id,goal.x,goal.y,tool.a,goal.a]);
    const [x,y]=handle(goal.x,goal.y,goal.a);cursor={x,y};
   }
  }
  Object.assign(tool,goal,{placed:true});
  if(moved||turned||critical)hold(critical,critical?level.puzzle?.turningPoint:undefined);
 }
 // Physical receivers need 0.30 simulation seconds to lock. The real game ends
 // on that measured lock; this tail is a safe endpoint for offline replay, not
 // an added wait imposed on the recorded solution.
 plan.push(['hold',.4,level.puzzle?.ending||'เส้นทางครบแล้ว']);
 const rest=portrait.unproject(portrait.restPoint,index);
 plan.push(['move',timing('move',{distance:Math.hypot(rest.x-cursor.x,rest.y-cursor.y)}),'เลื่อนมือพ้นภาพ',480,600],['hold',.35,'ค้างภาพผลลัพธ์']);
 return plan;
}
// Build only the scene being viewed. Most of the preserved legacy scenes are
// never selected in a creator session; eagerly collision-checking all of them
// delayed the first frame, especially on tablets. Plans remain deterministic
// and are cached together with their pickup angles after their first request.
const plans=[steps,secondSteps,...additionalPlans],planDurations=[],uprightPlans=[],uprightPickupAngles=[];
function planFor(i){
 if(plans[i])return plans[i];
 const l=levels[i];if(!l)return steps;
 return plans[i]=director?.isCinematic(l)?cinematicPlan(l,i):l.choreography==='harbor'||l.revision==='harbor-1'?harborPlan(l):l.actions?campaignPlan(l):l.choreography==="firstReflection"?firstReflectionPlan(l):l.choreography==="lightBend"?lightBendPlan(l):l.choreography==="firstBounce"?firstBouncePlan(l):l.choreography==="prismPrimer"?prismPrimerPlan(l):l.choreography==="lensShift"?lensShiftPlan(l):l.choreography==="shiftMirror"?shiftMirrorPlan(l):l.choreography==="slidePrism"?slidePrismPlan(l):l.choreography==="slidePositiveLens"?slidePositiveLensPlan(l):l.choreography==="slideNegativeLens"?slideNegativeLensPlan(l):l.choreography==="rotateDichroic"?dichroicPlan(l):l.choreography==="rotateSplitter"||l.choreography==="slideSplitter"?splitterPlan(l):l.choreography==="slideFocus"?slideFocusPlan(l):alignmentPlan(l);
}
// Older Top Drop bot snapshots refer to the original four-pickup timeline.
const legacyTopDropPlan=alignmentPlan({...levels[7],starts:undefined});
const stepsFor=(i,legacy=false)=>i===7&&legacy?legacyTopDropPlan:planFor(i);
const durationFor=(i,legacy=false)=>i===7&&legacy?legacyTopDropPlan.reduce((a,s)=>a+s[1],0):(planDurations[i]??=stepsFor(i,legacy).reduce((a,s)=>a+s[1],0));
const duration=durationFor(0),mix=(a,b,t)=>a+(b-a)*t;
// Minimum-jerk motion with a slight asymmetric acceleration, curved reach and settling.
const ease=u=>u*u*u*(10+u*(-15+6*u));
// Long portrait reaches spend more time at a steady speed, avoiding a fast
// midpoint burst while preserving the authored observation and placement times.
function cruiseEase(u){const ramp=.18,integral=v=>v*v*v*(1-v/2);if(u<ramp)return ramp*integral(u/ramp)/(1-ramp);if(u>1-ramp)return 1-ramp*integral((1-u)/ramp)/(1-ramp);return (u-ramp/2)/(1-ramp);}
function reach(x0,y0,x1,y1,u,bend,timing=ease){const t=timing(u),dx=x1-x0,dy=y1-y0,len=Math.hypot(dx,dy)||1,arc=bend*Math.sin(Math.PI*t)**2;return {x:mix(x0,x1,t)-dy/len*arc,y:mix(y0,y1,t)+dx/len*arc};}
const pickupAngles=plan=>{const angles=new Map();for(const [kind,,,...args] of plan)if((kind==='drag'||kind==='lift')&&!angles.has(args[0]))angles.set(args[0],args[5]||0);return angles;};
const firstPickupAngles=plans.map(pickupAngles),legacyTopDropAngles=pickupAngles(legacyTopDropPlan);
// Pick the upright angle's equivalent nearest the authored endpoint. This takes
// the short visual rotation without a 2π change when the tool enters the board.
function uprightAngle(endAngle,level){const delta=endAngle+portrait.angleFor(level);return endAngle-Math.atan2(Math.sin(delta),Math.cos(delta));}
function authoredTrayIndex(x,y,count){if(Math.abs(y-658)>1e-6)return -1;const i=Math.round((x-480)/156+(count-1)/2);return i>=0&&i<count&&Math.abs(x-(480+(i-(count-1)/2)*156))<1e-6?i:-1;}
function moveDestination(x,y,index,steps,inventory,level){
 const tray=authoredTrayIndex(x,y,inventory.length);
 if(tray>=0)return portrait.unproject(portrait.toolTrayPos(tray,inventory),level);
 if(index===steps.length-2&&x===480&&y===600)return portrait.unproject(portrait.restPoint,level);
 return {x,y};
}
function pickupPosition(start,end,u){
 // A single continuous reach rises from the upright tray and eases into the
 // projected placement. The carried tool is above the board until release.
 const e=ease(u),s=1-e,dx=end.x-start.x,dy=end.y-start.y,rise=Math.abs(dy);
 const c1={x:start.x+dx*.14,y:start.y-Math.min(105,rise*.3)};
 const c2={x:end.x-dx*.12,y:end.y+Math.min(130,rise*.3)};
 return {x:s*s*s*start.x+3*s*s*e*c1.x+3*s*e*e*c2.x+e*e*e*end.x,y:s*s*s*start.y+3*s*s*e*c1.y+3*s*e*e*c2.y+e*e*e*end.y};
}
// Optional creator opening: replace the editorial opening hold and first reach.
// Unmarked old saves keep their original optical actions and timeline; new
// takes opt into upright placement. Authored dependency waits are never retimed.
// The origin is in fixed portrait screen coordinates (the previous Next button).
function openingFrom(level,origin,legacy=false,pacing='classic',placement='legacy'){
 const scene=levels[level],upright=placement==='upright'&&director?.isCinematic(scene);
 const original=upright?(uprightPlans[level]??=cinematicPlan(scene,level,'upright')):stepsFor(level,legacy);
 if(!director?.isCinematic(scene)||original[0]?.[0]!=='hold')return null;
 if(!origin||![origin.x,origin.y].every(Number.isFinite))return null;
 const first=original.findIndex((step,i)=>i>0&&step[0]!=='hold');
 if(first<1)return null;
 const action=original[first],kind=action[0],inventory=scene.solution;
 let move,rest;
 if(kind==='move'){
  move=action.slice();rest=original.slice(first+1);
 }else if(kind==='lift'||kind==='drag'){
  const i=inventory.findIndex(p=>p.id===action[3]);
  if(i<0)return null;
  const initial=scene.starts?.[action[3]];
  move=['move',0,'Reaching the first optic',...(initial?.placed?[action[4],action[5]]:[480+(i-(inventory.length-1)/2)*156,658])];
  rest=original.slice(first);
 }else{return null;}
 const dest=moveDestination(move[3],move[4],first,original,inventory,level),target=portrait.project(dest,level);
 const distance=Math.hypot(target.x-origin.x,target.y-origin.y);
 // Cover a real reach at comfortable speed, rather than traveling to the old
 // tray-center parking point. Preserve any real dependency wait before touching.
 move[1]=Math.min(original[0][1]+(kind==='move'?action[1]:0),Math.max(.28,.34+distance/470));
 const paced=pacing==='thoughtful'||pacing==='concise'||pacing==='brisk';
 const steps=[move,...original.slice(1,first),...rest].map(step=>{
  if(!paced||!decisionHolds.has(step))return step;
  const copy=step.slice(),critical=decisionHolds.get(step);
  // Shorten only editorial thinking time. A real light-dependent wait, the
  // first reach, filter detents and all motion durations remain untouched.
  // At 0.5x, ordinary decisions take 0.09-0.16 real seconds and critical ones
  // 0.20-0.32. Cursor travel, optical actions and dependency holds stay unchanged.
  const seconds=pacing==='brisk'?Math.min(critical?.16:.08,Math.max(critical?.10:.045,step[1]*(critical?.18:.22))):pacing==='concise'?Math.max(critical?.30:.12,step[1]*(critical?.45:.5)):step[1]+(critical?.12:.18);
  copy[1]=Number(seconds.toFixed(4));return copy;
 });
 const duration=steps.reduce((sum,step)=>sum+step[1],0);
 const placements=[];let time=0,active=null;
 if(upright)for(const step of steps){
  if(placementEnds.has(step))active={id:step[3],start:time,last:placementEnds.get(step)};
  time+=step[1];
  if(active?.last===step){placements.push({id:active.id,start:active.start,end:time});active=null;}
 }
 return {origin:{x:origin.x,y:origin.y},target,steps,duration,firstMoveDuration:move[1],pacing:paced?pacing:'classic',...(upright?{placement:'upright',placements}: {})};
}
function sample(time,level=0,legacy=false,opening=null){const steps=opening?.steps||stepsFor(level,legacy),oldTopDrop=level===7&&legacy;
 const scene=levels[level]||levels[0],inventory=scene.solution,types=inventory.map(p=>[p.id,p.type]);
 const start=portrait.unproject(opening?.origin||portrait.trayPos(0,1),level);
 let cursor={...start,visible:true,down:false},selected=scene.initialSelection??null,index=-1,phase='Ready',kind='hold',rest=Math.max(0,time);
 const room=(scene.controls||[]).map(c=>c.initial);let roomPreview=null;
 const initialAngles=opening?.placement==='upright'?(uprightPickupAngles[level]??=pickupAngles(uprightPlans[level])):oldTopDrop?legacyTopDropAngles:(firstPickupAngles[level]??=pickupAngles(stepsFor(level,legacy)));
 const tools=Object.fromEntries(types.map(([id,type],i)=>[id,{id,type,...(inventory[i].halfLength?{halfLength:inventory[i].halfLength}:{}),x:0,y:0,a:uprightAngle(initialAngles.get(id)||0,level),placed:false,...(oldTopDrop?undefined:scene.starts?.[id])}]));
 for(let i=0;i<steps.length;i++){const [k,d,label,...a]=steps[i],u=Math.min(1,rest/d),e=ease(u),done=u>=1;index=i;phase=label;kind=k;cursor.down=false;delete cursor.liftScale;
 if(k==='move'){const dest=moveDestination(a[0],a[1],i,steps,inventory,level),distance=Math.hypot(dest.x-cursor.x,dest.y-cursor.y);Object.assign(cursor,reach(cursor.x,cursor.y,dest.x,dest.y,u,(i%2?1:-1)*Math.min(22,distance*.10),distance/d>480?cruiseEase:ease));}
 if(k==='switch'){
  cursor.down=!done;
  if(u>=.55)room[a[0]]=a[1];
 }
 if(k==='rail'){
  const [control,x0,y0,x1,y1,from,to]=a,c=scene.controls[control],start=from??c.initial,end=to??c.answer;
  Object.assign(cursor,{x:mix(x0,x1,e),y:mix(y0,y1,e)});cursor.down=!done;
  if(done)room[control]=end;else roomPreview={index:control,value:mix(start,end,e)};
 }
 // A pause is an actual rest, not a decorative shake. Short cinematic beats
  // made the old oscillation look like a twitch before every new action.
  // Preserve only the legacy recordings' authored idle gesture.
  if(k==='hold'&&!cursor.down&&!director?.isCinematic(scene)){const envelope=Math.sin(Math.PI*u)**2;cursor.x+=envelope*(2.2*Math.sin(u*5+i)+1.1*Math.sin(u*12));cursor.y+=envelope*1.8*Math.sin(u*7+i);}
 if(k==='return'){selected=a[0];cursor.down=!done;if(u>=.55)tools[a[0]].placed=false;}
 if((k==='lift'||k==='drag')&&!tools[a[0]].placed){const [id,,,x1,y1,angle=0]=a,p=tools[id],slot=types.findIndex(([toolId])=>toolId===id);
  const screen=pickupPosition(portrait.toolTrayPos(slot,inventory),portrait.project({x:x1,y:y1},level),u),position=done?{x:x1,y:y1}:portrait.unproject(screen,level);
  Object.assign(cursor,position);selected=id;cursor.down=!done;cursor.liftScale=.28+.72*ease(Math.min(1,u/.84));
  p.x=position.x;p.y=position.y;p.a=done?angle:mix(uprightAngle(angle,level),angle,e);p.placed=done;
 }
 else if(k==='drag'||k==='carry'){const [id,x0,y0,x1,y1,angle=0]=a,p=tools[id];selected=id;Object.assign(cursor,reach(x0,y0,x1,y1,u,k==='carry'||director?.isCinematic(scene)?0:(i%2?1:-1)*2));cursor.down=k==='carry'||!done;p.a=angle;if(k==='drag'){p.x=cursor.x;p.y=cursor.y;p.placed=true;}}
 if(k==='rotate'){const [id,x,y,a0,a1]=a,p=tools[id];selected=id;p.x=x;p.y=y;p.a=mix(a0,a1,e)+(director?.isCinematic(scene)?0:Math.sign(a1-a0)*Math.min(.012,Math.abs(a1-a0)*.08)*Math.sin(2*Math.PI*u)*Math.sin(Math.PI*u)**2);p.placed=true;cursor.x=x+83*Math.cos(p.a);cursor.y=y+83*Math.sin(p.a);cursor.down=!done;}
 if(!done)break;rest-=d;
 }
 return {tools:Object.values(tools),room,roomPreview,cursor,selected,index,phase,kind,done:time>=(opening?.duration??durationFor(level,legacy))};
}
const timelineFor=(i,legacy=false)=>director?director.timeline(stepsFor(i,legacy),levels[i]):{duration:durationFor(i,legacy),estimatedClipDuration:durationFor(i,legacy)+3.2,beats:[]};
const api={steps,duration,sample,stepsFor,durationFor,timelineFor,openingFrom,firstLookSeconds:FIRST_LOOK_SECONDS};root.LightChoreography=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
