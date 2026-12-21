// Gerak "tetesan air": tombol kenyal dan gelembung yang mengalir antar menu.
(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const spring=(o,k,target,stiff,damp)=>{o['v'+k]=((o['v'+k]||0)+(target-o[k])*stiff)*damp;o[k]+=o['v'+k]};
// 1. tombol dan kartu: tertarik ke arah jari, gepeng saat ditekan, lalu bergoyang
document.querySelectorAll('.btn,.contact-link,#theme-toggle,.menu-toggle,.skill-list span,.float-card').forEach(el=>{
 const s={sx:1,sy:1,x:0,y:0},t={sx:1,sy:1,x:0,y:0},card=el.classList.contains('float-card');let run=false;
 const tick=()=>{spring(s,'sx',t.sx,.2,.8);spring(s,'sy',t.sy,.14,.83);spring(s,'x',t.x,.16,.78);spring(s,'y',t.y,.16,.78);
  el.style.scale=`${s.sx} ${s.sy}`;if(!card)el.style.translate=`${s.x}px ${s.y}px`;
  run=['sx','sy','x','y'].some(k=>Math.abs(s[k]-t[k])+Math.abs(s['v'+k])>.002);
  if(run)requestAnimationFrame(tick);else if(t.sx===1&&t.x===0){el.style.scale='';if(!card)el.style.translate=''}};
 const go=(sx,sy,x=0,y=0)=>{Object.assign(t,{sx,sy,x,y});if(!run){run=true;requestAnimationFrame(tick)}};
 const lean=(e,sx,sy)=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;go(sx+Math.abs(x)*.07,sy+Math.abs(y)*.07,x*9,y*7)};
 el.addEventListener('pointermove',e=>lean(e,1,1),{passive:true});
 el.addEventListener('pointerdown',e=>lean(e,1.1,.86),{passive:true});
 ['pointerup','pointercancel','pointerleave'].forEach(n=>el.addEventListener(n,()=>{s.vsx=(s.vsx||0)-.035;s.vsy=(s.vsy||0)+.05;go(1,1)}));
});
// 2. gelembung menu: tepi depan bergerak lebih cepat daripada tepi belakang
const nav=document.querySelector('.nav');if(!nav)return;
const drop=document.createElement('i');drop.className='droplet';drop.setAttribute('aria-hidden','true');nav.prepend(drop);
let p=null,goal=null,run=false,idle;
const tick=()=>{
 if(!p){run=false;return}
 const right=goal.l>p.l;spring(p,'l',goal.l,right?.09:.22,.74);spring(p,'r',goal.r,right?.22:.09,.74);spring(p,'t',goal.t,.16,.74);
 const w=Math.max(30,p.r-p.l),squash=Math.max(.7,Math.min(1,(goal.r-goal.l)/w));
 drop.style.cssText=`opacity:1;width:${w}px;height:${goal.h*squash}px;transform:translate(${p.l}px,${p.t+goal.h*(1-squash)/2}px)`;
 run=Math.abs(goal.l-p.l)+Math.abs(goal.r-p.r)+Math.abs(goal.t-p.t)+Math.abs(p.vl)+Math.abs(p.vr)>.3;
 if(run)requestAnimationFrame(tick)};
const aim=a=>{if(!a)return;
 clearTimeout(idle);idle=setTimeout(()=>{drop.style.opacity=0;if(!run)p=null},2500);
 goal={l:a.offsetLeft-12,r:a.offsetLeft+a.offsetWidth+12,t:a.offsetTop-9,h:a.offsetHeight+18};
 if(!p)p={l:goal.l,r:goal.r,t:goal.t};if(!run){run=true;requestAnimationFrame(tick)}};
const pick=e=>aim(document.elementFromPoint(e.clientX,e.clientY)?.closest('.nav a:not(.contact-link)'));
['pointerover','pointerdown','pointermove'].forEach(n=>nav.addEventListener(n,pick,{passive:true}));
nav.addEventListener('focusin',e=>aim(e.target.closest('a:not(.contact-link)')));
const hide=()=>{drop.style.opacity=0;p=null;goal&&(run=false)};
nav.addEventListener('pointerleave',()=>drop.style.opacity=0);addEventListener('resize',hide);
})();
