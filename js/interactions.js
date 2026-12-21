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
 el.addEventListener('pointerdown',e=>{move(e);el.classList.add('pressed')},{passive:true});
 el.addEventListener('pointerup',e=>e.pointerType==='mouse'?el.classList.remove('pressed'):setTimeout(off,220));
 el.addEventListener('pointercancel',off);el.addEventListener('pointerleave',off);
});
const bar=document.querySelector('.topbar'),f=()=>bar.classList.toggle('scrolled',scrollY>30);
addEventListener('scroll',f,{passive:true});f();
})();
