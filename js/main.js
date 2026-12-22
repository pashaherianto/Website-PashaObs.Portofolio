(()=>{
const $=q=>document.querySelector(q), root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const bg=$('#ambient-canvas'), fx=$('#transition-canvas'), sc=$('#sphere'), copy=$('.hero-copy');
const g=bg.getContext('2d'), f=fx.getContext('2d'), o=sc.getContext('2d');
const TAU=Math.PI*2, clamp=v=>Math.max(0,Math.min(1,v)), rnd=Math.random;
const ptr={x:-999,y:-999};
let W,H,D,SW,SH,stars=[],pts=[],bits=null,progress=0,orb=[];

function fit(c,x,w,h){c.width=w*D;c.height=h*D;x.setTransform(D,0,0,D,0,0)}
function size(){
  const nw=innerWidth, rebuild=nw!==W;
  W=nw;H=innerHeight;D=Math.min(devicePixelRatio||1,W<700?1.5:1.75);
  fit(bg,g,W,H);fit(fx,f,W,H);
  SW=sc.clientWidth;SH=sc.clientHeight;fit(sc,o,SW,SH);
  if(rebuild)stars=Array.from({length:Math.min(150,Math.max(55,W*H/11000|0))},(_,i)=>({x:rnd()*W,y:rnd()*H,z:.35+(i%3)*.32,p:rnd()*TAU,big:i%17===0}));
  bits=null;
}

// bola: distribusi Fibonacci, tiap node terhubung ke 2 tetangga terdekat
const N=innerWidth<700?110:190;
const nodes=Array.from({length:N},(_,i)=>{const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;return{x:Math.cos(a)*r,y,z:Math.sin(a)*r,s:i%13?.7+rnd()*.8:2.6}});
const seen=new Set(),edges=[];
nodes.forEach((a,i)=>nodes.map((b,j)=>[Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z),j]).sort((p,q)=>p[0]-q[0]).slice(1,3+(i%5===0)).forEach(([,j])=>{const k=Math.min(i,j)+'-'+Math.max(i,j);if(!seen.has(k)){seen.add(k);edges.push([i,j])}}));
const halo=Array.from({length:50},()=>({a:rnd()*TAU,y:rnd()*2-1,r:1.15+rnd()*.25}));
let yaw=0,pitch=-.2,vx=0,vy=0,drag=null,mouse=null;
sc.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};vx=vy=0;sc.setPointerCapture(e.pointerId)});
sc.addEventListener('pointermove',e=>{const b=sc.getBoundingClientRect();mouse={x:e.clientX-b.left,y:e.clientY-b.top};if(!drag)return;vx=(e.clientX-drag.x)*.006;vy=(e.clientY-drag.y)*.005;yaw+=vx;pitch+=vy;drag={x:e.clientX,y:e.clientY}});
['pointerup','pointercancel','lostpointercapture'].forEach(n=>sc.addEventListener(n,()=>drag=null));
sc.addEventListener('pointerleave',()=>mouse=null);
sc.addEventListener('keydown',e=>{const k={ArrowLeft:[-.04,0],ArrowRight:[.04,0],ArrowUp:[0,-.03],ArrowDown:[0,.03]}[e.key];if(k){e.preventDefault();[vx,vy]=k}});

function sphere(t,dark){
  if(sc.getBoundingClientRect().bottom<0)return;
  if(!drag){yaw+=vx+(reduced?0:.0014);pitch+=vy;vx*=.94;vy*=.94}
  pitch=Math.max(-.9,Math.min(.9,pitch));
  const tilt=!drag&&mouse?(mouse.x/SW-.5)*.18:0;
  const cy=Math.cos(yaw+tilt),sy=Math.sin(yaw+tilt),cp=Math.cos(pitch),sp=Math.sin(pitch),R=Math.min(SW,SH)*.38;
  const project=n=>{const x=n.x*cy+n.z*sy,z0=n.z*cy-n.x*sy,y=n.y*cp-z0*sp,z=n.y*sp+z0*cp,k=3.2/(3.2-z);return{x:SW/2+x*R*k,y:SH/2+y*R*k,d:clamp((z+1)/2),k}};
  const col=dark?'205,200,255':'86,72,140', P=nodes.map(project);
  o.clearRect(0,0,SW,SH);
  const bx=sc.getBoundingClientRect();orb=P.map(p=>[p.x+bx.left,p.y+bx.top+scrollY]);
  window.cards&&window.cards(o,sc,project,nodes,dark);
  if(window.glSphere&&window.glSphere(SW,SH,yaw+tilt,pitch,reduced?0:t,mouse,dark))return;
  const gl=o.createRadialGradient(SW/2,SH/2,0,SW/2,SH/2,R*1.35);
  gl.addColorStop(0,'rgba(150,140,230,.16)');gl.addColorStop(1,'rgba(150,140,230,0)');
  o.fillStyle=gl;o.fillRect(0,0,SW,SH);
  o.lineWidth=.7;
  edges.forEach(([i,j])=>{const a=P[i],b=P[j];o.strokeStyle=`rgba(${col},${.05+(a.d+b.d)*.22})`;o.beginPath();o.moveTo(a.x,a.y);o.lineTo(b.x,b.y);o.stroke()});
  P.forEach((p,i)=>{const n=nodes[i],near=mouse?clamp(1-Math.hypot(p.x-mouse.x,p.y-mouse.y)/70):0,r=n.s*p.k*(.6+p.d*.7)+near*2;
    o.fillStyle=`rgba(${col},${clamp(.15+p.d*.8+near)})`;o.beginPath();o.arc(p.x,p.y,r,0,TAU);o.fill();
    if(n.s>2||near>.5){o.fillStyle=`rgba(${col},${.04+p.d*.1})`;o.beginPath();o.arc(p.x,p.y,r*4,0,TAU);o.fill()}});
  halo.forEach(h=>{const a=h.a+t*.05,r=Math.sqrt(1-h.y*h.y)*h.r,p=project({x:Math.cos(a)*r,y:h.y*h.r,z:Math.sin(a)*r});o.fillStyle=`rgba(${col},${.1+p.d*.35})`;o.fillRect(p.x,p.y,1.2,1.2)});
}

// ambil partikel dari bentuk huruf hero yang sebenarnya
function sample(){
  const c=document.createElement('canvas');c.width=W;c.height=H*2;
  const x=c.getContext('2d',{willReadFrequently:true}),walk=document.createTreeWalker(copy,NodeFilter.SHOW_TEXT),range=document.createRange();
  let n;while(n=walk.nextNode()){const st=getComputedStyle(n.parentElement);x.font=`${st.fontWeight} ${st.fontSize} ${st.fontFamily}`;x.textBaseline='middle';
    for(const m of n.data.matchAll(/\S+/g)){range.setStart(n,m.index);range.setEnd(n,m.index+m[0].length);const r=range.getBoundingClientRect();
      x.fillText(st.textTransform==='uppercase'?m[0].toUpperCase():st.textTransform==='lowercase'?m[0].toLowerCase():m[0],r.left,r.top+scrollY+r.height/2,r.width)}}
  const a=x.getImageData(0,0,W,H*2).data,all=[];
  for(let y=0;y<H*2;y+=4)for(let i=0;i<W;i+=4)if(a[(y*W+i)*4+3]>120)all.push([i,y]);
  const step=Math.max(1,all.length/(W<700?700:1600)),out=[];
  for(let i=0;i<all.length;i+=step){const [px,py]=all[i|0];out.push({x:px,y:py,s:stars[rnd()*stars.length|0],d:rnd()*.3,bend:(rnd()-.5)*90})}
  orb.forEach(([x,y])=>out.push({x,y,s:stars[rnd()*stars.length|0],d:rnd()*.3,bend:(rnd()-.5)*90}));
  return out;
}

function frame(ms){
  const t=ms/1000,dark=root.dataset.theme==='dark',col=dark?'214,208,250':'96,82,145',m=reduced?0:1;
  g.clearRect(0,0,W,H);
  pts=stars.map(s=>{let x=s.x+Math.sin(t*.12+s.p)*14*s.z*m,y=(((s.y-scrollY*s.z*.08*m)%H)+H)%H+Math.cos(t*.1+s.p*2)*10*m;
    const dx=x-ptr.x,dy=y-ptr.y,l=Math.hypot(dx,dy)||1,k=clamp(1-l/170)*24*s.z*m;const px=ptr.x<0?0:(ptr.x/W-.5)*18*s.z*m;return{x:x+dx/l*k-px,y:y+dy/l*k,s}});
  pts.forEach(p=>{const l=Math.hypot(p.x-ptr.x,p.y-ptr.y);if(l<150){g.strokeStyle=`rgba(216,180,254,${(1-l/150)*.45})`;g.beginPath();g.moveTo(ptr.x,ptr.y);g.lineTo(p.x,p.y);g.stroke();g.fillStyle=`rgba(245,240,255,${1-l/150})`;g.beginPath();g.arc(p.x,p.y,2.2,0,TAU);g.fill()}});
  g.lineWidth=.6;
  pts.forEach((a,i)=>{for(let j=i+1;j<pts.length;j++){const b=pts[j];if(a.s.z!==b.s.z)continue;const l=Math.hypot(a.x-b.x,a.y-b.y);if(l<125){g.strokeStyle=`rgba(${col},${(1-l/125)*.17})`;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}}
    const tw=a.s.big?.65+Math.sin(t*.8+a.s.p)*.35*m:.55;g.fillStyle=a.s.big?`rgba(255,226,188,${tw})`:`rgba(${col},${tw*a.s.z})`;g.beginPath();g.arc(a.x,a.y,a.s.big?2:a.s.z*1.4,0,TAU);g.fill()});
  f.clearRect(0,0,W,H);
  if(!reduced&&progress>.005&&progress<.999){
    bits=bits||sample();const map=new Map(pts.map(p=>[p.s,p]));
    bits.forEach(b=>{const k=clamp((progress-b.d*.6)/.75),e=k*k*(3-2*k),to=map.get(b.s),y0=b.y-scrollY;if(!to)return;
      f.fillStyle=`rgba(${col},${clamp(progress*8)*(1-clamp((k-.75)*4))*.9})`;
      f.fillRect(b.x+(to.x-b.x)*e+Math.sin(e*Math.PI)*b.bend,y0+(to.y-y0)*e,1.6,1.6)});
  }
  sphere(t,dark);requestAnimationFrame(frame);
}

// bintang pengganti planet pada kartu proyek dan About
document.querySelectorAll('.project-visual,.about-visual').forEach((el,n)=>{
  const p=Array.from({length:11},(_,i)=>[40+((i*97+n*53)%320),45+((i*61+n*89+i*i*17)%210)]).sort((a,b)=>a[0]-b[0]);
  el.insertAdjacentHTML('afterbegin',`<svg class="sky" viewBox="0 0 400 300" aria-hidden="true"><polyline points="${p.filter((_,i)=>i%4!==3).join(' ')}" fill="none" stroke="#bdb4ee" stroke-opacity=".4" stroke-width=".8"/>${p.map((q,i)=>`<circle cx="${q[0]}" cy="${q[1]}" r="${i%4?1.8:3.5}" fill="${i===5?'#ffe2bc':'#e8e5ff'}"/>`).join('')}</svg>`)});

addEventListener('pointermove',e=>{ptr.x=e.clientX;ptr.y=e.clientY},{passive:true});
addEventListener('touchmove',e=>{ptr.x=e.touches[0].clientX;ptr.y=e.touches[0].clientY},{passive:true});
['touchend','pointerleave'].forEach(n=>addEventListener(n,()=>ptr.x=ptr.y=-999));
let timer;addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(size,150)});
size();requestAnimationFrame(frame);
document.fonts.ready.then(()=>{size();window.ScrollTrigger&&ScrollTrigger.refresh()});

try{const v=localStorage.getItem('pasha-theme');if(v)root.dataset.theme=v}catch(e){}
$('#theme-toggle').onclick=()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('pasha-theme',root.dataset.theme)}catch(e){}};
const btn=$('.menu-toggle'),nav=$('.nav');
btn.onclick=()=>btn.setAttribute('aria-expanded',nav.classList.toggle('open'));
let lenis;
const hasGsap=window.gsap&&window.ScrollTrigger;
if(hasGsap)gsap.registerPlugin(ScrollTrigger);
if(window.Lenis&&!reduced){lenis=new Lenis({duration:1.15,wheelMultiplier:.9});
  if(hasGsap){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
  else requestAnimationFrame(function r(t){lenis.raf(t);requestAnimationFrame(r)})}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{nav.classList.remove('open');btn.setAttribute('aria-expanded','false');if(lenis){e.preventDefault();lenis.scrollTo(a.getAttribute('href'))}}));

const setProgress=p=>{progress=p;if(!reduced){const k=clamp(p*2.5);sc.parentElement.style.opacity=W>850?1-clamp(p*1.6):1;copy.style.opacity=1-k;copy.style.filter=k?`blur(${k*8}px)`:'';copy.style.pointerEvents=k>.9?'none':''}};
if(hasGsap){
  ScrollTrigger.create({trigger:'.hero',start:()=>innerWidth>850?'top top':'38% top',end:()=>innerWidth>850?'70% top':'92% top',onUpdate:s=>setProgress(s.progress),onRefresh:s=>setProgress(s.progress)});
  if(!reduced){
    gsap.from('.hero-copy > *',{y:22,opacity:0,duration:1,stagger:.12,ease:'power3.out'});
    gsap.utils.toArray('.reveal').forEach(el=>gsap.from(el,{opacity:0,y:30,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%'}}));
  }
}else addEventListener('scroll',()=>setProgress(clamp(scrollY/($('.hero').offsetHeight*.7))),{passive:true});
if(window.RoughNotation){const a=RoughNotation.annotate($('#rough-word'),{type:'underline',color:'#b3a4e6',strokeWidth:2,padding:3});
  new IntersectionObserver((e,ob)=>{if(e[0].isIntersecting){a.show();ob.disconnect()}}).observe($('#rough-word'))}
})();
