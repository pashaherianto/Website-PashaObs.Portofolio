// Globe cakrawala di Contact: terbentuk saat di-scroll, dengan bintang tautan.
(()=>{
const sec=document.querySelector('.contact');if(!sec)return;
const LINKS=[['GitHub','https://github.com/pashaherianto',-.62,-.5],['Instagram','https://www.instagram.com/_pashrnt',-.24,-.76],
['LinkedIn','https://www.linkedin.com/in/muhammad-pasha-4059a7388',.24,-.64],['Email','mailto:pasha.herianto1@gmail.com',.62,-.42]];
const box=document.createElement('div');box.className='horizon';const c=document.createElement('canvas'),g=c.getContext('2d');c.setAttribute('aria-hidden','true');box.append(c);sec.append(box);
const stars=LINKS.map(([name,url,x,y])=>{const a=document.createElement('a');a.className='star-link';a.href=url;a.setAttribute('aria-label',name);a.innerHTML=`<img src="assets/icons/${name.toLowerCase()}.svg" alt="" draggable="false"><span>${name} ↗</span>`;
 if(url.startsWith('http')){a.target='_blank';a.rel='noopener noreferrer'}
 // di layar sentuh: ketukan pertama menampilkan label, ketukan kedua membuka tautan
 let type='';a.addEventListener('pointerdown',e=>type=e.pointerType);
 a.addEventListener('click',e=>{if(type==='touch'&&!a.classList.contains('open')){e.preventDefault();stars.forEach(s=>s.a.classList.remove('open'));a.classList.add('open')}});
 box.append(a);return{a,x,y,z:Math.sqrt(1-x*x-y*y)}});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.star-link'))stars.forEach(s=>s.a.classList.remove('open'))});
const N=170,nodes=Array.from({length:N},(_,i)=>{const y=1-2*(i+.5)/N,q=Math.sqrt(1-y*y),t=i*2.39996;return{x:Math.cos(t)*q,y,z:Math.sin(t)*q,sx:Math.random(),sy:Math.random()}});
const edges=[];nodes.forEach((a,i)=>nodes.map((b,j)=>[Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z),j]).sort((p,q)=>p[0]-q[0]).slice(1,4).forEach(([,j])=>{if(j>i)edges.push([i,j])}));
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let visible=false,yaw=0,drag=null,held=0,clock=0;
c.addEventListener('pointerdown',e=>{drag=e.clientX;c.setPointerCapture(e.pointerId)});
c.addEventListener('pointermove',e=>{if(drag!==null){held+=(e.clientX-drag)*.006;drag=e.clientX}});
['pointerup','pointercancel','lostpointercapture'].forEach(n=>c.addEventListener(n,()=>drag=null));
function frame(){
 if(!visible)return;
 const w=box.clientWidth,h=box.clientHeight,d=Math.min(devicePixelRatio||1,1.5);
 if(c.width!==Math.round(w*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
 g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
 const paused=box.querySelector('.star-link:hover,.star-link:focus-visible,.star-link.open');
 if(!paused&&!calm)clock+=.005;
 if(drag===null&&!paused)held*=.95;
 yaw=Math.sin(clock)*.22+held;
 const R=Math.min(w*.48,h-40),cy=h+10,cs=Math.cos(yaw),sn=Math.sin(yaw);
 const form=calm?1:Math.max(0,Math.min(1,(innerHeight-box.getBoundingClientRect().top)/(h*.9))),e=form*form*(3-2*form);
 const at=n=>({x:w/2+(n.x*cs+n.z*sn)*R,y:cy+n.y*R,z:n.z*cs-n.x*sn});
 const P=nodes.map(n=>{const p=at(n);p.x=n.sx*w+(p.x-n.sx*w)*e;p.y=n.sy*h+(p.y-n.sy*h)*e;return p});
 g.lineWidth=.7;edges.forEach(([i,j])=>{g.strokeStyle=`rgba(196,181,253,${(.08+(P[i].z+1)*.14)*e*e})`;g.beginPath();g.moveTo(P[i].x,P[i].y);g.lineTo(P[j].x,P[j].y);g.stroke()});
 P.forEach((p,i)=>{g.fillStyle=`rgba(226,213,255,${.2+(p.z+1)*.3})`;g.beginPath();g.arc(p.x,p.y,i%11?1.3:2.6,0,6.29);g.fill()});
 stars.forEach(s=>{const p=at(s),on=p.z>.15&&e>.85;s.a.style.left=p.x+'px';s.a.style.top=p.y+'px';s.a.classList.toggle('away',!on)});
 requestAnimationFrame(frame)}
new IntersectionObserver(([x])=>{const was=visible;visible=x.isIntersecting;if(visible&&!was)frame()}).observe(box);
})();
