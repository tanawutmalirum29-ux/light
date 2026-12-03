/* Read-only level browser. Selecting a card never sends a level-change command. */
(function(root){'use strict';
function create(dialog,{levels,order,lessons,campaign,current,paint,onVisibility}){
 const get=id=>dialog.querySelector('#preview-'+id), canvas=get('canvas'), list=get('list'),
 search=get('search'), scope=get('scope'), solved=get('solved'), closeButton=get('close'), zoomButton=get('zoom');
 let selected=0, matches=[], buttons=new Map(), openState=false, previousFocus=null;
 const number=i=>i<campaign?'ด่าน '+(i+1):'Archive '+(i-campaign+1);
 const heading=i=>number(i)+' · '+levels[order[i]].name;
 function visible(on){if(on===openState)return;openState=on;onVisibility(on);}
 function syncSelection(scroll=false){
  const i=selected, id=order[i], slot=matches.indexOf(i);
  get('previous').disabled=slot<=0;get('next').disabled=slot<0||slot===matches.length-1;
  const found=slot>=0;
  get('body').hidden=!found;get('empty').hidden=found;zoomButton.disabled=!found;
  if(!found)return;
  const scene=levels[id];get('heading').textContent=heading(i);
  get('summary').textContent=lessons[id].chapter+' · '+scene.targets.length+' จุดรับแสง';
  get('focus').textContent=lessons[id].focus;
  canvas.setAttribute('aria-label',heading(i)+(solved.checked?' แบบแสดงคำตอบ':' แบบก่อนเริ่มเกม'));
  paint(canvas,id,solved.checked);
  for(const [index,button] of buttons){if(index===i)button.setAttribute('aria-current','true');else button.removeAttribute('aria-current');}
  if(scroll)buttons.get(i)?.scrollIntoView({block:'nearest'});
 }
 function select(i,scroll=false){selected=i;syncSelection(scroll);}
 function filter(scroll=false){
  const value=search.value.trim().toLocaleLowerCase(), numeric=/^\d+$/.test(value)?Number(value):null;
  matches=order.map((_,i)=>i).filter(i=>{
   if(scope.value==='campaign'&&i>=campaign||scope.value==='archive'&&i<campaign)return false;
   if(numeric!==null)return scope.value==='archive'?i-campaign+1===numeric:i+1===numeric;
   const id=order[i];return !value||[heading(i),lessons[id].chapter,lessons[id].focus].some(t=>t.toLocaleLowerCase().includes(value));
  });
  const fragment=dialog.ownerDocument.createDocumentFragment();buttons=new Map();
  for(const i of matches){
   const li=dialog.ownerDocument.createElement('li'),button=dialog.ownerDocument.createElement('button');
   button.type='button';button.dataset.index=String(i);button.textContent=heading(i);li.append(button);fragment.append(li);buttons.set(i,button);
  }
  list.replaceChildren(fragment);get('count').textContent=matches.length+' รายการ';
  if(!matches.includes(selected))selected=matches[0]??-1;
  syncSelection(scroll);
 }
 function step(direction){const i=matches.indexOf(selected)+direction;if(i>=0&&i<matches.length)select(matches[i],true);}
 function setZoom(value){
  dialog.dataset.zoom=String(value);zoomButton.setAttribute('aria-pressed',String(value));zoomButton.textContent=value?'ย่อภาพ':'ขยายภาพ';
 }
 function close(){
  if(!dialog.open)return;dialog.close();visible(false);
  if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true});
 }
 closeButton.addEventListener('click',close);
 zoomButton.addEventListener('click',()=>setZoom(dialog.dataset.zoom!=='true'));
 dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
 dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();}});
 dialog.addEventListener('close',()=>{if(!dialog.open)visible(false);});
 dialog.addEventListener('click',e=>{if(e.target===dialog){
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();
 }});
 list.addEventListener('click',e=>{const button=e.target.closest('button[data-index]');if(button)select(Number(button.dataset.index));});
 search.addEventListener('input',()=>filter());scope.addEventListener('change',()=>filter());
 solved.addEventListener('change',()=>syncSelection());
 get('previous').addEventListener('click',()=>step(-1));get('next').addEventListener('click',()=>step(1));
 return {isOpen:()=>openState,close,open(){
  if(dialog.open){closeButton.focus();return;}
  previousFocus=dialog.ownerDocument.activeElement;
  selected=Math.max(0,order.indexOf(current()));
  search.value='';scope.value=selected>=campaign?'archive':'campaign';solved.checked=false;setZoom(false);
  dialog.showModal();visible(true);filter(true);closeButton.focus({preventScroll:true});
 }};
}
root.LightLevelPreview={create};
})(globalThis);
