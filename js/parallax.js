// Cahaya lembut dengan kecepatan parallax berbeda.
(()=>{
const base=document.querySelector('#ambient-canvas');if(!base)return;
const c=document.createElement('canvas'),g=c.getContext('2d');c.setAttribute('aria-hidden','true');
c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none';c.style.zIndex=getComputedStyle(base).zIndex;base.after(c);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;let W,H,mx=0,sx=0;
const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight;
};
size();addEventListener('resize',size);addEventListener('pointermove',e=>mx=e.clientX/W-.5,{passive:true});
const wrap=(v,m)=>((v%m)+m)%m;
function frame(ms){
 const t=calm?0:ms/1000,y0=calm?0:scrollY,light=document.documentElement.dataset.theme==='light';sx+=((calm?0:mx)-sx)*.05;
 const cols=light?['124,58,237','219,39,119','79,70,229']:['167,139,250','244,171,252','125,160,252'];
 g.clearRect(0,0,W,H);
 [[.2,.3,.12],[.85,.7,-.18],[.5,1.1,.28]].forEach(([x,y,v],i)=>{const px=x*W+Math.sin(t*.1+i*2)*60-sx*80,py=wrap(y*H-y0*v,H*1.6)-H*.3,r=Math.max(W,H)*.32,gr=g.createRadialGradient(px,py,0,px,py,r);
  gr.addColorStop(0,`rgba(${cols[i]},${light?.13:.16})`);gr.addColorStop(1,`rgba(${cols[i]},0)`);g.fillStyle=gr;g.fillRect(px-r,py-r,r*2,r*2)});
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();
