/* LIGHT / 2D geometric optics. Coordinates are in board units; vacuum wavelengths in nm (Cauchy converts to micrometres). */
(function(root){'use strict';
const W=960,H=700, B={x:35,y:80,w:890,h:540}, EPS=.025, TAU=Math.PI*2;
const colors=[{name:'RED',nm:650,hex:'#ff465e'},{name:'AMBER',nm:590,hex:'#ffb64a'},{name:'GREEN',nm:530,hex:'#55ef9d'},{name:'BLUE',nm:470,hex:'#50a9ff'},{name:'VIOLET',nm:410,hex:'#bc77ff'}];
const V=(x,y)=>({x,y}), add=(a,b)=>V(a.x+b.x,a.y+b.y), sub=(a,b)=>V(a.x-b.x,a.y-b.y), mul=(a,s)=>V(a.x*s,a.y*s), dot=(a,b)=>a.x*b.x+a.y*b.y, cross=(a,b)=>a.x*b.y-a.y*b.x, len=a=>Math.hypot(a.x,a.y), unit=a=>mul(a,1/(len(a)||1)), rot=(a,t)=>V(a.x*Math.cos(t)-a.y*Math.sin(t),a.x*Math.sin(t)+a.y*Math.cos(t));
const dist=(a,b)=>len(sub(a,b)), clamp=(n,a,b)=>Math.max(a,Math.min(b,n)), angleDiff=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
const TYPES={prism:'Dispersive prism',mirror:'Plane mirror',convexLens:'Convex lens',concaveLens:'Concave lens',concaveMirror:'Concave mirror',convexMirror:'Convex mirror'};
// Calibrated idealized high-dispersion glass, not a measured glass catalog.
const C0=299792458,HPLANCK=6.62607015e-34,EV=1.602176634e-19;
function spectralPhysics(nm,n=1){if(!Number.isFinite(nm)||nm<=0||!Number.isFinite(n)||n<=0)throw RangeError('Positive wavelength and index required');const frequency=C0/(nm*1e-9);return {vacuumNm:nm,mediumNm:nm/n,frequencyHz:frequency,phaseSpeed:C0/n,energyEV:HPLANCK*frequency/EV};}
function wavelengthColor(nm){
 // Wyman, Sloan & Shirley (2013), JCGT 2(2), Eq. 4: approximate CIE 1931 XYZ.
 const G=(m,l,r)=>Math.exp(-.5*((nm-m)*(nm<m?l:r))**2);
 const x=.362*G(442,.0624,.0374)+1.056*G(599.8,.0264,.0323)-.065*G(501.1,.049,.0382);
 const y=.821*G(568.8,.0213,.0247)+.286*G(530.9,.0613,.0322);
 const z=1.217*G(437,.0845,.0278)+.681*G(459,.0385,.0725);
 const rgb=[3.2406*x-1.5372*y-.4986*z,-.9689*x+1.8758*y+.0415*z,.0557*x-.204*y+1.057*z].map(v=>Math.max(0,v));
 const peak=Math.max(...rgb,1e-12), gamma=v=>v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055;
 return {hex:'#'+rgb.map(v=>Math.round(255*gamma(v/peak)).toString(16).padStart(2,'0')).join(''),visibility:Math.min(1,Math.sqrt(peak))};
}
const spectrum=Array.from({length:81},(_,i)=>{const nm=380+5*i;return {nm,...wavelengthColor(nm),...spectralPhysics(nm)};});
function fresnel(d,n,n1,n2){const ci=Math.min(1,Math.abs(dot(d,n))),st2=(n1/n2)**2*(1-ci*ci);if(st2>=1)return 1;const ct=Math.sqrt(1-st2),rs=(n1*ci-n2*ct)/(n1*ci+n2*ct),rp=(n2*ci-n1*ct)/(n2*ci+n1*ct);return (rs*rs+rp*rp)/2;}
const glass=(type,nm)=>{const l=nm/1000;return type==='prism'?1.66+.022/(l*l):1.504+.0042/(l*l)};
function reflect(d,n){return unit(sub(d,mul(n,2*dot(d,n))))}
function refract(d,n,n1,n2){if(dot(d,n)>0)n=mul(n,-1);const c=-dot(d,n),eta=n1/n2,k=1-eta*eta*(1-c*c);return k<0?null:unit(add(mul(d,eta),mul(n,eta*c-Math.sqrt(k))))}
function localShape(type){
 if(type==='prism')return [V(-49,-42),V(49,-42),V(0,76)];
 if(type==='mirror')return [V(0,-70),V(0,70)];
 if(type.endsWith('Mirror')){let p=[];for(let i=0;i<=48;i++){let y=-70+i*140/48,sag=160-Math.sqrt(160*160-y*y);p.push(V((type==='concaveMirror'?1:-1)*sag,y))}return p;}
 let p=[],q=[];for(let i=0;i<=64;i++){let y=-62+i*124/64,sag=Math.sqrt(108*108-y*y)-Math.sqrt(108*108-62*62),x=type==='convexLens'?6+sag:25-sag;p.push(V(-x,y));q.unshift(V(x,y));}return p.concat(q);
}
const shapes=Object.fromEntries(Object.keys(TYPES).map(t=>[t,localShape(t)]));
const isMirror=t=>t==='mirror'||t.endsWith('Mirror');
function geom(p){return shapes[p.type].map(q=>add(rot(q,p.a),p));}
function hitSeg(o,d,a,b){let e=sub(b,a),den=cross(d,e);if(Math.abs(den)<1e-10)return null;let r=sub(a,o),t=cross(r,e)/den,u=cross(r,d)/den;if(t<EPS||u< -1e-8||u>1+1e-8)return null;return {t,p:add(o,mul(d,t)),n:unit(V(e.y,-e.x))};}
const bounds=[V(B.x,B.y),V(B.x+B.w,B.y),V(B.x+B.w,B.y+B.h),V(B.x,B.y+B.h)];
function inside(p,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a.y>p.y)!==(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)c=!c;}return c;}
// Opaque wall rectangles absorb light. A tool must not overlap a wall.
function wallPoly(w){return [V(w.x,w.y),V(w.x+w.w,w.y),V(w.x+w.w,w.y+w.h),V(w.x,w.y+w.h)];}
function inWall(p,w,pad=0){return p.x>=w.x-pad&&p.x<=w.x+w.w+pad&&p.y>=w.y-pad&&p.y<=w.y+w.h+pad;}
function toolFits(p,walls=[]){const poly=geom(p),n=poly.length-(isMirror(p.type)?1:0);for(const w of walls){const expanded={x:w.x-4,y:w.y-4,w:w.w+8,h:w.h+8},corners=wallPoly(expanded);if(poly.some(q=>inWall(q,expanded))||(!isMirror(p.type)&&corners.some(q=>inside(q,poly))))return false;for(let i=0;i<n;i++){const a=poly[i],b=poly[(i+1)%poly.length],delta=sub(b,a),length=len(delta);if(length<EPS)continue;for(let j=0;j<4;j++){const h=hitSeg(a,unit(delta),corners[j],corners[(j+1)%4]);if(h&&h.t<=length+EPS)return false;}}}return true;}
function trace(source,objects,nm,offset=0,walls=[]){let d=V(Math.cos(source.a),Math.sin(source.a)),o=add(source,mul(V(-d.y,d.x),offset)),out=[],path=[],power=1,dispersed=false;const geoms=objects.filter(p=>p.placed).map(p=>({p,poly:geom(p)}));const barriers=walls.map(w=>({w,poly:wallPoly(w)}));let blockedBy=null;let medium=geoms.find(g=>!isMirror(g.p.type)&&inside(o,g.poly))?.p.id||null;
 for(let bounce=0;bounce<32&&power>.12;bounce++){
  let best=null;for(let i=0;i<4;i++){let h=hitSeg(o,d,bounds[i],bounds[(i+1)%4]);if(h&&(!best||h.t<best.t))best={...h,obj:null}}
  for(const {w,poly} of barriers){if(inWall(o,w)){blockedBy=w.id;return {segments:out,path,d,power,blockedBy};}for(let i=0;i<4;i++){let h=hitSeg(o,d,poly[i],poly[(i+1)%4]);if(h&&(!best||h.t<best.t))best={...h,obj:null,wall:w};}}
  for(const g of geoms){let N=g.poly.length-(isMirror(g.p.type)?1:0);for(let i=0;i<N;i++){let h=hitSeg(o,d,g.poly[i],g.poly[(i+1)%g.poly.length]);if(h&&(!best||h.t<best.t))best={...h,obj:g.p}}}
  if(!best)break;out.push({a:o,b:best.p,power,medium,dispersed,nm,mediumNm:spectralPhysics(nm,medium?glass(geoms.find(g=>g.p.id===medium).p.type,nm):1).mediumNm,changed:path.includes('prism')});if(!best.obj){if(best.wall)blockedBy=best.wall.id;break;}const p=best.obj;path.push(p.type);
  if(isMirror(p.type)){d=reflect(d,best.n);power*=.96;}
  else{let exiting=medium===p.id,n1=exiting?glass(p.type,nm):1,n2=exiting?1:glass(p.type,nm),r=refract(d,best.n,n1,n2);if(!r){d=reflect(d,best.n);}else{power*=1-fresnel(d,best.n,n1,n2);d=r;medium=exiting?null:p.id;dispersed=true;}}
  o=add(best.p,mul(d,EPS*2));
 }return {segments:out,path,d,power,blockedBy};
}
function segmentDistance(p,a,b){let d=sub(b,a),t=clamp(dot(sub(p,a),d)/(dot(d,d)||1),0,1);return dist(p,add(a,mul(d,t)));}
function score(source,objects,targets,walls=[]){let rays=colors.map(c=>trace(source,objects,c.nm,0,walls));let errors=targets.map((t,i)=>Math.min(1e4,...rays[i].segments.filter(s=>s.changed).map(s=>segmentDistance(t,s.a,s.b))));return {rays,errors,hits:errors.map((e,i)=>e<=targets[i].r),count:errors.filter((e,i)=>e<=targets[i].r).length,cost:errors.reduce((s,e)=>s+Math.min(1000,e),0)};}
const P=(id,type,x,y,a=0)=>({id,type,x,y,a,placed:true});
// Build calibrated target positions from a real optical path, never from scripted beam colors.
function targetSet(source,objects){let rays=colors.map(c=>trace(source,objects,c.nm));if(rays.some(r=>!r.segments.length||objects.some(p=>!r.path.includes(p.type))))return null;
 let targets=rays.map((r,i)=>{let s=r.segments.at(-1),d=unit(sub(s.b,s.a));return {...add(s.b,mul(d,-24)),r:7.5,i};});
 if(targets.some(t=>t.x<B.x+10||t.x>B.x+B.w-10||t.y<B.y+10||t.y>B.y+B.h-10))return null;
 let spacing=Math.min(...targets.flatMap((a,i)=>targets.slice(i+1).map(b=>dist(a,b))));if(spacing<13)return null;
 return {targets,spacing};}
const api={W,H,B,EPS,TAU,colors,spectrum,spectralPhysics,wavelengthColor,fresnel,V,add,sub,mul,dot,cross,len,unit,rot,dist,clamp,angleDiff,TYPES,glass,reflect,refract,geom,isMirror,trace,score,segmentDistance,targetSet,P,toolFits,inWall};if(typeof module!=='undefined')module.exports=api;root.LightOptics=api;
})(globalThis);
