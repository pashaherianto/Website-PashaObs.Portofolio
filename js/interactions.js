// Liquid Glass: pantulan mengikuti mouse atau jari, plus efek tekan.
(()=>{
const SEL='.btn,.project,.float-card,.skill-list span,.service,.topbar,.about-visual,.nav .contact-link,#theme-toggle,.menu-toggle';
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll(SEL).forEach(el=>{
 el.classList.add('glass');
 if(el.matches('.btn,.skill-list span,.contact-link,#theme-toggle,.menu-toggle'))el.classList.add('gc');
 const move=e=>{const b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
  el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%');el.classList.add('lit');
  if(!calm&&el.classList.contains('project'))el.style.rotate=`${.5-y} ${x-.5} 0 ${Math.hypot(x-.5,y-.5)*7}deg`};
 const off=()=>{el.classList.remove('lit','pressed');el.style.rotate=''};
 el.addEventListener('pointermove',move,{passive:true});
 let hold;
 el.addEventListener('pointerdown',e=>{clearTimeout(hold);move(e);el.classList.add('pressed');
  if(el.classList.contains('gc')&&!calm){const r=el.getBoundingClientRect(),d=document.createElement('i');d.className='ripple';
   d.style.left=e.clientX-r.left+'px';d.style.top=e.clientY-r.top+'px';el.append(d);setTimeout(()=>d.remove(),750)}},{passive:true});
 // di layar sentuh, efek ditahan sebentar agar sempat terlihat setelah jari diangkat
 const release=e=>{if(e.pointerType==='mouse')return el.classList.remove('pressed');
  setTimeout(()=>el.classList.remove('pressed'),180);clearTimeout(hold);hold=setTimeout(off,700)};
 el.addEventListener('pointerup',release);el.addEventListener('pointercancel',release);
 el.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')off()});
});
// judul: kilau logam mengikuti pointer atau jari
document.querySelectorAll('h1,h2').forEach(h=>{
 const at=e=>{const r=h.getBoundingClientRect();h.style.setProperty('--hx',e.clientX-r.left+'px');h.style.setProperty('--hy',e.clientY-r.top+'px');h.classList.add('hot')};
 h.addEventListener('pointermove',at,{passive:true});h.addEventListener('pointerdown',at,{passive:true});
 const off=()=>{h.style.removeProperty('--hx');h.style.removeProperty('--hy');h.classList.remove('hot')};
 h.addEventListener('pointerleave',off);h.addEventListener('pointerup',e=>e.pointerType!=='mouse'&&setTimeout(off,900));
});
const bar=document.querySelector('.topbar'),f=()=>bar.classList.toggle('scrolled',scrollY>30);
addEventListener('scroll',f,{passive:true});f();
})();
