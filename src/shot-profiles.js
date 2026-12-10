/* Creator presentation choices and captions. This module observes solved room
 * state; it never changes optics, targets, choreography, or storage identities.
 * Captions are keyed by authored source number, not a mutable display ordinal.
 */
(function(root){'use strict';
const freeze=Object.freeze;
const presets=freeze({
 classic:freeze({id:'classic',label:'Classic',labelEn:'Classic',description:'Keep the existing speed and settings with the classic presentation.',preserveSettings:true,presentation:'classic',openingSeconds:null,predictSeconds:0}),
 short:freeze({id:'short',label:'Short',labelEn:'Short',description:'Open with a question, show live feedback, and hold the solution briefly.',preserveSettings:false,speed:1,cinematic:true,endCard:false,finalHold:2,showStopwatch:false,clipCount:1,outroMode:'compact',presentation:'story',openingSeconds:1.2,predictSeconds:0,captions:true,reactiveScene:true}),
 predict:freeze({id:'predict',label:'Predict',labelEn:'Predict',description:'Give viewers time to guess before the optics move.',preserveSettings:false,speed:1,cinematic:true,endCard:false,finalHold:2,showStopwatch:false,clipCount:1,outroMode:'compact',presentation:'challenge',openingSeconds:1.2,predictSeconds:2.4,captions:true,reactiveScene:true}),
 relaxed:freeze({id:'relaxed',label:'Relaxed',labelEn:'Relaxed',description:'Show each optical movement and result with a slower star ending.',preserveSettings:false,speed:.5,cinematic:true,endCard:true,finalHold:5,showStopwatch:true,clipCount:1,outroMode:'full',presentation:'story',openingSeconds:1.6,predictSeconds:0,captions:true,reactiveScene:true})
});
const presetList=freeze(['classic','short','predict','relaxed'].map(id=>presets[id]));
function getPreset(id){return Object.hasOwn(presets,id)?presets[id]:presets.classic;}

const copy=en=>freeze(en);
// Opening questions establish the problem without revealing the placement or
// control sequence. Success text is only used after confirmed completion.
const stories=freeze({
 287:copy({hook:'CAN RED GO BACK THROUGH THE SAME PRISM?',question:'Can red return through the glass while the rest of the fan keeps going?',success:'Red returns through the prism. The fan keeps going.'}),
 30:copy({hook:'RED AND VIOLET ARE ONLY TWO OF THE THREE',question:'Can you keep red and violet lit while green reaches the inner receiver?',success:'All three receivers have the light they need.'}),
 56:copy({hook:'CAN GREEN LEAVE THE KEY BEHIND?',question:'Can you store the key, then send green through the door?',success:'The door remembers the key. Green reaches the exit.'}),
 90:copy({hook:'CAN BOTH LANDINGS GET GREEN AT THE CORE?',question:'Can you bring green to the center of both receivers?',success:'Both cores stay lit.'}),
 286:copy({hook:'CAN ONE FACE GATHER WHILE THE OTHER SPREADS?',question:'Can the same curved mirror focus red and spread blue to both exits?',success:'One face gathers red. The other sends blue to both exits.'}),
 43:copy({hook:'GREEN ARRIVES. DOES THE CORE HAVE ENOUGH?',question:'Can you give the core enough green light after the final turn?',success:'The folded green beam powers the core.'}),
 44:copy({hook:'A BRIGHT GLOW CAN STILL MISS THE CORE',question:'Can you concentrate green at the center of the far receiver?',success:'Green is concentrated at the core.'}),
 78:copy({hook:'CAN GREEN REACH BOTH LANDINGS?',question:'Can you spread green to the upper and lower landings at once?',success:'Green reaches both landings.'}),
 285:copy({hook:'WHAT HAPPENS TO BLUE IF ONLY RED CAN PASS?',question:'Can you clean up red and still get blue to its receiver?',success:'Red passes the filter. Blue goes around it.'}),
 26:copy({hook:'RED TOUCHES THE RECEIVER. WHY DOESN’T IT COUNT?',question:'Can red reach its receiver after turning while violet stays lit?',success:'Violet stays lit. Red reaches its receiver by the reflected route.'}),
 27:copy({hook:'THREE COLORS, THREE RECEIVERS',question:'Can the prism send red, green, and violet to the right receivers?',success:'Red, green, and violet reach their own receivers.'}),
 32:copy({hook:'AN OPEN SHAFT IS ONLY THE START',question:'Can red and violet both reach their receivers after the shutter opens?',success:'Both colors clear the open shaft and reach their receivers.'}),
 284:copy({hook:'WHY CLOSE A DOOR YOU JUST OPENED?',question:'Can green store the key without spoiling the red exit?',success:'The latch remembers green. Only red reaches the exit.'}),
 13:copy({hook:'AN OPEN WINDOW IS JUST THE START',question:'Can you get green through a window and around the last corner?',success:'Green clears the open window and reaches the receiver.'}),
 57:copy({hook:'CAN THE KEY GO DARK BEFORE GREEN GETS OUT?',question:'Can you refocus green into the exit after storing the key?',success:'The key goes dark, the latch stays open, and green reaches the exit.'}),
 79:copy({hook:'CAN YOU KEEP THE UPPER LANDING LIT?',question:'Can green reach the lower landing while the upper one stays lit?',success:'Green reaches both landings.'}),
 283:copy({hook:'CAN TWO OPPOSITE MIXES HOLD ONE GATE?',question:'Can one shared beam feed a red-rich eye and a blue-rich eye at the same time?',success:'Two opposite recipes stay live. Amber gets through.'}),
 282:copy({hook:'CAN TWO COLORS SHARE ONE TUNNEL?',question:'Can red and blue turn in from different sides and pass each other?',success:'Both colors turn in, pass through, and reach opposite sides.'}),
 281:copy({hook:'ONE WINDOW. CAN TWO RAYS MAKE IT?',question:'Can both blue rays cross at one small window, then reach different exits?',success:'Together at the window. Separate at the exits.'}),
 280:copy({hook:'CAN BOTH EYES STAY ON?',question:'Can two branches from a mixed beam keep a red eye and a blue eye lit at the same time?',success:'Both eyes stay clean. Green gets through.'}),
 279:copy({hook:'ONE SLOT. WHICH COLOR FIRST?',question:'Can one opening store two keys and still let green through?',success:'Both keys stay stored. The same opening sends green to the exit.'}),
 278:copy({hook:'CAN ONE LENS FOCUS BOTH WAYS?',question:'Can red and blue come from opposite sides and each reach full power?',success:'One lens. Two directions. Both receivers get full power.'}),
 277:copy({hook:'CAN RED GET BACK HOME?',question:'Can green open the door so red can travel out and back?',success:'Green opens the way. Red passes the same coating twice.'}),
 276:copy({hook:'THREE JOBS. ONE MIRROR.',question:'Can you store both keys before moving the same mirror to the green exit?',success:'Both doors remember. One mirror finishes the green route.'}),
 275:copy({hook:'CAN GREEN PASS WITHOUT THE OTHER COLORS?',question:'Can you split red and blue away from green, then bring them back together?',success:'Clean green goes straight. Red and blue meet on the return.'}),
 274:copy({hook:'CAN THEY MIX AFTER TAKING SEPARATE PATHS?',question:'Can red and blue go through different slots and meet around the corner?',success:'Separate slots. One reflected mix reaches the receiver.'}),
 273:copy({hook:'CAN TWO COLORS SHARE ONE EYE?',question:'Can red and blue feed one eye while green keeps the other on?',success:'The mix and green hold both eyes open. Amber reaches the exit.'}),
 272:copy({hook:'WHICH EYE NEEDS THE STRONGER BEAM?',question:'Can one green lamp keep both eyes on and still light the exit?',success:'Two green eyes hold the gate open. The last branch reaches the exit.'}),
 271:copy({hook:'WHERE CAN THE EXTRA GREEN GO?',question:'Can you focus a red–green mix and send the excess green to another receiver?',success:'The mix is in balance. The spare green has its own path.'}),
 270:copy({hook:'CAN THE MIRROR LEAVE THE KEY BEHIND?',question:'Can red and blue store a key before the same mirror sends blue out?',success:'The latch remembered the mix. Blue reached the exit.'}),
 269:copy({hook:'WHICH BEAM TAKES THE DETOUR?',question:'Which door will you hold open, and how will the other beam get around?',success:'One beam goes through its door. The other goes around.'}),
 268:copy({hook:'SAME COLORS. DIFFERENT PROPORTIONS.',question:'Can one receiver get twice as much red and the other twice as much blue?',success:'One mix is red-rich. The other is blue-rich.'}),
 267:copy({hook:'CAN ONE SCREEN PASS THREE ROUTES?',question:'Can both red returns get through while blue comes the other way?',success:'Both reds return. Blue makes it through.'}),
 266:copy({hook:'CAN ONE EYE NEED TWO BEAMS?',question:'Can two blue beams power one eye while amber keeps the other lit?',success:'Two blue beams keep their eye lit. Amber holds the other, and green gets through.'}),
 265:copy({hook:'CAN THE TUNNEL DO TWO JOBS?',question:'Can green leave a key before two red beams share the tunnel?',success:'The latch remembers green. Both red beams reach the exit.'}),
 264:copy({hook:'CAN TWO COOL KEYS FREE THE RED BEAM?',question:'Can blue and green hold the gate while red finds its exit?',success:'Blue and green hold the gate. Red reaches the exit.'}),
 263:copy({hook:'CAN ONE WEIGHT WORK TWO DOORS?',question:'Can red keep its key while the same weight opens the blue route?',success:'Red keeps its key. The weight opens blue, and red clears the window.'}),
 262:copy({hook:'CAN TWO TUNNELS SHARE ONE RAINBOW?',question:'Can red travel straight while violet reaches the upper receiver?',success:'Red goes straight through. Violet turns upward to its receiver.'}),
 261:copy({hook:'CAN BOTH LAMPS KEEP TWO ROUTES ALIVE?',question:'Can each lamp keep its receiver lit and help amber through?',success:'Red and blue keep both eyes lit. Amber gets through.'}),
 260:copy({hook:'CAN A MIRROR LET THE OTHER COLOR THROUGH?',question:'Can each coated mirror turn one color and let the other through?',success:'Each color passes one coating and reflects from the other.'}),
 259:copy({hook:'WHICH KEY NEEDS TO STAY LIT?',question:'Can you store red, then keep the live gate open for amber?',success:'Red stayed stored. The live gate stayed lit and amber got through.'}),
 258:copy({hook:'CAN ONE GREEN BEAM SERVE TWO RECIPES?',question:'Can you add the right amount of green to both mixes?',success:'Both recipes get just enough green.'}),
 257:copy({hook:'CAN ONE SCREEN PASS THE BEAM TWICE?',question:'Can blue get out and back through the screen to join red?',success:'Blue passes both openings and joins red at the receiver.'}),
 256:copy({hook:'CAN YOU KEEP BOTH BEAMS AND MAKE A MIX?',question:'Can you keep both straight paths lit and mix their branches?',success:'Both straight receivers stay lit. Red and blue also reach the mix.'}),
 255:copy({hook:'CAN ONE WHEEL MAKE TWO KEYS?',question:'Can you store both colors before sending amber through?',success:'The gates remember both keys. Amber reaches the exit.'}),
 254:copy({hook:'HOW MUCH RED CAN THE MIX TAKE?',question:'Can red open the latch without overpowering the blue mix?',success:'The door remembers red. The receiver gets both colors in balance.'}),
 253:copy({hook:'WHICH ROUTE NEEDS BOTH PLATES?',question:'Can all three colors reach their receivers at the same time?',success:'Each plate opens its own route. Together they let green through.'}),
 252:copy({hook:'CAN OPPOSING BEAMS OPEN ONE DOOR?',question:'Can red and blue reach separate eyes while white takes its own path?',success:'Both eyes hold the door open and white reaches the exit.'}),
 251:copy({hook:'CAN BOTH BEAMS SHARE THE SAME BEND?',question:'Can red and blue pass both tunnels in opposite directions?',success:'Both beams use the same bend and reach their own receivers.'}),
 250:copy({hook:'CAN TWO GATES SHARE ONE GREEN BEAM?',question:'Can the gates share green while each gets its other color?',success:'The two gates open independently. Both exits are lit.'}),
 249:copy({hook:'WHY DOES EACH BEAM STOP AT A DIFFERENT WINDOW?',question:'Can both beams clear the panels and reach their own receivers?',success:'Blue goes straight through. Red makes the last turn.'}),
 248:copy({hook:'CAN ONE FILTER CLEAN BOTH WAYS?',question:'Can both red signals reach their own receivers without extra colors?',success:'Clean red reaches both receivers.'}),
 247:copy({hook:'CAN YOU BRING THE RAINBOW BACK TOGETHER?',question:'Can all five bands reach the same receiver core?',success:'All five bands meet at the same receiver.'}),
 246:copy({hook:'CAN ONE CROSSING MAKE TWO MATCHING MIXES?',question:'Can the same red and green mix reach both receivers?',success:'Both routes carry the same red and green mix.'}),
 245:copy({hook:'DOES THE KEY STILL WORK AFTER WHITE SPLITS?',question:'Can white open the latch before red and violet go their separate ways?',success:'The white key stayed stored. Red and violet reached their own receivers.'}),
 244:copy({hook:'CAN BLUE STAY LIT WHEN RED TURNS AWAY?',question:'Can you store the red key and redirect red without losing blue?',success:'Blue stayed lit. Red took the path its key unlocked.'}),
 243:copy({hook:'CAN YOU BORROW GREEN TWICE?',question:'Can red and green open the latch, then green reach the exit on its own?',success:'The latch kept the mixed key. Green took the exit.'}),
 242:copy({hook:'WHY IS BRIGHT RED STILL NOT ENOUGH?',question:'Can you make the red beam both strong and clean?',success:'Both red beams reach the core. The filter keeps green out.'}),
 241:copy({hook:'CAN ONE LENS SEND TWO COLORS APART?',question:'Can you keep the red eye lit and spread blue through its own window?',success:'The diverging lens feeds both eyes. Amber passes the open door.'}),
 240:copy({hook:'WHICH DOOR STAYS OPEN WHEN THE LIGHT GOES DARK?',question:'Can you store the red key, switch off the live gate and still send amber to the receiver?',success:'The live gate closes, but the latch remembers the red key and amber reaches the receiver.'}),
 183:copy({hook:'CAN ONE LAMP OPEN A DOOR AND REACH THE BUOY?',question:'Can you store the key and steer green to the buoy without losing the open door?',success:'The door remembers the key. Green reaches the buoy.'}),
 184:copy({hook:'WHERE DOES THE INSPECTION LIGHT NEED TO GO?',question:'Can you reach the key first, then return the lamp to the exit route?',success:'The key goes dark but the latch stays open for the exit beam.'}),
 185:copy({hook:'CAN THE KEY STAY STORED WHEN THE LAMP TURNS?',question:'Can you guide the lamp to the key without losing the route to the exit?',success:'The lamp returns to the exit and the latch stays open.'}),
 239:copy({hook:'CAN BLUE LEAVE THE MIX AND STILL DO A JOB?',question:'Can red and green share one receiver while blue reaches its own?',success:'Red and green arrive without blue, and blue powers the other receiver.'}),
 161:copy({hook:'BLUE ARRIVES. WHERE IS GREEN?',question:'Can green join the blue signal already at the core?',success:'Green and blue meet at the core.'}),
 165:copy({hook:'CAN BLUE JOIN RED AT THE CORE?',question:'Can you bring blue to the core without cutting the red signal?',success:'Red and blue stay together at the core.'}),
 180:copy({hook:'CAN TWO RECIPES SHARE THE SAME LIGHT?',question:'Can you keep the first mix lit and clean up the second?',success:'Red and green power one recipe, and red and blue power the other.'}),
 238:copy({hook:'CAN BLUE COME BACK THROUGH THE SAME SLOT?',question:'Can you send blue through the opening and return it through that same slot?',success:'Blue uses the same opening twice and reaches the receiver back on the starting side.'}),
 237:copy({hook:'IS ONE GREEN BEAM ENOUGH TO OPEN THE DOOR?',question:'Can you power the green eye, keep the red eye lit and send amber through the door?',success:'Both eyes keep the door open, and amber reaches the receiver.'}),
 236:copy({hook:'CAN LIGHT CROSS ITS OWN PATH?',question:'Can you carry the return branch through the floor slot and keep the straight receiver lit?',success:'The return beam crosses the first beam. Both receivers stay lit.'}),
 18:copy({hook:'WHICH SHUTTER LEADS TO VIOLET?',question:'Can you open a passage for violet and guide it around the next corner?',success:'Violet clears the open passage and reaches the receiver.'}),
 14:copy({hook:'WHICH PASSAGE LEADS TO THE OTHER ROOM?',question:'Can you send amber through the open passage and turn it into the far receiver?',success:'Amber crosses the passage and reaches the other room.'}),
 1:copy({hook:'TOUCHING THE RECEIVER IS NOT ENOUGH',question:'Can you guide green to the receiver along a reflected route?',success:'Green reaches the receiver after clearing the shadow on a reflected route.'}),
 235:copy({hook:'CAN ONE MIRROR CATCH RED FROM BOTH SIDES?',question:'Can the two white beams feed both red eyes while a third beam reaches the far receiver?',success:'Red holds both eyes open. A separate white beam reaches the receiver.'}),
 175:copy({hook:'CAN RED OPEN THE ROUTE AND JOIN THE MIX?',question:'Can the red beam open the latch first and then join green at the receiver?',success:'The latch remembers the key. Red and green reach the same receiver.'}),
 99:copy({hook:'WHICH TUNNEL STILL BLOCKS THE LIGHT?',question:'Can both green beams pass their own tunnels at the same time?',success:'Both tunnels pass green to their receivers.'}),
 103:copy({hook:'THE SAME TUNNEL OPENS TWO ROUTES',question:'Can the tunnel send light to the key first, then pass light toward the receiver?',success:'The door stays open after the key goes dark, and the second beam reaches the receiver.'}),
 234:copy({hook:'CAN YOU FOCUS THE SAME LIGHT TWICE?',question:'Can both beams fit through the narrow slot and meet again at the far receiver?',success:'The first lens fits the beams through the slot. The second brings them back together.'}),
 37:copy({hook:'ONE GREEN PATH IS NOT ENOUGH',question:'Can the second path feed the receiver without losing the first?',success:'Both paths add enough green light at the receiver.'}),
 47:copy({hook:'CAN THREE STREAMS FEED ONE RECEIVER?',question:'Can you bring enough of the green streams together at the receiver?',success:'The green streams meet and provide enough power.'}),
 54:copy({hook:'KEEP ONE HALL LIT WHILE YOU LIGHT THE OTHER',question:'Can you finish both halls without taking light away from the first?',success:'Both halls have enough green light.'}),
 233:copy({hook:'CAN ONE TUNNEL TAKE TURNS?',question:'Can red open the lock before the tunnel turns to let blue through?',success:'Red goes dark at the key, but the door stays open for blue.'}),
 127:copy({hook:'AN OPEN DOOR IS NOT ENOUGH',question:'Can you reach the far receiver without leaving either lower receiver dark?',success:'The plate holds the door open and all three receivers have green light.'}),
 202:copy({hook:'THE YELLOW BEAM IS TOO WEAK',question:'Can you bring enough yellow to the receiver without cutting the green route?',success:'Yellow reaches full power. Green stays lit.'}),
 96:copy({hook:'WHERE DID THE MIDDLE BRANCH GO?',question:'Can green reach the center while both side paths stay lit?',success:'The middle branch clears the tunnel and both side paths stay lit.'}),
 232:copy({hook:'THREE COLORS. ONE WHITE BEAM.',question:'Can you pick off red, green, and blue without interrupting the colors that are still traveling?',success:'Each coating sends its own color to a separate receiver.'}),
 34:copy({hook:'RED REACHES. CAN VIOLET FOLLOW?',question:'Can red and violet reach separate receivers without interrupting the finished path?',success:'Red and violet reach their own receivers.'}),
 25:copy({hook:'NOT EVERY GLOW COUNTS AS RED',question:'Can you send the red branch to the receiver instead of the shorter wavelengths?',success:'The reflected red branch reaches the receiver.'}),
 132:copy({hook:'CAN YOU KEEP ONE BRANCH WHITE?',question:'Can the split beam feed red and green while leaving a white branch intact?',success:'Red and green reach their own receivers, and the white branch stays intact.'}),
 231:copy({hook:'ONE LAMP. THREE JOBS.',question:'Can one lamp open two locks, then light the far receiver after both keys go dark?',success:'Both locks remember the light. The lamp reaches the far receiver.'}),
 204:copy({hook:'CAN THE BACKUP KEEP THE WATCH?',question:'Can the backup feed one receiver while you send green to the other?',success:'Both watch receivers have green light.'}),
 205:copy({hook:'CAN GREEN SERVE TWO ROUTES?',question:'Can green join the red signal on the bridge and still reach its own remote receiver?',success:'The bridge has a red-green mix and the remote receiver has green.'}),
 206:copy({hook:'TWO DOORS. WHAT HOLDS EACH OPEN?',question:'Can you keep both eyes lit and leave the weight on its plate while you reroute the lamp?',success:'Both doors remain open and green reaches the receiver.'}),
 230:copy({hook:'TWO ROUTES. ONE RECEIVER.',question:'Can the two branches of one beam reach the same core after taking different paths?',success:'Both branches reach the core. Together they have enough power.'}),
 193:copy({hook:'GREEN IS THERE. IS IT CLEAN?',question:'Can you clear the stray colors from the green receiver and still feed the red one?',success:'The receivers get clean green and red on separate routes.'}),
 194:copy({hook:'KEEP GREEN WHILE YOU SEND RED AROUND',question:'Can red take the long route without losing the green receiver?',success:'Red reaches the far receiver. The green route still works.'}),
 195:copy({hook:'CAN BOTH COLORS REACH THE BEACON?',question:'Can red join the green already aimed at the beacon?',success:'The beacon receives a balanced red-green signal.'}),
 229:copy({hook:'CAN ONE BEAM DO TWO JOBS?',question:'Can the shutter trade a lit key for a clear path to the receiver?',success:'The key goes dark, but the gate stays open and green reaches the receiver.'}),
 169:copy({hook:'WHICH COLOR DOES NOT BELONG?',question:'Can red and green reach the same receiver without blue?',success:'Red and green meet without blue.'}),
 162:copy({hook:'CAN RED AND BLUE MEET AT THE CORE?',question:'Can both red and blue reach the same receiver?',success:'Red and blue reach the core together.'}),
 155:copy({hook:'SAME PATH. WHICH COLOR GETS THROUGH?',question:'Can you get a clean blue signal from the two beams sharing this window?',success:'Only blue gets through to the receiver.'}),
 228:copy({hook:'CAN ONE GATE OPEN THE NEXT?',question:'Can the first gate pass the light needed by the second, then let white through both?',success:'The first gate feeds the second. White reaches the receiver.'}),
 196:copy({hook:'WHAT DOES THE LATCH REMEMBER?',question:'Can you save the key first, then open the live gate?',success:'The key stays stored and the live gate passes light.'}),
 197:copy({hook:'AN OPEN GATE IS ONLY THE FIRST STEP',question:'Can you open the passage and still store the key for the final route?',success:'The passage is open and the latch remembers its key.'}),
 198:copy({hook:'CAN THE KEY STAY STORED WHILE THE GATE REOPENS?',question:'Can you reopen the live gate without losing the key you saved?',success:'The key stays stored and the live gate is open.'}),
 227:copy({hook:'WHY IS ONE RED BEAM NOT ENOUGH?',question:'Can you find a screen position that lets both beams reach the same receiver?',success:'Both beams pass through the windows and power the receiver together.'}),
 133:copy({hook:'ONE ROUTE REACHES. IS IT ENOUGH?',question:'Can both green paths feed the same receiver?',success:'Both paths power the green receiver together.'}),
 134:copy({hook:'CAN TWO RED ROUTES POWER ONE RECEIVER?',question:'Can you bring both red routes back to the same receiver?',success:'The two routes power the red receiver together.'}),
 135:copy({hook:'CAN YOU SHARE THE GREEN WITHOUT LOSING POWER?',question:'Can you feed the second receiver without starving the first?',success:'Both green receivers have enough power.'}),
 226:copy({hook:'CAN BOTH EYES RECOGNIZE THEIR COLORS?',question:'Can you clean the red key while violet stays lit, then send white light to the far receiver?',success:'Both eyes hold the door open and white reaches the receiver.'}),
 154:copy({hook:'IS THE GREEN SIGNAL CLEAN?',question:'Can green reach the receiver without the blue traveling with it?',success:'Only green reaches the receiver.'}),
 166:copy({hook:'HOW MUCH RED IS TOO MUCH?',question:'Can you match the red to the green already at the receiver?',success:'Red and green arrive in balance.'}),
 171:copy({hook:'WHERE SHOULD THE EXTRA GREEN GO?',question:'Can you keep the red-blue mix clean while feeding the green receiver?',success:'Red and blue mix while green gets its own route.'}),
 225:copy({hook:'TWO BEAMS. ONE TURNING TUNNEL.',question:'Can both beams share the tunnel and keep the blue door open?',success:'Both beams pass the tunnel. The red key goes dark but the blue door stays open.'}),
 188:copy({hook:'WHICH EYE STILL NEEDS LIGHT?',question:'Can the north and south paths light both eyes and leave a route for the receiver?',success:'Both eyes stay lit and the receiver has light.'}),
 191:copy({hook:'CAN THREE ROUTES SHARE ONE SOURCE?',question:'Can you keep both eyes lit and still feed the receiver?',success:'Both eyes and the receiver share the light.'}),
 199:copy({hook:'TWO EYES AND A KEY THAT REMEMBERS',question:'Can you join both eyes and save the key before changing the source again?',success:'The key stays stored and both eyes stay lit.'}),
 224:copy({hook:'WILL THE BEAM CLEAR BOTH SLOTS?',question:'Can one branch pass both staggered openings without losing either of the other receivers?',success:'The diagonal beam clears both slots. All three receivers are lit.'}),
 128:copy({hook:'TWO GREEN PATHS. ONE NARROW SLOT.',question:'Can you keep both side paths fed and focus through the slot?',success:'The central beam focuses through the slot while both side paths stay lit.'}),
 129:copy({hook:'WHERE DOES THE LAST BLUE BRANCH GO?',question:'Can the blue beam reach the far receiver without cutting the lower branches?',success:'All three blue receivers are lit.'}),
 151:copy({hook:'ONE SOURCE. THREE SEPARATE COLORS.',question:'Can red, green, and blue each reach their own receiver?',success:'Red, green, and blue reach separate receivers.'}),
 223:copy({hook:'CAN ONE PLATE OPEN BOTH FLOORS?',question:'Can you hold both doors open and route each color to its own receiver?',success:'One plate holds both doors open. Both receivers are lit.'}),
 102:copy({hook:'RED OPENS THE WAY. WHERE DOES VIOLET GO?',question:'Can you store the red key and finish the violet route?',success:'The red key stays stored and violet reaches the receiver.'}),
 107:copy({hook:'CAN ONE OPEN KEY SERVE TWO FLOORS?',question:'Can you keep the gate open and light both floor receivers?',success:'The gate stayed open. Both floors are lit.'}),
 108:copy({hook:'TWO KEYS TO RESTORE THE OBSERVATORY',question:'Can you store both keys and light the two receivers?',success:'Both keys stay stored and the observatory has light again.'}),
 222:copy({hook:'TWO COLORS. ONE LIVE LOCK.',question:'Can you keep both color eyes lit while the white beam takes a different route?',success:'Both eyes stay lit. White light reaches the receiver.'}),
 156:copy({hook:'TWO SHAFTS. WHICH COLOR GOES WHERE?',question:'Which filter setting feeds each shaft?',success:'Both shafts carry the right color.'}),
 159:copy({hook:'ONE TURN. CAN BOTH BRANCHES SURVIVE?',question:'Can each shaft carry only its own color?',success:'Red and green reach separate receivers.'}),
 168:copy({hook:'WHERE SHOULD THE LEFTOVER BLUE GO?',question:'Can you balance the mix and still feed the blue receiver?',success:'The mix balances and the spare blue reaches its own receiver.'}),
 221:copy({hook:'CAN THE GATE REMEMBER LIGHT?',question:'Can you open the gate and send the lower beam through?',success:'The key goes dark. The gate stays open.'}),
 160:copy({hook:'ONE COLOR ARRIVES. WHERE IS THE OTHER?',question:'Can you bring both colors to the same receiver?',success:'Red and green reach the receiver together.'}),
 167:copy({hook:'HOW MUCH BLUE BELONGS IN THE MIX?',question:'Can you send both colors without drowning out green?',success:'Green and blue reach the required balance.'}),
 170:copy({hook:'WHAT SHOULD THE SIDE FILTER LET THROUGH?',question:'Can the side branch supply the missing color?',success:'The side branch completes the green and blue mix.'}),
 118:copy({hook:'KEY DARK. GATE STILL OPEN?',question:'How can the light reach its next destination?',success:'The latch remembers. The receiver is lit.'}),
 187:copy({hook:'HOW MANY EYES OPEN THIS GATE?',question:'Can you keep both eyes lit together?',success:'Both eyes are lit. The final path works.'}),
 149:copy({hook:'CAN A MIRROR CHOOSE A COLOR?',question:'Which color turns, and which passes through?',success:'Green turns. Blue passes. Both arrive.'}),
 83:copy({hook:'HOW DOES LIGHT CLEAR THE PILLAR?',question:'Can both receivers light up together?',success:'Both paths clear the pillar.'}),
 214:copy({hook:'KEEP BOTH ROOMS LIT',question:'Can you open a new path and keep the other side lit?',success:'Both rooms are lit together.'}),
 62:copy({hook:'IS THE DIRECT ROUTE ENOUGH?',question:'How can you unlock the route to the receiver?',success:'The detour unlocks the final route.'}),
 131:copy({hook:'ONE RED BRANCH. TWO STATIONS.',question:'Can the red branch supply both receivers?',success:'Two red receivers and one violet receiver lit.'}),
 101:copy({hook:'MOVE IT BACK. WHAT STAYS?',question:'What happens to the gate when the screen returns?',success:'The latch stays open. The receiver is lit.'}),
 179:copy({hook:'WHICH MIX BELONGS ON EACH SIDE?',question:'Can you separate and mix light for both receivers?',success:'Both color mixtures match.'}),
 192:copy({hook:'SWITCH THE BEAM. WILL THE GATE CLOSE?',question:'Can the light change routes while both eyes stay lit?',success:'The route changes. Both eyes stay lit.'}),
 72:copy({hook:'BRING THE WHOLE SYSTEM TO LIGHT',question:'Can you open a route to all three receivers?',success:'Green, red, and violet complete the system.'}),
 212:copy({hook:'ONE MIRROR. TWO LOCKS.',question:'Can you unlock both gates and deliver the colors?',success:'Both gates unlock. Red and violet arrive.'})
});
const families=freeze({
 maze:copy({hook:'WHICH ROUTE REACHES THE LIGHT?',question:'How can the light reach every receiver?',success:'Light reaches every receiver.'}),
 spectrum:copy({hook:'WHERE DOES EACH COLOR GO?',question:'Can each receiver get the color it needs?',success:'Every required color reaches its receiver.'}),
 mix:copy({hook:'CAN YOU MATCH THE MIX?',question:'Can every receiver get the right color balance?',success:'Every color mixture matches.'}),
 energy:copy({hook:'IS THERE ENOUGH LIGHT TO SHARE?',question:'Can every receiver get enough light?',success:'Every receiver gets enough light.'}),
 focus:copy({hook:'WHERE WILL THE LIGHT MEET?',question:'Can you bring the light onto its receivers?',success:'The focused light reaches its targets.'}),
 spread:copy({hook:'CAN EVERY BRANCH REACH ITS TARGET?',question:'Can the light find a way to every receiver?',success:'Every branch reaches its destination.'}),
 locks:copy({hook:'THE WAY IS CLOSED. WHERE TO START?',question:'How can you open the paths to every receiver?',success:'The paths open and every receiver is lit.'}),
 keys:copy({hook:'CAN LIGHT UNLOCK ITS OWN PATH?',question:'How can the light keys open the next route?',success:'The keys unlock the final path.'}),
 dual:copy({hook:'TWO EYES. ONE SHARED CONDITION.',question:'Can you keep both eyes lit and reach the receiver?',success:'Both eyes stay lit and the final path works.'}),
 misdirection:copy({hook:'DOES THAT ROUTE REALLY WORK?',question:'Which route can connect every receiver?',success:'The working route lights every receiver.'}),
 diagnosis:copy({hook:'WHAT IS THIS SYSTEM MISSING?',question:'What is stopping the light from reaching every target?',success:'The fault is fixed. Every receiver is lit.'}),
 crossfire:copy({hook:'CAN EVERY PATH CONNECT?',question:'Can each path reach the receiver it belongs to?',success:'Every path reaches its receiver.'}),
 reuse:copy({hook:'WHAT ELSE CAN THIS PIECE DO?',question:'Can the same pieces connect each stage of the route?',success:'The same pieces complete every stage.'}),
 return:copy({hook:'LIGHT RETURNS. WHERE NEXT?',question:'Can the returning light reach its receivers?',success:'The return route connects every receiver.'}),
 balance:copy({hook:'CAN EVERY SIDE GET ITS LIGHT?',question:'Can you keep every receiver working together?',success:'Every side receives the light it needs.'}),
 timing:copy({hook:'CAN YOU COMPLETE THE HANDOFF?',question:'Can the light change routes and complete the system?',success:'The handoff lights the complete system.'}),
 chain:copy({hook:'WHAT OPENS THE NEXT PATH?',question:'Can each condition help the light reach its receivers?',success:'The connected conditions complete the route.'}),
 mega:copy({hook:'CAN THE WHOLE SYSTEM LIGHT UP?',question:'Can every mechanism and color work together?',success:'The whole light system works together.'})
});
const sourceFor=scene=>scene?.puzzle?.sourceNumber??scene?.puzzleSourceNumber;
function forLevel(scene){
 const source=sourceFor(scene),category=scene?.puzzle?.category??scene?.category;
 const content=(Object.hasOwn(stories,source)?stories[source]:Object.hasOwn(families,category)?families[category]:families.maze);
 const ordinal=scene?.displayNumber??scene?.puzzle?.displayNumber;
 const eyebrow=Number.isInteger(ordinal)&&ordinal>0?'LEVEL '+ordinal:'LIGHT PUZZLE';
 return freeze({eyebrow,...content});
}

// These rooms diagnose real color signals, never incidental contact or glow.
const mixColors=freeze({160:['RED','GREEN'],167:['GREEN','BLUE'],170:['GREEN','BLUE'],168:['RED','BLUE'],166:['RED','GREEN'],171:['RED','BLUE'],169:['RED','GREEN'],162:['RED','BLUE'],195:['RED','GREEN'],205:['RED','GREEN'],175:['RED','GREEN'],161:['GREEN','BLUE'],165:['RED','BLUE'],180:['RED','BLUE'],239:['RED','GREEN']});
const weakCoreSources=freeze([37,39,40,47,202]);
const powerColors=freeze({133:'GREEN',134:'RED',135:'GREEN',227:'RED',230:'GREEN',202:'YELLOW',37:'GREEN',47:'GREEN',39:'GREEN',40:'AMBER'});
function powerHint(t,q,color,includeWeakBand=false){
 const limits=q.thresholds,band=q.bands?.[t.i],guided=q.guided?.[t.i];
 // A narrow, correctly centered and guided signal that misses only the
 // total power threshold is different from stray light or a bad shortcut.
 if(!limits||t.mode||q.focus<.75||q.purity<limits.purity||
  !Number.isFinite(q.centroidError)||q.centroidError>limits.centroidTolerance||
  !Number.isFinite(q.nominalDistance)||q.nominalDistance>limits.coreRadius||
  !(q.bandEnergy>=(includeWeakBand?Math.min(1,limits.minBandEnergy):limits.minBandEnergy)&&band>0&&guided>=.9*band&&guided<limits.minEnergy))return '';
 return color+' SIGNAL TOO WEAK';
}
const latchMixCues=freeze({
 176:{index:0,need:1,text:'MIX NEEDS BLUE'},
 177:{index:0,need:0,text:'MIX NEEDS GREEN'},
 216:{index:1,need:0,text:'BALCONY MIX STILL NEEDS RED'}
});
const sharedRecipeColor=freeze({172:'GREEN',173:'RED',174:'BLUE'});
function sharedRecipeHint(scene,measurements,visuals,color){
 const state=[0,1].map(i=>{
  const t=scene.targets?.[i],q=measurements?.[i],v=visuals?.[i];
  if(t?.mode!=='mixed'||!q?.contact||!q.mixedCore)return '';
  if(q.eligible||v?.qualifiesNow||v?.status==='locked')return 'lit';
  const [other,shared]=q.mixedCore,[a,b]=t.components;
  if(q.focus<.75||other<a.minEnergy||other+shared<q.coreEnergy*t.componentPurity)return '';
  if(shared<b.minEnergy)return 'needs';
  if(Number.isFinite(q.mixRatio)&&q.mixRatio<t.ratio[0])return 'excess';
  return '';
 });
 const [first,second]=state;
 if(first==='excess')return 'FIRST MIX HAS TOO MUCH '+color+(second==='needs'?'|SECOND MIX NEEDS '+color:'');
 if(second==='excess')return 'SECOND MIX HAS TOO MUCH '+color+(first==='needs'?'|FIRST MIX NEEDS '+color:'');
 if(first==='lit'&&second==='needs')return 'SECOND MIX NEEDS '+color;
 if(second==='lit'&&first==='needs')return 'FIRST MIX NEEDS '+color;
 return '';
}
const filterPathLabels=freeze({
 150:['BLUE','RED'],152:['BLUE','GREEN','RED'],153:['GREEN','RED','BLUE'],
 157:['RED','BLUE'],158:['BLUE','GREEN'],219:['GREEN','RED','BLUE'],248:['FORWARD RED','RETURN RED']
});
const bandNames=freeze(['RED','AMBER','GREEN','BLUE','VIOLET']);
function filterPathHint(scene,measurements,visuals,labels){
 const hints=[];
 for(let i=0;i<labels.length;i++){
  const t=scene.targets?.[i],q=measurements?.[i],v=visuals?.[i],limits=q?.thresholds;
  if(!t||t.mode||!limits||!q.contact||q.eligible||v?.qualifiesNow||v?.status==='locked'||
   q.focus<.75||q.bandEnergy<limits.minBandEnergy||!Number.isFinite(q.centroidError)||
   q.centroidError>limits.centroidTolerance||!(q.guided?.[t.i]>=limits.minEnergy)||
   !(q.purity<limits.purity))continue;
  // Report only measured guided contamination sufficient on its own to account
  // for failure, not edge glow, the wrong receiver, or insufficient wanted light.
  const stray=bandNames.filter((_,j)=>j!==t.i&&q.guided[j]>=.15*q.energy&&
   q.bands[t.i]>=(q.energy-q.guided[j])*limits.purity);
  if(stray.length===1)hints.push(stray[0]+' IN '+labels[i]+' PATH');
 }
 return hints.join('|');
}
const dualRecipeNames=Object.freeze({
 178:['RED + GREEN MIX','GREEN + BLUE MIX'],179:['GREEN + BLUE MIX','RED + GREEN MIX'],
 203:['STANDALONE RED','RED + GREEN MIX'],258:['RED + GREEN MIX','BLUE + GREEN MIX']
});
const recipeColor=Object.freeze({650:'RED',530:'GREEN',470:'BLUE'});
function dualRecipeHint(scene,measurements,visuals,names){
 const missing=[],shared=sourceFor(scene)===258;
 for(let i=0;i<names.length;i++){
  const t=scene.targets?.[i],q=measurements?.[i],v=visuals?.[i];
  if(t?.mode!=='mixed'||!q?.contact||q.eligible||v?.qualifiesNow||v?.status==='locked'||q.focus<.75||!q.mixedCore)continue;
  const [a,b]=q.mixedCore,[minA,minB]=t.components.map(c=>c.minEnergy);
  if(a+b<q.coreEnergy*t.componentPurity)continue;
  if(shared&&a>=minA&&b>=minB&&q.mixRatio<t.ratio[0])return names[i]+' HAS TOO MUCH GREEN';
  if(a>=minA&&b<minB)missing.push([names[i],recipeColor[t.components[1].nm]]);
  if(a<minA&&b>=minB)missing.push([names[i],recipeColor[t.components[0].nm]]);
 }
 if(shared&&missing.length===2&&missing.every(([,color])=>color==='GREEN'))return 'BOTH MIXES NEED GREEN';
 return missing.length?missing[0][0]+' NEEDS '+missing[0][1]:'';
}
function mixHint(scene,measurements,visuals,rays){
 const n=sourceFor(scene);
 const unsettled=(q,v)=>q&&!q.eligible&&!v?.qualifiesNow&&v?.status!=='locked';
 if(n===5||n===10||n===16){
  const q=measurements?.[0],v=visuals?.[0],t=scene.targets?.[0],lim=q?.thresholds;
  if(!t||!lim||!unsettled(q,v))return '';
  if(n===10&&q.contact&&q.purity>=lim.purity&&q.guided[t.i]>=lim.minEnergy&&q.coreEnergy<.04*q.energy)
   return 'AMBER AT THE EDGE · CORE DARK';
  if(!q.contact&&n!==10){
   const blocked=rays?.some(ray=>{
    const last=ray.segments?.at(-1);
    return last?.termination==='wall'&&Math.abs(ray.nm-lim.nominalNm)<=lim.nominalWindow&&last.power>0&&
     (n===5?last.pathLength===0&&/^wall:high-window-(left|right):/.test(last.endSurface):
       last.pathLength>0&&last.endSurface.startsWith('wall:switch-a-door-1:'));
   });
   if(blocked)return n===5?'AMBER STOPS AT THE SLIT WALL':'GREEN TURNED · SHUTTER BLOCKS IT';
  }
  return '';
 }
 if(n===289){
  const q=measurements?.[0],v=visuals?.[0],lim=q?.thresholds;
  if(q?.contact&&unsettled(q,v)&&lim&&q.coreEnergy>=lim.minEnergy&&q.purity<lim.purity&&q.bands[0]>.12*q.energy&&q.bands[2]>.12*q.energy)
   return 'OTHER COLORS REACH RED';
  return '';
 }
 if(n===2||n===7){
  const t=scene.targets?.[0],q=measurements?.[0],v=visuals?.[0],lim=q?.thresholds;
  if(!t||!q?.contact||!unsettled(q,v)||!lim||q.purity<lim.purity||q.energy<lim.minEnergy)return '';
  const guided=q.guided?.[t.i]||0;
  if(n===2&&guided>.9*q.energy&&q.coreEnergy<.04*q.energy)return 'AMBER SKIMS THE RIM';
  if(n===7&&guided<.1*q.energy&&q.coreEnergy>=lim.minEnergy)return 'GREEN CENTERED · RELAY INCOMPLETE';
  return '';
 }
 if(n===287){
  const q=measurements?.[1],v=visuals?.[1],lim=q?.thresholds;
  if(q?.contact&&unsettled(q,v)&&lim&&q.coreEnergy>=lim.minEnergy&&q.whiteCore?.every(v=>v<lim.minBandEnergy))
   return 'FAN ARRIVES · ROUTE INCOMPLETE';
  return '';
 }
 if(n===30||n===90){
  const i=n===30?1:0,q=measurements?.[i],v=visuals?.[i],lim=q?.thresholds;
  if(!q?.contact||!unsettled(q,v)||!lim)return '';
  if(n===30&&q.purity<lim.purity&&q.bandEnergy>=lim.minBandEnergy&&q.guided[1]>.26*q.energy)
   return 'AMBER MIXED WITH GREEN';
  if(n===90&&q.purity>=lim.purity&&q.guided[2]>.9*q.energy&&q.energy>=lim.minEnergy&&q.coreEnergy<.04*lim.minEnergy)
   return 'LOWER RECEIVER · RIM ONLY';
  return '';
 }
 if(n===43||n===44){
  const t=scene.targets?.[0],q=measurements?.[0],v=visuals?.[0],lim=q?.thresholds;
  if(!t||!q?.contact||!unsettled(q,v)||!lim||q.purity<lim.purity||
   (q.guided?.[t.i]??0)<.9*q.energy||q.energy<.12*lim.minEnergy)return '';
  if(n===43&&powerHint(t,q,'GREEN',true))return 'GREEN CENTERED · POWER TOO LOW';
  if(n===44&&q.focus<.68&&q.coreEnergy>=.1*lim.minEnergy&&q.coreEnergy<lim.minEnergy)
   return 'GREEN SPREADS PAST THE CORE';
  if(q.coreEnergy<.04*lim.minEnergy)return 'GREEN ONLY REACHES THE RIM';
  return '';
 }
 if(n===26||n===27||n===285){
  const i=n===27?1:0,q=measurements?.[i],v=visuals?.[i],lim=q?.thresholds;
  if(!q?.contact||!unsettled(q,v)||!lim)return '';
  if(n===26){
   if(q.bands[0]>=lim.minEnergy&&q.purity>=lim.purity&&q.guided[0]<.2*q.bands[0])
    return 'RED TOUCHES · ROUTE INCOMPLETE';
  }else if(n===27){
   if(q.purity<lim.purity&&q.bandEnergy>=lim.minBandEnergy&&q.guided[1]>.25*q.energy)
    return 'AMBER ON THE GREEN RECEIVER';
  }else if(q.purity<lim.purity&&q.focus>=.8&&q.bandEnergy>=lim.minBandEnergy&&q.guided[0]>=lim.minEnergy&&
   q.guided[2]>=.18*q.energy&&q.bands[0]>=(q.energy-q.guided[2])*lim.purity){
   return 'GREEN IS MIXED INTO RED';
  }
  return '';
 }
 if(n===284){
  const q=measurements?.[0],v=visuals?.[0],lim=q?.thresholds;
  if(q?.contact&&unsettled(q,v)&&lim&&q.purity<lim.purity&&q.focus>=.8&&
   q.bandEnergy>=lim.minBandEnergy&&q.guided?.[0]>=lim.minEnergy&&
   q.guided?.[2]>=.18*q.energy&&q.bands[0]>=(q.energy-q.guided[2])*lim.purity)
   return 'GREEN IS MIXED INTO RED';
  return '';
 }
 if([46,48,50].includes(n)){
  const t=scene.targets?.[0],q=measurements?.[0],v=visuals?.[0],lim=q?.thresholds;
  if(!t||!q?.contact||!unsettled(q,v)||!lim||q.purity<lim.purity||
   (q.guided?.[t.i]??0)<.8*q.energy||q.energy<.1*lim.minEnergy)return '';
  if(q.coreEnergy<.04*lim.minEnergy)return 'GREEN HITS THE RIM · CORE DARK';
  if(q.focus<.65&&q.coreEnergy<lim.minEnergy)return 'GREEN SPREADS OUTSIDE THE CORE';
  return powerHint(t,q,'GREEN',true)?'GREEN CENTERED · POWER LOW':'';
 }
 if(n===278){
  const weak=['RED','BLUE'].filter((color,i)=>{
   const t=scene.targets?.[i],q=measurements?.[i],v=visuals?.[i];
   return t&&q?.contact&&unsettled(q,v)&&powerHint(t,q,color,true);
  });
  if(weak.length===2)return 'BOTH COLORS FOCUSED · POWER LOW';
  if(weak.length===1)return weak[0]+' CENTERED · NEEDS MORE POWER';
  return '';
 }
 if(n===271){
  const t=scene.targets?.[0],q=measurements?.[0],v=visuals?.[0];
  if(t?.mode!=='mixed'||!unsettled(q,v)||!q.contact||!q.mixedCore||q.focus<.8||
   q.mixedCore.some((p,i)=>p<t.components[i].minEnergy)||
   q.mixedCore[0]+q.mixedCore[1]<q.coreEnergy*t.componentPurity)return '';
  if(q.mixRatio<t.ratio[0])return 'MIX HAS TOO MUCH GREEN';
  if(q.mixRatio>t.ratio[1])return 'MIX HAS TOO MUCH RED';
  return '';
 }
 if(n===220){
  const t=scene.targets?.[1],q=measurements?.[1],v=visuals?.[1],lim=q?.thresholds;
  if(t?.i===3&&unsettled(q,v)&&q.contact&&lim&&q.focus>=.75&&
   q.bandEnergy>=lim.minBandEnergy&&q.guided[3]>=lim.minEnergy&&
   q.centroidError<=lim.centroidTolerance&&q.guided[0]>=.2*q.energy&&
   q.purity<lim.purity&&q.bands[3]>=(q.energy-q.guided[0])*lim.purity)
    return 'BLUE REACHES · RED STILL MIXED IN';
  return '';
 }
 if(n===145){
  const t=scene.targets?.[0],q=measurements?.[0],v=visuals?.[0],lim=q?.thresholds;
  if(t?.i===0&&unsettled(q,v)&&lim&&q.purity>=lim.purity&&q.bands[0]>=.75*lim.minEnergy){
   if(q.guided[0]>=.75*lim.minEnergy&&q.coreEnergy===0)return 'RED TOUCHES EDGE · CORE DARK';
   if(q.guided[0]<.15*q.bands[0])return 'RED ARRIVES · RETURN PATH NOT COUNTED';
  }
  return '';
 }
 if(n===163||n===164){
  const t=scene.targets?.[0],q=measurements?.[0],v=visuals?.[0];
  if(t?.mode!=='mixed'||!unsettled(q,v)||!q.contact||!q.mixedCore)return '';
  const bands=n===163?[0,2]:[2,3],names=n===163?['RED','GREEN']:['GREEN','BLUE'];
  const guided=bands.map(i=>q.guided[i]),core=q.mixedCore,lo=t.ratio[0],hi=t.ratio[1];
  if(guided.some((p,j)=>p<t.components[j].minEnergy)||guided[0]+guided[1]<q.energy*t.componentPurity||
   guided[0]/guided[1]<lo||guided[0]/guided[1]>hi)return '';
  if(core[0]===0&&core[1]===0)return 'BOTH COLORS TOUCH EDGE · CORE DARK';
  const side=(q.mixRatio===null||q.mixRatio>hi)?1:q.mixRatio<lo?0:-1;
  if(side>=0&&core[side]<.8*guided[side]&&core[1-side]>=.94*guided[1-side]&&
   core[0]+core[1]>=q.coreEnergy*t.componentPurity)return names[side]+' HITS OFF CENTER';
  return '';
 }
 if(n===268){
  const bad=[];
  for(let i=0;i<2;i++){
   const t=scene.targets?.[i],q=measurements?.[i],v=visuals?.[i];
   if(t?.mode!=='mixed'||!unsettled(q,v)||!q.contact||!q.mixedCore||q.focus<.8||
    q.mixedCore.some((p,j)=>p<t.components[j].minEnergy)||
    q.mixedCore[0]+q.mixedCore[1]<q.coreEnergy*t.componentPurity)continue;
   if(q.mixRatio<t.ratio[0])bad.push([i,'RED']);
   else if(q.mixRatio>t.ratio[1])bad.push([i,'BLUE']);
  }
  if(bad.length===2&&bad[0][1]==='RED'&&bad[1][1]==='BLUE')return 'SAME MIX · BOTH RATIOS OFF';
  if(bad.length){const [i,color]=bad[0];return (i===0?'RED-RICH':'BLUE-RICH')+' MIX LEANS TOO '+(color==='RED'?'BLUE':'RED');}
  return '';
 }
 if(n===41||n===42||n===52){
  const t=scene.targets?.[0],q=measurements?.[0],v=visuals?.[0],lim=q?.thresholds;
  if(!t||!q?.contact||q.eligible||v?.qualifiesNow||v?.status==='locked'||!lim||q.purity<lim.purity||
   (q.guided?.[t.i]??0)<.8*q.energy)return '';
  if(n===52&&q.energy>=lim.minEnergy&&q.focus<.45&&q.coreEnergy<.5*lim.minEnergy)
   return 'GREEN OFF CENTER · POWER SPREAD';
  if(n===52&&q.energy>=.12*lim.minEnergy&&q.coreEnergy===0)
   return 'GREEN REACHES EDGE · CENTER DARK';
  if(q.focus>=.75&&q.coreEnergy>=.25*lim.minEnergy&&q.coreEnergy<lim.minEnergy)
   return 'GREEN CENTERED · POWER LOW';
  return '';
 }
 if(n===65||n===265){
  const t=scene.targets?.[0],q=measurements?.[0],v=visuals?.[0],lim=q?.thresholds;
  if(t&&q?.contact&&!q.eligible&&!v?.qualifiesNow&&v?.status!=='locked'&&lim&&q.focus>=.75&&q.purity>=lim.purity&&
   q.coreEnergy>=.25*lim.minEnergy&&q.coreEnergy<lim.minEnergy&&(q.guided?.[t.i]??0)>=.75*q.energy)
   return n===65?'GREEN CENTERED · NOT ENOUGH POWER':'RED CENTERED · NOT ENOUGH POWER';
  return '';
 }
 if(n===147||n===149){
  for(let i=0;i<(scene.targets?.length||0);i++){
   const t=scene.targets[i],q=measurements?.[i],v=visuals?.[i],limits=q?.thresholds,color=t.i===3?'BLUE':'GREEN';
   if(!limits||q.eligible||v?.qualifiesNow||v?.status==='locked')continue;
   if(q.contact&&q.purity>=limits.purity&&(q.guided?.[t.i]??0)>=limits.minEnergy&&q.coreEnergy<.25*limits.minEnergy)
    return color+' REACHES EDGE · CENTER STILL DARK';
   if(n===147&&!q.contact)return 'BLUE RECEIVER DARK';
  }
  return '';
 }
 if(sourceFor(scene)===29){
  const t=scene.targets?.[1],q=measurements?.[1],v=visuals?.[1],blue=q?.bands?.[3]??0,limits=q?.thresholds;
  if(t?.minReflections>=2&&q?.contact&&!q.eligible&&!v?.qualifiesNow&&v?.status!=='locked'&&
    q.focus>=.6&&limits&&q.purity>=limits.purity&&blue>=limits.minEnergy&&q.guided?.[3]<.1*blue)
   return 'BLUE ARRIVES · RETURN PATH NEEDED';
  return '';
 }

 if(sourceFor(scene)===200){
  const q=measurements?.[1],v=visuals?.[1],limits=q?.thresholds,guided=q?.guided?.[2]??0;
  if(!q?.contact||q.eligible||v?.qualifiesNow||v?.status==='locked'||q.focus<.75||!limits)return '';
  return guided>=limits.minEnergy&&q.bandEnergy>=limits.minBandEnergy&&q.purity<limits.purity?
   'MIDDLE GREEN ARRIVES WITH EXTRA COLORS':'';
 }

 const namesForBoth=dualRecipeNames[sourceFor(scene)];
 if(namesForBoth)return dualRecipeHint(scene,measurements,visuals,namesForBoth);

 if(sourceFor(scene)===141){
  const t=scene.targets?.[0],q=measurements?.[0],v=visuals?.[0],b=t?.i,limits=q?.thresholds;
  if(t?.minSplits>0&&q?.contact&&!q.eligible&&!v?.qualifiesNow&&v?.status!=='locked'&&q.focus>=.75&&
   limits&&q.bands?.[b]>=limits.minEnergy&&q.guided?.[b]<.1*q.bands[b])
   return 'AMBER ARRIVES · SPLIT PATH NEEDED';
  return '';
 }

 if(sourceFor(scene)===256){
  const t=scene.targets?.[2],q=measurements?.[2],v=visuals?.[2];
  if(t?.mode!=='mixed'||!q?.contact||q.eligible||v?.qualifiesNow||v?.status==='locked'||q.focus<.75||!q.mixedCore)return '';
  const [red,blue]=q.mixedCore,[a,b]=t.components;
  if(red>=a.minEnergy&&blue<b.minEnergy)return 'MIX NEEDS BLUE';
  if(blue>=b.minEnergy&&red<a.minEnergy)return 'MIX NEEDS RED';
  return '';
 }
 if(sourceFor(scene)===254){
  const t=scene.targets?.[0],q=measurements?.[0],v=visuals?.[0];
  if(t?.mode!=='mixed'||!q?.contact||q.eligible||v?.qualifiesNow||v?.status==='locked'||q.focus<.75||!q.mixedCore)return '';
  const [red,blue]=q.mixedCore,[a,b]=t.components;
  if(red+blue<q.coreEnergy*t.componentPurity)return '';
  if(red>=a.minEnergy&&blue<b.minEnergy)return 'MIX NEEDS BLUE';
  if(blue>=b.minEnergy&&red<a.minEnergy)return 'MIX NEEDS RED';
  if(red>=a.minEnergy&&blue>=b.minEnergy&&q.mixRatio>t.ratio[1])return 'TOO MUCH RED IN MIX';
  return '';
 }

 const filterPaths=filterPathLabels[sourceFor(scene)];
 if(filterPaths)return filterPathHint(scene,measurements,visuals,filterPaths);
 if(sourceFor(scene)===247){
  const t=scene.targets?.[0],q=measurements?.[0],v=visuals?.[0],limits=q?.thresholds;
  if(t?.mode!=='broadband'||!q?.contact||q.eligible||v?.qualifiesNow||
   v?.status==='locked'||!limits||!q.whiteCore||q.coreEnergy<limits.minEnergy)return '';
  const count=q.whiteCore.filter(energy=>energy>=limits.minBandEnergy).length;
  return count>0&&count<t.minBands?count+' OF '+t.minBands+' BANDS AT CORE':'';
 }

 const shared=sharedRecipeColor[sourceFor(scene)];
 if(shared)return sharedRecipeHint(scene,measurements,visuals,shared);
 const latchMix=latchMixCues[sourceFor(scene)];
 if(latchMix){
  const {index,need,text}=latchMix,t=scene?.targets?.[index],q=measurements?.[index],v=visuals?.[index];
  return t?.mode==='mixed'&&q?.contact&&!q.eligible&&!v?.qualifiesNow&&v?.status!=='locked'&&q.focus>=.75&&
   q.mixedCore?.[need]<t.components[need].minEnergy&&q.mixedCore[1-need]>=t.components[1-need].minEnergy?text:'';
 }
 const source=sourceFor(scene),names=mixColors[source],index=source===159||source===193||source===205||source===180||source===239?1:0;
 const t=scene?.targets?.[index],q=measurements?.[index],v=visuals?.[index];
 if(source===275){
  const [red,,green,blue]=q?.guided||[],limit=q?.thresholds;
  if(!limit||!q.contact||q.eligible||v?.qualifiesNow||v?.status==='locked'||q.focus<.75||
   q.purity>=limit.purity||green<limit.minBandEnergy)return '';
  const r=red>=limit.minBandEnergy,b=blue>=limit.minBandEnergy;
  return r&&b?'RED + BLUE STILL IN GREEN':r?'RED STILL MIXED INTO GREEN':b?'BLUE STILL MIXED INTO GREEN':'';
 }
 if(source===274){
  if(!q?.contact||q.eligible||v?.qualifiesNow||v?.status==='locked'||!q.mixedCore)return '';
  const [red,blue]=q.mixedCore,parts=t?.components??[];
  if(parts.length===2&&red>=parts[0].minEnergy&&blue<parts[1].minEnergy)return 'RED REACHES · BLUE STILL MISSING';
  if(parts.length===2&&blue>=parts[1].minEnergy&&red<parts[0].minEnergy)return 'BLUE REACHES · RED STILL MISSING';
  return '';
 }
 if(source===45){
  return t&&q?.contact&&!q.eligible&&!v?.qualifiesNow&&v?.status!=='locked'&&powerHint(t,q,'GREEN',true)?
   'GREEN CENTERED · POWER TOO LOW':'';
 }
 if(source===38||source===53){
  const limit=q?.thresholds,green=q?.guided?.[2]??0;
  if(!q?.contact||!limit||q.eligible||v?.qualifiesNow||v?.status==='locked'||q.purity<limit.purity||green<1||
   q.bandEnergy>=limit.minBandEnergy)return '';
  if(source===38){
   if(green>=limit.minBandEnergy&&q.focus<.75)return 'GREEN AT THE RIM · CENTER IT';
   if(green<limit.minBandEnergy&&q.focus>=.45)return 'GREEN REACHES · MORE POWER NEEDED';
   return '';
  }
  return powerHint(t,q,'GREEN',true)?'FOCUSED GREEN · NEEDS MORE POWER':'';
 }
 if(source===91){
  const green=q?.bands?.[2]??0,limits=q?.thresholds;
  return t?.minReflections>=2&&q?.contact&&!q.eligible&&!v?.qualifiesNow&&v?.status!=='locked'&&limits&&
   q.purity>=limits.purity&&green>=limits.minEnergy&&(q.guided?.[2]??0)<.1*green?'GREEN ARRIVES · REFLECTED ROUTE REQUIRED':'';
 }
 if(source===1){
  const band=t?.i,qBand=q?.bands?.[band]??0,guided=q?.guided?.[band]??0;
  return t?.minReflections>0&&q?.contact&&!q.eligible&&!v?.qualifiesNow&&v?.status!=='locked'&&
   q.focus>=.75&&q.coreEnergy>=q.thresholds.minEnergy&&q.purity>=q.thresholds.purity&&
   qBand>=q.thresholds.minEnergy&&guided<.1*qBand?'GREEN ARRIVES · REFLECTED PATH NEEDED':'';
 }
 if((!names&&!powerColors[source]&&source!==154&&source!==155&&source!==156&&source!==159&&source!==193&&source!==25&&source!==49&&source!==242)||!t||!q?.contact||q.eligible||v?.qualifiesNow||v?.status==='locked')return '';
 if(powerColors[source]){
  const note=powerHint(t,q,powerColors[source],weakCoreSources.includes(source));
  return source===230&&note?'GREEN ARRIVES · MORE POWER NEEDED':note;
 }
 if(source===49||source===242){
  const limits=q.thresholds, guided=q.guided?.[t.i]??0;
  if(!limits||!Number.isFinite(q.nominalDistance)||q.nominalDistance>limits.coreRadius||
   !Number.isFinite(q.centroidError)||q.centroidError>limits.centroidTolerance)return '';
  if(source===49){
   return guided>=limits.minEnergy&&q.purity>=limits.purity&&q.bandEnergy<limits.minBandEnergy&&q.focus<.65
    ?'GREEN ON THE RIM · WEAK AT CENTER':'';
  }
  if(guided>=limits.minEnergy&&q.bandEnergy>=limits.minBandEnergy&&q.purity<limits.purity&&
   (q.bands?.[2]??0)>0&&(q.bands?.[0]??0)>=(q.energy-q.bands[2])*limits.purity)
   return 'BRIGHT RED · GREEN STILL MIXED IN';
  return powerHint(t,q,'RED',true)?'CLEAN RED · MORE POWER NEEDED':'';
 }
 if(source===25){
  const blue=q.bands?.[3]??0,violet=q.bands?.[4]??0,red=q.bands?.[0]??0;
  if(q.energy>=3&&q.focus>=.3&&red<.15*q.energy&&blue+violet>=.8*q.energy){
   return blue>=.25*q.energy&&violet>=.25*q.energy?'BLUE AND VIOLET STRAY LIGHT':(blue>=violet?'BLUE STRAY LIGHT':'VIOLET STRAY LIGHT');
  }
  return '';
 }
 if(source===193){
  const limits=q.thresholds,green=q.guided?.[2]??0;
  if(q.focus>=.75&&limits&&q.purity<limits.purity&&q.coreEnergy>=limits.minEnergy&&
    q.bandEnergy>=limits.minBandEnergy&&green>=limits.minBandEnergy)return 'GREEN ARRIVES WITH EXTRA COLORS';
  return '';
 }
 if(source===154){
  const green=q.bands?.[2]??0,blue=q.bands?.[3]??0;
  if(q.coreEnergy<(q.thresholds?.minEnergy??2)||q.focus<.55||blue<.22*q.energy)return '';
  return green>=.3*q.energy?'BLUE MIXED INTO GREEN':'BLUE HITS THE GREEN RECEIVER';
 }
 if(source===155){
  const red=q.guided?.[0]??0,blue=q.guided?.[3]??0;
  if(q.focus<.55||red<(q.thresholds?.minEnergy??2)||red<.28*q.energy)return '';
  return blue>=(q.thresholds?.minBandEnergy??1)?'RED MIXED INTO BLUE':'RED HITS THE BLUE RECEIVER';
 }
 if(source===156||source===159){
  const red=source===159,wrong=red?0:2,share=(q.bands?.[wrong]??0)/q.energy;
  if(q.coreEnergy<(q.thresholds?.minEnergy??2)||q.focus<.55||share<(red?.4:.65))return '';
  return red?'RED LEAKS INTO GREEN SHAFT':'GREEN HITS THE RED RECEIVER';
 }
 if(t.mode!=='mixed'||!q.mixedCore)return '';
 const [a,b]=q.mixedCore,thresholds=t.components.map(c=>c.minEnergy);
 if(source===180||source===239){
  if(q.focus<.75)return '';
  if(a>=thresholds[0]&&b<thresholds[1])return source===180?'SECOND MIX NEEDS BLUE':'MORE GREEN NEEDED';
  const impurity=q.guided?.[source===180?2:3]??0;
  if(a>=thresholds[0]&&b>=thresholds[1]&&q.mixRatio>=t.ratio[0]&&q.mixRatio<=t.ratio[1]&&
   a+b<q.coreEnergy*t.componentPurity&&impurity>=.2*q.coreEnergy&&a+b>=(q.coreEnergy-impurity)*t.componentPurity){
   return source===180?'GREEN IN THE SECOND MIX':'BLUE IN THE RED-GREEN MIX';
  }
  return '';
 }
 if(source===171&&a>=thresholds[0]&&b>=thresholds[1]&&a+b<q.coreEnergy*t.componentPurity&&
  q.mixRatio>=t.ratio[0]&&q.mixRatio<=t.ratio[1]&&(q.bands?.[2]??0)>=.2*q.energy){
  return 'GREEN POLLUTES THE RED-BLUE MIX';
 }
 if(source===169&&a>=thresholds[0]&&b>=thresholds[1]&&a+b<q.coreEnergy*t.componentPurity&&
  (q.guided?.[3]??0)>=.2*q.energy)return 'BLUE MIXED INTO RED + GREEN';
 if(a+b<Math.min(...thresholds)||a+b<q.coreEnergy*t.componentPurity)return '';
 const missing=[a,b].map((energy,i)=>energy<thresholds[i]);
 if(missing[0]!==missing[1])return 'MORE '+names[missing[0]?0:1]+' NEEDED';
 if(missing[0])return '';
 const r=q.mixRatio;
 if(source===166&&r>t.ratio[1])return 'RED TOO STRONG · KEEP GREEN';
 if(Number.isFinite(r)&&(r<t.ratio[0]||r>t.ratio[1]))return 'MIX LEANS TOO '+names[r<t.ratio[0]?1:0];
 return '';
}
function createMixCue(){
 let current='',age=0;
 return {
  advance(value,dt){if(value!==current){current=value;age=0;}else age+=dt;},
  read(value){return value===current&&age>=.35?current:'';}
 };
}

/* `hits` may be the game's boolean result.hits array or its numeric count.
 * Array hits (or explicit targetHits) permit per-color captions. A lingering
 * glow or raw sensor energy must never be treated as a live optical hit.
 * lit/total describe the active caption's mechanism; targetLit/targetTotal and
 * progress always describe final receivers. A success caption additionally
 * requires complete=true, since lit receivers alone do not finish every room.
 */
function textForState({scene,room=[],sensors=[],hits,receivers=[],targetHits,receiverCue,complete=false}={}){
 const targetTotal=scene?.targets?.length||0;
 const directFlags=Array.isArray(targetHits)?targetHits:Array.isArray(hits)?hits:null;
 const receiverFlags=Array.isArray(receivers)&&receivers.length&&receivers.every(q=>typeof q?.status==='string'&&typeof q.qualifiesNow==='boolean')?receivers.map(q=>q.status==='locked'&&q.qualifiesNow===true):null;
 const flags=directFlags||receiverFlags;
 const count=directFlags?directFlags.slice(0,targetTotal).filter(v=>v===true).length:Number.isFinite(hits)?Math.floor(hits):receiverFlags?receiverFlags.slice(0,targetTotal).filter(v=>v===true).length:0;
 const targetLit=Math.max(0,Math.min(targetTotal,count)),progress=targetTotal?targetLit/targetTotal:0;
 const targets='RECEIVERS '+targetLit+'/'+targetTotal;
 const result=(kind,text,detail='',extra={})=>freeze({kind,text,detail,lit:targetLit,total:targetTotal,progress,targetLit,targetTotal,...extra});
 if(complete===true&&targetTotal>0&&targetLit===targetTotal)return result('success',forLevel(scene).success,targets);
 const controls=Array.isArray(scene?.controls)?scene.controls:[],list=Array.isArray(sensors)?sensors:[];
 const sensorLit=(index,sensorIndex)=>list.some(s=>s?.controlIndex===index&&s.sensorIndex===sensorIndex&&s.lit===true);
 const latches=controls.map((c,index)=>({c,index})).filter(({c})=>c.kind==='latch'&&c.sensor);
 const unlocked=latches.filter(({index})=>room?.[index]===1),remembered=unlocked.filter(({index})=>!sensorLit(index,0));
 const source=sourceFor(scene);
 if(source===289&&!flags?.[0]&&!receivers?.[0]?.qualifiesNow&&receiverCue==='OTHER COLORS REACH RED'){
  const i=controls.findIndex(c=>c.id==='red-wheel'&&c.kind==='filter');
  if(i>=0&&room[i]===0)return result('color',flags?.[1]?'BLUE LIT · RED STILL MIXED':receiverCue,targets);
 }
 if((source===5||source===10||source===16)&&!targetLit&&receiverCue&&!receivers?.[0]?.qualifiesNow)
  return result('progress',receiverCue,targets);
 if(source===288&&flags?.length===2&&targetLit===1){
  const i=controls.findIndex(c=>c.id==='test-panel'&&c.kind==='rail'),v=room[i];
  if(i>=0&&v===0&&flags[0]&&!receivers?.[1]?.contact)
   return result('progress','TEST 1 LIT · OTHER PATH DARK',targets);
  if(i>=0&&v===2&&flags[1]&&!receivers?.[0]?.contact)
   return result('progress','TEST 3 LIT · OTHER PATH DARK',targets);
 }
 if((source===2||source===7)&&!targetLit&&receiverCue&&!receivers?.[0]?.qualifiesNow)
  return result('progress',receiverCue,targets);
 if(source===17&&!targetLit&&!receivers?.[0]?.contact&&!receivers?.[0]?.qualifiesNow){
  const a=controls.findIndex(c=>c.id==='switch-a'&&c.kind==='gate'),b=controls.findIndex(c=>c.id==='switch-b'&&c.kind==='gate');
  if(a>=0&&b>=0){
   const near=room[a]===controls[a].answer,far=room[b]===controls[b].answer;
   if(near&&!far)return result('gate','FIRST SHUTTER OPEN · SECOND STILL CLOSED',targets);
   if(!near&&far)return result('gate','SECOND SHUTTER OPEN · FIRST STILL CLOSED',targets);
  }
 }
 if(source===287&&flags?.length===2&&targetLit<2){
  const i=controls.findIndex(c=>c.id==='return-shutter'&&c.kind==='gate'),open=i>=0&&room[i]===controls[i].answer;
  if(flags[1]&&!receivers?.[0]?.qualifiesNow)
   return result('progress',open?'FAN LIT · RED RETURN'+(receivers?.[0]?.contact?' NOT READY':' DARK'):'FAN LIT · RETURN SHUTTER CLOSED',targets,{gateOpen:open});
  if(!targetLit&&receiverCue==='FAN ARRIVES · ROUTE INCOMPLETE')return result('progress',receiverCue,targets);
 }
 if(source===30&&flags?.length===3&&flags[0]&&flags[2]&&!flags[1]&&!receivers?.[1]?.qualifiesNow)
  return result('progress','RED + VIOLET LIT',receiverCue==='AMBER MIXED WITH GREEN'?receiverCue:'GREEN'+(receivers?.[1]?.contact?' NOT READY':' STILL DARK'));
 if(source===56&&targetLit===0&&!receivers?.[0]?.qualifiesNow&&unlocked.some(({c})=>c.id==='key-1')){
  const on=unlocked.some(({index})=>sensorLit(index,0));
  return result(on?'gate':'memory',on?'KEY LIT · GREEN EXIT'+(receivers?.[0]?.contact?' NOT READY':' STILL DARK'):'KEY DARK · DOOR STILL OPEN',
   receivers?.[0]?.contact?'GREEN TOUCHES EXIT · NOT READY':'GREEN EXIT NOT LIT',{gateOpen:true});
 }
 if(source===90&&flags?.length===2&&targetLit===0&&receiverCue==='LOWER RECEIVER · RIM ONLY')
  return result('power',receiverCue,receivers?.[1]?.contact?'UPPER ALSO NOT READY':'UPPER RECEIVER STILL DARK');
 if(source===286&&flags?.length===3&&targetLit<3&&targetLit>0){
  const names=['RED FOCUS','LEFT BLUE','RIGHT BLUE'];
  const lit=names.filter((_,i)=>flags[i]);
  const missing=names.flatMap((name,i)=>flags[i]||receivers?.[i]?.qualifiesNow?[]:[name+(receivers?.[i]?.contact?' NOT READY':' DARK')]);
  if(missing.length)return result('progress',lit.join(' + ')+' LIT',missing.join(' · '));
 }
 if(source===78&&flags?.length===2&&targetLit===1){
  const i=flags[0]?1:0,names=['LOWER','UPPER'];
  if(!receivers?.[i]?.qualifiesNow)return result('progress',names[1-i]+' LANDING LIT · '+names[i]+(receivers?.[i]?.contact?' NOT READY':' DARK'),targets);
 }
 if((source===43||source===44)&&!targetLit&&receiverCue)return result('power',receiverCue,targets);
 if(source===285&&flags?.length===2&&targetLit===1){
  const i=controls.findIndex(c=>c.id==='crossing-color-window');
  if(i>=0&&room[i]===1&&flags[0]&&!receivers?.[1]?.qualifiesNow)
   return result('progress','RED THROUGH · BLUE'+(receivers?.[1]?.contact?' NOT READY':' STILL DARK'),targets);
  if(i>=0&&room[i]===0&&flags[1]&&receiverCue==='GREEN IS MIXED INTO RED')
   return result('color','BLUE LIT · GREEN MIXED INTO RED',targets);
 }
 if(source===26&&flags?.length===2&&targetLit===1){
  const i=flags[0]?1:0,names=['RED','VIOLET'];
  if(!receivers?.[i]?.qualifiesNow)return result('progress',names[1-i]+' LIT · '+(i===0&&receiverCue==='RED TOUCHES · ROUTE INCOMPLETE'?receiverCue:names[i]+(receivers?.[i]?.contact?' NOT READY':' STILL DARK')),targets);
 }
 if(source===27&&flags?.length===3&&targetLit>0&&targetLit<3){
  const names=['RED','GREEN','VIOLET'],lit=names.filter((_,i)=>flags[i]);
  const missing=names.flatMap((name,i)=>flags[i]||receivers?.[i]?.qualifiesNow?[]:[name+(receivers?.[i]?.contact?' NOT READY':' DARK')]);
  if(missing.length)return result('progress',lit.join(' + ')+' LIT',!flags[1]&&receiverCue==='AMBER ON THE GREEN RECEIVER'?receiverCue:missing.join(' · '));
 }
 if(source===32&&flags?.length===2&&targetLit<2){
  const i=controls.findIndex(c=>c.kind==='gate'&&c.id==='switch-a'),open=i>=0&&room[i]===controls[i].answer;
  if(open&&targetLit===0&&!receivers.some(q=>q?.qualifiesNow))return result('progress','SHAFT OPEN · '+(receivers.some(q=>q?.contact)?'COLORS NOT READY':'RED + VIOLET DARK'),targets,{gateOpen:true});
  if(open&&targetLit===1){
   const j=flags[0]?1:0,names=['RED','VIOLET'];
   if(!receivers[j]?.qualifiesNow)return result('progress',names[1-j]+' LIT · '+names[j]+(receivers?.[j]?.contact?' NOT READY':' STILL DARK'),'SHAFT OPEN · '+targets,{gateOpen:true});
  }
 }
 if(source===284&&targetLit===0&&!receivers?.[0]?.qualifiesNow){
  const w=controls.findIndex(c=>c.id==='green-weight'),l=controls.findIndex(c=>c.id==='green-latch');
  if(w>=0&&l>=0){
   const onPlate=room[w]===controls[w].plateStop,stored=room[l]===1;
   if(stored&&receiverCue==='GREEN IS MIXED INTO RED')
    return result('color',receiverCue,'GREEN KEY STORED · RED DOOR OPEN',{gateOpen:true});
   if(!stored)return result('ready',onPlate?'GREEN FEED OPEN · KEY STILL DARK':'GREEN FEED CLOSED · KEY NOT STORED',targets,{gateOpen:false});
  }
 }
 if(source===13&&targetLit===0&&!receivers?.[0]?.qualifiesNow){
  const i=controls.findIndex(c=>c.id==='switch-a'&&c.kind==='gate');
  if(i>=0&&room[i]===controls[i].answer)return result('progress','WINDOW OPEN · GREEN EXIT'+(receivers?.[0]?.contact?' NOT READY':' DARK'),receiverCue||targets,{gateOpen:true});
 }
 if(source===57&&targetLit===0&&unlocked.some(({c})=>c.id==='focus-key')&&!receivers?.[0]?.qualifiesNow){
  const dark=remembered.length>0;
  return result(dark?'memory':'gate',dark?'KEY DARK · DOOR STILL OPEN':'KEY LIT · DOOR OPEN',
   receiverCue||('GREEN EXIT'+(receivers?.[0]?.contact?' NOT READY':' DARK')),{gateOpen:true});
 }
 if(source===79&&flags?.length===2&&targetLit===1){
  const i=flags[0]?1:0, names=['UPPER','LOWER'],v=receivers[i];
  if(!v?.qualifiesNow)return result('progress',names[1-i]+' LANDING LIT · '+names[i]+(v?.contact?' NOT READY':' DARK'),receiverCue||targets);
 }
 if([28,121,122].includes(source)&&flags?.length===2&&targetLit===1){
  const names=source===28?['RED','VIOLET']:source===121?['UPPER GREEN','LOWER GREEN']:['LOWER AMBER','UPPER AMBER'];
  const lit=flags[0]?0:1,other=1-lit,v=receivers[other];
  if(!v?.qualifiesNow)return result('progress',names[lit]+' LIT · '+names[other]+(v?.contact?' NOT READY':' DARK'),targets);
 }
 if(source===283&&targetLit===0){
  const gate=controls.findIndex(c=>c.id==='recipe-gate');
  if(gate>=0){
   const [red,blue]=[0,1].map(j=>sensorLit(gate,j));
   const even=j=>{
    const q=list.find(e=>e.controlIndex===gate&&e.sensorIndex===j)?.receiver;
    const t=controls[gate].sensors[j];
    return q?.contact&&Number.isFinite(q.mixRatio)&&Math.abs(q.mixRatio-1)<.08&&
     t.components.every((c,i)=>(q.mixedCore?.[i]??0)>=c.minEnergy);
   };
   if(red&&blue)return result('gate','BOTH RECIPES READY · GATE OPEN',targets,{gateOpen:true});
   if(red)return result('progress',even(1)?'RED-RICH READY · BLUE MIX EVEN':'RED-RICH READY · BLUE MIX NOT READY','LIVE GATE CLOSED',{gateOpen:false});
   if(blue)return result('progress',even(0)?'BLUE-RICH READY · RED MIX EVEN':'BLUE-RICH READY · RED MIX NOT READY','LIVE GATE CLOSED',{gateOpen:false});
   if(even(0)&&even(1))return result('color','BOTH MIXES EVEN · GATE CLOSED',targets,{gateOpen:false});
  }
 }
 if(source===15&&targetLit===0&&!receivers?.[0]?.qualifiesNow){
  const gate=controls.findIndex(c=>c.id==='switch-a');
  if(gate>=0&&room[gate]===controls[gate].answer)return result('ready','SWITCH SET · RED EXIT'+(receivers?.[0]?.contact?' NOT READY':' DARK'),targets);
 }
 if((source===104||source===105)&&targetLit===0&&unlocked.length===1&&!receivers?.[0]?.qualifiesNow){
  const tunnel=controls.findIndex(c=>c.id===(source===104?'shared-axis':'color-crossing'));
  const color=source===104?'GREEN':'RED',exit=source===104?'GREEN':'VIOLET';
  if(tunnel>=0&&room[tunnel]!==controls[tunnel].answer)return result('memory',color+' KEY STORED · TUNNEL ON KEY PATH','LATCH STAYS OPEN',{gateOpen:true});
  if(tunnel>=0)return result('memory','TUNNEL ALIGNED · '+exit+' EXIT'+(receivers?.[0]?.contact?' NOT READY':' DARK'),'LATCH STAYS OPEN',{gateOpen:true});
 }
 if(source===282&&flags?.length===2&&targetLit<2){
  const tunnel=controls.findIndex(c=>c.id==='shared-tunnel');
  if(tunnel>=0){
   if(room[tunnel]!==controls[tunnel].answer)return result('ready','TUNNEL BLOCKS THE CROSSING',targets);
   if(targetLit===1&&!receivers[flags[0]?1:0]?.qualifiesNow)return result('progress',flags[0]?'RED THROUGH · BLUE NOT AT EXIT':'BLUE THROUGH · RED NOT AT EXIT',targets);
   if(!targetLit&&!receivers.some(v=>v?.qualifiesNow))return result('ready','TUNNEL ALIGNED · BOTH EXITS WAITING',targets);
  }
 }
 if([46,48,50].includes(source)&&receiverCue&&targetLit===0)return result('power',receiverCue,targets);
 if(source===281&&flags?.length===2&&targetLit<2){
  const rail=controls.findIndex(c=>c.id==='focus-slot');
  if(rail>=0){
   if(flags[0]&&!receivers?.[1]?.qualifiesNow)return result('progress','DIRECT BLUE LIT · FOLDED EXIT'+(receivers?.[1]?.contact?' NOT READY':' DARK'),targets);
   if(flags[1]&&!receivers?.[0]?.qualifiesNow)return result('progress','FOLDED BLUE LIT · DIRECT EXIT'+(receivers?.[0]?.contact?' NOT READY':' DARK'),targets);
   if(!targetLit&&room[rail]===controls[rail].answer&&!receivers.some(v=>v?.qualifiesNow))
    return result('ready','WINDOW ALIGNED · BLUE NOT AT EXITS',targets);
  }
 }
 if((source===109||source===113)&&flags?.length===2&&targetLit===1){
  const lit=flags[0]?'LOWER':'UPPER',i=flags[0]?1:0,dark=i?'UPPER':'LOWER',v=receivers?.[i];
  if(!v?.qualifiesNow)return result('progress',lit+' GREEN LIT · '+dark+(v?.contact?' NOT READY':' DARK'),targets);
 }
 if(source===208&&targetLit===0&&!receivers?.[0]?.qualifiesNow){
  const rail=controls.findIndex(c=>c.id==='screen');
  if(rail>=0&&room[rail]===controls[rail].answer)
   return result('ready','SCREEN PARKED · GREEN EXIT'+(receivers?.[0]?.contact?' NOT READY':' DARK'),targets);
 }
 if(source===280&&targetLit===0){
  const gate=controls.findIndex(c=>c.id==='live-color-pair');
  if(gate>=0){
   const [red,blue]=[0,1].map(j=>sensorLit(gate,j));
   const mixed=(index,unwanted)=>{
    const q=list.find(e=>e.controlIndex===gate&&e.sensorIndex===index)?.receiver;
    return q?.contact&&q.thresholds&&q.purity<q.thresholds.purity&&(q.bands?.[unwanted]??0)>=q.thresholds.minBandEnergy;
   };
   const [redMixed,blueMixed]=[mixed(0,3),mixed(1,0)];
   if(red&&blue)return result('gate','BOTH EYES LIT · GREEN GATE OPEN',targets,{gateOpen:true});
   if(red)return result('progress',blueMixed?'RED EYE LIT · BLUE STILL MIXED':'RED EYE LIT · BLUE NOT READY','LIVE GATE CLOSED',{gateOpen:false});
   if(blue)return result('progress',redMixed?'BLUE EYE LIT · RED STILL MIXED':'BLUE EYE LIT · RED NOT READY','LIVE GATE CLOSED',{gateOpen:false});
   if(redMixed&&blueMixed)return result('color','BOTH EYES HAVE MIXED LIGHT','LIVE GATE CLOSED',{gateOpen:false});
  }
 }
 if([55,64,66].includes(source)&&targetLit===0&&latches.length===1&&unlocked.length===1&&!receivers?.[0]?.qualifiesNow){
  const key=source===64?'AMBER KEY':source===66?'UPPER KEY':'KEY';
  return result('memory',key+(sensorLit(latches[0].index,0)?' LIT':' STORED')+' · GREEN EXIT'+(receivers?.[0]?.contact?' NOT READY':' DARK'),
   'DOOR STAYS OPEN',{gateOpen:true});
 }
 if(source===279&&latches.length===2&&targetLit===0){
  const rail=controls.findIndex(c=>c.id==='one-slot');
  if(rail>=0){
   const red=room[latches[0].index]===1,blue=room[latches[1].index]===1;
   if(red&&blue)return result('memory',room[rail]===1?'GREEN LANE OPEN · EXIT NOT LIT':'BOTH KEYS STORED · GREEN LANE CLOSED','BOTH GATES REMEMBER',{gateOpen:true});
   if(red||blue)return result('memory',red?'RED KEY STORED · BLUE STILL MISSING':'BLUE KEY STORED · RED STILL MISSING','ONE GATE STILL CLOSED',{gateOpen:false});
  }
 }
 if([20,23,24].includes(source)&&targetLit===0&&!receivers?.[0]?.qualifiesNow){
  const rail=controls.findIndex(c=>c.id==='rail-a'),gate=controls.findIndex(c=>c.id==='switch-a');
  if(rail>=0){
   const parked=room[rail]===controls[rail].answer,color=source===20?'AMBER':source===23?'RED':'GREEN';
   const exit=receivers?.[0]?.contact?' NOT READY':' DARK';
   if(source===20&&parked)return result('ready','SCREEN PARKED · '+color+' EXIT'+exit,targets);
   if(gate>=0&&room[gate]===controls[gate].answer){
    if(parked)return result('ready','DOOR AND SCREEN SET · '+color+' EXIT'+exit,targets);
    return result('progress',(source===23?'LOWER DOOR OPEN':'RIGHT DOOR OPEN')+' · SCREEN NOT PARKED',targets);
   }
  }
 }
 if(source===277&&latches.length===1&&targetLit===0&&unlocked.length===1)
  return result('memory','GREEN KEY STORED · RED RETURN DARK','RETURN DOOR OPEN',{gateOpen:true});
 if([58,59,60].includes(source)&&latches.length===2&&targetLit===0){
  const first=room[latches[0].index]===1,second=room[latches[1].index]===1;
  if(first&&second)return result('memory',source===60?'BOTH DOORS OPEN · RECEIVER DARK':'TWO KEYS STORED · EXIT DARK',
   sensorLit(latches[1].index,0)?'BEAM STILL ON THE SECOND KEY':'EXIT NOT LIT YET',{gateOpen:true});
  if(first&&!second)return result('memory',source===58?'FIRST DOOR OPEN · SECOND KEY DARK':source===59?'UPPER KEY STORED · LOWER KEY DARK':'FIRST KEY STORED · SECOND DOOR CLOSED',
   'ONE KEY STILL MISSING',{gateOpen:false});
 }
 if(source===276&&latches.length===2&&targetLit===0){
  const red=room[latches[0].index]===1,blue=room[latches[1].index]===1;
  if(red&&blue)return result('memory','BOTH KEYS STORED · GREEN EXIT DARK','BOTH DOORS OPEN',{gateOpen:true});
  if(red||blue)return result('memory',red?'RED KEY STORED · BLUE KEY MISSING':'BLUE KEY STORED · RED KEY MISSING','ONE DOOR STILL CLOSED',{gateOpen:false});
 }
 if(source===71&&latches.length===1&&unlocked.length===1&&flags?.length===2&&targetLit===1)
  return result('memory',flags[0]?'UPPER EXIT LIT · LOWER EXIT DARK':'LOWER EXIT LIT · UPPER EXIT DARK','KEY STILL STORED',{gateOpen:true});
 if(source===100&&unlocked.length===1&&targetLit===0){
  const rail=controls.findIndex(c=>c.id==='screen');
  if(rail>=0)return result('memory',room[rail]===controls[rail].answer?'SCREEN BACK · RECEIVER NOT READY':'KEY STORED · SCREEN STILL ON KEY ROUTE','LATCH STILL OPEN',{gateOpen:true});
 }
 if(source===112&&flags?.length===2&&targetLit===1)
  return result('progress',flags[0]?'LOWER EXIT LIT · UPPER EXIT DARK':'UPPER EXIT LIT · LOWER EXIT DARK',targets);
 if(source===275&&flags?.length===2&&targetLit<2){
  if(receiverCue&&!flags[0])return result('color',receiverCue,targets);
  if(flags[0])return result('progress','CLEAN GREEN LIT · MIX NOT READY',targets);
 }
 if(source===33&&targetLit===0){
  const rail=controls.findIndex(c=>c.id==='rail-a');
  if(rail>=0&&room[rail]===controls[rail].answer)return result('ready','SLOT OPEN · THREE COLORS STILL DARK',targets);
 }
 if(source===235&&targetLit===0){
  const gate=controls.findIndex(c=>c.id==='red-eyes'),rail=controls.findIndex(c=>c.id==='white-shutter');
  if(gate>=0&&rail>=0){
   const first=sensorLit(gate,0),second=sensorLit(gate,1),closed=room[rail]===controls[rail].initial;
   if(first!==second)return result('progress',first?'LOWER RED EYE LIT · UPPER DARK':'UPPER RED EYE LIT · LOWER DARK','LIVE GATE CLOSED',{gateOpen:false});
   if(first&&second&&closed)return result('gate','BOTH RED EYES LIT · SHUTTER CLOSED',targets,{gateOpen:true});
  }
 }
 if(source===245&&flags?.length===2&&flags[0]&&!flags[1]&&unlocked.length===1){
  const rail=controls.findIndex(c=>c.id==='violet-shutter');
  if(rail>=0)return result('progress',room[rail]===controls[rail].initial?'RED LIT · VIOLET SHUTTER CLOSED':'RED LIT · VIOLET RECEIVER DARK',remembered.length?'WHITE KEY DARK · LATCH STILL OPEN':'WHITE KEY LIT · LATCH OPEN',{gateOpen:true});
 }
 if((source===62||source===63)&&latches.length===1&&targetLit===0){
  const gate=controls.findIndex(c=>c.id===(source===62?'bypass':'loan-shutter'));
  const key=latches[0].index,stored=room[key]===1,exitRoute=gate>=0&&room[gate]===controls[gate].answer;
  if(stored&&gate>=0){
   if(!exitRoute)return result('gate','KEY STORED · EXIT ROUTE CLOSED','SWITCH STILL ON THE KEY SIDE',{gateOpen:true});
   if(!sensorLit(key,0))return result('memory','EXIT ROUTE READY · KEY STILL STORED',source===63?'LENS CAN LEAVE THE KEY':'RECEIVER STILL DARK',{gateOpen:true});
  }
 }
 if(source===114&&flags?.length===2&&targetLit===1)
  return result('progress',flags[0]?'UPPER BLUE LIT · LOWER DARK':'LOWER BLUE LIT · UPPER DARK',targets);
 if(source===273&&targetLit<targetTotal){
  const gate=controls.findIndex(c=>c.id==='mix-live'),rail=controls.findIndex(c=>c.id==='green-shutter');
  if(gate>=0&&rail>=0){
   const mix=sensorLit(gate,0),green=sensorLit(gate,1);
   const eye=list.find(s=>s.controlIndex===gate&&s.sensorIndex===0);
   const [redEnergy,blueEnergy]=eye?.receiver?.mixedCore||[];
   const recipes=controls[gate].sensors[0].components;
   if(mix&&!green)return result('progress','MIX EYE LIT · GREEN EYE DARK',room[rail]===0?'GREEN SHUTTER CLOSED':'GATE STILL CLOSED',{gateOpen:false});
   if(!mix&&redEnergy>=recipes[0].minEnergy&&blueEnergy<recipes[1].minEnergy)
    return result('color','MIX EYE HAS RED · NEEDS BLUE',green?'GREEN EYE LIT':'GREEN EYE DARK',{gateOpen:false});
   if(!mix&&blueEnergy>=recipes[1].minEnergy&&redEnergy<recipes[0].minEnergy)
    return result('color','MIX EYE HAS BLUE · NEEDS RED',green?'GREEN EYE LIT':'GREEN EYE DARK',{gateOpen:false});
   if(!mix&&green)return result('progress','GREEN EYE LIT · MIX EYE NOT READY','GATE STILL CLOSED',{gateOpen:false});
  }
 }
 if(source===51&&targetLit===0){
  const slot=controls.findIndex(c=>c.id==='slot-panel');
  if(slot>=0&&room[slot]===controls[slot].answer)
   return result('ready','SLOT ALIGNED · RECEIVER NOT READY',targets);
 }
 if(source===110&&flags?.length===2&&targetLit===1)
  return result('progress',flags[1]?'UPPER LEFT LIT · LOWER RIGHT DARK':'LOWER RIGHT LIT · UPPER LEFT DARK',targets);
 if(source===272&&targetLit===0){
  const gate=controls.findIndex(c=>c.id==='green-eyes'),rail=controls.findIndex(c=>c.id==='quarter-shutter');
  if(gate>=0&&rail>=0){
   const strong=sensorLit(gate,0),small=sensorLit(gate,1),blocked=room[rail]===controls[rail].initial;
   if(strong&&small&&room[gate]===1)return result('gate','BOTH EYES LIT · EXIT STILL DARK',targets,{gateOpen:true});
   if(strong&&!small)return result('progress',blocked?'STRONG EYE LIT · SHUTTER CLOSED':'STRONG EYE LIT · SMALL EYE DARK',blocked?'SMALL EYE DARK':'BOTH EYES MUST STAY ON',{gateOpen:false});
   if(small&&!strong)return result('progress','SMALL EYE LIT · STRONG EYE DARK','GATE STILL CLOSED',{gateOpen:false});
  }
 }
 if(source===80&&flags?.length===2&&targetLit===1)
  return result('progress',flags[1]?'LOWER LEFT LIT · UPPER RIGHT DARK':'UPPER RIGHT LIT · LOWER LEFT DARK',targets);
 if(source===271&&flags?.length===2&&targetLit<2){
  if(receiverCue)return result('color',receiverCue,flags[1]?'SPARE GREEN PATH LIT':'SPARE GREEN PATH DARK');
  if(flags[0])return result('progress','MIX READY · SPARE GREEN PATH DARK',targets);
  if(flags[1])return result('progress','SPARE GREEN PATH LIT · MIX NOT READY',targets);
 }
 if(source===76&&flags?.length===2&&targetLit===1)
  return result('progress',flags[1]?'LOWER LEFT LIT · UPPER RIGHT DARK':'UPPER RIGHT LIT · LOWER LEFT DARK',targets);
 if((source===137||source===211)&&latches.length===1&&targetLit===0){
  const {index}=latches[0],tunnel=controls.findIndex(c=>c.kind==='tunnel'),screen=controls.findIndex(c=>c.kind==='rail');
  const stored=room[index]===1,exitAligned=tunnel>=0&&room[tunnel]===controls[tunnel].answer;
  const eye=list.find(s=>s?.controlIndex===index&&s.sensorIndex===0);
  if(source===137){
   if(exitAligned&&!stored)return result('ready','EXIT ALIGNED · KEY NOT STORED','LATCH STILL CLOSED',{gateOpen:false});
   if(stored&&!exitAligned)return result('gate','KEY STORED · TUNNEL STILL ON KEY','EXIT STILL DARK',{gateOpen:true});
  }
  if(source===211&&screen>=0){
   const shut=room[screen]===controls[screen].initial;
   if(!stored&&eye?.lit===false)return result('ready',shut?'SCREEN CLOSED · KEY STILL DARK':'SCREEN OPEN · KEY STILL DARK','LATCH STILL CLOSED',{gateOpen:false});
   if(stored&&!exitAligned)return result(eye?.lit?'gate':'memory','KEY STORED · TUNNEL NOT ON EXIT',shut?'SCREEN CLOSED':'SCREEN OPEN',{gateOpen:true});
  }
 }
 if(source===270&&latches.length===1&&targetLit<targetTotal){
  const {index,c}=latches[0],eye=list.find(s=>s?.controlIndex===index&&s.sensorIndex===0);
  const [red,blue]=eye?.receiver?.mixedCore||[],minBlue=c.sensor.components[1].minEnergy;
  if(room[index]===1){
   if(eye?.lit===true)return result('gate','MIX STORED · BLUE EXIT DARK','LATCH OPEN',{gateOpen:true});
   return result('memory','MIX NO LONGER MATCHES · LATCH OPEN','BLUE EXIT NOT READY',{gateOpen:true});
  }
  if(red>=c.sensor.components[0].minEnergy&&blue<minBlue)
   return result('color','KEY HAS RED · NEEDS BLUE',flags?.[0]?'RED EXIT LIT':targets,{gateOpen:false});
  if(eye?.receiver?.contact===false)return result('ready','MIX KEY STILL DARK',flags?.[0]?'RED EXIT LIT':targets,{gateOpen:false});
 }
 if(source===74&&flags?.length===2&&targetLit===1)
  return result('progress',flags[1]?'UPPER LEFT LIT · LOWER RIGHT DARK':'LOWER RIGHT LIT · UPPER LEFT DARK',targets);
 if(source===131&&flags?.length===3&&flags[0]&&!flags[1]&&flags[2])
  return result('color','UPPER RED + VIOLET LIT','LOWER RED STILL DARK');
 if(source===212&&latches.length===2&&targetLit<targetTotal){
  const [first,second]=latches.map(({index})=>room[index]===1);
  if(first&&!second)return result('gate','FIRST KEY STORED · SECOND NOT STORED',targets,{gateOpen:false});
  if(first&&second)return result('memory','BOTH KEYS STORED · EXITS NOT READY',targetLit?'ONE EXIT LIT':'BOTH EXITS DARK',{gateOpen:true});
 }
 if(source===269&&flags?.length===2&&targetLit<2&&controls[0]?.id==='one-counterweight'){
  const stop=room[0],red=stop===0,blue=stop===2;
  const doors=red?'RED DOOR OPEN':blue?'BLUE DOOR OPEN':'BOTH DIRECT DOORS CLOSED';
  if(targetLit===1)return result('progress',flags[0]?'RED LIT · BLUE STILL DARK':'BLUE LIT · RED STILL DARK',doors);
  return result('ready',doors,red||blue?targets:'MOVE THE WEIGHT TO EITHER PLATE');
 }
 if((source===120||source===215||source===220)&&targetLit<targetTotal&&latches.length===1){
  const {index}=latches[0],eye=list.find(s=>s.controlIndex===index&&s.sensorIndex===0);
  if(room[index]===1){
   const dark=eye?.lit===false,kind=dark?'memory':'gate',status=dark?'KEY DARK · LATCH STILL OPEN':'KEY STORED';
   if(source===220&&receiverCue)return result('color',receiverCue,status,{gateOpen:true});
   if(source!==220&&flags?.length===2){
    const names=source===120?['UPPER RIGHT','LOWER LEFT']:['LOWER','UPPER'];
    const tunnel=controls.findIndex(c=>c.kind==='tunnel');
    const tunnelNotAligned=source===215&&tunnel>=0&&room[tunnel]===controls[tunnel].initial;
    const cue=targetLit===0?'KEY STORED · BOTH EXITS DARK':names[flags[0]?1:0]+' EXIT STILL DARK';
    return result(kind,cue,tunnelNotAligned&&targetLit===1&&flags[0]?'KEY STORED · TUNNEL NOT ALIGNED':status,{gateOpen:true});
   }
  }
 }
 if(source===268&&flags?.length===2&&targetLit<2){
  const lit=flags[0]?'RED-RICH RECIPE READY':flags[1]?'BLUE-RICH RECIPE READY':'';
  if(receiverCue)return result('color',receiverCue,lit||'TWO DIFFERENT RED–BLUE RATIOS');
  if(lit)return result('progress',lit,flags[0]?'BLUE-RICH RECIPE NOT READY':'RED-RICH RECIPE NOT READY');
 }
 if((source===130||source===218)&&flags?.length===3&&targetLit>0&&targetLit<3){
  const names=['WHITE','RED','VIOLET'];
  const lit=names.filter((_,i)=>flags[i]===true),dark=names.filter((_,i)=>flags[i]!==true);
  return result('color',lit.join(' + ')+' LIT',dark.join(' + ')+' STILL DARK');
 }
 if(source===186&&flags?.[0]===false&&latches.length===1){
  const {index}=latches[0],lamp=controls.findIndex(c=>c.id==='emitter'&&c.kind==='source');
  const shade=controls.findIndex(c=>c.id==='screen'&&c.kind==='rail');
  const eye=list.find(q=>q.controlIndex===index&&q.sensorIndex===0);
  if(lamp>=0&&shade>=0&&room[lamp]===0){
   if(room[index]===1)return result(eye?.lit===true?'gate':'memory','RED KEY STORED · WHITE EXIT DARK',
    'LAMP AIMED AT THE PRISM',{gateOpen:true});
   if(room[shade]===controls[shade].initial&&eye?.lit===false)
    return result('ready','RED KEY STILL DARK','PRISM LANE SCREEN CLOSED',{gateOpen:false});
  }
  if(room[index]===1&&eye?.lit===false)
   return result('memory','RED KEY DARK · LATCH STILL OPEN','WHITE EXIT STILL DARK',{gateOpen:true});
 }
 if(source===261&&flags?.length===3&&!flags[2]&&room?.length===3){
  const red=sensorLit(2,0),blue=sensorLit(2,1),lit=flags[0]&&flags[1]?'RED + BLUE ROUTES LIT':flags[0]?'RED ROUTE LIT':flags[1]?'BLUE ROUTE LIT':'BOTH COLOR ROUTES DARK';
  const missing=red===blue?(red?'BOTH EYES LIT · AMBER STILL DARK':'BOTH EYES DARK'):red?'BLUE EYE DARK':'RED EYE DARK';
  return result(red&&blue?'gate':targetLit?'progress':'ready',lit,missing,{gateOpen:room[2]===1});
 }
 if((source===181||source===182)&&room?.length===1&&!targetLit&&controls[0]?.kind==='source'){
  const aimed=room[0]!==controls[0].initial,color=source===181?'GREEN':'AMBER';
  return result(aimed?'progress':'ready',color+(aimed?' AIM CHANGED · RECEIVER DARK':' LAMP IN STARTING AIM'),targets);
 }
 if(source===189&&room?.length===2&&!targetLit&&controls[1]?.kind==='dual'){
  const a=sensorLit(1,0),b=sensorLit(1,1),open=room[1]===1;
  if(a&&b)return result('gate','BOTH EYES LIT · EXIT DARK','LIVE GATE OPEN',{gateOpen:open});
  return result('ready',a?'EYE 2 DARK · GATE CLOSED':b?'EYE 1 DARK · GATE CLOSED':'BOTH EYES DARK · GATE CLOSED',targets,{gateOpen:open});
 }
 if(source===260&&flags?.length===2&&targetLit===1)
  return result('progress',flags[0]?'BLUE BRANCH LIT · RED RETURN DARK':'RED RETURN LIT · BLUE BRANCH DARK',targets);
 if(source===29&&flags?.length===2&&targetLit===1){
  if(receiverCue&&flags[0])return result('color',receiverCue,'RED RECEIVER LIT');
  return result('progress',flags[0]?'RED LIT · BLUE RETURN STILL DARK':'BLUE RETURN LIT · RED STILL DARK',targets);
 }
 if(source===31&&flags?.length===2&&targetLit===1)
  return result('progress',flags[0]?'RED LIT · GREEN STILL DARK':'GREEN LIT · RED STILL DARK',targets);
 if(source===35&&flags?.length===2&&targetLit===1&&room?.length===1){
  const open=room[0]===controls[0]?.answer;
  return result('progress',flags[0]?'GREEN LIT · VIOLET STILL DARK':'VIOLET LIT · GREEN STILL DARK',
   flags[0]?(open?'VIOLET SLOT OPEN':'VIOLET SLOT CLOSED'):targets,{gateOpen:open});
 }
 if(source===259&&room?.length===3&&!targetLit){
  if(!room[0])return result('ready','RED KEY NOT STORED','AMBER ROUTE CLOSED',{gateOpen:false});
  if(!room[1]){
   const blue=sensorLit(1,0),green=sensorLit(1,1);
   return result('memory',sensorLit(0,0)?'RED KEY STORED':'RED KEY DARK · LATCH STILL OPEN',
    blue?'GREEN EYE STILL DARK':green?'BLUE EYE STILL DARK':'BOTH LIVE EYES STILL DARK',{gateOpen:false});
  }
  return result('gate','BLUE + GREEN GATE OPEN',room[2]?'AMBER RECEIVER STILL DARK':'AMBER SCREEN STILL CLOSED',{gateOpen:true});
 }
 if(source===200&&flags?.length===3&&targetLit<3){
  if(receiverCue&&!flags[1])return result('color',receiverCue,flags[0]?'UPPER RED LIT':targets);
  if(flags[0]&&flags[1]&&!flags[2])return result('progress','LOWER GREEN STILL DARK','UPPER RED + MIDDLE GREEN LIT');
 }
 if((source===201||source===214)&&flags?.length===2&&targetLit===1)
  return result('progress',flags[source===201?0:1]?'LOWER GREEN LIT · UPPER STILL DARK':'UPPER GREEN LIT · LOWER STILL DARK',targets);
 const recipeNames=dualRecipeNames[source];
 if(recipeNames&&flags?.length===2&&targetLit<2){
  const lit=flags.findIndex(Boolean),dark=flags.findIndex(q=>q!==true);
  if(receiverCue)return result('color',receiverCue,lit<0?targets:recipeNames[lit]+' LIT');
  if(lit>=0)return result('progress',recipeNames[lit]+' LIT',recipeNames[dark]+' STILL DARK');
 }
 if(source===257&&room?.length===1&&!targetLit){
  const label=['RETURN SLOT BLOCKED','OUTBOUND SLOT BLOCKED','BOTH SLOTS OPEN'][room[0]];
  if(label)return result(room[0]===2?'progress':'ready',label,room[0]===2?'MIX STILL NEEDS BLUE':targets);
 }
 if(source===141&&flags?.length===2){
  if(receiverCue&&!flags[0])return result('color',receiverCue,'CHECK THE UPPER RECEIVER');
  if(flags[0]&&!flags[1])return result('progress','UPPER AMBER LIT · RETURN STILL DARK',targets);
  if(flags[1]&&!flags[0])return result('progress','AMBER RETURN LIT · UPPER STILL DARK',targets);
 }
 if(source===142&&flags?.length===2&&targetLit===1){
  const open=unlocked.length>0;
  return result(open?'memory':'progress',flags[0]?'NEAR RED LIT · RETURN STILL DARK':'RETURN RED LIT · NEAR STILL DARK',
   open?(remembered.length?'KEY DARK · LATCH STILL OPEN':'RED KEY STORED'):targets,{gateOpen:open});
 }
 if(source===148&&flags?.length===2&&targetLit===1)
  return result('color',flags[1]?'LOWER GREEN LIT · RED STILL DARK':'UPPER RED LIT · GREEN STILL DARK',targets);
 if(source===256&&flags?.length===3&&flags[0]&&flags[1]&&!flags[2])
  return result(receiverCue?'color':'progress',receiverCue||'MIX RECEIVER STILL DARK','BOTH STRAIGHT ROUTES LIT');
 if((source===124||source===125||source===126)&&flags?.length===3&&targetLit>0&&targetLit<3){
  const names=source===126?['UPPER','LOWER','MIDDLE LEFT']:['UPPER','LOWER','MIDDLE'];
  const color=source===124?'GREEN':source===125?'RED':'BLUE';
  const lit=names.filter((_,i)=>flags[i]===true),dark=names.filter((_,i)=>flags[i]!==true);
  return result('progress',dark.join(' + ')+(dark.length===1?' STILL NEEDS ':' STILL NEED ')+color,lit.join(' + ')+' LIT · '+targets);
 }
 if(source===255&&flags?.[0]===false&&latches.length===2){
  const r=latches.find(q=>q.c.id==='red-lock'),b=latches.find(q=>q.c.id==='blue-lock');
  if(r&&b){
   const red=room[r.index]===1,blue=room[b.index]===1;
   if(red!==blue){
    const name=red?'RED':'BLUE',other=red?'BLUE':'RED',index=red?r.index:b.index;
    const held=sensorLit(index,0);
    return result(held?'gate':'memory',name+' KEY STORED · '+other+' STILL NEEDED',
     held?'AMBER ROUTE STILL CLOSED':name+' EYE DARK · LATCH STILL OPEN',{gateOpen:false});
   }
   if(red&&blue)return result('gate','BOTH KEYS STORED','AMBER EXIT STILL DARK',{gateOpen:true});
   return result('ready','NEITHER KEY STORED','AMBER ROUTE STILL CLOSED',{gateOpen:false});
  }
 }
 if((source===138||source===139||source===140)&&flags?.length===2&&targetLit===1){
  // These names match the actual positions on the room's portrait projection,
  // and the labels switch if the player feeds the other receiver first.
  const names=source===138?['LOWER','UPPER']:source===139?['LEFT','RIGHT']:['RIGHT','LEFT'];
  const [lit,dark]=flags[0]?[names[0],names[1]]:[names[1],names[0]];
  const detail=source===138&&remembered.length?'KEY DARK · LATCH STILL OPEN':targets;
  return result(source===138&&remembered.length?'memory':'progress',lit+' GREEN LIT · '+dark+' STILL DARK',
   detail,source===138?{gateOpen:unlocked.length>0}:{});
 }
 if(source===254&&flags?.[0]===false&&latches.length===1){
  const {index}=latches[0],eye=list.find(q=>q.controlIndex===index&&q.sensorIndex===0);
  if(room[index]===1&&eye){
   const status=eye.lit?'RED KEY STORED':'KEY DARK · LATCH STILL OPEN';
   return result(eye.lit?'gate':'memory',receiverCue||status,receiverCue?status:targets,{gateOpen:true});
  }
  if(eye?.lit===false&&room[index]===0)return result('ready','RED KEY STILL DARK',receiverCue||targets,{gateOpen:false});
 }
 if(source===267&&flags?.length===3&&targetLit<3){
  const aligned=room[0]===controls[0]?.answer;
  if(!aligned&&flags[0]&&!flags[1]&&!flags[2])return result('progress','ONE RED PASSES · TWO ROUTES DARK','SCREEN AT FIRST STOP');
  if(aligned&&flags[0]&&flags[1]&&!flags[2])return result('progress','BOTH RED RETURNS LIT · BLUE DARK',targets);
  if(flags[2]&&targetLit===1)return result('progress','BLUE LIT · BOTH RED RETURNS DARK',targets);
  if(flags[2]&&targetLit===2)return result('progress','BLUE LIT · ONE RED RETURN DARK',targets);
 }
 if(source===75&&flags?.length===3&&targetLit>0&&targetLit<3){
  const sides=['LEFT','MIDDLE','RIGHT'],lit=sides.filter((_,i)=>flags[i]),dark=sides.filter((_,i)=>!flags[i]);
  return result('progress',lit.join(' + ')+' GREEN LIT',dark.join(' + ')+' STILL DARK');
 }
 if(source===77&&flags?.length===2&&targetLit===1)
  return result('progress',flags[0]?'LOWER GREEN LIT · UPPER DARK':'UPPER GREEN LIT · LOWER DARK',targets);
 if(source===101&&latches.length===1&&!targetLit){
  const {index}=latches[0],eye=list.find(s=>s.controlIndex===index&&s.sensorIndex===0);
  if(room[index]===1)return result(eye?.lit===false?'memory':'gate','GREEN KEY STORED · EXIT DARK',
   eye?.lit===false?'KEY DARK · LATCH STILL OPEN':targets,{gateOpen:true});
 }
 if((source===65||source===106||source===210||source===265)&&latches.length===1&&targetLit<targetTotal){
  const {index}=latches[0],eye=list.find(s=>s.controlIndex===index&&s.sensorIndex===0);
  const tunnel=controls.findIndex(c=>c.kind==='tunnel'),aligned=tunnel>=0&&room[tunnel]===controls[tunnel].answer;
  const open=room[index]===1,dark=eye?.lit===false,kind=dark?'memory':'gate',status=dark?'KEY DARK · LATCH STILL OPEN':'KEY STORED';
  if(source===265){
   if(!open&&aligned)return result('ready','GREEN KEY NOT STORED','TUNNEL ALIGNED ACROSS',{gateOpen:false});
   if(open&&!aligned)return result(kind,'GREEN KEY STORED · TUNNEL STILL UP',targets,{gateOpen:true});
   if(open&&aligned)return result(kind,receiverCue||'TUNNEL ALIGNED · RED EXIT DARK',status,{gateOpen:true});
  }
  if(open&&source===65)return result(kind,receiverCue||'KEY STORED · EXIT DARK',status,{gateOpen:true});
  if(open&&source===106){
   const missing=targetTotal-targetLit;
   return result(kind,missing===2?'KEY STORED · BOTH EXITS DARK':'KEY STORED · ONE EXIT STILL DARK',
    dark?status:aligned?'TUNNEL ALIGNED':'TUNNEL STILL AIMED AT KEY',{gateOpen:true});
  }
  if(open&&source===210)return result(kind,'KEY STORED · EXIT STILL DARK',
   dark?status:aligned?'TUNNEL ALREADY ALIGNED':targets,{gateOpen:true});
 }
 if((source===118||source===119||source===144||source===263)&&latches.length===1&&targetLit<targetTotal){
  const {index}=latches[0],eye=list.find(s=>s.controlIndex===index&&s.sensorIndex===0),open=room[index]===1;
  const dark=eye?.lit===false,kind=dark?'memory':'gate',status=dark?'KEY DARK · LATCH STILL OPEN':'KEY STORED';
  if(source===263&&flags?.length===2){
   const weight=controls.findIndex(c=>c.id==='one-weight'),rail=controls.findIndex(c=>c.id==='red-window');
   if(weight>=0&&rail>=0){
    if(!open)return result('ready',flags[1]?'BLUE LIT · RED KEY NOT STORED':'RED KEY NOT STORED',targets,{gateOpen:false});
    if(flags[0])return result(kind,'RED LIT · BLUE STILL DARK',status,{gateOpen:true});
    if(flags[1])return result(kind,room[rail]===controls[rail].answer?'BLUE LIT · RED STILL DARK':'BLUE LIT · RED WINDOW CLOSED',status,{gateOpen:true});
    if(room[rail]!==controls[rail].answer)
     return result(kind,'KEY STORED · RED WINDOW CLOSED',room[weight]===controls[weight].answer?targets:'BLUE PLATE NOT PRESSED',{gateOpen:true});
   }
  }
  if(open&&source===118)return result(kind,dark?'KEY DARK · LATCH STILL OPEN':'KEY STORED · EXIT DARK',dark?'EXIT STILL DARK':targets,{gateOpen:true});
  if(open&&source===119&&flags?.length===2){
   const cue=flags[0]?'KEY STORED · RETURN STILL DARK':flags[1]?'KEY STORED · DIRECT STILL DARK':'KEY STORED · BOTH ROUTES DARK';
   return result(kind,cue,dark?status:targets,{gateOpen:true});
  }
  if(open&&source===144&&flags?.length===3&&targetLit>0){
   const names=['FIRST','SECOND','THIRD'],missing=names.filter((_,i)=>!flags[i]);
   const cue=targetLit===2?'TWO RED ROUTES LIT · '+missing[0]+' DARK':'ONE RED ROUTE LIT · '+missing.join(' + ')+' DARK';
   return result(kind,cue,status,{gateOpen:true});
  }
 }
 if(source===253&&targetLit<targetTotal&&flags?.length===3){
  const a=controls.findIndex(c=>c.id==='feed-weight'&&c.kind==='weight'),b=controls.findIndex(c=>c.id==='exit-weight'&&c.kind==='weight');
  if(a>=0&&b>=0&&Number.isInteger(room[a])&&Number.isInteger(room[b])){
   const red=room[a]===controls[a].answer,blue=room[b]===controls[b].answer;
   if(red&&blue&&flags[0]&&flags[1]&&!flags[2])
    return result('progress','RED + BLUE LIT · GREEN STILL DARK','BOTH PLATES PRESSED');
   if(red&&!blue&&flags[0]&&!flags[1])
    return result('progress','RED LIT · BLUE DOOR CLOSED','GREEN NEEDS BOTH PLATES');
   if(blue&&!red&&flags[1]&&!flags[0])
    return result('progress','BLUE LIT · RED DOOR CLOSED','GREEN NEEDS BOTH PLATES');
   if(!red&&!blue&&!targetLit)
    return result('ready','NEITHER PLATE PRESSED','GREEN NEEDS BOTH PLATES');
  }
 }
 if((source===115||source===116||source===117)&&flags?.length===2&&targetLit===1){
  const j=controls.findIndex(c=>c.id==='weight'&&c.kind==='weight');
  if(j>=0&&Number.isInteger(room[j])){
   const pressed=room[j]===controls[j].plateStop;
   if(source===115&&flags[0])
    return result('progress',pressed?'DOOR OPEN · FAR GREEN DARK':'NEAR GREEN LIT · FAR DOOR CLOSED',targets,{gateOpen:pressed});
   if(source===116){
    if(!pressed&&flags[1])return result('progress','OTHER ROUTE LIT · LOWER DOOR CLOSED',targets,{gateOpen:false});
    if(pressed&&flags[0])return result('progress','LOWER GREEN LIT · OTHER ROUTE DARK',targets,{gateOpen:true});
   }
   if(source===117&&flags[0])
    return result('progress',pressed?'PLATE PRESSED · FAR RED DARK':'NEAR RED LIT · PLATE NOT PRESSED',targets,{gateOpen:pressed});
  }
 }
 if(source===252&&flags?.[0]===false){
  const j=controls.findIndex(c=>c.id==='opposing-lock'&&c.kind==='dual');
  if(j>=0&&list.filter(q=>q.controlIndex===j&&typeof q.lit==='boolean').length===2){
   const red=sensorLit(j,0),blue=sensorLit(j,1),open=room[j]===1,count=Number(red)+Number(blue);
   const stats={lit:count,total:2,gateOpen:open};
   if(red!==blue)return result('sensors',red?'RED EYE LIT · BLUE STILL DARK':'BLUE EYE LIT · RED STILL DARK','WHITE GATE CLOSED',stats);
   if(open)return result('gate','BOTH EYES LIT · WHITE GATE OPEN',targets,stats);
   if(!count)return result('ready','RED + BLUE EYES DARK','WHITE GATE CLOSED',stats);
  }
 }
 if((source===61||source===67||source===69)&&flags?.[0]===false&&latches.length===1){
  const {index}=latches[0],eye=list.find(q=>q.controlIndex===index&&q.sensorIndex===0);
  if(typeof eye?.lit==='boolean'){
   const open=room[index]===1;
   if(source===67&&!open&&!eye.lit)return result('ready','RED KEY STILL DARK','BLUE EXIT LOCKED',{gateOpen:false});
   if(open&&source===61){
    const j=controls.findIndex(c=>c.id==='shutters'&&c.kind==='gate');
    if(j>=0&&room[j]!==controls[j].answer&&eye.lit)
     return result('gate','GREEN KEY STORED','SHUTTERS STILL IN KEY POSITION',{gateOpen:true});
    if(!eye.lit)return result('memory','KEY DARK · LATCH STILL OPEN','GREEN EXIT STILL DARK',{gateOpen:true});
   }
   if(open&&source===69)return result(eye.lit?'gate':'memory',eye.lit?'GREEN KEY STORED':'KEY DARK · LATCH STILL OPEN',
    'AMBER EXIT STILL DARK',{gateOpen:true});
  }
 }
 if(source===262&&flags?.length===2&&targetLit<2&&room.length===2){
  if(flags[0])return result('progress','RED LIT · VIOLET STILL DARK',room[1]===controls[1].answer?'VIOLET TUNNEL ALIGNED':'VIOLET TUNNEL ACROSS LANE');
  if(flags[1])return result('progress','VIOLET LIT · RED STILL DARK',targets);
  if(room[1]===controls[1].answer)return result('progress','VIOLET TUNNEL ALIGNED · EXIT DARK',targets);
 }
 if((source===91||source===92||source===94)&&targetLit<targetTotal){
  const i=controls.findIndex(c=>c.kind==='tunnel');
  if(source===94&&flags?.length===2&&targetLit===1)
   return result('progress',flags[1]?'DIRECT LIT · RETURN DARK':'RETURN LIT · DIRECT DARK',targets);
  if(i>=0&&room[i]===controls[i].answer&&!targetLit){
   if(source===91&&receiverCue)return result('progress',receiverCue,'GREEN TUNNEL ALIGNED');
   return result('progress',source===91?'GREEN TUNNEL ALIGNED · RECEIVER DARK':
    source===92?'TUNNEL ALIGNED · FAR RECEIVER DARK':'TUNNEL ALIGNED · BOTH RECEIVERS DARK',targets);
  }
 }
 if(source===251&&targetLit<targetTotal){
  const side=controls.findIndex(c=>c.id==='side-tunnel'&&c.kind==='tunnel'),top=controls.findIndex(c=>c.id==='top-tunnel'&&c.kind==='tunnel');
  if(side>=0&&top>=0&&Number.isInteger(room[side])&&Number.isInteger(room[top])){
   const a=room[side]===controls[side].answer,b=room[top]===controls[top].answer;
   if(a!==b)return result('progress',a?'SIDE ALIGNED · TOP ACROSS LANE':'TOP ALIGNED · SIDE ACROSS LANE',targets);
   if(a&&b)return result('progress','BOTH TUNNELS ALIGNED',targetLit===0?'BOTH RECEIVERS STILL DARK':targets);
   return result('ready','BOTH TUNNELS ACROSS THEIR LANES',targets);
  }
 }
 if((source===93||source===95||source===136)&&targetLit<targetTotal){
  const i=controls.findIndex(c=>c.kind==='tunnel');
  if(source===136&&flags?.length===2&&targetLit===1)
   return result('progress',flags[0]?'DIRECT LIT · RETURN STILL DARK':'RETURN LIT · DIRECT STILL DARK',targets);
  if(i>=0&&Number.isInteger(room[i])&&targetLit===0){
   const aligned=room[i]===controls[i].answer;
   return result(aligned?'progress':'ready',aligned?(source===93?'TUNNEL ALIGNED · RECEIVER DARK':
    'TUNNEL ALIGNED · BOTH RECEIVERS DARK'):(source===136?'TUNNEL ACROSS DIRECT LANE':'TUNNEL ACROSS GREEN LANE'),targets);
  }
 }
 if(source===250&&targetLit<targetTotal){
  const a=controls.findIndex(c=>c.id==='amber-live'&&c.kind==='dual'),v=controls.findIndex(c=>c.id==='violet-live'&&c.kind==='dual');
  if(a>=0&&v>=0&&list.length===4){
   const amber=room[a]===1,violet=room[v]===1;
   if(amber!==violet){
    const j=amber?v:a,eye=amber?'BLUE':'RED',route=amber?'VIOLET':'AMBER';
    const detail=sensorLit(j,0)?eye+' EYE STILL DARK':sensorLit(j,1)?route+' GREEN EYE DARK':route+' EYES STILL DARK';
    return result('gate',amber?'AMBER OPEN · VIOLET CLOSED':'VIOLET OPEN · AMBER CLOSED',detail,{gateOpen:true});
   }
   if(amber&&violet)return result('gate','BOTH GATES OPEN',targets,{gateOpen:true});
   if(sensorLit(a,0)&&sensorLit(v,0))return result('sensors','BOTH GREEN EYES LIT','RED + BLUE EYES STILL DARK', {gateOpen:false});
   if(sensorLit(a,0)!==sensorLit(v,0))return result('sensors',sensorLit(a,0)?'VIOLET GREEN EYE DARK':'AMBER GREEN EYE DARK',
    'GREEN EYES 1/2',{gateOpen:false});
  }
 }
 if((source===187||source===192||source===222)&&flags?.[0]===false){
  const j=controls.findIndex(c=>c.kind==='dual'&&c.sensors?.length===2);
  if(j>=0&&list.filter(q=>q.controlIndex===j&&typeof q.lit==='boolean').length===2){
   const eyes=[sensorLit(j,0),sensorLit(j,1)],open=room[j]===1;
   if(eyes[0]!==eyes[1]){
    const dark=eyes[0]?1:0;
    const name=source===222?(dark===0?'RED EYE':'VIOLET EYE'):'EYE '+(dark+1);
    return result('sensors',name+' STILL DARK','GATE CLOSED · '+targets,{gateOpen:false,lit:1,total:2});
   }
   if(open&&eyes.every(Boolean)){
    if(source===192){
     const lamp=controls.findIndex(c=>c.kind==='source'&&c.id==='emitter');
     if(lamp>=0&&room[lamp]===controls[lamp].initial)
      return result('gate','BOTH EYES LIT · LAMP FEEDS GATE','GREEN EXIT STILL DARK',{gateOpen:true,lit:2,total:2});
    }
    if(source===222){
     const shade=controls.findIndex(c=>c.kind==='rail'&&c.id==='shade');
     if(shade>=0&&room[shade]===controls[shade].initial)
      return result('gate','RED + VIOLET EYES LIT','WHITE SHUTTER CLOSED',{gateOpen:true,lit:2,total:2});
     if(shade>=0&&room[shade]===controls[shade].answer)
      return result('gate','GATE OPEN · WHITE EXIT DARK','WHITE SHUTTER OPEN',{gateOpen:true,lit:2,total:2});
    }
    if(source!==222)return result('gate','GATE OPEN · GREEN EXIT DARK',targets,{gateOpen:true,lit:2,total:2});
   }
  }
 }
 if(source===249&&targetLit<targetTotal&&flags?.length===2){
  const bi=controls.findIndex(c=>c.id==='blue-panel'&&c.kind==='rail'),ri=controls.findIndex(c=>c.id==='red-panel'&&c.kind==='rail');
  if(bi>=0&&ri>=0&&[room[bi],room[ri]].every(Number.isInteger)){
   const blue=room[bi]===controls[bi].answer,red=room[ri]===controls[ri].answer;
   if(blue&&red)return result('progress',flags[0]?'BOTH WINDOWS ALIGNED · RED STILL DARK':
    flags[1]?'BOTH WINDOWS ALIGNED · BLUE STILL DARK':'BOTH WINDOWS ALIGNED',targets);
   if(blue)return result('progress',flags[0]?'BLUE LIT · RED WINDOW OFFSET':'BLUE ALIGNED · RED WINDOW OFFSET',targets);
   if(red)return result('progress',flags[1]?'RED LIT · BLUE WINDOW OFFSET':'RED ALIGNED · BLUE WINDOW OFFSET',targets);
   return result('ready','BOTH WINDOWS OFFSET',targets);
  }
 }
 if((source===19||source===21||source===22)&&flags?.[0]===false){
  const i=controls.findIndex(c=>c.id==='rail-a'&&c.kind==='rail'),j=controls.findIndex(c=>c.id==='switch-a'&&c.kind==='gate');
  if(source===22&&j>=0&&room[j]===controls[j].initial)
   return result('ready','AMBER CHANGEOVER CLOSED',targets);
  if(i>=0&&Number.isInteger(room[i])){
   const parked=room[i]===controls[i].answer;
   if(parked)return result('progress',source===19?'SCREEN PARKED · RECEIVER DARK':
    source===21?'PANEL PARKED · RED STILL DARK':'AMBER LANE CLEAR · RECEIVER DARK',targets);
   return result('ready',source===19?'SCREEN IN GREEN LANE':
    source===21?'PANEL IN RED LANE':'PANEL IN AMBER LANE',targets);
  }
 }
 const filterPaths=filterPathLabels[source];
 if(filterPaths&&targetLit<targetTotal){
  const lit=filterPaths.filter((_,i)=>flags?.[i]===true);
  if(receiverCue){
   const [message,also]=receiverCue.split('|');
   return result('color',message,lit.length?lit.join(' + ')+' LIT':also||targets);
  }
  if(source===248&&flags?.length===2&&targetLit===1)
   return result('progress',flags[0]?'FORWARD RED LIT · RETURN DARK':'RETURN RED LIT · FORWARD DARK',targets);
 }
 if(source===247&&receiverCue&&!targetLit)
  return result('color',receiverCue,'ALL FIVE BANDS NEEDED');
 if(source===245&&latches.length===1&&targetLit<targetTotal){
  const {index}=latches[0],eye=list.find(s=>s.controlIndex===index&&s.sensorIndex===0);
  if(room?.[index]===1){
   const dark=eye?.lit===false,partial=flags?.[0]?'RED LIT · VIOLET STILL DARK':flags?.[1]?'VIOLET LIT · RED STILL DARK':'BOTH RECEIVERS DARK';
   return result(dark?'memory':'gate',dark&&targetLit?partial:dark?'WHITE KEY DARK · LATCH STILL OPEN':'WHITE KEY STORED',
    dark&&targetLit?'WHITE KEY DARK · LATCH STILL OPEN':partial+' · '+targets,{gateOpen:true});
  }
  if(eye?.lit===false)return result('ready','LATCH NEEDS WHITE LIGHT',targets,{gateOpen:false});
 }
 if((source===68||source===70||source===143)&&unlocked.length===1&&targetLit<targetTotal){
  const dark=remembered.length===1,status=dark?'KEY DARK · LATCH STILL OPEN':'LATCH OPEN';
  if(source===68)return result(dark?'memory':'gate','VIOLET KEY STORED · RED STILL DARK',status,{gateOpen:true});
  if(flags?.length===2&&targetLit===1){
   const names=source===70?['RED','VIOLET']:['WHITE','VIOLET'];
   let detail=status;
   if(source===143){
    const j=controls.findIndex(c=>c.kind==='weight');
    if(j>=0&&Number.isInteger(room?.[j]))detail+=' · PLATE DOOR '+(room[j]===controls[j].plateStop?'OPEN':'CLOSED');
   }
   return result(dark?'memory':'gate',flags[0]?names[0]+' LIT · '+names[1]+' STILL DARK':names[1]+' LIT · '+names[0]+' STILL DARK',detail,{gateOpen:true});
  }
 }
 if(source===244&&latches.length===1&&flags?.length===2&&targetLit===1){
  const {index}=latches[0],eye=list.find(s=>s.controlIndex===index&&s.sensorIndex===0);
  const open=room?.[index]===1;
  if(flags[1])return result('progress','RED EXIT LIT · BLUE STILL DARK',targets,{gateOpen:open});
  if(open&&eye?.lit===true)return result('gate','BLUE LIT · RED KEY STORED',targets,{gateOpen:true});
  if(open&&eye?.lit===false)return result('memory','BLUE STILL LIT · RED DOOR REMEMBERS',targets,{gateOpen:true});
  if(!open)return result('progress','BLUE LIT · RED KEY STILL DARK',targets,{gateOpen:false});
 }
 if(source===243&&latches.length===1&&!targetLit){
  const {index,c}=latches[0],eye=list.find(s=>s.controlIndex===index&&s.sensorIndex===0);
  const mix=eye?.receiver?.mixedCore,want=c.sensor.components;
  const red=mix?.[0]>=want[0].minEnergy,green=mix?.[1]>=want[1].minEnergy;
  const open=room?.[index]===1;
  if(open&&eye?.lit)return result('gate','RED + GREEN KEY STORED','LATCH OPEN · GREEN EXIT DARK',{gateOpen:true});
  if(open&&eye?.lit===false)return result('memory',red&&!green?'KEY LOST GREEN · LATCH STILL OPEN':'KEY DARK · LATCH STILL OPEN',targets,{gateOpen:true});
  if(!open&&red!==green)return result('ready',red?'RED AT KEY · GREEN STILL NEEDED':'GREEN AT KEY · RED STILL NEEDED',targets,{gateOpen:false});
  if(!open&&red&&green&&!eye?.lit)return result('ready','RED + GREEN AT KEY · MIX NOT READY',targets,{gateOpen:false});
  if(!open)return result('ready','LATCH NEEDS RED + GREEN',targets,{gateOpen:false});
 }
 if(latchMixCues[source]&&receiverCue&&unlocked.length){
  const {index,text}=latchMixCues[source];
  if(receiverCue===text&&!flags?.[index]&&(source!==216||flags?.[0]===true)){
   const dark=remembered.length>0,key=dark?'KEY DARK · LATCH STILL OPEN':'LATCH OPEN';
   const heading=source===216?receiverCue:(source===176?'BLUE':'GREEN')+' KEY STORED · '+receiverCue;
   return result(dark?'memory':'gate',heading,source===216?key+' · RED RECEIVER LIT':key+' · '+targets,{gateOpen:true});
  }
 }
 if(source===175&&(receiverCue||unlocked.length)&&targetLit===0){
  const status=unlocked.length?(remembered.length?'KEY DARK · LATCH STILL OPEN':'RED KEY STORED'):'LATCH AWAITS RED';
  return result(remembered.length?'memory':unlocked.length?'gate':'color',receiverCue||status,
   receiverCue?status:targets,{gateOpen:unlocked.length===1});
 }
 if(source===103&&latches.length===1&&!targetLit&&list.some(s=>s?.controlIndex===1&&s.sensorIndex===0&&typeof s.lit==='boolean')){
  const stored=room[1]===1,exitAligned=room[0]===1,on=sensorLit(1,0);
  return result(stored?on?'gate':'memory':'ready',
   stored?(exitAligned?'RECEIVER ROUTE OPEN · AIM THE BEAM':'KEY STORED · RECEIVER ROUTE BLOCKED'):
    exitAligned?'RECEIVER ROUTE ALIGNED · DOOR LOCKED':'KEY ROUTE ALIGNED · KEY STILL DARK',
   stored?(on?'REDIRECT LIGHT TO THE RECEIVER':'KEY DARK · LATCH STILL OPEN'):targets,{gateOpen:stored});
 }
 if(source===225&&room[1]===1&&!remembered.length&&targetLit<2){
  return result('gate',flags?.[1]?'BLUE ARRIVES · RED STILL DARK':'RED KEY LIT · BLUE DOOR OPEN',targets,{gateOpen:true});
 }
 if(source===223&&room[0]===1){
  return result('gate','BOTH DOORS OPEN',targets,{gateOpen:true});
 }
 if(source===102&&unlocked.some(({c})=>c.id==='red-store')&&!targetLit){
  return result(remembered.length?'memory':'gate','RED KEY STORED · VIOLET STILL DARK',
   remembered.length?'RED KEY DARK · DOOR STILL OPEN':targets,{gateOpen:true});
 }
 if(source===107&&unlocked.some(({c})=>c.id==='upper-key')&&targetLit<2){
  const headline=flags?.[0]?'UPPER FLOOR LIT · LOWER FLOOR DARK':flags?.[1]?'LOWER FLOOR LIT · UPPER FLOOR DARK':'BOTH FLOORS STILL DARK';
  return result(remembered.length?'memory':'gate',headline,
   remembered.length?'KEY DARK · GATE STILL OPEN':'KEY LIT · GATE OPEN',{gateOpen:true});
 }
 if(source===108&&unlocked.length&&targetLit<2){
  const label=({c})=>c.id==='upper-store'?'UPPER':'LOWER';
  const headline=unlocked.length===2?'BOTH OBSERVATORY KEYS STORED':label(unlocked[0])+' KEY STORED';
  const detail=unlocked.length===1
   ?(label(unlocked[0])==='UPPER'?'LOWER':'UPPER')+' KEY STILL NEEDED · '+targets
   :remembered.length===2?'BOTH KEYS DARK · GATES STILL OPEN'
   :remembered.length===1?label(remembered[0])+' KEY DARK · BOTH GATES OPEN':targets;
  return result(remembered.length?'memory':'gate',headline,detail,{gateOpen:unlocked.length===2});
 }
 const duals=controls.map((c,index)=>({c,index})).filter(({c})=>c.kind==='dual'&&c.sensors?.length);
 const observed=(i,j)=>list.some(s=>s?.controlIndex===i&&s.sensorIndex===j&&typeof s.lit==='boolean');
 if((source===183||source===184||source===185)&&latches.length===1&&!targetLit){
  const index=controls.findIndex(c=>c.id==='emitter'&&c.kind==='source'),key=latches[0].index;
  if(index>=0&&observed(key,0)&&Number.isInteger(room[index])){
   const exitAimed=room[index]===1,stored=room[key]===1,on=sensorLit(key,0);
   if(!stored)return result('ready',exitAimed?'EXIT ROUTE AIMED · LATCH LOCKED':
    on?'KEY LIT · LATCH LOCKED':'KEY ROUTE AIMED · KEY STILL DARK',targets,{gateOpen:false});
   return result(on?'gate':'memory',exitAimed?'KEY STORED · EXIT STILL DARK':'KEY STORED · EXIT ROUTE NOT AIMED',
    on?'LATCH OPEN':'KEY DARK · LATCH STILL OPEN',{gateOpen:true});
  }
 }
 if(source===240&&duals.length===1&&latches.length===1){
  const live=duals[0].index,key=latches[0].index;
  if(observed(key,0)&&duals[0].c.sensors.every((_,j)=>observed(live,j))){
   const open=room[live]===1,stored=room[key]===1,lit=[0,1].filter(j=>sensorLit(live,j)).length;
   if(stored&&open)return result('gate','LIVE GATE OPEN · RED KEY STORED',targets,{gateOpen:true});
   if(stored)return result('memory','LIVE GATE CLOSED · LATCH STILL OPEN',
    sensorLit(key,0)?targets:'RED KEY DARK · '+targets,{gateOpen:true});
   if(lit===1)return result('sensors',sensorLit(live,0)?'BLUE EYE STILL DARK':'GREEN EYE STILL DARK',targets,{lit,total:2,gateOpen:false});
  }
 }
 if(source===233&&latches.length===1&&observed(latches[0].index,0)){
  const key=latches[0].index,blueMode=room?.[0]===0;
  const dark=!sensorLit(key,0);
  if(room?.[key]===1)return result(dark?'memory':'gate',
   blueMode?(dark?'RED KEY DARK · DOOR STILL OPEN':'RED KEY LIT · DOOR OPEN'):'RED KEY STORED · BLUE ROUTE BLOCKED',
   blueMode?'BLUE ROUTE OPEN · '+targets:targets,{gateOpen:true});
  return result('ready',blueMode?'BLUE ROUTE OPEN · DOOR LOCKED':'RED ROUTE OPEN · KEY STILL DARK',targets,{gateOpen:false});
 }
 if(source===231&&latches.length===2&&latches.every(({index})=>observed(index,0))){
  if(unlocked.length===2)return result(remembered.length===2?'memory':'gate',
   remembered.length===2?'BOTH KEYS DARK · LOCKS STAY OPEN':'BOTH KEYS STORED',targets,{gateOpen:true});
  if(unlocked.length===1){
   const label=unlocked[0].c.id==='north-key'?'A':'B',missing=label==='A'?'B':'A';
   return result(remembered.length?'memory':'gate','KEY '+label+' STORED · KEY '+missing+' STILL NEEDED',targets,{gateOpen:false});
  }
  return result('ready','TWO KEYS STILL NEEDED',targets,{gateOpen:false});
 }
 if(source===229&&latches.length===1&&observed(latches[0].index,0)){
  const key=latches[0].index,parked=room?.[0]===0;
  if(room?.[key]===1){
   if(!parked)return result('gate','KEY STORED · OUTPUT PATH BLOCKED',targets,{gateOpen:true});
   if(!sensorLit(key,0))return result('memory','KEY DARK · GATE STILL OPEN',targetLit?targets:'OUTPUT PATH CLEAR · '+targets,{gateOpen:true});
  }else if(parked)return result('ready','KEY PATH BLOCKED',targets,{gateOpen:false});
  else return result('ready','KEY PATH CLEAR · KEY STILL DARK',targets,{gateOpen:false});
 }
 if((source===196||source===197||source===198)&&latches.length===1&&duals.length===1){
  const key=latches[0].index,live=duals[0].index;
  if(observed(key,0)&&duals[0].c.sensors.every((_,j)=>observed(live,j))){
   const gateOpen=room?.[live]===1,stored=room?.[key]===1;
   if(stored){
    const dark=!sensorLit(key,0);
    return result(dark?'memory':'gate',(dark?'KEY DARK':'KEY STORED')+' · LIVE GATE '+(gateOpen?'OPEN':'CLOSED'),
     dark?'LATCH STILL OPEN · '+targets:targets,{gateOpen});
   }
   if(gateOpen)return result('gate','LIVE GATE OPEN · KEY STILL NEEDED',targets,{gateOpen:true});
  }
 }
 if(remembered.length){
  const text=latches.length===1?'KEY DARK · LATCH STILL OPEN':'KEYS DARK · '+remembered.length+' LATCHES REMEMBER';
  return result('memory',text,targets,{lit:unlocked.length,total:latches.length,gateOpen:true});
 }
 if(duals.length){
  const total=duals.reduce((sum,{c})=>sum+c.sensors.length,0),lit=duals.reduce((sum,{c,index})=>sum+c.sensors.filter((_,i)=>sensorLit(index,i)).length,0),open=duals.filter(({index})=>room?.[index]===1).length;
  const gateOpen=open===duals.length;
  const gate=duals.length===1?(gateOpen?'GATE OPEN':'GATE CLOSED'):'GATES OPEN '+open+'/'+duals.length;
  if(source===241&&duals.length===1&&duals[0].c.sensors.every((_,j)=>observed(duals[0].index,j))){
   const {index}=duals[0];
   if(gateOpen&&!targetLit)return result('gate','BOTH EYES LIT · AMBER ROUTE OPEN',targets,{lit,total,gateOpen});
   if(lit===1)return result('sensors',sensorLit(index,0)?'RED EYE LIT · BLUE STILL DARK':'BLUE EYE LIT · RED STILL DARK',
    gate+' · '+targets,{lit,total,gateOpen});
  }
  if(source===237&&duals.length===1&&duals[0].c.sensors.every((_,j)=>observed(duals[0].index,j))){
   const {index,c}=duals[0],green=sensorLit(index,0),red=sensorLit(index,1);
   const measured=list.find(s=>s.controlIndex===index&&s.sensorIndex===0)?.receiver;
   if(!green&&measured?.contact&&!measured.eligible&&powerHint(c.sensors[0],measured,'GREEN',true))
    return result('sensors','GREEN EYE NEEDS MORE POWER',(red?'RED EYE LIT':'RED EYE DARK')+' · '+gate,{lit,total,gateOpen});
   if(gateOpen&&!targetLit)return result('gate','BOTH EYES LIT · AMBER STILL DARK',targets,{lit,total,gateOpen});
   if(lit===1)return result('sensors',green?'RED EYE STILL DARK':'GREEN EYE STILL DARK',gate+' · '+targets,{lit,total,gateOpen});
  }
  if(source===235&&duals.length===1&&duals[0].c.sensors.every((_,j)=>observed(duals[0].index,j))){
   if(gateOpen&&!targetLit)return result('gate',room[0]===0?'BOTH EYES LIT · SHUTTER CLOSED':'BOTH EYES LIT · WHITE STILL DARK',targets,{lit,total,gateOpen});
   if(lit===1)return result('sensors',sensorLit(duals[0].index,0)?'RED EYE 2 STILL DARK':'RED EYE 1 STILL DARK',gate+' · '+targets,{lit,total,gateOpen});
  }
  if(source===206&&duals.length===1&&duals[0].c.sensors.every((_,j)=>observed(duals[0].index,j))){
   const wi=controls.findIndex(c=>c.id==='weight'),plate=controls[wi],pressed=plate&&room?.[wi]===plate.plateStop;
   if(plate)return result(gateOpen?'gate':'sensors',
    (gateOpen?'EYE DOOR OPEN':'EYE DOOR CLOSED')+' · '+(pressed?'PLATE DOOR OPEN':'PLATE DOOR CLOSED'),
    'EYES LIT '+lit+'/'+total+' · '+targets,{lit,total,gateOpen:gateOpen&&pressed});
  }
  if(source===228&&duals.length===2&&duals.every(({c,index})=>c.sensors.every((_,j)=>observed(index,j)))){
   const first=room?.[duals[0].index]===1,second=room?.[duals[1].index]===1;
   const relayNote=gateOpen?(targetLit?'BOTH GATES OPEN':'BOTH GATES OPEN · WHITE STILL DARK'):
    first?'GATE 1 OPEN · GATE 2 CLOSED':'BOTH GATES CLOSED';
   if(!second||first)return result(open?'gate':'sensors',relayNote,'EYES LIT '+lit+'/'+total+' · '+targets,{lit,total,gateOpen});
  }
  if(source===226&&duals.length===1){
   const i=duals[0].index;
   const red=list.find(s=>s.controlIndex===i&&s.sensorIndex===0)?.receiver;
   if(sensorLit(i,1)&&!sensorLit(i,0)&&red?.contact&&red.energy>2&&(red.bands?.[2]??0)>.25*red.energy){
    return result('sensors','VIOLET LIT · GREEN IN THE RED KEY',gate+' · '+targets,{lit,total,gateOpen});
   }
   if(gateOpen&&!targetLit)return result('gate','BOTH EYES LIT · WHITE STILL DARK',targets,{lit,total,gateOpen});
  }
  // These boards display the same eye numbers, even if a player finds
  // a route that lights the opposite eye first. Never infer it from 1/2.
  if(source===266&&duals.length===1&&total===2){
   const {index}=duals[0],blue=sensorLit(index,0),amber=sensorLit(index,1);
   const q=list.find(s=>s.controlIndex===index&&s.sensorIndex===0)?.receiver,lim=q?.thresholds;
   if(!blue&&q?.contact&&lim&&q.focus>=.75&&q.purity>=lim.purity&&
     q.coreEnergy>=.3*lim.minEnergy&&q.coreEnergy<lim.minEnergy&&(q.guided?.[3]??0)>=.8*q.energy)
    return result('sensors','BLUE EYE · POWER LOW',amber?'AMBER EYE LIT · GATE CLOSED':'AMBER EYE DARK · GATE CLOSED',{lit,total,gateOpen});
   if(blue!==amber)return result('sensors',blue?'AMBER EYE STILL DARK':'BLUE EYE STILL DARK',gate+' · '+targets,{lit,total,gateOpen});
   if(gateOpen&&targetLit===0)
    return result('gate','GATE OPEN · GREEN EXIT DARK','EYES LIT 2/2 · '+targets,{lit,total,gateOpen});
  }
  if((source===190||source===264)&&duals.length===1&&total===2){
   const {index}=duals[0],names=source===264?['BLUE','GREEN']:['EYE 1','EYE 2'];
   if(lit===1){
    const missing=names[sensorLit(index,0)?1:0]+(source===264?' EYE':'');
    return result('sensors',missing+' STILL DARK',gate+' · '+targets,{lit,total,gateOpen});
   }
   if(gateOpen&&targetLit===0)
    return result('gate',source===264?'GATE OPEN · RED EXIT DARK':'GATE OPEN · EXIT STILL DARK','EYES LIT 2/2 · '+targets,{lit,total,gateOpen});
  }
  if((source===188||source===191||source===199)&&duals.length===1&&total===2){
   const {index}=duals[0];
   if(lit===1){
    const missing=sensorLit(index,0)?2:1;
    return result('sensors','EYE '+missing+' STILL DARK',gate+' · '+targets,{lit,total,gateOpen});
   }
   if(gateOpen&&targetLit===0){
    return result('gate','GATE OPEN · RECEIVER STILL DARK','EYES LIT 2/2 · '+targets,{lit,total,gateOpen});
   }
  }
  return result(gateOpen?'gate':'sensors','EYES LIT '+lit+'/'+total,gate+' · '+targets,{lit,total,gateOpen});
 }
 if(latches.length){
  const text=unlocked.length?'LATCHES OPEN '+unlocked.length+'/'+latches.length:'LATCH AWAITS LIGHT';
  return result(unlocked.length?'gate':'ready',text,targets,{lit:unlocked.length,total:latches.length,gateOpen:unlocked.length===latches.length});
 }
 if(source===36&&flags?.length===3&&targetLit>0&&targetLit<3){
  const names=['RED','GREEN','VIOLET'];
  return result('color',names.filter((_,j)=>flags[j]).join(' + ')+' LIT',
   names.filter((_,j)=>!flags[j]).join(' + ')+' STILL DARK · '+targets);
 }
 if(source===246&&flags?.length===2&&targetLit===1&&controls[0]?.id==='mix-passage'){
  if(flags[1])return result('progress','FAR MIX LIT · NEAR STILL DARK',targets);
  return result('progress',room?.[0]===1?'MIX PASSAGE OPEN · FAR STILL DARK':'NEAR MIX LIT · FAR STILL DARK',targets);
 }
 if(sharedRecipeColor[source]&&receiverCue&&targetLit<targetTotal){
  const [headline,other]=receiverCue.split('|');
  const lit=flags?.[0]?'FIRST MIX LIT':flags?.[1]?'SECOND MIX LIT':'';
  return result('color',headline,other||lit||targets);
 }
 if(source===238&&room?.length===1&&!targetLit&&controls[0]?.id==='slot-shutter')
  return result('ready',room[0]===1?'RETURN SLOT OPEN · RECEIVER DARK':'RETURN SLOT BLOCKED',targets);
 if((source===82||source===85||source===86)&&flags?.length===2&&targetLit===1){
  const leftLit=flags[source===82?1:0];
  return result('progress',leftLit?'LEFT ROUTE LIT · RIGHT STILL DARK':'RIGHT ROUTE LIT · LEFT STILL DARK',targets);
 }
 if((source===123||source===83)&&flags?.length===2&&targetLit===1){
  const color=source===123?'RED':'GREEN';
  return result('progress',flags[0]?'LEFT '+color+' LIT · RIGHT STILL DARK':'RIGHT '+color+' LIT · LEFT STILL DARK',targets);
 }
 if((source===73||source===98)&&flags?.length===2&&targetLit===1){
  const [first,second]=source===73?['UPPER RECEIVER','LOWER RECEIVER']:['NEAR RECEIVER','TUNNEL ROUTE'];
  return result('progress',flags[0]?first+' LIT · '+second+' DARK':second+' LIT · '+first+' DARK',targets);
 }
 if(source===81&&flags?.length===3&&targetLit===2){
  const names=['LEFT','MIDDLE','RIGHT'],dark=flags.findIndex(x=>x!==true);
  return result('progress',names[dark]+' RECEIVER STILL DARK','TWO ROUTES LIT · '+targets);
 }
 if(source===84&&flags?.length===3&&targetLit>0&&targetLit<3){
  const outer=Number(flags[0]===true)+Number(flags[2]===true);
  const note=flags[1]?(outer===0?'CENTER LIT · BOTH OUTERS DARK':'CENTER LIT · ONE OUTER DARK'):
   outer===2?'BOTH OUTERS LIT · CENTER DARK':'ONE OUTER LIT · CENTER DARK';
  return result('progress',note,targets);
 }
 if((source===88||source===97)&&flags?.length===2&&targetLit===1){
  const [first,second]=source===88?['NEAR RECEIVER','FAR RECEIVER']:['OUTER ROUTE','RETURN ROUTE'];
  return result('progress',flags[0]?first+' LIT · '+second+' DARK':second+' LIT · '+first+' DARK',targets);
 }
 // Name only channels that are confirmed live; an old glow or a generic
 // count cannot prove which route the player has preserved.
 if(flags?.length===3&&targetLit>0&&targetLit<3){
  if(source===128&&flags[1]&&flags[2]&&!flags[0]){
   return result('progress','SIDE PATHS LIT · CENTER STILL DARK','FOCUS THROUGH THE SLOT');
  }
  if((source===129||source===224)&&flags[1]&&flags[2]&&!flags[0]){
   return result('progress','LOWER PATHS LIT · FAR RECEIVER DARK',
    source===224?'FIND A LINE THROUGH BOTH SLOTS':targets);
  }
  if(source===151){
   const names=['RED','GREEN','BLUE'],lit=names.filter((_,i)=>flags[i]),dark=names.filter((_,i)=>!flags[i]);
   return result('color',lit.join(' + ')+' LIT',dark.join(' + ')+' STILL MISSING · '+targets);
  }
 }
 if(source===147&&targetLit===0&&receiverCue)return result('color',receiverCue,targets);
 if(source===149&&flags?.length===2&&targetLit<2){
  const other=flags[0]?'GREEN LIT':flags[1]?'BLUE LIT':targets;
  if(receiverCue)return result('color',receiverCue,other);
  if(flags[0])return result('color','GREEN LIT · BLUE STILL DARK',targets);
  if(flags[1])return result('color','BLUE LIT · GREEN STILL DARK',targets);
 }
 if(source===234&&room?.length===1&&targetLit===0)
  return result('ready',room[0]===1?'WINDOW CENTERED · FAR RECEIVER DARK':'WINDOW OFFSET · FAR RECEIVER DARK',targets);
 if((source===18||source===14)&&room?.length===1&&!targetLit&&controls[0]?.kind==='gate'){
  const color=source===18?'VIOLET':'AMBER',open=room[0]===controls[0].answer;
  return result(open?'gate':'ready',color+(open?' PASSAGE OPEN · RECEIVER DARK':' PASSAGE BLOCKED'),
   open?'GUIDE THE BEAM TO THE RECEIVER':'CHECK THE OTHER SHUTTER POSITION',{gateOpen:open});
 }
 if(source===236&&flags?.length===2&&targetLit===1)
  return result('progress',flags[0]?'STRAIGHT PATH LIT · RETURN DARK':'RETURN LIT · STRAIGHT PATH DARK',targets);
 if(source===99&&flags?.length===2&&targetLit===1)
  return result('progress',flags[0]?'UPPER RECEIVER LIT · LOWER DARK':'LOWER RECEIVER LIT · UPPER DARK',targets);
 if(source===54&&flags?.length===2&&targetLit===1)
  return result('progress',flags[0]?'UPPER HALL LIT · LOWER HALL DARK':'LOWER HALL LIT · UPPER HALL DARK',targets);
 if(source===127&&flags?.length===3&&targetLit>0&&targetLit<3){
  const plate=controls.findIndex(c=>c.id==='weight'),open=plate>=0&&room?.[plate]===controls[plate].plateStop;
  const absent=['FAR','LOWER LEFT','LOWER RIGHT'].filter((_,i)=>!flags[i]);
  return result('progress',absent.join(' + ')+' STILL DARK',(open?'PLATE DOOR OPEN':'PLATE DOOR CLOSED')+' · '+targets,{gateOpen:open});
 }
 if(source===96&&flags?.length===3&&flags[0]&&flags[2]&&!flags[1])
  return result('progress','SIDE PATHS LIT · CENTER STILL DARK','CHECK THE CENTER TUNNEL · '+targets);
 if(source===34&&flags?.length===2&&targetLit===1)
  return result('color',flags[1]?'RED LIT · VIOLET STILL DARK':'VIOLET LIT · RED STILL DARK',targets);
 if(source===132&&flags?.length===3&&targetLit===2&&!flags[0])
  return result('color','RED + GREEN LIT · WHITE STILL DARK',targets);
 if(source===232&&flags?.length===3&&targetLit>0&&targetLit<3){
  const names=['RED','GREEN','BLUE'],lit=names.filter((_,i)=>flags[i]),dark=names.filter((_,i)=>!flags[i]);
  return result('color',lit.join(' + ')+' LIT',dark.join(' + ')+' STILL DARK · '+targets);
 }
 if(source===25&&receiverCue)return result('color',receiverCue,'RED STILL MISSING · '+targets);
 if(source===204&&flags?.length===2&&targetLit===1)
  return result('progress',flags[0]?'BACKUP LIT · FAR RECEIVER DARK':'FAR RECEIVER LIT · BACKUP DARK',targets);
 if(source===205&&flags?.length===2&&targetLit===1&&!receiverCue)
  return result('color',flags[1]?'BRIDGE MIX LIT · FAR GREEN DARK':'FAR GREEN LIT · BRIDGE MIX DARK',targets);
 if((source===193||source===194)&&flags?.length===2&&targetLit===1&&!receiverCue){
  return result('color',flags[0]?'RED LIT · GREEN STILL DARK':'GREEN LIT · RED STILL DARK',targets);
 }
 if(source===180&&receiverCue&&targetLit<targetTotal)
  return result('color',receiverCue,flags?.[0]?'FIRST MIX LIT · '+targets:targets);
 if(source===239&&receiverCue&&targetLit<targetTotal)
  return result('color',receiverCue,flags?.[0]?'BLUE ROUTE LIT · '+targets:targets);
 if(receiverCue&&targetLit<targetTotal){
  if(source===49||source===242&&receiverCue==='CLEAN RED · MORE POWER NEEDED')return result('power',receiverCue,targets);
  if(source===230&&receiverCue==='GREEN ARRIVES · MORE POWER NEEDED')return result('power',receiverCue,'BRING BOTH BRANCHES TOGETHER');
  if(powerColors[source]&&receiverCue===powerColors[source]+' SIGNAL TOO WEAK'){
   const detail=source===135&&flags?.[1]?'SECOND RECEIVER LIT · '+targets:source===202&&flags?.[1]?'GREEN RECEIVER LIT · '+targets:targets;
   return result('power',receiverCue,detail);
  }
  return result('color',receiverCue,targets);
 }
 if(!targetTotal)return result('ready','CONNECT THE LIGHT');
 return result(targetLit?'progress':'ready',targets,targetLit<targetTotal?(targetTotal-targetLit)+' STILL TO LIGHT':'LIGHT REACHES EVERY RECEIVER');
}
const api=freeze({presets,presetList,getPreset,forLevel,textForState,mixHint,createMixCue});
root.LightShotProfiles=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
