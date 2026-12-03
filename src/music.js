/* Afterglow Circuit: original 75 BPM / 16-bar stereo ambient score for LIGHT.
 * Every note and delay tail wraps in sample space. The buffer itself has no
 * padding or restart fade, so a native AudioBufferSource loop is gapless. */
(function(root){'use strict';
const sampleRate=22050,beat=.8,bar=4*beat,bars=16,length=Math.round(sampleRate*bar*bars),duration=length/sampleRate;
const score=[
 // Sub, pad voicing, late electric-piano phrases [beat, MIDI, length, touch].
 [47,[54,57,61,62],[[.5,66,1,.9],[1.75,69,.7,.67],[2.75,73,1.1,.74]]],
 [43,[54,57,59,62],[[.25,71,1.4,.8],[2.5,66,.7,.69],[3.25,64,.48,.48]]],
 [42,[52,57,61,62],[[.55,64,.8,.71],[1.8,66,1,.82],[3,69,1.1,.64]]],
 [45,[52,57,59,61],[[.5,71,1.65,.68],[2.75,69,.76,.55]]],
 [47,[54,57,61,62],[[.75,66,1,.85],[1.9,69,.8,.65],[2.85,74,1.2,.74]]],
 [43,[54,57,59,62],[[.5,73,.8,.72],[1.5,71,1,.62],[3.2,69,.7,.58]]],
 [40,[50,54,55,59],[[.5,71,.85,.8],[1.6,67,1.35,.62],[3.15,66,.65,.62]]],
 [45,[52,57,59,61],[[.45,64,2,.71],[3,61,.8,.49]]],
 [38,[54,57,61,64],[[.65,66,.7,.8],[1.4,69,.83,.65],[2.5,76,1.3,.7]]],
 [49,[52,56,59,64],[[.5,73,.92,.77],[2,71,1.2,.65],[3.4,68,.5,.53]]],
 [47,[54,57,61,62],[[.5,69,1.3,.69],[2.4,66,1,.68]]],
 [43,[54,57,59,62],[[.75,67,.7,.73],[1.9,71,1.3,.63],[3.45,74,.5,.47]]],
 [40,[50,54,55,59],[[.65,78,.76,.67],[1.5,74,1.14,.72],[3,71,.86,.56]]],
 [45,[52,57,59,61],[[.5,69,.85,.75],[1.7,71,.9,.58],[3,73,.8,.64]]],
 [38,[54,57,61,64],[[.55,74,1.3,.73],[2.5,69,1.44,.59]]],
 [45,[52,54,57,59],[[.6,66,1.3,.65],[2.3,64,.85,.54],[3.3,61,.58,.42]]]
];
const table=new Float32Array(8192);
for(let i=0;i<table.length;i++)table[i]=Math.sin(2*Math.PI*i/table.length);
const wave=k=>table[k&8191], hz=n=>440*2**((n-69)/12);
const step=n=>hz(n)*table.length/sampleRate;
const ease=x=>x*x*(3-2*x);
function renderMusic(context){
 const b=context.createBuffer(2,length,sampleRate),L=b.getChannelData(0),R=b.getChannelData(1);
 function note(kind,at,midi,hold,volume,pan){
  const attack=kind==='pad'?.72:kind==='bass'?.08:.013;
  const tail=kind==='pad'?1.45:kind==='bass'?.54:1.55;
  const k=step(midi),st=Math.round(at*sampleRate),limit=Math.round((hold+tail)*sampleRate),gainL=Math.sqrt(1-pan),gainR=Math.sqrt(pan);
  const echoA=Math.round(.275*sampleRate),echoB=Math.round(.63*sampleRate);
  const isKey=kind==='keys';
  const decay=kind==='keys'?.590:kind==='bass'?.999999:1;
  const tick=decay**(1/sampleRate);let damp=1;
  for(let i=0;i<limit;i++,damp*=tick){
   const t=i/sampleRate,p=i*k,shape=(t<attack?ease(t/attack):1)*(t<=hold?1:ease(Math.max(0,1-(t-hold)/tail)));
   const env=shape*volume*damp;
   const sample=kind==='pad'?.61*wave(p)+.18*wave(p*1.0028+212)+.12*wave(p*1.996)+.055*wave(p*3+329):
    kind==='bass'?.87*wave(p)+.12*wave(p*2):.76*wave(p+.093*table.length*wave(p*2.007)*damp*damp)+.14*wave(p*2.001)+.05*wave(p*3.994)*damp;
   const y=sample*env,j=(st+i)%length;
   L[j]+=y*gainL;R[j]+=y*gainR;
   if(isKey){const a=(j+echoA)%length,b=(j+echoB)%length;L[a]+=y*gainR*.20;R[a]+=y*gainL*.20;L[b]+=y*gainL*.105;R[b]+=y*gainR*.105;}
  }
 }
 for(const [i,[bass,chord,keys]] of score.entries()){
  const at=i*bar;
  note('bass',at+.06,bass,2.4,.076,.5);
  if(i%4!==3)note('bass',at+2.62,bass+12,.36,.025,.48);
  for(let j=0;j<chord.length;j++)note('pad',at+j*.13,chord[j],2.88,.029+[0,.003,.001,.005][j],[.15,.70,.32,.83][j]);
  for(let j=0;j<keys.length;j++){const [t,n,len,touch]=keys[j];note('keys',at+t*beat,n,len*beat,.091*touch,[.27,.72,.41][j%3]);}
  if(i%2===0)note('keys',at+2.11,chord[1]+12,.37,.032,.71);
 }
 return b;
}
root.LightMusic={duration,sampleRate,renderMusic};
if(typeof module!=='undefined')module.exports=root.LightMusic;
})(globalThis);
