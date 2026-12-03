/* LIGHT / 2D geometric optics. Coordinates are in board units; vacuum wavelengths in nm (Cauchy converts to micrometres). */
(function(root){'use strict';
const W=960,H=700, B={x:35,y:80,w:890,h:540}, EPS=.025, TAU=Math.PI*2;
const colors=[{name:'RED',nm:650,hex:'#ff465e'},{name:'AMBER',nm:590,hex:'#ffb64a'},{name:'GREEN',nm:530,hex:'#55ef9d'},{name:'BLUE',nm:470,hex:'#50a9ff'},{name:'VIOLET',nm:410,hex:'#bc77ff'}];
const V=(x,y)=>({x,y}), add=(a,b)=>V(a.x+b.x,a.y+b.y), sub=(a,b)=>V(a.x-b.x,a.y-b.y), mul=(a,s)=>V(a.x*s,a.y*s), dot=(a,b)=>a.x*b.x+a.y*b.y, cross=(a,b)=>a.x*b.y-a.y*b.x, len=a=>Math.hypot(a.x,a.y), unit=a=>mul(a,1/(len(a)||1)), rot=(a,t)=>V(a.x*Math.cos(t)-a.y*Math.sin(t),a.x*Math.sin(t)+a.y*Math.cos(t));
const dist=(a,b)=>len(sub(a,b)), clamp=(n,a,b)=>Math.max(a,Math.min(b,n)), angleDiff=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
const TYPES={prism:'Dispersive prism',mirror:'Plane mirror',convexLens:'Convex lens',concaveLens:'Concave lens',concaveMirror:'Concave mirror',convexMirror:'Convex mirror',beamSplitter:'Beam splitter',redDichroic:'Red dichroic',greenDichroic:'Green dichroic',blueDichroic:'Blue dichroic'};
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
 return {hex:'#'+rgb.map(v=>Math.round(255*gamma(v/peak)).toString(16).padStart(2,'0')).join(''),visibility:Math.min(1,Math.sqrt(peak)),xyz:[x,y,z]};
}
const spectrum=Array.from({length:401},(_,i)=>{const nm=380+i;return {nm,...wavelengthColor(nm),...spectralPhysics(nm)};});
function fresnel(d,n,n1,n2){const ci=Math.min(1,Math.abs(dot(d,n))),st2=(n1/n2)**2*(1-ci*ci);if(st2>=1)return 1;const ct=Math.sqrt(1-st2),rs=(n1*ci-n2*ct)/(n1*ci+n2*ct),rp=(n2*ci-n1*ct)/(n2*ci+n1*ct);return (rs*rs+rp*rp)/2;}
const glass=(type,nm)=>{const l=nm/1000;return type==='prism'?1.66+.022/(l*l):1.504+.0042/(l*l)};
function reflect(d,n){return unit(sub(d,mul(n,2*dot(d,n))))}
function refract(d,n,n1,n2){if(dot(d,n)>0)n=mul(n,-1);const c=-dot(d,n),eta=n1/n2,k=1-eta*eta*(1-c*c);return k<0?null:unit(add(mul(d,eta),mul(n,eta*c-Math.sqrt(k))))}
// Ideal hard-edged coatings. Selection routes an existing wavelength; no color
// conversion, extra energy or angular change on the transmitted path.
const coatings=Object.freeze({redDichroic:[632,780],greenDichroic:[501,559],blueDichroic:[446,499]});
const isDichroic=t=>Object.hasOwn(coatings,t);
function localShape(type){
 if(type==='prism')return [V(-49,-42),V(49,-42),V(0,76)];
 if(type==='mirror'||type==='beamSplitter'||isDichroic(type))return [V(0,-70),V(0,70)];
 if(type.endsWith('Mirror')){let p=[];for(let i=0;i<=48;i++){let y=-70+i*140/48,sag=160-Math.sqrt(160*160-y*y);p.push(V((type==='concaveMirror'?1:-1)*sag,y))}return p;}
 let p=[],q=[];for(let i=0;i<=64;i++){let y=-62+i*124/64,sag=Math.sqrt(108*108-y*y)-Math.sqrt(108*108-62*62),x=type==='convexLens'?6+sag:25-sag;p.push(V(-x,y));q.unshift(V(x,y));}return p.concat(q);
}
const shapes=Object.fromEntries(Object.keys(TYPES).map(t=>[t,localShape(t)]));
const isMirror=t=>t==='mirror'||t==='beamSplitter'||isDichroic(t)||t.endsWith('Mirror');
function geom(p){const planar=p.type==='mirror'||p.type==='beamSplitter'||isDichroic(p.type),shape=planar&&Number.isFinite(p.halfLength)?[V(0,-p.halfLength),V(0,p.halfLength)]:shapes[p.type];return shape.map(q=>add(rot(q,p.a),p));}
function hitSeg(o,d,a,b){let e=sub(b,a),den=cross(d,e);if(Math.abs(den)<1e-10)return null;let r=sub(a,o),t=cross(r,e)/den,u=cross(r,d)/den;if(t<EPS||u< -1e-8||u>1+1e-8)return null;return {t,p:add(o,mul(d,t)),n:unit(V(e.y,-e.x))};}
const bounds=[V(B.x,B.y),V(B.x+B.w,B.y),V(B.x+B.w,B.y+B.h),V(B.x,B.y+B.h)];
function inside(p,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a.y>p.y)!==(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)c=!c;}return c;}
// Every obstacle uses the same geometry for light, placement and rendering.
// Circles have analytic ray intersections; their polygon is only a drawing outline.
function wallPoly(w){
 if(w.shape==='polygon')return w.points;
 if(w.shape==='circle')return Array.from({length:64},(_,i)=>V(w.x+w.r*Math.cos(i*TAU/64),w.y+w.r*Math.sin(i*TAU/64)));
 return [V(w.x,w.y),V(w.x+w.w,w.y),V(w.x+w.w,w.y+w.h),V(w.x,w.y+w.h)];
}
function wallBounds(w){if(w.shape==='circle')return {x:w.x-w.r,y:w.y-w.r,w:2*w.r,h:2*w.r};if(w.shape!=='polygon')return {x:w.x,y:w.y,w:w.w,h:w.h};const xs=w.points.map(p=>p.x),ys=w.points.map(p=>p.y),x=Math.min(...xs),y=Math.min(...ys);return {x,y,w:Math.max(...xs)-x,h:Math.max(...ys)-y};}
function inWall(p,w,pad=0){
 if(w.shape==='circle')return dist(p,w)<=w.r+pad;
 if(w.shape==='polygon'){const poly=w.points;return inside(p,poly)||poly.some((a,i)=>segmentDistance(p,a,poly[(i+1)%poly.length])<=Math.max(1e-8,pad));}
 return p.x>=w.x-pad&&p.x<=w.x+w.w+pad&&p.y>=w.y-pad&&p.y<=w.y+w.h+pad;
}
function segmentsCross(a,b,c,d){const ab=sub(b,a),cd=sub(d,c),den=cross(ab,cd);if(Math.abs(den)<1e-10)return false;const ac=sub(c,a),t=cross(ac,cd)/den,u=cross(ac,ab)/den;return t>=0&&t<=1&&u>=0&&u<=1;}
function toolFits(p,walls=[]){const poly=geom(p),mirror=isMirror(p.type),n=poly.length-(mirror?1:0);for(const w of walls){
 if(w.shape==='circle'){
  if(poly.some(q=>inWall(q,w,4))||(!mirror&&inside(w,poly)))return false;
  for(let i=0;i<n;i++)if(segmentDistance(w,poly[i],poly[(i+1)%poly.length])<=w.r+4)return false;
  continue;
 }
 // Keep the original rectangular placement margin, including square corners.
 const expanded=w.shape==='polygon'?w:{x:w.x-4,y:w.y-4,w:w.w+8,h:w.h+8},corners=wallPoly(expanded),pad=w.shape==='polygon'?4:0;
 if(poly.some(q=>inWall(q,expanded,pad))||(!mirror&&corners.some(q=>inside(q,poly))))return false;
 for(let i=0;i<n;i++){const a=poly[i],b=poly[(i+1)%poly.length];for(let j=0;j<corners.length;j++){const c=corners[j],d=corners[(j+1)%corners.length];if(segmentsCross(a,b,c,d))return false;if(pad&&Math.min(segmentDistance(a,c,d),segmentDistance(b,c,d),segmentDistance(c,a,b),segmentDistance(d,a,b))<=pad)return false;}}
 }return true;}
// Share immutable geometry across the full wavelength/beam bundle.
function prepareScene(objects,walls=[]){
 const geoms=objects.filter(p=>p.placed).map(p=>({p,poly:geom(p)})),edges=[],curves=[],circles=walls.filter(w=>w.shape==='circle');
 function append(poly,n,obj=null,wall=null,label=null){for(let i=0;i<n;i++){const a=poly[i],b=poly[(i+1)%poly.length],dx=b.x-a.x,dy=b.y-a.y,norm=unit(V(dy,-dx)),surface=label?label+':'+i:obj?'optic:'+obj.id+':'+i:wall?'wall:'+wall.id+':'+i:'boundary:'+i;edges.push({x:a.x,y:a.y,dx,dy,n:norm,obj,wall,surface});}}
 function arc(p,cx,r,half,height,label){const center=add(p,rot(V(cx,0),p.a));curves.push({p,cx,r,half,height,center,cos:Math.cos(p.a),sin:Math.sin(p.a),surface:'optic:'+p.id+':'+label});}
 append(bounds,4);for(const w of walls)if(w.shape!=='circle'){const poly=wallPoly(w);append(poly,poly.length,null,w);}
 for(const {p,poly} of geoms){
  if(p.type==='concaveMirror'||p.type==='convexMirror'){
   const sign=p.type==='concaveMirror'?1:-1;arc(p,sign*160,160,-sign,70,'arc');
  }else if(p.type==='convexLens'||p.type==='concaveLens'){
   const convex=p.type==='convexLens',base=Math.sqrt(108*108-62*62);
   for(const side of [-1,1])arc(p,side*(convex?6-base:25+base),108,convex?side:-side,62,'side'+side);
   append([poly[64],poly[65]],1,p,null,'optic:'+p.id+':bottom');
   append([poly.at(-1),poly[0]],1,p,null,'optic:'+p.id+':top');
  }else append(poly,poly.length-(isMirror(p.type)?1:0),p);
 }
 const regions=walls.map(wall=>({wall,bounds:wallBounds(wall)}));
 return {geoms,edges,walls,regions,circles,curves,splitters:geoms.some(g=>g.p.type==='beamSplitter'),filters:geoms.some(g=>isDichroic(g.p.type))||walls.some(w=>w.spectralFilter)};
}
function trace(source,objects,nm,offset=0,walls=[],scene=prepareScene(objects,walls)){
 return traceLeg(source,nm,offset,scene);
}
// A tree node holds only its own segments, never a copy of the common feed.
// Children start at the same interface with independent direction and energy.
function traceLeg(source,nm,offset,scene,seed){
 let d=seed?.d??V(Math.cos(source.a),Math.sin(source.a)),o=seed?.o??add(source,mul(V(-d.y,d.x),offset));
 const out=[],path=seed?.path.slice()??[],forks=[],depth=path.length,branch=seed?.branch??'';
 let power=seed?.power??source.power??1,dispersed=seed?.dispersed??false,startSurface=seed?.startSurface??'source',pathDistance=seed?.pathDistance??0;
 const {geoms,edges}=scene;
 let blockedBy=null,reflections=seed?.reflections??0,filters=seed?.filters??0,mediumObj=seed?seed.mediumObj:geoms.find(g=>!isMirror(g.p.type)&&inside(o,g.poly))?.p||null;
 const result=()=>({segments:out,path,d,power,blockedBy,forks,depth,branch});
 for(let bounce=depth;bounce<32&&power>.12;bounce++){
  for(const {wall,bounds} of scene.regions)if(inWall(o,bounds)&&inWall(o,wall)){
   if(wall.spectralFilter&&(!wall.passBand||nm>=wall.passBand[0]&&nm<=wall.passBand[1]))continue;
   blockedBy=wall.id;return result();
  }
  let best=null,bestT=Infinity;
  for(const e of edges){const den=d.x*e.dy-d.y*e.dx;if(Math.abs(den)<1e-10)continue;const rx=e.x-o.x,ry=e.y-o.y,t=(rx*e.dy-ry*e.dx)/den;if(t<EPS||t>=bestT)continue;const u=(rx*d.y-ry*d.x)/den;if(u< -1e-8||u>1+1e-8)continue;best=e;bestT=t;}
  for(const w of scene.circles||[]){const v=sub(o,w),b=dot(v,d),disc=b*b-dot(v,v)+w.r*w.r;if(disc<0)continue;const t=-b-Math.sqrt(disc);if(t<EPS||t>=bestT)continue;best={wall:w,surface:'wall:'+w.id,n:unit(sub(add(o,mul(d,t)),w))};bestT=t;}
  // Optical surfaces are exact circular arcs, not constant-normal display facets.
  // A faceted mirror groups neighboring wavelengths into visible rods; analytic
  // normals instead vary continuously with the actual point of incidence.
  for(const c of scene.curves||[]){const vx=o.x-c.center.x,vy=o.y-c.center.y,b=vx*d.x+vy*d.y,disc=b*b-vx*vx-vy*vy+c.r*c.r;if(disc<0)continue;const root=Math.sqrt(disc);
   for(const t of [-b-root,-b+root]){if(t<EPS||t>=bestT)continue;const x=o.x+d.x*t,y=o.y+d.y*t,px=x-c.p.x,py=y-c.p.y,localx=px*c.cos+py*c.sin,localy=-px*c.sin+py*c.cos;if(Math.abs(localy)>c.height+1e-7||c.half*(localx-c.cx)<0)continue;best={obj:c.p,surface:c.surface,n:V((x-c.center.x)/c.r,(y-c.center.y)/c.r)};bestT=t;}
  }
  if(!best)break;
  const pHit=add(o,mul(d,bestT));out.push({a:o,b:pHit,power,medium:mediumObj?.id||null,dispersed,nm,mediumNm:nm/(mediumObj?glass(mediumObj.type,nm):1),changed:path.includes('prism'),startSurface,endSurface:best.surface,termination:best.obj?'optic':best.wall?'wall':'boundary',pathDistance,pathLength:path.length,...(scene.splitters||scene.filters?{reflections}:{}),...(scene.filters?{filters}:{})});pathDistance+=bestT;
  // A window filters existing wavelengths without changing direction or energy.
  // It remains solid to tool placement, while transmitted rays cross both faces.
  // Count a colored window once on entry, not again on the exit face.
  if(best.wall?.spectralFilter){
   const band=best.wall.passBand;
   if(band&&(nm<band[0]||nm>band[1])){blockedBy=best.wall.id;break;}
   if(band&&!inWall(o,best.wall))filters++;
   o=add(pHit,mul(d,EPS*2));startSurface=best.surface;pathDistance+=EPS*2;continue;
  }
  if(!best.obj){if(best.wall)blockedBy=best.wall.id;break;}
  const p=best.obj;path.push(p.type);
  if(p.type==='beamSplitter'){
   const child=(direction,arm)=>({d:direction,o:add(pHit,mul(direction,EPS*2)),path,branch:branch+arm,power:power*.5,
    reflections:reflections+(arm==='R'?1:0),filters,dispersed,mediumObj,startSurface:best.surface,pathDistance:pathDistance+EPS*2});
   forks.push(child(d,'T'),child(reflect(d,best.n),'R'));
   break;
  }
  if(isDichroic(p.type)){
   const [lo,hi]=coatings[p.type];filters++;
   if(nm>=lo&&nm<=hi){d=reflect(d,best.n);reflections++;}
  }else if(isMirror(p.type)){d=reflect(d,best.n);power*=.96;reflections++;}
  else{const exiting=mediumObj?.id===p.id,n1=exiting?glass(p.type,nm):1,n2=exiting?1:glass(p.type,nm),next=refract(d,best.n,n1,n2);if(!next){d=reflect(d,best.n);}else{power*=1-fresnel(d,best.n,n1,n2);d=next;mediumObj=exiting?null:p;dispersed=true;}}
  o=add(pHit,mul(d,EPS*2));startSurface=best.surface;pathDistance+=EPS*2;
 }return result();
}
function traceTree(source,objects,nm,offset=0,walls=[],scene=prepareScene(objects,walls)){
 const grow=seed=>{const node=traceLeg(source,nm,offset,scene,seed);
  return {...node,children:node.forks.map(grow)};
 };
 return grow();
}
// First physical intersection with a receiver disk, never a proximity-only glow.
function receiverEntry(a,b,t){const d=sub(b,a),v=sub(a,t),A=dot(d,d),C=dot(v,v)-t.r*t.r;if(C<=0)return 0;if(A<=1e-12)return null;const B=dot(v,d),D=B*B-A*C;if(D<0)return null;const u=(-B-Math.sqrt(D))/A;return u>=0&&u<=1?u:null;}
function xyzHex(xyz){const [x,y,z]=xyz,rgb=[3.2406*x-1.5372*y-.4986*z,-.9689*x+1.8758*y+.0415*z,.0557*x-.204*y+1.057*z].map(v=>Math.max(0,v)),peak=Math.max(...rgb,1e-12),gamma=v=>v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055;return '#'+rgb.map(v=>Math.round(255*gamma(v/peak)).toString(16).padStart(2,'0')).join('');}
// Detector body reports every incident wavelength; the smaller central aperture
// and a narrow nominal band determine whether that contact is precisely aligned.
const RECEIVER_DEFAULTS=Object.freeze({coreRadius:4,nominalWindow:10,centroidTolerance:4,purity:.9,minEnergy:1.2,minBandEnergy:.45});
function receiverCriteria(target,index){const custom=target.precision||{};return {...RECEIVER_DEFAULTS,...custom,coreRadius:Math.min(target.r,custom.coreRadius??RECEIVER_DEFAULTS.coreRadius),nominalNm:target.nm??colors[target.i??index].nm};}
const bandFor=nm=>colors.reduce((best,c,i)=>Math.abs(c.nm-nm)<Math.abs(colors[best].nm-nm)?i:best,0);
// A filtered emitter samples a 20 nm passband around its specified wavelength.
function emits(source,nm){return source.bandpass===undefined||Math.abs(nm-source.bandpass)<=10;}
function sourcesFor(level){return [level.source,...(level.extraSources||[])];}
function spectralBundle(source,objects,targets,walls=[],requiredTypes=[]){
 const scene=prepareScene(objects,walls),samples=[],receivers=targets.map((target,i)=>({bands:colors.map(()=>0),guided:colors.map(()=>0),xyz:[0,0,0],energy:0,coreEnergy:0,bandEnergy:0,bandWavelengthSum:0,nominalDistance:null,minNm:null,maxNm:null,whiteCore:target.mode==='broadband'?colors.map(()=>0):null,...(target.mode==='mixed'?{mixedCore:target.components.map(()=>0)}:{}),thresholds:receiverCriteria(target,i)}));
 // Equal spectral power per nm; a finite source sampled at three transverse positions.
 const sources=Array.isArray(source)?source:[source];
 for(const [sourceIndex,emitter] of sources.entries()){
  for(const c of spectrum){
   if(!emits(emitter,c.nm))continue;
   const band=bandFor(c.nm);
   for(const [offset,weight] of [[-2,.25],[0,.5],[2,.25]]){
    const root=scene.splitters?traceTree(emitter,objects,c.nm,offset,walls,scene):trace(emitter,objects,c.nm,offset,walls,scene);
    function collect(ray){
    const segments=[];let absorbed=false;
    for(let j=0;j<ray.segments.length;j++){const s=ray.segments[j];let hit=-1,u=Infinity;
     for(let i=0;i<targets.length;i++){const k=receiverEntry(s.a,s.b,targets[i]);if(k!==null&&k<u){hit=i;u=k;}}
     if(hit<0){segments.push(s);continue;}
     segments.push({...s,b:add(s.a,mul(sub(s.b,s.a),u)),endSurface:'receiver:'+hit,termination:'receiver'});
     const q=receivers[hit],p=s.power*weight;q.bands[band]+=p;q.energy+=p;for(let k=0;k<3;k++)q.xyz[k]+=c.xyz[k]*p;
     q.minNm=q.minNm===null?c.nm:Math.min(q.minNm,c.nm);q.maxNm=q.maxNm===null?c.nm:Math.max(q.maxNm,c.nm);
     const t=targets[hit],traversed=ray.path.slice(0,s.pathLength??j+ray.depth),minimumReflections=t.minReflections??1;
     // A relay may require more than one bounce. Its receiver still absorbs and
     // displays shortcut light, but grants credit only to the qualifying path.
     const reflected=s.reflections!==undefined?s.reflections>=minimumReflections:minimumReflections===1?traversed.some(isMirror):traversed.filter(isMirror).length>=minimumReflections;
     const splitEnough=!(t.minSplits>0)||ray.branch.length>=t.minSplits;
     const guided=!s.medium&&(t.mode==='broadband'||emitter.bandpass!==undefined||s.filters>0||(s.dispersed&&traversed.includes('prism')))&&reflected&&splitEnough&&(!(t.minFilters>0)||s.filters>=t.minFilters)&&(t.requiredTypes??requiredTypes).every(type=>traversed.includes(type));
     if(guided)q.guided[band]+=p;
     const core={...targets[hit],r:q.thresholds.coreRadius},throughCore=receiverEntry(s.a,s.b,core)!==null;
     if(throughCore){q.coreEnergy+=p;
      if(guided&&q.mixedCore)for(const [k,m] of t.components.entries())if(Math.abs(c.nm-m.nm)<=m.halfWidth)q.mixedCore[k]+=p;
      if(guided&&q.whiteCore)q.whiteCore[band]+=p;if(guided&&Math.abs(c.nm-q.thresholds.nominalNm)<=q.thresholds.nominalWindow){q.bandEnergy+=p;q.bandWavelengthSum+=c.nm*p;}}
     // Preserve the exact central nominal ray as a diagnostic. Eligibility uses
     // a finite physical detector response across the narrow band below, rather
     // than requiring a zero-bandwidth single wavelength to hit one exact point.
     if(guided&&offset===0&&c.nm===q.thresholds.nominalNm)q.nominalDistance=Math.min(q.nominalDistance??Infinity,segmentDistance(targets[hit],s.a,s.b));
     absorbed=true;break; // upstream absorption also cancels downstream children
    }
    samples.push({sourceIndex,nm:c.nm,hex:c.hex,xyz:c.xyz,visibility:c.visibility,weight,offset,segments,...(ray.branch?{branch:ray.branch}:{})});
    if(!absorbed&&ray.children)for(const child of ray.children)collect(child);
    }
    collect(root);
   }
  }
 }
 const hits=receivers.map((q,i)=>{
  const targetBand=targets[i].i??i;
  q.hex=q.energy>0?xyzHex(q.xyz):'#152335';q.dominant=q.bands.indexOf(Math.max(...q.bands));q.purity=q.energy?q.bands[targetBand]/q.energy:0;
  q.bandWavelength=q.bandEnergy?q.bandWavelengthSum/q.bandEnergy:null;delete q.bandWavelengthSum;
  q.centroidError=q.bandWavelength===null?null:Math.abs(q.bandWavelength-q.thresholds.nominalNm);
  q.incidentStrength=q.energy;q.contact=q.energy>0;q.alignment=q.centroidError===null?0:clamp(1-q.centroidError/q.thresholds.centroidTolerance,0,1);q.focus=q.energy?clamp(q.coreEnergy/q.energy,0,1):0;
  q.eligible=q.centroidError!==null&&q.centroidError<=q.thresholds.centroidTolerance&&q.purity>=q.thresholds.purity&&q.guided[targetBand]>=q.thresholds.minEnergy&&q.bandEnergy>=q.thresholds.minBandEnergy;
  if(q.whiteCore){
   const total=q.whiteCore.reduce((a,b)=>a+b,0);
   q.eligible=total>=q.thresholds.minEnergy&&q.whiteCore.filter(x=>x>=q.thresholds.minBandEnergy).length>=(targets[i].minBands??4);
   q.alignment=total?clamp(total/(q.thresholds.minEnergy*1.4),0,1):0;
  }
  if(q.mixedCore){
   const t=targets[i],total=q.mixedCore.reduce((a,b)=>a+b,0);
   q.mixRatio=q.mixedCore[1]>0?q.mixedCore[0]/q.mixedCore[1]:null;
   q.eligible=q.mixedCore.every((p,k)=>p>=t.components[k].minEnergy)&&
    total>=q.coreEnergy*t.componentPurity&&q.mixRatio>=t.ratio[0]&&q.mixRatio<=t.ratio[1];
   q.alignment=q.mixRatio===null?0:clamp(1-Math.abs(q.mixRatio-(t.ratio[0]+t.ratio[1])/2)/(t.ratio[1]-t.ratio[0]),0,1);
  }
  q.hit=q.eligible;return q.hit;
 });
 return {samples,receivers,hits,count:hits.filter(Boolean).length};
}
function segmentDistance(p,a,b){let d=sub(b,a),t=clamp(dot(sub(p,a),d)/(dot(d,d)||1),0,1);return dist(p,add(a,mul(d,t)));}
function score(source,objects,targets,walls=[]){
 const sources=Array.isArray(source)?source:[source],scene=prepareScene(objects,walls);
 const rays=[],errors=targets.map(()=>1e4);
 for(const emitter of sources){
  for(const [band,color] of colors.entries()){
   if(!emits(emitter,color.nm))continue;
   const root=scene.splitters?traceTree(emitter,objects,color.nm,0,walls,scene):trace(emitter,objects,color.nm,0,walls,scene);
   function inspect(ray){
   rays.push(ray);
   targets.forEach((target,i)=>{
    if((target.i??i)!==band)return;
    for(const s of ray.segments){
     if(s.changed||s.filters>0||(emitter.bandpass&&s.startSurface!=='source'))errors[i]=Math.min(errors[i],segmentDistance(target,s.a,s.b));
    }
   });
   if(ray.children)for(const child of ray.children)inspect(child);
   }
   inspect(root);
  }
 }
 const hits=errors.map((e,i)=>e<=targets[i].r);
 return {rays,errors,hits,count:hits.filter(Boolean).length,cost:errors.reduce((sum,e)=>sum+Math.min(1000,e),0)};
}
const P=(id,type,x,y,a=0)=>({id,type,x,y,a,placed:true});
// Build calibrated target positions from a real optical path, never from scripted beam colors.
function targetSet(source,objects){let rays=colors.map(c=>trace(source,objects,c.nm));if(rays.some(r=>!r.segments.length||objects.some(p=>!r.path.includes(p.type))))return null;
 let targets=rays.map((r,i)=>{let s=r.segments.at(-1),d=unit(sub(s.b,s.a));return {...add(s.b,mul(d,-24)),r:7.5,i};});
 if(targets.some(t=>t.x<B.x+10||t.x>B.x+B.w-10||t.y<B.y+10||t.y>B.y+B.h-10))return null;
 let spacing=Math.min(...targets.flatMap((a,i)=>targets.slice(i+1).map(b=>dist(a,b))));if(spacing<13)return null;
 return {targets,spacing};}
const api={W,H,B,EPS,TAU,colors,spectrum,RECEIVER_DEFAULTS,receiverCriteria,spectralPhysics,wavelengthColor,fresnel,prepareScene,receiverEntry,sourcesFor,spectralBundle,bandFor,V,add,sub,mul,dot,cross,len,unit,rot,dist,clamp,angleDiff,TYPES,glass,reflect,refract,geom,isMirror,isDichroic,coatings,trace,traceTree,score,segmentDistance,targetSet,P,toolFits,inWall,wallPoly,wallBounds};if(typeof module!=='undefined')module.exports=api;root.LightOptics=api;
})(globalThis);
