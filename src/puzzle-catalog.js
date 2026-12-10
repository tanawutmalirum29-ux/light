/* The public edition is a collection of films to solve, not a lesson ladder.
 * All existing 648 scene IDs remain intact for saved projects. Only these v4 rooms
 * appear in the creator's collection. Geometry is pre-authored, never random.
 */
(function(root){'use strict';
const levels=root.LightLevels||(typeof require!=='undefined'?require('./levels.js'):null);
const authored=root.LightCinematicPuzzles||(typeof require!=='undefined'?require('./cinematic-puzzles.js'):null);
if(!levels||!authored||authored.length!==289)throw Error('The cinematic collection requires exactly 289 authored puzzles');
const families=Object.freeze([
 ['maze','ทางเดินแสง','Light Maze','หาทางเชื่อมแหล่งแสงกับปลายทางผ่านพื้นที่ที่ขวางอยู่'],
 ['spectrum','รหัสรุ้ง','Spectrum','แยกแสงขาวและพาสีแต่ละแขนงถึงตัวรับของมัน'],
 ['mix','สูตรผสมสี','Color Mix','ทำให้สีและสัดส่วนที่ปลายทางตรงกัน'],
 ['energy','งบพลังงาน','Energy','แบ่งพลังงานที่มีให้ทุกปลายทางได้รับแสงพอ'],
 ['focus','จุดรวมแสง','Focus','ทำให้ลำแสงหลายสายพบกันที่จุดรับเดียว'],
 ['spread','พัดแสง','Spread','กระจายแสงผ่านช่องที่ต่างตำแหน่งกัน'],
 ['locks','ประตูหลายชั้น','Layered Locks','ค้นหาลำดับที่ทำให้ทางแสงเปิดครบ'],
 ['keys','กุญแจแสง','Light Keys','ใช้แสงเปิดทางแล้วพาแสงไปทำงานต่อ'],
 ['dual','สองตาพร้อมกัน','Dual Sensors','รักษาแสงที่เซนเซอร์ทั้งสองพร้อมกัน'],
 ['misdirection','ทางลวง','False Routes','เลือกทางที่ใช้ได้จริงจากเส้นทางที่ดูเหมือนจะใช่'],
 ['diagnosis','จุดขัดข้อง','Diagnosis','ตามหาสิ่งที่ขัดจังหวะระบบที่เกือบทำงานแล้ว'],
 ['crossfire','เส้นทางไขว้','Crossfire','จัดหลายแขนงให้ผ่านกันโดยยังถึงปลายทางถูกสี'],
 ['reuse','ยืมแล้วคืน','Reuse','ใช้อุปกรณ์ชิ้นเดียวทำงานต่างช่วงของระบบ'],
 ['return','เส้นทางย้อนกลับ','Return Paths','ส่งแสงกลับเข้าห้องเดิมผ่านทางที่ต่างกัน'],
 ['balance','สมดุลสองฝั่ง','Balance','จัดสัดส่วนแสงให้หลายวงทำงานพร้อมกัน'],
 ['timing','จังหวะส่งต่อ','Light Handoff','สร้างทางส่งสำรองก่อนสลับแสงหลักไปอีกหน้าที่'],
 ['chain','ระบบลูกโซ่','Chain Reaction','เชื่อมเงื่อนไขหนึ่งให้ปลดเงื่อนไขถัดไป'],
 ['mega','ปริศนาระบบใหญ่','Grand Puzzle','ทำให้หลายกลไกและหลายสีทำงานร่วมกันจนจบ']
].map(([id,title,nameEn,description])=>Object.freeze({id,title,name:title,nameEn,description})));
const packDefinitions=[
 ['awakening','คืนแสง','Awakening','harbor',[36,123,58,173,94,69,118,187,149,83,214,62,131,101,179,192,221,72,212]],
 ['maze','เขาวงกตแสง','Light Maze','observatory',[12,3,78,7,16,217,2,79,10,5,18,8,236,14,238,4,9,15,6,1,11]],
 ['spectrum','ความลับของรุ้ง','Spectrum','harbor',[30,34,25,132,28,67,32,209,26,143,31,70,27,35,68,29,232,260,282,275,130,245,287,247,218,222,252,226,235,33]],
 ['locks','ห้องหลังกลอน','Locked Chambers','dock',[61,73,244,64,56,75,66,17,102,60,74,71,76,55,65,77,57,59,255,276,259,277,279,63]],
 ['crossfire','แสงสวนทาง','Crossfire','beamworks',[126,148,121,153,81,145,128,152,122,189,261,278,147,264,273,280,283,125,256,150,129,224,288,270,289,146,124,272,151,80]],
 ['energy','แกนรวมแสง','Energy Core','focus',[49,37,227,52,41,266,47,44,50,286,234,274,281,242,271,38,54,42,46,39,53,40,48,43,51,230,45]],
 ['color','สีที่ขัดแย้ง','Color Paradox','studio',[163,268,156,169,160,154,167,159,162,170,155,285,168,161,157,219,248,171,239,165,158,258,166,254,164]],
 ['machinery','เครื่องจักรบนหอ','Moving Machinery','observatory',[95,267,13,115,223,253,284,20,229,92,127,202,22,249,96,24,91,262,98,233,265,19,117,21,188,237,241,23,100]],
 ['chain','ปฏิกิริยาลูกโซ่','Chain Reaction','dock',[107,228,250,82,175,99,251,85,172,246,103,225,86,176,87,106,93,177,243,104,84,174,105,97]],
 ['repair','ระบบที่ขาดหาย','Broken System','lighthouse',[201,109,203,190,112,88,90,193,139,178,194,89,191,134,207,195,208,120]],
 ['routes','ทางรอดของแสง','Impossible Routes','beamworks',[142,257,110,181,135,119,263,269,137,114,183,140,133,116,184,138,111,141,182,113,136]],
 ['finale','แสงสุดท้าย','The Final Light','lighthouse',[108,144,180,185,186,196,197,240,198,199,200,204,205,206,231,210,211,213,215,220,216]]
];
const sourceOrder=packDefinitions.flatMap(p=>p[4]);
if(sourceOrder.length!==authored.length||new Set(sourceOrder).size!==authored.length||sourceOrder.some(n=>n<1||n>authored.length))throw Error('Every physical puzzle must appear once in the collection');
// Keep the first 216 v4 storage IDs in their original display order. New rooms
// receive appended IDs; display ordinals and pack ranges are independent of storage.
const stableSourceOrder=[...sourceOrder.filter(n=>n<=216),217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289];
const groups={
 diagnosis:[201,202,203,207,209],
 mega:[72,108,144,180,200,215,216,220],
 timing:[279,233,231,189,192,204,205,206,214],
 chain:[265,259,240,229,228,225,102,106,107,196,197,198,199],
 reuse:[284,276,269,263,243,55,56,61,62,63,65,69,104,118,119,120,138,142,175,176,177,210,213],
 locks:[262,249,223,17,22,23,57,58,59,60,100,101,103,105,137,211,212],
 keys:[255,245,244,221,64,66,67,68,70,71,143,183,184,185,186],
 dual:[283,280,273,272,266,264,261,252,250,241,237,235,226,222,187,188,190,191],
 misdirection:[9,13,14,15,16,18,21,24,42,43,44,49,51,79,81,86,87,149,150],
 return:[287,277,257,251,238,11,31,35,53,80,88,89,90,93,95,97,98,121,122,132,141,181,182],
 balance:[253,246,124,125,127,133,134,135,166,167,168,172,173,174],
 crossfire:[289,288,285,282,278,270,267,256,236,224,123,126,128,129,148,151,152,153,171,178,179],
 energy:[281,271,242,230,227,109,110,111,112,113,114,115,116,117,130,131,136,139,140,208],
 mix:[275,274,268,258,254,248,239,145,146,147,154,155,156,157,158,159,160,161,162,163,164,165,169,170,193,194,195,219]
};
function categoryFor(l){
 const n=l.puzzleSourceNumber;
 for(const [category,entries] of Object.entries(groups))if(entries.includes(n))return category;
 if(n===260||n===218||n===232||n===247||n>=25&&n<=36)return 'spectrum';
 if(n===234||n>=37&&n<=54)return 'focus';
 if(n>=73&&n<=108)return 'spread';
 return 'maze';
}
function secondaryFor(l,primary){
 const types=new Set([...l.solution,...(l.fixed||[])].map(p=>p.type)),controls=new Set((l.controls||[]).map(c=>c.kind)),out=[];
 if(types.has('prism'))out.push('spectrum');
 if(types.has('concaveMirror')||types.has('convexLens'))out.push('focus');
 if(types.has('convexMirror')||types.has('concaveLens'))out.push('spread');
 if(types.has('beamSplitter'))out.push('energy');
 if(l.targets.some(t=>t.mode==='mixed')||[...types].some(t=>t.endsWith('Dichroic')))out.push('mix');
 if(controls.has('latch'))out.push('keys');
 if(controls.has('dual'))out.push('dual');
 if(controls.has('weight'))out.push('balance');
 if(controls.has('gate')||controls.has('rail')||controls.has('tunnel'))out.push('locks');
 if(l.designChanges.some(c=>c.startsWith('fold:')||c.startsWith('feed:')))out.push('maze');
 return Object.freeze([...new Set(out)].filter(c=>c!==primary));
}
function difficultyFor(l,category){
 const actions=l.actions.filter(a=>a.kind!=='wait'),passive=(l.controls||[]).filter(c=>c.kind==='latch'||c.kind==='dual').length;
 const repeats=actions.filter(a=>a.kind==='optic').length-new Set(actions.filter(a=>a.kind==='optic').map(a=>a.id)).size;
 const score=actions.length+Math.max(0,l.targets.length-1)*.65+passive*.7+Math.max(0,repeats)*.8+(l.targets.some(t=>t.mode==='mixed')?1:0);
 return category==='mega'?'mega':score>=6.1?'hard':score<=3.2&&!passive?'easy':'medium';
}
function openingFor(level,category){
 if(level.puzzleSourceNumber===289)return "ให้แสงสวนกันบนกระจกบานเดียว แล้วกรองเฉพาะทางแดง";
 if(level.puzzleSourceNumber===288)return "แยกแสงเขียว ทดสอบทีละทาง ก่อนจอดแผงตรงช่องคู่";
 if(level.puzzleSourceNumber===287)return "ให้แสงที่เหลือเดินหน้าต่อ และสะท้อนแดงย้อนผ่านปริซึมเดิมกลับมาที่ตัวรับอีกฟาก";
 if(level.puzzleSourceNumber===286)return "เลือกด้านของกระจกโค้งให้แดงรวมจุดเดียวและน้ำเงินกระจายไปสองตัวรับ";
 if(level.puzzleSourceNumber===285)return "ช่องกรองเดิมใช้ร่วมกันสองทาง เมื่อเลือกแดง น้ำเงินต้องหาทางรอบช่องโดยไม่ทำให้แดงหาย";
 if(level.puzzleSourceNumber===284)return "ใช้ตุ้มน้ำหนักเปิดทางเขียวให้กลอนจำกุญแจ จากนั้นแยกการเปิดกลอนออกจากการทำให้แสงแดงสะอาด";
 if(level.puzzleSourceNumber===283)return "เลี้ยงตาประตูพร้อมกันด้วยสองสูตรสีเดียวกันแต่สัดส่วนตรงข้าม";
 if(level.puzzleSourceNumber===282)return "แสงแดงกับน้ำเงินเลี้ยวเข้าทางแคบเดียวแล้วสวนกันโดยไม่หักผิดฝั่ง";
 if(level.puzzleSourceNumber===281)return "รวมแสงน้ำเงินให้ผ่านช่องแคบเดียว แล้วส่งออกไปคนละทาง";
 if(level.puzzleSourceNumber===280)return "แยกแสงสองสีจากลำเดียว ให้ตาแดงกับตาน้ำเงินติดพร้อมกัน";
 if(level.puzzleSourceNumber===279)return "ช่องเดียวเลือกได้ทีละสี เก็บกุญแจแดงกับน้ำเงิน แล้วกลับมาเปิดทางเขียว";
 if(level.puzzleSourceNumber===278)return "หาทางใช้เลนส์ตัวเดียวรวมแสงแดงกับน้ำเงินคนละทิศ โดยไม่ผสมสีกัน";
 if(level.puzzleSourceNumber===277)return "พาแสงแดงย้อนกลับผ่านประตู โดยใช้แสงเขียวเป็นกุญแจ";
 if(level.puzzleSourceNumber===276)return "ย้ายกระจกชิ้นเดียวเก็บกุญแจแดงกับน้ำเงินคนละจุด แล้วหันแสงเขียวเข้าทางออก";
 if(level.puzzleSourceNumber===275)return "แยกแดงกับน้ำเงินออกจากลำร่วม ให้เขียวผ่านตรง แล้วนำสองสีที่แยกไปผสมอีกทาง";
 if(level.puzzleSourceNumber===274)return "แยกแสงแดงกับน้ำเงินให้ลอดคนละช่อง ก่อนรวมและหักเข้าตัวรับเดียว";
 if(level.puzzleSourceNumber===273)return "ผสมแดงกับน้ำเงินให้ตาผสม และส่งเขียวให้ตาอีกข้างพร้อมกัน";
 if(level.puzzleSourceNumber===272)return "แบ่งแสงเขียวให้ตาที่ต้องการกำลังไม่เท่ากัน แล้วพาแสงที่เหลือผ่านประตู";
 if(level.puzzleSourceNumber===271)return "รวมแดงกับเขียวด้วยเลนส์แล้วแบ่งเขียวส่วนเกินไปอีกทาง";
 if(level.puzzleSourceNumber===270)return "ผสมแดงกับน้ำเงินให้กลอนจำ แล้วนำกระจกชิ้นเดิมไปส่งน้ำเงินถึงทางออก";
 if(level.puzzleSourceNumber===269)return "เหลือประตูตรงให้หนึ่งสี แล้วใช้กระจกสร้างทางอ้อมให้อีกสี";
 if(level.puzzleSourceNumber===268)return "ใช้ตัวแยกแสงจัดสัดส่วนแดงกับน้ำเงินให้ตัวรับสองฝั่งต่างกัน";
 if(level.puzzleSourceNumber===267)return "เลื่อนม่านให้ยังรับลำแดงเดิม พร้อมเปิดทางให้แดงอีกลำและน้ำเงินที่สวนมา";
 if(level.puzzleSourceNumber===266)return "รวมแสงน้ำเงินสองลำให้ตาดวงแรก แล้วเปิดทางอำพันไปตาที่สองเพื่อส่งแสงเขียวผ่านประตู";
 if(level.puzzleSourceNumber===265)return 'ฝากกุญแจเขียวผ่านอุโมงค์ที่ตั้งขึ้น แล้วหมุนอุโมงค์ขวางเพื่อรวมแสงแดงสองลำผ่านช่องเดียว';
 if(level.puzzleSourceNumber===264)return 'แยกน้ำเงินกับเขียวจากแสงขาวเพื่อเปิดประตู แล้วพาแสงแดงผ่านออกไป';
 if(level.puzzleSourceNumber===263)return 'ใช้ตุ้มน้ำหนักฝากกุญแจแดงก่อนย้ายไปเปิดทางน้ำเงิน ส่วนแสงแดงยังต้องผ่านช่องหน้าต่าง';
 if(level.puzzleSourceNumber===262)return 'ให้สีอุ่นผ่านไปถึงตัวรับแดง และพาม่วงผ่านอุโมงค์อีกช่องขึ้นไปยังตัวรับสูง';
 if(level.puzzleSourceNumber===261)return 'แต่ละโคมต้องเลี้ยงทั้งตัวรับของตัวเองและตาประตู เมื่อทั้งสองตาติดจึงเปิดทางอำพัน';
 if(level.puzzleSourceNumber===260)return 'แสงแดงและน้ำเงินสวนทางกัน กระจกเคลือบแต่ละบานต้องสะท้อนสีหนึ่งและปล่อยอีกสีผ่าน';
 if(level.puzzleSourceNumber===259)return 'กลอนแดงจำกุญแจ แต่ประตูน้ำเงิน–เขียวต้องมีแสงถึงตาทั้งสองตลอดเวลา';
 if(level.puzzleSourceNumber===258)return 'แบ่งสีเขียวไปเติมสองสูตร โดยให้แดงกับน้ำเงินแต่ละฝั่งมีมากกว่าเขียว';
 if(level.puzzleSourceNumber===257)return 'ม่านบานเดียวขวางคนละช่องในขาไปและขากลับ ต้องให้สีน้ำเงินกลับมาผสมกับแดง';
 if(level.puzzleSourceNumber===256)return 'เก็บลำแดงและน้ำเงินทางตรง แล้วนำส่วนที่แยกออกมาผสมกันที่ตัวรับที่สาม';
 if(level.puzzleSourceNumber===255)return 'วงล้อกรองได้ทีละสี แต่กลอนแต่ละบานจำกุญแจไว้เมื่อแสงเปลี่ยนสี';
 if(level.puzzleSourceNumber===254)return 'แสงแดงต้องเปิดกลอนและแบ่งบางส่วนให้สูตรแดง–น้ำเงิน ไม่ใช่ส่งแดงทั้งหมด';
 if(level.puzzleSourceNumber===253)return 'แป้นแต่ละตัวเปิดทางคนละสี แต่ทางเขียวต้องใช้ทั้งสองแป้น';
 if(level.puzzleSourceNumber===252)return 'แสงแดงและน้ำเงินมาจากคนละฝั่ง ประตูแสงขาวต้องให้ตาทั้งสองติดพร้อมกัน';
 if(level.puzzleSourceNumber===251)return 'แสงแดงและน้ำเงินสวนทางในทางเลี้ยวเดียวกัน ทั้งคู่ต้องลอดอุโมงค์สองช่วง';
 if(level.puzzleSourceNumber===250)return 'ประตูสองบานต้องรับแสงเขียวร่วมกัน แต่ตาของแต่ละประตูต้องการอีกสีต่างกัน';
 if(level.puzzleSourceNumber===249)return 'สองลำสวนทางลอดช่องกว้างได้ แต่ติดช่องแคบของแผงอีกฝั่ง';
 if(level.puzzleSourceNumber===248)return 'ทางขาไปและขากลับใช้ตัวกรองบานเดียวกัน แต่มีสีที่ไม่ต้องการปนคนละสี';
 if(level.puzzleSourceNumber===247)return 'ตัวรับเดียวรอแสงครบห้าช่วงสีที่แกนกลาง แค่สว่างยังไม่พอ';
 const count=level.targets.length,emitters=1+(level.extraSources||[]).length,locks=level.controls.filter(c=>c.kind==='latch'||c.kind==='dual').length;
 if(category==='diagnosis')return 'ระบบบางส่วนทำงานแล้ว แต่ยังมีจุดขัดข้องก่อนตัวรับ '+count+' วงจะสว่างครบ';
 if(level.targets.some(t=>t.mode==='mixed'))return 'แสงจาก '+emitters+' จุดยังไม่ลงตัวที่วงรับสีผสม ต้องรักษาสีอื่นที่ยังมีหน้าที่ด้วย';
 if(locks)return 'ตัวรับ '+count+' วงกับกลอนแสง '+locks+' ชุดยังขาดเส้นทางที่ทำให้ระบบเชื่อมถึงกัน';
 if([...level.solution,...level.fixed].some(t=>t.type==='prism'))return 'แสงขาวหนึ่งระบบกับตัวรับ '+count+' วงที่รออยู่คนละแขนงของรุ้ง';
 if(category==='focus')return 'แสง '+emitters+' สายกับตัวรับ '+count+' วงที่ต้องการพลังงานจากจุดรวมเดียวกัน';
 if(category==='spread')return 'ตัวรับ '+count+' วงรออยู่ต่างตำแหน่ง แต่พัดแสงยังผ่านช่องทางไม่ครบ';
 if(level.controls.length)return 'แสงจาก '+emitters+' จุดต้องผ่านกลไก '+level.controls.length+' ชุดเพื่อให้วงรับ '+count+' วงทำงานพร้อมกัน';
 return 'แหล่งแสง '+emitters+' จุดและตัวรับ '+count+' วงอยู่คนละเส้นทางที่ยังขาดการเชื่อมต่อ';
}
function endingFor(level,category){
 if(level.puzzleSourceNumber===250)return 'แต่ละประตูเปิดจากตาของตัวเอง แสงอำพันและม่วงถึงทางออก';
 if(level.puzzleSourceNumber===249)return 'น้ำเงินถึงตัวรับทางตรง ส่วนแดงสะท้อนขึ้นหาตัวรับอีกตัว';
 if(level.puzzleSourceNumber===248)return 'ขาไปและขากลับเหลือแสงแดงถึงตัวรับทั้งสอง';
 if(level.puzzleSourceNumber===247)return 'แสงทั้งห้าช่วงสีมาถึงแกนตัวรับเดียวกัน';
 if(level.puzzleSourceNumber===216)return 'คืนแสงให้ประภาคาร';
 if(level.puzzleSourceNumber===36)return 'รุ้งที่ขาดหายกลับมาครบ';
 const endings={maze:'แสงถึงทุกปลายทาง',spectrum:'สีที่หายไปกลับมาครบ',mix:'ทุกสีลงตัวที่ปลายทาง',energy:'พลังแสงถึงทุกวงรับ',focus:'แสงรวมถึงจุดหมาย',spread:'ทุกแขนงถึงปลายทาง',locks:'ทางที่ล็อกไว้กลับมาสว่าง',keys:'กุญแจเปิดทาง แสงถึงจุดหมาย',dual:'สองตาสว่าง ทางสุดท้ายเปิดแล้ว',misdirection:'พบเส้นทางที่เชื่อมถึงกัน',diagnosis:'ระบบกลับมาสว่างครบ',crossfire:'ทุกเส้นทางทำงานพร้อมกัน',reuse:'แสงเดินทางครบทุกช่วง',return:'เส้นทางย้อนกลับเชื่อมครบ',balance:'แสงสองฝั่งสมดุลกัน',timing:'ส่งต่อแสงครบ ระบบสว่างพร้อมกัน',chain:'ทุกส่วนเชื่อมเป็นระบบเดียว',mega:'ระบบแสงทำงานครบทุกส่วน'};
 return endings[category]||'แสงครบทุกปลายทาง';
}
function turningPointFor(level){
 if(level.puzzleSourceNumber===250)return 'ตาเขียวสองจุดติดพร้อมกัน แต่ประตูยังรอตาสีแดงและน้ำเงินแยกกัน';
 if(level.puzzleSourceNumber===249)return 'เลื่อนแผงหนึ่งแล้วลำหนึ่งไปต่อได้โดยไม่ต้องรออีกฝั่ง';
 if(level.puzzleSourceNumber===248)return 'แสงแดงขาไปติดแล้ว ขากลับยังไม่ผ่านอุโมงค์';
 if(level.puzzleSourceNumber===247)return 'ลำแสงแต่ละสีขนานกันแล้ว แต่แกนตัวรับยังได้แค่สองจากห้าช่วงสี';
 const beat=level.physicalBeats?.[0];
 if(beat?.kind==='gate-open')return 'กลอนรับแสงและเปิดจริง ขณะที่เส้นทางไปยังวงรับที่เหลือเพิ่งปรากฏ';
 if(beat?.kind==='receiver-lit')return 'ตัวรับ '+beat.receivers+' วงสว่างก่อนที่เส้นทางสุดท้ายจะเชื่อมถึงกัน';
 if(beat?.kind==='route-extended')return 'แสงข้ามมุมใหม่ ก่อนที่ปลายทางทั้งหมดจะเชื่อมเป็นระบบเดียว';
 return 'จุดขัดข้องถูกแก้ และแสงที่ขาดหายกลับถึงปลายทาง';
}
// Authored English public titles, keyed by stable source number (not display order).
const englishTitles=Object.freeze({
 "38": "Shadow Beneath the Balcony",
 "39": "The Basin Edge",
 "41": "The Long Basin",
 "42": "The Well Opening",
 "43": "Fold at the Elbow",
 "44": "The Room Beside the Well",
 "45": "Fold Downstairs",
 "47": "Three Streams of Rain",
 "48": "The Angled Window",
 "49": "The Pinhole",
 "50": "Twin Windows",
 "51": "Slide the Opening",
 "52": "The Balcony Turns Back",
 "53": "Beyond the Beam",
 "54": "Twin Halls",
 "55": "The Gate That Remembers",
 "56": "The Key on the Shelf",
 "57": "Turn Back After Unlocking",
 "58": "The Key Behind the First Gate",
 "59": "Unlock Across the Water",
 "60": "Read from the Receiver",
 "61": "Open Above, Finish Below",
 "62": "The Bypass",
 "63": "Borrow the Lens",
 "64": "Across the Canal",
 "65": "Room for the Wide Beam",
 "66": "Reflect Across, Transmit Down",
 "67": "The Key at the Fan",
 "68": "The Color Vault",
 "69": "Two Colors, Different Times",
 "70": "Two Receivers Beyond the Lock",
 "71": "Keep the Upper Route",
 "72": "The Night Shift",
 "74": "The Eaves",
 "75": "Three Seats",
 "77": "The Shallow Balcony",
 "78": "Uneven Landings",
 "79": "The Right Wing",
 "80": "The Mezzanine Tower",
 "81": "A Gap in the Fan",
 "83": "Around the Pillar",
 "84": "Three Shutter Openings",
 "85": "The Narrow Passage",
 "86": "Separate Gates",
 "87": "Bottleneck and Twin Beams",
 "88": "Parallel Paths",
 "89": "The Next Meeting Point",
 "90": "Before the Island",
 "92": "The Sky Receiver",
 "93": "The Wrong Entry Angle",
 "94": "Fan Beyond the Bridge",
 "95": "Reflect Outside the Tower",
 "96": "The Opening in the Fan",
 "97": "The Lower Branch",
 "98": "The West Checkpoint",
 "99": "Two Axes, Two Towers",
 "100": "Sliding Gate at the Warehouse",
 "101": "Twin Well Openings",
 "102": "The Relay Gate",
 "103": "The First Crossroads",
 "104": "Borrow a Single Source",
 "105": "Color Keys in the Tower",
 "106": "The Garden Beyond the Gate",
 "107": "Two Floors by the Water",
 "108": "Restore Light to the Observatory",
 "110": "Fork Beneath the Balcony",
 "111": "Shadow of the Triangular Pillar",
 "112": "Slide Beneath the Shaft",
 "113": "The Two-Level Veranda",
 "114": "Offset Openings by the Bay",
 "116": "Twin Lines on Separate Walls",
 "117": "The Rail Across the Beam",
 "118": "Save the Light Before Moving",
 "119": "The Sign at the Rail's End",
 "120": "Across the Courtyard",
 "121": "Turn into the Harbor",
 "122": "Canal Express",
 "123": "Opposite Sides of the Island",
 "124": "Three Branches",
 "125": "The Bright Spot Below",
 "126": "Switch Sides at the Powerhouse",
 "127": "The Long Slot Window",
 "128": "Keep the Wide Path",
 "129": "The Brighter Detour",
 "130": "One White Room, One Rainbow Room",
 "131": "Two Red Stations",
 "132": "White Around the Corner",
 "133": "Two Paths, One Receiver",
 "134": "Bridges on Opposite Sides",
 "135": "Split Three, Return Two",
 "136": "Split Across the Axis",
 "137": "The Crossroads That Remembers",
 "138": "Turn Back in the Tower",
 "139": "Two Openings Beyond the Lens",
 "140": "One Side Wide, One Side Narrow",
 "141": "Loop Back to the Focus",
 "142": "Return the Signal",
 "143": "The Violet Key",
 "144": "The Shift Relay Station",
 "146": "Gather Green Under the Bridge",
 "147": "The Blue Passage",
 "148": "Two Platforms",
 "149": "Turn or Pass Through",
 "150": "Priority for the Straight Path",
 "151": "Trackside Station",
 "152": "Filter at the Elbow",
 "153": "Two Floors in One Well",
 "155": "Window by the Well",
 "156": "Two Shafts, Two Colors",
 "157": "Before the Color Wheel",
 "158": "Where Is the Splitter?",
 "159": "Keep Both After the Turn",
 "160": "The Missing Half",
 "161": "Meet at the Well Corner",
 "162": "Crossing Before the Core",
 "163": "Meet at the Crossroads",
 "164": "The Vertical Pipe",
 "165": "Back to the Focus",
 "166": "Dim Red Only",
 "167": "Who Gets Half?",
 "168": "A Destination for the Leftover Light",
 "169": "Separate the Blue",
 "170": "Filter the Side Branch",
 "171": "The Filtered Color Has a Job",
 "172": "One Green Source, Two Tables",
 "173": "Two Rooms Borrow Red",
 "174": "Shared Blue Beyond the Barrier",
 "175": "Borrow Red to Open the Room",
 "176": "Blue Round Trip",
 "177": "Unlock from Different Angles",
 "178": "Remove One, Add One",
 "179": "Gather Green from Both Sides",
 "180": "The Two-Recipe Printworks",
 "182": "Between the Boats",
 "183": "Two Trips from One Lamp",
 "184": "The Harbor Watchman's Window",
 "185": "Around the Back of the Pillar",
 "186": "Color Keys of the Dockyard",
 "187": "The Two-Eyed Gate",
 "188": "North Line, South Line",
 "189": "Hand Over the Shift",
 "190": "The Pumping Station",
 "191": "The Lighthouse Light Budget",
 "192": "The Backup Route",
 "193": "Match the Buoy Color",
 "194": "The Red Overtaking Lane",
 "195": "A Letter to the Beacon",
 "196": "Open the Engine Room",
 "197": "Open the Repair Passage",
 "198": "Save Enough Light",
 "199": "The Watch Room Map",
 "200": "The Harbor Opening Ceremony",
 "201": "Morning Shift After the Storm",
 "202": "The Crane's Shadow",
 "203": "The Faded Flag",
 "204": "Changing the Watch",
 "205": "Borrow Light on the Bridge",
 "206": "One Lamp, Two Shifts",
 "207": "The Narrow Eaves",
 "208": "The Deep Channel",
 "209": "The Rooftop Fan Trail",
 "210": "The Watch Tunnel",
 "211": "Crossroads in the Wall",
 "212": "Escape Beneath the Pier",
 "213": "Taking Turns in the Watch Room",
 "214": "Two Rooms Need Light",
 "216": "First Night at the Lighthouse"
});
const offset=levels.length,order=[],metadata=new Map(),packs=[];
if(offset!==432)throw Error('Cinematic IDs must follow the preserved 432 legacy scenes');
let displayStart=1;
for(const [packIndex,definition] of packDefinitions.entries()){
 const [packId,title,nameEn,theme,sources]=definition,start=displayStart,end=start+sources.length-1;displayStart=end+1;
 packs.push(Object.freeze({id:packId,title,name:title,nameEn,theme,start,end,count:sources.length}));
 for(const [inPack,n] of sources.entries()){
  const original=authored[n-1],displayNumber=start+inPack,id=offset+stableSourceOrder.indexOf(n);
  const titleEn=englishTitles[n]||original.name;
  if(typeof titleEn!=='string'||!titleEn.trim()||/[\u0e00-\u0e7f]/.test(titleEn))throw Error('Missing English title for source '+n);
  const level={...original,name:titleEn,displayNumber,area:packIndex+1,revision:'cinematic-216-1'};
  const category=categoryFor(level),family=families.find(f=>f.id===category),difficulty=difficultyFor(level,category);
  const finalHold=3;
  const p={id:'light-'+String(id-offset+1).padStart(3,'0'),levelId:id,displayNumber,title:level.nameTh,titleEn:level.name,packId,packTitle:title,category,categoryTitle:family.title,
   secondaryCategories:secondaryFor(level,category),difficulty,theme,sourceNumber:n,designChanges:Object.freeze(level.designChanges.slice()),
   opening:openingFor(level,category),
   turningPoint:turningPointFor(level),
   ending:endingFor(level,category),
   durationNote:'ประมาณจากบทเคลื่อนไหวและจังหวะตัดสินใจที่ความเร็ว 1× รวมดูภาพเปิด 1.6 วินาทีและค้างท้าย 3 วินาที; เกมอาจสำเร็จก่อนบทจบ'};
  let nominalSeconds;
  const clipSeconds=()=>{if(nominalSeconds!==undefined)return nominalSeconds;const c=root.LightChoreography,route=c?.openingFrom?.(id,{x:320,y:717},false,'concise','upright'),seconds=(route?.duration??(c?.durationFor?c.durationFor(id):level.actions.filter(a=>a.kind!=='wait').length*3.2+.8))+finalHold+(c?.firstLookSeconds??1.6);if(c?.openingFrom)nominalSeconds=seconds;return seconds;};
  Object.defineProperties(p,{
   estimatedSeconds:{enumerable:true,get(){return Number(clipSeconds().toFixed(1));}},
   durationClass:{enumerable:true,get(){const seconds=clipSeconds();return seconds<12?'quick':seconds<20?'standard':seconds<35?'complex':'epic';}}
  });
  level.puzzle=Object.freeze(p);level.cinematic=Object.freeze({openingHold:category==='diagnosis'?1.15:.72,turningHold:.76,finalHold,turningPoints:Object.freeze((level.cinematicTurningPoints||[]).slice())});
  level.objective='เชื่อมแสงให้ตัวรับทุกวงสว่างพร้อมกัน';
  levels[id]=level;order.push(id);metadata.set(id,level.puzzle);
 }
}
const frozenOrder=Object.freeze(order),frozenPacks=Object.freeze(packs);
function forLevel(id){return metadata.get(Number(id))||null;}
function filter(query={}){
 return frozenOrder.filter(id=>{const p=metadata.get(id);return (!query.packId||query.packId==='all'||p.packId===query.packId)&&(!query.category||query.category==='all'||p.category===query.category||p.secondaryCategories.includes(query.category))&&(!query.difficulty||query.difficulty==='all'||p.difficulty===query.difficulty)&&(!query.durationClass||query.durationClass==='all'||p.durationClass===query.durationClass);});
}
const api=Object.freeze({version:'cinematic-289-1',families,packs:frozenPacks,order:frozenOrder,forLevel,filter});
root.LightPuzzleCatalog=api;root.LightCampaignLength=frozenOrder.length;root.LightCampaignOrder=frozenOrder;root.LightLevelOrder=frozenOrder;
// The creator chooses a collection, not a lesson or an unlock state.
root.LightCampaignAreas=Object.freeze(packs.map((p,i)=>Object.freeze({id:i+1,name:p.title,nameEn:p.nameEn,start:p.start,end:p.end,packId:p.id})));
if(typeof module!=='undefined')module.exports=api;
})(globalThis);
