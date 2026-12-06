// Run the production game/controller without a browser. The optional native
// Canvas mode also renders production light fields, hardware and text to PNG.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const files=['optics.js','portrait-layout.js','light-renderer.js','receiver-feedback.js','shot-profiles.js','visual-feedback.js','room-controls.js','harbor-levels.js','campaign-curriculum.js','campaign-focus.js','campaign-systems.js','levels.js','cinematic-puzzles.js','puzzle-catalog.js','campaign-replay.js','cinematic-director.js','choreography.js','music.js','action-audio.js','level-preview.js','recording-director.js','game.js'];
function create({render=false,renderScale=1,defaults=false}={}){
 if(!Number.isFinite(renderScale)||renderScale<=0||renderScale>1)throw Error('Invalid QA render scale');
 const noop=()=>{},ids={},keys={},classes=new Set();let native=null,frames=[],clock=0,registration,mainCreated=false,mainSurface=null;
 if(render){
  try{native=require('@napi-rs/canvas');}catch{native=require(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES||'','@napi-rs/canvas'));}
  for(const [font,name] of [['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf','Light Latin'],['/usr/share/fonts/truetype/noto/NotoSansThai-Regular.ttf','Light Thai']])if(fs.existsSync(font))native.GlobalFonts.registerFromPath(font,name);
 }
 function element(tag='div'){
  const isMain=tag==='canvas'&&!mainCreated;if(tag==='canvas')mainCreated=true;
  const factor=isMain?renderScale:1;
  const surface=tag==='canvas'&&native?native.createCanvas(Math.round(1080*factor),Math.round(1920*factor)):null;
  // The production scene still sees its fixed 1080×1920 coordinate surface.
  // Only optional native motion previews use a smaller raster backing store;
  // offscreen spectral caches, physics, hit tests and all clocks are unchanged.
  const scaled=surface&&factor!==1,result=scaled?{}:surface||{};
  if(isMain&&surface)mainSurface=surface;
  if(scaled){
   let width=1080,height=1920;
   Object.defineProperties(result,{
    width:{get:()=>width,set:value=>{width=value;surface.width=Math.round(value*factor);}},
    height:{get:()=>height,set:value=>{height=value;surface.height=Math.round(value*factor);}}
   });
   result.toBuffer=(...args)=>surface.toBuffer(...args);result.toDataURL=(...args)=>surface.toDataURL(...args);
  }
  Object.assign(result,{tagName:tag.toUpperCase(),children:[],listeners:{},style:{},
   append(...children){this.children.push(...children);for(const child of children)if(child.id)ids[child.id]=child;},
   addEventListener(name,handler){this.listeners[name]=handler;},setPointerCapture:noop,releasePointerCapture:noop,
   classList:{toggle(name,value){value?classes.add(name):classes.delete(name);},contains:name=>classes.has(name)},
   getBoundingClientRect:()=>({left:0,top:0,width:360,height:640})});
  if(tag==='canvas'&&!native)result.getContext=()=>context;
  if(tag==='canvas'&&native){
   const original=surface.getContext.bind(surface);let wrapped;
   result.getContext=type=>{
    if(type!=='2d')return original(type);
    const ctx=original(type);
    // Native Skia's CSS font parser does not accept variable weights such as
    // 650 (browser Canvas does). Normalize only in this image-QA adapter.
    return wrapped??=(new Proxy(ctx,{get(target,key){
     if(scaled&&key==='setTransform')return (a,b,c,d,e,f)=>typeof a==='object'?target.setTransform(a.a*factor,a.b*factor,a.c*factor,a.d*factor,a.e*factor,a.f*factor):target.setTransform(a*factor,b*factor,c*factor,d*factor,e*factor,f*factor);
     if(scaled&&key==='resetTransform')return ()=>target.setTransform(factor,0,0,factor,0,0);
     const value=target[key];return typeof value==='function'?value.bind(target):value;
    },set(target,key,value){
     if(key==='font')value=value.replace(/^(\d+) /,(_,weight)=>Math.round(Number(weight)/100)*100+' ').replace('system-ui, sans-serif','"Light Latin", "Light Thai", sans-serif');
     if(scaled&&['shadowBlur','shadowOffsetX','shadowOffsetY'].includes(key))value*=factor;
     target[key]=value;return true;
    }}));
   };
  }
  return result;
 }
 const context=new Proxy({globalAlpha:1,measureText:value=>({width:String(value).length*8})},{get(target,key){if(key==='createLinearGradient'||key==='createRadialGradient')return ()=>({addColorStop:noop});return target[key]??noop;},set(target,key,value){target[key]=value;return true;}});
 const canvas=element('canvas'),ui=element(),document={querySelector(selector){return selector==='#game'?canvas:selector==='#ui'?ui:ids[selector.slice(1)]||null;},createElement:element,body:element('body'),activeElement:null};
 const window={addEventListener:(name,handler)=>{keys[name]=handler;},SimVerse:{register:value=>{registration=value;}}};
 const g={window,document,requestAnimationFrame:callback=>frames.push(callback),console};vm.createContext(g);
 for(const file of files){
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../src',file),'utf8'),g,{filename:file});
  if(!render&&file==='light-renderer.js')g.LightRenderer={create:()=>({setField:noop,draw:noop,getDiagnostics:()=>({})})};
 }
 const get=()=>window.LightGame.getState();
 function set(id,value){const control=window.LightGame.controls.find(c=>c.id===id);if(!control?.apply)throw Error('Missing control '+id);control.apply(value);}
 function step(count=1,milliseconds=60){for(let i=0;i<count;i++){const pending=frames;frames=[];clock+=milliseconds;for(const callback of pending)callback(clock);}}
 function screenPointer(kind,p){const fit=g.LightPortrait.fit(canvas.width,canvas.height),rect=canvas.getBoundingClientRect();canvas.listeners[kind]({clientX:rect.left+(fit.x+p.x*fit.s)*rect.width/canvas.width,clientY:rect.top+(fit.y+p.y*fit.s)*rect.height/canvas.height,pointerId:1,preventDefault:noop});}
 const pointer=(kind,p)=>screenPointer(kind,g.LightPortrait.project(p,get().level));
 const tap=p=>{pointer('pointerdown',p);pointer('pointerup',p);step();};
 set('audio',false);
 // Optics and legacy-shot regressions keep their explicit classic fixture.
 // New creator/capture tests opt into the production defaults with defaults:true.
 if(!defaults){
  set('advancedControls',true);set('recordingMode','custom');set('shotPreset','classic');
  set('speed',.5);set('endCard',true);set('finalHold',5);set('stopwatch',true);
  set('outroMode','full');set('captions',false);set('reactiveScene',false);
  set('cinematic',false);set('speed',4);set('bot',false);
 }
 return {g,get,set,get controls(){return window.LightGame.controls;},step,pointer,screenPointer,tap,canvas,renderCanvas:mainSurface||canvas,registration,keys,native};
}
module.exports={create};
