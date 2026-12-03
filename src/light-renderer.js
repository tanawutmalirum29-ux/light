/* A visualisation of scattered spectral radiance, not a wave-optics solver.
 * XYZ energy is accumulated before display conversion. The ray solver remains
 * authoritative for surfaces, apertures, receiver energy and the game score.
 */
(function(root){'use strict';
const INV_SQRT_TAU=.3989422804,GAUSS_LIMIT=3.5,GAUSS_SIZE=1024;
const gaussian=Float32Array.from({length:GAUSS_SIZE+1},(_,i)=>Math.exp(-.5*(i/GAUSS_SIZE*GAUSS_LIMIT)**2));
const srgb=Uint8ClampedArray.from({length:4097},(_,i)=>Math.round(255*(i/4096<=.0031308?12.92*i/4096:1.055*(i/4096)**(1/2.4)-.055)));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const smooth=v=>{v=clamp(v,0,1);return v*v*(3-2*v);};
function xyzFor(sample){return sample.xyz||root.LightOptics?.wavelengthColor(sample.nm).xyz||[.95,1,1.09];}
function create(doc,width=960,height=700){
 const scale=2.5,w=Math.ceil(width/scale),h=Math.ceil(height/scale),size=w*h;
 const makeCanvas=(cw,ch)=>{const c=doc?.createElement?.('canvas');if(!c)return null;c.width=cw;c.height=ch;return c.getContext?.('2d')?c:null;};
 const field=makeCanvas(w,h),halo=makeCanvas(w,h),air=makeCanvas(w,h),noise=makeCanvas(192,192);
 // Canvas is deliberately optional in the scene's DOM-only regression harness.
 if(!field||!halo||!air||!noise)return {setField(){},draw(){},getDiagnostics:()=>({available:false,rebuilds:0})};
 const fc=field.getContext('2d'),hc=halo.getContext('2d'),ac=air.getContext('2d'),nc=noise.getContext('2d');
 if(!fc.createImageData||!fc.putImageData)return {setField(){},draw(){},getDiagnostics:()=>({available:false,rebuilds:0})};
 const xyz=new Float32Array(size*3),irradiance=new Float32Array(size),lit=new Uint8Array(size),blurTemp=new Float32Array(size*3),blurred=new Float32Array(size*3);
 const pixels=fc.createImageData(w,h),bloom=hc.createImageData(w,h),fogPixels=nc.createImageData(192,192);
 let samples=[],walls=[],targets=[],dirty=true,rebuilds=0,segmentCount=0,litPixels=0,rawSegments=0;
 // Periodic, smooth density: drifting dust/haze reveals a steady beam. There
 // are no moving photon markers or artificially slow light fronts.
 for(let y=0;y<192;y++)for(let x=0;x<192;x++){
  const a=x/192*Math.PI*2,b=y/192*Math.PI*2;
  const density=.53+.18*Math.sin(a+b)+.12*Math.sin(2*a-b+.8)+.08*Math.cos(a-3*b+1.7)+.05*Math.cos(3*a+2*b);
  const i=(y*192+x)*4;fogPixels.data[i]=fogPixels.data[i+1]=fogPixels.data[i+2]=255;fogPixels.data[i+3]=Math.round(255*clamp(density,.12,.94));
 }
 nc.putImageData(fogPixels,0,0);
 const noisePattern=ac.createPattern(noise,'repeat');
 function surfacePath(context,obstacle){
  const O=root.LightOptics;context.beginPath();
  if(obstacle.shape==='circle'){context.arc(obstacle.x,obstacle.y,obstacle.r,0,Math.PI*2);return;}
  const poly=O?.wallPoly?O.wallPoly(obstacle):obstacle.points||[{x:obstacle.x,y:obstacle.y},{x:obstacle.x+obstacle.w,y:obstacle.y},{x:obstacle.x+obstacle.w,y:obstacle.y+obstacle.h},{x:obstacle.x,y:obstacle.y+obstacle.h}];
  if(!poly.length)return;context.moveTo(poly[0].x,poly[0].y);for(let i=1;i<poly.length;i++)context.lineTo(poly[i].x,poly[i].y);context.closePath();
 }
 function cutObstacles(context){
  context.save();context.scale(1/scale,1/scale);context.globalCompositeOperation='destination-out';context.fillStyle='#000';
  for(const wall of walls){if(wall.spectralFilter)continue;surfacePath(context,wall);context.fill();}
  // Detectors absorb incident light at their disk boundary; their measured
  // glow and hardware are drawn separately by the game.
  for(const t of targets){context.beginPath();context.arc(t.x,t.y,t.r,0,Math.PI*2);context.fill();}
  context.restore();
 }
 function addSegment(s,energy,power){
  const ax=s.a.x/scale,ay=s.a.y/scale,bx=s.b.x/scale,by=s.b.y/scale,dx=bx-ax,dy=by-ay,length=Math.hypot(dx,dy);
  if(length<.01||energy[0]+energy[1]+energy[2]<=0)return;
  const ux=dx/length,uy=dy/length,distance=s.pathDistance||0;
  // The finite aperture is sampled by optics.js; this narrow Gaussian only
  // reconstructs each sample into a continuous cross-section on the display.
  const sigma=(1.75+Math.min(.2,distance*.00015))/scale,invSigma=1/sigma,radius=sigma*GAUSS_LIMIT;
  const normalizer=INV_SQRT_TAU/(sigma*scale),startTransmission=Math.exp(-distance/1900),endTransmission=Math.exp(-(distance+length*scale)/1900);
  const terminal=s.termination==='wall'||s.termination==='receiver'||s.termination==='boundary';
  const endFeather=terminal?Math.min(2.7/scale,length*.2):0,startFeather=s.startSurface==='source'?Math.min(.6,length*.2):0;
  const horizontal=Math.abs(dx)>=Math.abs(dy),major0=horizontal?ax:ay,major1=horizontal?bx:by,minor0=horizontal?ay:ax;
  const majorDelta=horizontal?dx:dy,minorDelta=horizontal?dy:dx,majorLimit=horizontal?w:h,minorLimit=horizontal?h:w;
  const normalProjection=Math.abs(horizontal?ux:uy),minorRadius=radius/(normalProjection||1),lo=Math.max(0,Math.floor(Math.min(major0,major1)-radius)),hi=Math.min(majorLimit-1,Math.ceil(Math.max(major0,major1)+radius));
  for(let major=lo;major<=hi;major++){
   const along=(major+.5-major0)/majorDelta,center=minor0+minorDelta*along;
   const bottom=Math.max(0,Math.floor(center-minorRadius)),top=Math.min(minorLimit-1,Math.ceil(center+minorRadius));
   const transmission=startTransmission+(endTransmission-startTransmission)*clamp(along,0,1);
   for(let minor=bottom;minor<=top;minor++){
    const px=horizontal?major+.5:minor+.5,py=horizontal?minor+.5:major+.5;
    const alongDistance=(px-ax)*ux+(py-ay)*uy;
    // No longitudinal bloom or interpolation past an absorbing surface.
    if(alongDistance<0||alongDistance>length)continue;
    const perpendicular=Math.abs((px-ax)*uy-(py-ay)*ux),q=perpendicular*invSigma;
    if(q>GAUSS_LIMIT)continue;
    let weight=gaussian[Math.round(q/GAUSS_LIMIT*GAUSS_SIZE)]*normalizer*transmission;
    if(endFeather&&alongDistance>length-endFeather)weight*=smooth((length-alongDistance)/endFeather);
    if(startFeather&&alongDistance<startFeather)weight*=smooth(alongDistance/startFeather);
    const p=horizontal?minor*w+major:major*w+minor,i=p*3;
    xyz[i]+=energy[0]*weight;xyz[i+1]+=energy[1]*weight;xyz[i+2]+=energy[2]*weight;
    // The visibility gate uses traced power density before the illustrative
    // atmospheric display attenuation, which is already applied to XYZ above.
    irradiance[p]+=power*weight/transmission;lit[p]=1;
   }
  }
 }
 function boxBlur(input,temp,output,radius){
  const n=radius*2+1;
  for(let y=0;y<h;y++)for(let c=0;c<3;c++){
   let sum=0;for(let k=-radius;k<=radius;k++)sum+=input[(y*w+clamp(k,0,w-1))*3+c];
   for(let x=0;x<w;x++){temp[(y*w+x)*3+c]=sum/n;sum+=input[(y*w+Math.min(w-1,x+radius+1))*3+c]-input[(y*w+Math.max(0,x-radius))*3+c];}
  }
  for(let x=0;x<w;x++)for(let c=0;c<3;c++){
   let sum=0;for(let k=-radius;k<=radius;k++)sum+=temp[(clamp(k,0,h-1)*w+x)*3+c];
   for(let y=0;y<h;y++){output[(y*w+x)*3+c]=sum/n;sum+=temp[(Math.min(h-1,y+radius+1)*w+x)*3+c]-temp[(Math.max(0,y-radius)*w+x)*3+c];}
  }
 }
 function encode(input,data,exposure,mask,shoulder=.065,preserveDimChromaticLight=false){
  for(let p=0;p<size;p++){
   const i=p*3,j=p*4;if(mask&&!lit[p]){data[j]=data[j+1]=data[j+2]=data[j+3]=0;continue;}
   const x=input[i],y=input[i+1],z=input[i+2];
   const r=Math.max(0,3.2406*x-1.5372*y-.4986*z),g=Math.max(0,-.9689*x+1.8758*y+.0415*z),b=Math.max(0,.0557*x-.204*y+1.057*z);
   // A smooth display black shoulder keeps sparse, weak radiance from looking
   // like a luminous sheet across the board. It is based on accumulated XYZ
   // radiance only: all wavelengths and valid ray paths still contribute.
   const peak=Math.max(r,g,b),signal=peak*exposure,visibility=signal/(signal+shoulder);
   let displayVisibility=visibility,gain=1;
   if(preserveDimChromaticLight&&peak>0){
    // Display compensation for chromatic light with low visual luminance.
    // Apply one scalar to RGB, preserving its hue, and use real accumulated
    // ray power to keep sparse stray light on the original black shoulder.
    // No wavelengths, target IDs, optical paths or receiver measurements are
    // changed; this is visibility assistance, not additional light transport.
    const dimChroma=smooth((.18-y/peak)/.15);
    const concentration=smooth((irradiance[p]-.025)/.11);
    const dimDisplay=1-smooth((signal-.02)/.18);
    const relief=dimChroma*concentration*dimDisplay;
    displayVisibility+=relief*(1-visibility);
    gain+=.65*relief/(1+(signal/.04)**2);
   }
   const tone=exposure*displayVisibility*gain/(1+signal);
   data[j]=srgb[Math.round(clamp(r*tone,0,1)*4096)];data[j+1]=srgb[Math.round(clamp(g*tone,0,1)*4096)];data[j+2]=srgb[Math.round(clamp(b*tone,0,1)*4096)];data[j+3]=peak>1e-6?255:0;
  }
 }
 function rebuild(){
  xyz.fill(0);irradiance.fill(0);lit.fill(0);segmentCount=0;rawSegments=0;const chains=new Map(),groups=[];
  for(const ray of samples){const c=xyzFor(ray),base=(ray.weight??1);for(let j=0;j<ray.segments.length;j++){
   const s=ray.segments[j],factor=base*s.power;rawSegments++;
   // Display quadrature: nearby wavelengths may share a subpixel footprint,
   // but every sample's XYZ energy is retained. Different surfaces, source
   // offsets, apertures and receiver endpoints are never joined together.
   const key=[ray.sourceIndex??0,ray.offset??0,ray.branch??'',j,s.startSurface??'',s.endSurface??'',s.medium??'',s.termination??'',s.dispersed?1:0].join('/');
   let entry=chains.get(key);
   if(!entry||ray.nm-entry.lastNm>1.01||Math.abs(s.a.x-entry.ax)>.8||Math.abs(s.a.y-entry.ay)>.8||Math.abs(s.b.x-entry.bx)>.8||Math.abs(s.b.y-entry.by)>.8){
    entry={s,energy:[0,0,0],ax:s.a.x,ay:s.a.y,bx:s.b.x,by:s.b.y,x0:0,y0:0,x1:0,y1:0,distance:0,power:0,lastNm:ray.nm};chains.set(key,entry);groups.push(entry);
   }
   entry.lastNm=ray.nm;entry.power+=factor;entry.x0+=s.a.x*factor;entry.y0+=s.a.y*factor;entry.x1+=s.b.x*factor;entry.y1+=s.b.y*factor;entry.distance+=(s.pathDistance||0)*factor;
   for(let k=0;k<3;k++)entry.energy[k]+=c[k]*factor;
  }}
  for(const e of groups){const p=e.power||1;addSegment({...e.s,a:{x:e.x0/p,y:e.y0/p},b:{x:e.x1/p,y:e.y1/p},pathDistance:e.distance/p},e.energy,e.power);segmentCount++;}
  encode(xyz,pixels.data,.26,true,.065,true);fc.clearRect(0,0,w,h);fc.putImageData(pixels,0,0);cutObstacles(fc);
  // Faint camera/atmospheric bloom. Restrict it to the geometrically supported
  // field so even a closed aperture cannot create a secondary light path.
  boxBlur(xyz,blurTemp,blurred,2);encode(blurred,bloom.data,.09,true,.10);hc.clearRect(0,0,w,h);hc.putImageData(bloom,0,0);cutObstacles(hc);
  litPixels=lit.reduce((sum,v)=>sum+v,0);rebuilds++;dirty=false;
 }
 function setField(nextSamples,nextWalls=[],nextTargets=[]){samples=nextSamples||[];walls=nextWalls||[];targets=nextTargets||[];dirty=true;}
 function draw(context,time=0,showHalo=true){
  if(dirty)rebuild();
  context.save();context.globalCompositeOperation='lighter';context.imageSmoothingEnabled=true;
  // Source and dispersion remain continuously illuminated at every phase.
  context.globalAlpha=1;context.drawImage(field,0,0,width,height);
  if(showHalo){context.globalAlpha=.11;context.drawImage(halo,0,0,width,height);}
  ac.clearRect(0,0,w,h);ac.globalCompositeOperation='source-over';ac.drawImage(field,0,0);
  ac.globalCompositeOperation='destination-in';
  const driftX=((time*6.5)%192+192)%192,driftY=((time*-2)%192+192)%192;
  // A large-scale seamless density field drifts across the steady rays. Its
  // amplitude is deliberately small and does not alter receiver measurements.
  ac.save();ac.translate(driftX,driftY);ac.fillStyle=noisePattern;ac.fillRect(-driftX,-driftY,w,h);ac.restore();
  ac.globalCompositeOperation='source-over';context.globalAlpha=.15;context.drawImage(air,0,0,width,height);context.restore();
 }
 return {setField,draw,getDiagnostics:()=>({available:true,rebuilds,segments:segmentCount,rawSegments,litPixels,width:w,height:h})};
}
const api={create};root.LightRenderer=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
