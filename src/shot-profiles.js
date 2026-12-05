/* Creator presentation choices and captions. This module observes solved room
 * state; it never changes optics, targets, choreography, or storage identities.
 * Captions are keyed by authored source number, not a mutable display ordinal.
 */
(function(root){'use strict';
const freeze=Object.freeze;
const presets=freeze({
 classic:freeze({id:'classic',label:'แบบเดิม',labelEn:'Classic',description:'คงความเร็วและการตั้งค่าเดิม ใช้การนำเสนอแบบเดิม',preserveSettings:true,presentation:'classic',openingSeconds:null,predictSeconds:0}),
 short:freeze({id:'short',label:'คลิปกระชับ',labelEn:'Short',description:'เปิดด้วยคำถาม สรุปสถานะจริง และค้างภาพคำตอบสั้นลง',preserveSettings:false,speed:1,cinematic:true,endCard:false,finalHold:2,showStopwatch:false,clipCount:1,outroMode:'compact',presentation:'story',openingSeconds:1.2,predictSeconds:0,captions:true,reactiveScene:true}),
 predict:freeze({id:'predict',label:'ชวนทาย',labelEn:'Predict',description:'ให้เวลาคิดก่อนเริ่มเคลื่อนอุปกรณ์ แล้วดูคำตอบจากแสงจริง',preserveSettings:false,speed:1,cinematic:true,endCard:false,finalHold:2,showStopwatch:false,clipCount:1,outroMode:'compact',presentation:'challenge',openingSeconds:1.2,predictSeconds:2.4,captions:true,reactiveScene:true}),
 relaxed:freeze({id:'relaxed',label:'ดูช้า ๆ',labelEn:'Relaxed',description:'ดูการเคลื่อนอุปกรณ์และผลของแสงชัด ๆ พร้อมภาพจบแบบดาว',preserveSettings:false,speed:.5,cinematic:true,endCard:true,finalHold:5,showStopwatch:true,clipCount:1,outroMode:'full',presentation:'story',openingSeconds:1.6,predictSeconds:0,captions:true,reactiveScene:true})
});
const presetList=freeze(['classic','short','predict','relaxed'].map(id=>presets[id]));
function getPreset(id){return Object.hasOwn(presets,id)?presets[id]:presets.classic;}

const copy=(th,en)=>freeze({th:freeze(th),en:freeze(en)});
// Opening questions establish the problem without revealing the placement or
// control sequence. Success text is only used after confirmed completion.
const stories=freeze({
 118:copy({hook:'ไฟกุญแจดับ ประตูยังเปิด?',question:'จะส่งแสงต่อถึงปลายทางได้อย่างไร?',success:'กลอนจำแล้ว แสงถึงปลายทาง'},
  {hook:'KEY DARK. GATE STILL OPEN?',question:'How can the light reach its next destination?',success:'The latch remembers. The receiver is lit.'}),
 187:copy({hook:'ประตูนี้รอแสงกี่จุด?',question:'ทำให้สองตาสว่างพร้อมกันได้ไหม?',success:'สองตาสว่าง แสงถึงปลายทาง'},
  {hook:'HOW MANY EYES OPEN THIS GATE?',question:'Can you keep both eyes lit together?',success:'Both eyes are lit. The final path works.'}),
 149:copy({hook:'กระจกนี้เลือกสีได้?',question:'สีไหนจะเลี้ยว สีไหนจะผ่าน?',success:'เขียวเลี้ยว น้ำเงินผ่าน ถึงครบสองวง'},
  {hook:'CAN A MIRROR CHOOSE A COLOR?',question:'Which color turns, and which passes through?',success:'Green turns. Blue passes. Both arrive.'}),
 83:copy({hook:'แสงจะพ้นเสาได้อย่างไร?',question:'ทำให้ปลายทางทั้งสองสว่างพร้อมกันได้ไหม?',success:'แสงผ่านสองฝั่ง ถึงทั้งสองวง'},
  {hook:'HOW DOES LIGHT CLEAR THE PILLAR?',question:'Can both receivers light up together?',success:'Both paths clear the pillar.'}),
 214:copy({hook:'สองห้องต้องสว่างพร้อมกัน',question:'จะเปิดทางใหม่และรักษาแสงอีกฝั่งได้อย่างไร?',success:'สองห้องสว่างพร้อมกันแล้ว'},
  {hook:'KEEP BOTH ROOMS LIT',question:'Can you open a new path and keep the other side lit?',success:'Both rooms are lit together.'}),
 62:copy({hook:'ทางตรงอาจยังไม่ใช่คำตอบ',question:'จะเปิดกลอนที่ขวางปลายทางได้อย่างไร?',success:'เปิดกลอนแล้ว แสงกลับถึงปลายทาง'},
  {hook:'IS THE DIRECT ROUTE ENOUGH?',question:'How can you unlock the route to the receiver?',success:'The detour unlocks the final route.'}),
 131:copy({hook:'แดงหนึ่งแขนง สองจุดหมาย',question:'จะแบ่งแสงแดงให้พอทั้งสองจุดได้ไหม?',success:'แดงถึงสองจุด ม่วงถึงอีกวง'},
  {hook:'ONE RED BRANCH. TWO STATIONS.',question:'Can the red branch supply both receivers?',success:'Two red receivers and one violet receiver lit.'}),
 101:copy({hook:'เลื่อนกลับ แล้วอะไรยังอยู่?',question:'เมื่อฉากกลับที่เดิม ประตูจะเป็นอย่างไร?',success:'กลอนยังเปิด แสงถึงปลายทาง'},
  {hook:'MOVE IT BACK. WHAT STAYS?',question:'What happens to the gate when the screen returns?',success:'The latch stays open. The receiver is lit.'}),
 179:copy({hook:'สองฝั่งต้องได้สีอะไร?',question:'จะแบ่งและผสมแสงให้ตรงทั้งสองวงได้อย่างไร?',success:'สองสูตรสี ลงตัวทั้งสองวง'},
  {hook:'WHICH MIX BELONGS ON EACH SIDE?',question:'Can you separate and mix light for both receivers?',success:'Both color mixtures match.'}),
 192:copy({hook:'เปลี่ยนทางแล้วประตูจะปิดไหม?',question:'จะส่งต่อแสงโดยให้สองตายังสว่างได้ไหม?',success:'เปลี่ยนทางแล้ว สองตายังสว่าง'},
  {hook:'SWITCH THE BEAM. WILL THE GATE CLOSE?',question:'Can the light change routes while both eyes stay lit?',success:'The route changes. Both eyes stay lit.'}),
 72:copy({hook:'ทั้งระบบรอแสงกลับมา',question:'จะเปิดทางให้ครบสามปลายทางได้อย่างไร?',success:'เขียว แดง ม่วง สว่างครบทั้งระบบ'},
  {hook:'BRING THE WHOLE SYSTEM TO LIGHT',question:'Can you open a route to all three receivers?',success:'Green, red, and violet complete the system.'}),
 212:copy({hook:'กระจกหนึ่งบาน สองกลอน',question:'จะเปิดสองกลอนและส่งสีถึงปลายทางได้อย่างไร?',success:'สองกลอนเปิด แดงกับม่วงถึงปลายทาง'},
  {hook:'ONE MIRROR. TWO LOCKS.',question:'Can you unlock both gates and deliver the colors?',success:'Both gates unlock. Red and violet arrive.'})
});
const families=freeze({
 maze:copy({hook:'ทางไหนพาแสงถึงปลายทาง?',question:'จะเชื่อมแสงถึงทุกวงได้อย่างไร?',success:'แสงถึงทุกปลายทางแล้ว'},
  {hook:'WHICH ROUTE REACHES THE LIGHT?',question:'How can the light reach every receiver?',success:'Light reaches every receiver.'}),
 spectrum:copy({hook:'แต่ละสีจะไปทางไหน?',question:'จะพาสีที่ต้องการถึงทุกวงได้อย่างไร?',success:'สีที่ต้องการถึงครบทุกวง'},
  {hook:'WHERE DOES EACH COLOR GO?',question:'Can each receiver get the color it needs?',success:'Every required color reaches its receiver.'}),
 mix:copy({hook:'จะผสมให้ตรงสีได้ไหม?',question:'ทำให้สีและสัดส่วนตรงทุกวงได้อย่างไร?',success:'สีและสัดส่วนตรงครบทุกวง'},
  {hook:'CAN YOU MATCH THE MIX?',question:'Can every receiver get the right color balance?',success:'Every color mixture matches.'}),
 energy:copy({hook:'แสงที่มี จะแบ่งพอไหม?',question:'จะส่งแสงให้ทุกวงรับได้พออย่างไร?',success:'ทุกวงได้รับแสงพอแล้ว'},
  {hook:'IS THERE ENOUGH LIGHT TO SHARE?',question:'Can every receiver get enough light?',success:'Every receiver gets enough light.'}),
 focus:copy({hook:'จุดไหนทำให้แสงพบกัน?',question:'จะรวมแสงให้ถึงจุดรับได้อย่างไร?',success:'แสงรวมถึงปลายทางแล้ว'},
  {hook:'WHERE WILL THE LIGHT MEET?',question:'Can you bring the light onto its receivers?',success:'The focused light reaches its targets.'}),
 spread:copy({hook:'จะส่งแสงครบทุกแขนงได้ไหม?',question:'จะพาแสงผ่านช่องทางถึงทุกวงได้อย่างไร?',success:'ทุกแขนงถึงปลายทางแล้ว'},
  {hook:'CAN EVERY BRANCH REACH ITS TARGET?',question:'Can the light find a way to every receiver?',success:'Every branch reaches its destination.'}),
 locks:copy({hook:'ทางยังปิด จะเริ่มตรงไหน?',question:'จะเปิดทางให้แสงถึงทุกวงได้อย่างไร?',success:'ทางเปิด แสงถึงทุกวงแล้ว'},
  {hook:'THE WAY IS CLOSED. WHERE TO START?',question:'How can you open the paths to every receiver?',success:'The paths open and every receiver is lit.'}),
 keys:copy({hook:'แสงจะเปิดทางตัวเองได้ไหม?',question:'จะให้กุญแจแสงเปิดทางต่อได้อย่างไร?',success:'กุญแจเปิดทาง แสงถึงปลายทาง'},
  {hook:'CAN LIGHT UNLOCK ITS OWN PATH?',question:'How can the light keys open the next route?',success:'The keys unlock the final path.'}),
 dual:copy({hook:'สองตาต้องสว่างพร้อมกัน',question:'จะรักษาแสงทั้งสองตาจนถึงปลายทางได้ไหม?',success:'สองตาสว่าง แสงถึงปลายทาง'},
  {hook:'TWO EYES. ONE SHARED CONDITION.',question:'Can you keep both eyes lit and reach the receiver?',success:'Both eyes stay lit and the final path works.'}),
 misdirection:copy({hook:'ทางที่เห็น ใช้ได้จริงไหม?',question:'เส้นทางไหนจะเชื่อมถึงทุกวง?',success:'พบทางที่พาแสงถึงทุกวง'},
  {hook:'DOES THAT ROUTE REALLY WORK?',question:'Which route can connect every receiver?',success:'The working route lights every receiver.'}),
 diagnosis:copy({hook:'ระบบนี้ขาดอะไร?',question:'จุดไหนทำให้แสงยังไปไม่ครบ?',success:'แก้จุดขัดข้อง ระบบสว่างครบ'},
  {hook:'WHAT IS THIS SYSTEM MISSING?',question:'What is stopping the light from reaching every target?',success:'The fault is fixed. Every receiver is lit.'}),
 crossfire:copy({hook:'หลายทาง จะเชื่อมถึงกันไหม?',question:'จะให้ทุกเส้นทางถึงปลายทางที่ถูกต้องได้อย่างไร?',success:'ทุกเส้นทางถึงปลายทางแล้ว'},
  {hook:'CAN EVERY PATH CONNECT?',question:'Can each path reach the receiver it belongs to?',success:'Every path reaches its receiver.'}),
 reuse:copy({hook:'ชิ้นเดิมจะทำงานต่อได้อย่างไร?',question:'จะใช้อุปกรณ์ที่มีเชื่อมทางแต่ละช่วงได้อย่างไร?',success:'อุปกรณ์เดิม เชื่อมแสงได้ครบ'},
  {hook:'WHAT ELSE CAN THIS PIECE DO?',question:'Can the same pieces connect each stage of the route?',success:'The same pieces complete every stage.'}),
 return:copy({hook:'แสงย้อนกลับ ไปต่อทางไหน?',question:'จะพาแสงกลับเข้าเส้นทางที่ต้องการได้อย่างไร?',success:'เส้นทางย้อนกลับเชื่อมครบ'},
  {hook:'LIGHT RETURNS. WHERE NEXT?',question:'Can the returning light reach its receivers?',success:'The return route connects every receiver.'}),
 balance:copy({hook:'ทำอย่างไรให้ทุกฝั่งได้แสง?',question:'จะจัดแสงให้ทุกวงทำงานพร้อมกันได้อย่างไร?',success:'ทุกฝั่งได้รับแสงครบแล้ว'},
  {hook:'CAN EVERY SIDE GET ITS LIGHT?',question:'Can you keep every receiver working together?',success:'Every side receives the light it needs.'}),
 timing:copy({hook:'ส่งต่อแสงอย่างไรให้ครบ?',question:'จะเปลี่ยนเส้นทางแล้วให้ระบบทำงานครบได้ไหม?',success:'ส่งต่อแสง ระบบสว่างครบ'},
  {hook:'CAN YOU COMPLETE THE HANDOFF?',question:'Can the light change routes and complete the system?',success:'The handoff lights the complete system.'}),
 chain:copy({hook:'เงื่อนไขไหนเปิดทางต่อ?',question:'จะเชื่อมแต่ละเงื่อนไขจนแสงถึงทุกวงได้อย่างไร?',success:'ทุกเงื่อนไขเชื่อมถึงปลายทาง'},
  {hook:'WHAT OPENS THE NEXT PATH?',question:'Can each condition help the light reach its receivers?',success:'The connected conditions complete the route.'}),
 mega:copy({hook:'ทั้งระบบจะสว่างพร้อมกันไหม?',question:'จะทำให้ทุกกลไกและทุกสีถึงปลายทางได้อย่างไร?',success:'ระบบแสงทำงานครบทุกส่วน'},
  {hook:'CAN THE WHOLE SYSTEM LIGHT UP?',question:'Can every mechanism and color work together?',success:'The whole light system works together.'})
});
const languageFor=language=>language==='en'?'en':'th';
const sourceFor=scene=>scene?.puzzle?.sourceNumber??scene?.puzzleSourceNumber;
function forLevel(scene,language='th'){
 const lang=languageFor(language),source=sourceFor(scene),category=scene?.puzzle?.category??scene?.category;
 const content=(Object.hasOwn(stories,source)?stories[source]:Object.hasOwn(families,category)?families[category]:families.maze)[lang];
 const ordinal=scene?.displayNumber??scene?.puzzle?.displayNumber;
 const eyebrow=Number.isInteger(ordinal)&&ordinal>0?(lang==='th'?'ด่าน ':'LEVEL ')+ordinal:(lang==='th'?'ปริศนาแสง':'LIGHT PUZZLE');
 return freeze({eyebrow,...content});
}

/* `hits` may be the game's boolean result.hits array or its numeric count.
 * Array hits (or explicit targetHits) permit per-color captions. A lingering
 * glow or raw sensor energy must never be treated as a live optical hit.
 * lit/total describe the active caption's mechanism; targetLit/targetTotal and
 * progress always describe final receivers. A success caption additionally
 * requires complete=true, since lit receivers alone do not finish every room.
 */
function textForState({scene,room=[],sensors=[],hits,receivers=[],targetHits,complete=false,language='th'}={}){
 const lang=languageFor(language),th=lang==='th',targetTotal=scene?.targets?.length||0;
 const directFlags=Array.isArray(targetHits)?targetHits:Array.isArray(hits)?hits:null;
 const receiverFlags=Array.isArray(receivers)&&receivers.length&&receivers.every(q=>typeof q?.status==='string'&&typeof q.qualifiesNow==='boolean')?receivers.map(q=>q.status==='locked'&&q.qualifiesNow===true):null;
 const flags=directFlags||receiverFlags;
 const count=directFlags?directFlags.slice(0,targetTotal).filter(v=>v===true).length:Number.isFinite(hits)?Math.floor(hits):receiverFlags?receiverFlags.slice(0,targetTotal).filter(v=>v===true).length:0;
 const targetLit=Math.max(0,Math.min(targetTotal,count)),progress=targetTotal?targetLit/targetTotal:0;
 const targets=th?'วงรับ '+targetLit+'/'+targetTotal:'RECEIVERS '+targetLit+'/'+targetTotal;
 const result=(kind,text,detail='',extra={})=>freeze({kind,text,detail,lit:targetLit,total:targetTotal,progress,targetLit,targetTotal,...extra});
 if(complete===true&&targetTotal>0&&targetLit===targetTotal)return result('success',forLevel(scene,lang).success,targets);
 const controls=Array.isArray(scene?.controls)?scene.controls:[],list=Array.isArray(sensors)?sensors:[];
 const sensorLit=(index,sensorIndex)=>list.some(s=>s?.controlIndex===index&&s.sensorIndex===sensorIndex&&s.lit===true);
 const latches=controls.map((c,index)=>({c,index})).filter(({c})=>c.kind==='latch'&&c.sensor);
 const unlocked=latches.filter(({index})=>room?.[index]===1),remembered=unlocked.filter(({index})=>!sensorLit(index,0));
 if(remembered.length){
  const text=th?(latches.length===1?'กุญแจดับ • กลอนยังเปิด':'กุญแจดับ • กลอนจำแล้ว '+remembered.length+' ชุด'):(latches.length===1?'KEY DARK · LATCH STILL OPEN':'KEYS DARK · '+remembered.length+' LATCHES REMEMBER');
  return result('memory',text,targets,{lit:unlocked.length,total:latches.length,gateOpen:true});
 }
 const duals=controls.map((c,index)=>({c,index})).filter(({c})=>c.kind==='dual'&&c.sensors?.length);
 if(duals.length){
  const total=duals.reduce((sum,{c})=>sum+c.sensors.length,0),lit=duals.reduce((sum,{c,index})=>sum+c.sensors.filter((_,i)=>sensorLit(index,i)).length,0),open=duals.filter(({index})=>room?.[index]===1).length;
  const gateOpen=open===duals.length;
  const gate=th?(duals.length===1?(gateOpen?'ประตูเปิด':'ประตูยังปิด'):'ประตูเปิด '+open+'/'+duals.length):(duals.length===1?(gateOpen?'GATE OPEN':'GATE CLOSED'):'GATES OPEN '+open+'/'+duals.length);
  return result(gateOpen?'gate':'sensors',(th?'ตาสว่าง ':'EYES LIT ')+lit+'/'+total,gate+' · '+targets,{lit,total,gateOpen});
 }
 if(latches.length){
  const text=th?(unlocked.length?'กลอนเปิด '+unlocked.length+'/'+latches.length:'กลอนรอแสง'):(unlocked.length?'LATCHES OPEN '+unlocked.length+'/'+latches.length:'LATCH AWAITS LIGHT');
  return result(unlocked.length?'gate':'ready',text,targets,{lit:unlocked.length,total:latches.length,gateOpen:unlocked.length===latches.length});
 }
 if(sourceFor(scene)===149&&flags){
  if(flags[0]===true&&flags[1]!==true)return result('color',th?'เขียวถึงแล้ว • น้ำเงินยังไม่ถึง':'GREEN ARRIVES · BLUE STILL MISSING',targets);
  if(flags[1]===true&&flags[0]!==true)return result('color',th?'น้ำเงินถึงแล้ว • เขียวยังไม่ถึง':'BLUE ARRIVES · GREEN STILL MISSING',targets);
 }
 if(!targetTotal)return result('ready',th?'เชื่อมแสงให้ถึงปลายทาง':'CONNECT THE LIGHT');
 return result(targetLit?'progress':'ready',targets,targetLit<targetTotal?(th?'ยังเหลือ '+(targetTotal-targetLit)+' วง':(targetTotal-targetLit)+' STILL TO LIGHT'):(th?'แสงถึงครบทุกวง':'LIGHT REACHES EVERY RECEIVER'));
}
const api=freeze({presets,presetList,getPreset,forLevel,textForState});
root.LightShotProfiles=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
