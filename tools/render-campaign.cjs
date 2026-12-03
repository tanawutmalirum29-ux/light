// Production Canvas render QA without Chromium. Requires @napi-rs/canvas.
// Screenshots are visual evidence, not a replacement for the browser test suite.
const fs=require('node:fs'),path=require('node:path'),{create}=require('../tests/game-harness.cjs');
async function main(){
const out=path.resolve(process.env.LIGHT_QA_OUTPUT||'.qa-campaign');fs.mkdirSync(out,{recursive:true});
const h=create({render:true}),{g,get,set,step,canvas,registration,native}=h;
const only=process.env.LIGHT_QA_LEVEL?.split(',').map(Number);
const selected=only||Array.from({length:g.LightCampaignLength},(_,i)=>i+1),shots=new Set([1,13,37,55,57,69,91,108,115,118,128,145,154,166,181,187,201,211,213,215,216,24,55,124,219,220]);
const sheets=new Map(),previousImages=new Map(),tileW=200,tileH=382,columns=6,rows=6;
if(only)for(const name of fs.readdirSync(out).filter(n=>/^sheet-(start|solution)-[0-9]+\.jpg$/.test(n)))previousImages.set(name,await native.loadImage(path.join(out,name)));
function sheetFor(number,mode){
 const group=Math.floor((number-1)/(columns*rows)),key=mode+'-'+String(group+1).padStart(2,'0');
 if(!sheets.has(key)){
  const c=native.createCanvas(columns*tileW,rows*tileH),ctx=c.getContext('2d'),previous=path.join(out,'sheet-'+key+'.jpg');
  ctx.fillStyle='#101a27';ctx.fillRect(0,0,c.width,c.height);
  const image=previousImages.get(path.basename(previous));if(image)ctx.drawImage(image,0,0);
  sheets.set(key,c);
 }
 return {key,canvas:sheets.get(key),slot:(number-1)%(columns*rows)};
}
for(const number of selected){
 const id=g.LightCampaignOrder[number-1],l=g.LightLevels[id];set('level',String(id));set('start');step();
 for(const mode of ['start','solution']){
  if(mode==='solution'){
   const reference=g.LightCampaignReplay.replay(l),save=registration.snapshot.save();
   registration.snapshot.restore({...save,objects:reference.tools,room:reference.room,bot:false,elapsed:0,finish:null,receiverFeedback:undefined});
  }
  if(shots.has(number)||only)fs.writeFileSync(path.join(out,`${String(number).padStart(3,'0')}-${mode}.png`),canvas.toBuffer('image/png'));
  const {canvas:sheet,slot}=sheetFor(number,mode),ctx=sheet.getContext('2d'),x=(slot%columns)*tileW,y=Math.floor(slot/columns)*tileH;
  ctx.fillStyle='#101a27';ctx.fillRect(x,y,tileW,tileH);ctx.drawImage(canvas,x+4,y+22,tileW-8,342);ctx.fillStyle='#e8f4fa';ctx.font='12px "Light Latin", "Light Thai", sans-serif';ctx.fillText(String(number).padStart(3,'0')+' · '+l.nameTh,x+8,y+15,tileW-16);
 }
 if(number===g.LightCampaignLength){set('pause',false);step(8);fs.writeFileSync(path.join(out,'220-finale.png'),canvas.toBuffer('image/png'));}
 console.log('Rendered '+number+' '+l.nameTh);
}
for(const [key,sheet] of sheets)fs.writeFileSync(path.join(out,'sheet-'+key+'.jpg'),sheet.toBuffer('image/jpeg',85));
console.log(JSON.stringify({rendered:selected.length,sheets:sheets.size,output:out}));

}
main().catch(error=>{console.error(error);process.exitCode=1;});
