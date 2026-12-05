/* Fallback for standalone and older Studio: a dock, never a modal overlay. */
(function(root){'use strict';
function create(dock,{levels,order,campaign,detail,current,paint,onVisibility}){
 const get=id=>dock.querySelector('#preview-'+id),canvas=get('canvas'), input=get('number'),
 solved=get('solved'),closeButton=get('close');
 let selected=0,previousFocus=null;
 function refresh(){
  const id=order[selected],l=levels[id];
  const label=selected<campaign?'Puzzle '+(selected+1):'Archive '+(selected-campaign+1);
  input.value=String(selected+1);get('previous').disabled=selected===0;get('next').disabled=selected===order.length-1;
  get('heading').textContent=label+' · '+([l.puzzle?.titleEn,l.nameEn,l.name].find(v=>typeof v==='string'&&v.trim()&&!/[\u0e00-\u0e7f]/.test(v))||'Saved puzzle');
  get('detail').textContent=detail?detail(l):l.targets.length+' receivers';
  canvas.setAttribute('aria-label',label+' '+([l.puzzle?.titleEn,l.nameEn,l.name].find(v=>typeof v==='string'&&v.trim()&&!/[\u0e00-\u0e7f]/.test(v))||'Saved puzzle')+(solved.checked?' solution':' opening'));
  paint(canvas,id,solved.checked);
 }
 function select(i){if(Number.isInteger(i)&&i>=0&&i<order.length){selected=i;refresh();}}
 function close(){
  if(dock.hidden)return;dock.hidden=true;dock.ownerDocument.body.classList.remove('level-preview-open');
  onVisibility(false);
  if(previousFocus?.isConnected&&previousFocus!==dock.ownerDocument.body)previousFocus.focus({preventScroll:true});
 }
 closeButton.addEventListener('click',close);
 dock.ownerDocument.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dock.hidden){e.preventDefault();e.stopPropagation();close();}});
 get('nav').addEventListener('submit',e=>{e.preventDefault();if(input.value!=='')select(Number(input.value)-1);});
 get('previous').addEventListener('click',()=>select(selected-1));get('next').addEventListener('click',()=>select(selected+1));
 solved.addEventListener('change',refresh);input.max=String(order.length);
 return {isOpen:()=>!dock.hidden,close,open(){
  if(!dock.hidden){closeButton.focus();return;}
  previousFocus=dock.ownerDocument.activeElement;
  selected=Math.max(0,order.indexOf(current()));solved.checked=false;dock.hidden=false;
  dock.ownerDocument.body.classList.add('level-preview-open');onVisibility(true);refresh();closeButton.focus({preventScroll:true});
 }};
}
root.LightLevelPreview={create};
})(globalThis);
