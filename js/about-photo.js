// About: foto jas di depan, foto kedua muncul seperti lensa di titik kursor atau sentuhan.
(()=>{
const box=document.querySelector('#about-photo');if(!box)return;
const alt=box.querySelector('.about-alt'),ring=box.querySelector('.reveal-ring');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let x=0,y=0,tx=0,ty=0,r=0,tr=0,run=false,hold;
const max=()=>Math.min(170,box.clientWidth*.36);
const paint=()=>{alt.style.setProperty('--rx',x+'px');alt.style.setProperty('--ry',y+'px');alt.style.setProperty('--r',r+'px');
 ring.style.cssText=`width:${r*2}px;height:${r*2}px;transform:translate(${x-r}px,${y-r}px);opacity:${Math.min(1,r/30)}`};
const tick=()=>{const k=calm?1:.16;x+=(tx-x)*k;y+=(ty-y)*k;r+=(tr-r)*(calm?1:.14);paint();
 run=Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(tr-r)>.4;if(run)requestAnimationFrame(tick);else{x=tx;y=ty;r=tr;paint()}};
const go=()=>{if(!run){run=true;requestAnimationFrame(tick)}};
const at=(e,first)=>{const b=box.getBoundingClientRect();tx=e.clientX-b.left;ty=e.clientY-b.top;if(first||r<2){x=tx;y=ty}tr=max();clearTimeout(hold);go()};
const out=()=>{tr=0;go()};
box.addEventListener('pointerenter',e=>at(e,true));
box.addEventListener('pointermove',e=>at(e));
box.addEventListener('pointerdown',e=>at(e,r<2));
box.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')out()});
// sentuhan: lensa bertahan sebentar setelah jari diangkat
['pointerup','pointercancel'].forEach(n=>box.addEventListener(n,e=>{if(e.pointerType!=='mouse'){clearTimeout(hold);hold=setTimeout(out,1400)}}));
addEventListener('resize',()=>{if(tr)tr=max();go()});
})();
