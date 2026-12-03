// Run the production game/controller without a browser. The optional native
// Canvas mode also renders production light fields, hardware and text to PNG.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const files=['optics.js','portrait-layout.js','light-renderer.js','receiver-feedback.js','room-controls.js','harbor-levels.js','campaign-curriculum.js','campaign-focus.js','campaign-systems.js','levels.js','campaign-replay.js','choreography.js','music.js','action-audio.js','level-preview.js','game.js'];
function create({render=false}={}){
 const noop=()=>{},ids={},keys={},classes=new Set();let native=null,frames=[],clock=0,registration;
 if(render){
  try{native=require('@napi-rs/canvas');}catch{native=require(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES||'','@napi-rs/canvas'));}
  for(const [font,name] of [['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf','Light Latin'],['/usr/share/fonts/truetype/noto/NotoSansThai-Regular.ttf','Light Thai']])if(fs.existsSync(font))native.GlobalFonts.registerFromPath(font,name);
 }
 function element(tag='div'){
  const result=tag==='canvas'&&native?native.createCanvas(1080,1920):{};
  Object.assign(result,{tagName:tag.toUpperCase(),children:[],listeners:{},style:{},
   append(...children){this.children.push(...children);for(const child of children)if(child.id)ids[child.id]=child;},
   addEventListener(name,handler){this.listeners[name]=handler;},setPointerCapture:noop,releasePointerCapture:noop,
   classList:{toggle(name,value){value?classes.add(name):classes.delete(name);},contains:name=>classes.has(name)},
   getBoundingClientRect:()=>({left:0,top:0,width:360,height:640})});
  if(tag==='canvas'&&!native)result.getContext=()=>context;
  if(tag==='canvas'&&native){
   const original=result.getContext.bind(result);let wrapped;
   result.getContext=type=>{
    if(type!=='2d')return original(type);
    const ctx=original(type);
    // Native Skia's CSS font parser does not accept variable weights such as
    // 650 (browser Canvas does). Normalize only in this image-QA adapter.
    return wrapped??=(new Proxy(ctx,{get(target,key){const value=target[key];return typeof value==='function'?value.bind(target):value;},set(target,key,value){
     if(key==='font')value=value.replace(/^(\d+) /,(_,weight)=>Math.round(Number(weight)/100)*100+' ').replace('system-ui, sans-serif','"Light Latin", "Light Thai", sans-serif');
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
 function set(id,value){const control=registration.scene.controls.find(c=>c.id===id);if(!control?.apply)throw Error('Missing control '+id);control.apply(value);}
 function step(count=1){for(let i=0;i<count;i++){const pending=frames;frames=[];clock+=60;for(const callback of pending)callback(clock);}}
 function screenPointer(kind,p){const fit=g.LightPortrait.fit(canvas.width,canvas.height),rect=canvas.getBoundingClientRect();canvas.listeners[kind]({clientX:rect.left+(fit.x+p.x*fit.s)*rect.width/canvas.width,clientY:rect.top+(fit.y+p.y*fit.s)*rect.height/canvas.height,pointerId:1,preventDefault:noop});}
 const pointer=(kind,p)=>screenPointer(kind,g.LightPortrait.project(p,get().level));
 const tap=p=>{pointer('pointerdown',p);pointer('pointerup',p);step();};
 set('audio',false);set('cinematic',false);set('speed',4);set('bot',false);
 return {g,get,set,step,pointer,screenPointer,tap,canvas,registration,keys,native};
}
module.exports={create};
