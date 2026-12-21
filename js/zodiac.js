// Rasi zodiak tersembunyi (bentuk disederhanakan) dan ornamen langit.
(()=>{
const base=document.querySelector('#ambient-canvas');if(!base)return;
const c=document.createElement('canvas'),g=c.getContext('2d');c.setAttribute('aria-hidden','true');
c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none';
c.style.zIndex=getComputedStyle(base).zIndex;base.after(c);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const Z=[['ARIES','♈','10,62 45,38 72,36 88,50'],['TAURUS','♉','8,12 42,45 55,58 72,66 92,70|20,40 42,45|55,58 48,82'],
['GEMINI','♊','20,15 32,40 38,65 30,88|52,8 62,35 70,62 82,84|32,40 62,35'],['CANCER','♋','50,8 52,40 58,55 85,85|58,55 20,82'],
['LEO','♌','75,12 60,8 52,24 62,40 72,58 30,66 8,82 28,45 62,40'],['VIRGO','♍','10,20 32,35 50,50 68,42 90,28|50,50 45,72 22,88|68,42 75,70 92,84'],
['LIBRA','♎','50,10 20,42 30,80|50,10 80,40 68,85|20,42 80,40'],['SCORPIO','♏','88,8 78,25 90,40|78,25 58,35 48,48 42,68 34,85 16,88 8,74 18,64'],
['SAGITTARIUS','♐','15,55 30,40 50,45 45,70 25,75 15,55|50,45 68,30 88,38 72,55 50,45|68,30 62,10'],
['CAPRICORN','♑','8,25 35,35 65,32 92,18 70,62 48,82 28,58 8,25'],['AQUARIUS','♒','8,20 30,32 48,22 62,42 55,60 72,72 66,90|48,22 75,18 94,35'],
['PISCES','♓','12,12 24,22 18,36 6,28 12,12|18,36 34,60 50,88 66,70 80,52 92,46 94,32 82,30 80,52']]
.map(([name,sym,d],i)=>({name,sym:sym+'\uFE0E',i,a:0,lines:d.split('|').map(l=>l.split(' ').map(p=>p.split(',').map(Number)))}));
const R=Math.random;let W,H,spark=[],dust=[],meteor=null,next=2,px=-999,py=-999,until=0,last=0;
function size(){const d=Math.min(devicePixelRatio||1,1.6);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);
 const make=n=>Array.from({length:n},()=>({x:R()*W,y:R()*H,p:R()*6.28,s:.4+R()}));spark=make(W<700?14:30);dust=make(W<700?70:190)}
addEventListener('resize',size,{passive:true});size();
const point=e=>{px=e.clientX;py=e.clientY;until=performance.now()+(e.pointerType==='mouse'?1e9:2200)};
addEventListener('pointermove',point,{passive:true});addEventListener('pointerdown',point,{passive:true});
document.documentElement.addEventListener('mouseleave',()=>until=0);
function frame(ms){
 const t=calm?0:ms/1000,dt=Math.min(.05,(ms-last)/1000);last=ms;
 const light=document.documentElement.dataset.theme==='light',col=light?'91,33,182':'226,213,255',gold=light?'147,80,190':'255,226,188';
 g.clearRect(0,0,W,H);
 dust.forEach(s=>{g.fillStyle=`rgba(${col},${.2+.25*Math.sin(t*.9+s.p)**2})`;g.fillRect((s.x+t*3*s.s)%W,(((s.y-scrollY*.04*s.s)%H)+H)%H,s.s,s.s)});
 spark.forEach(s=>{const k=.5+.5*Math.sin(t*s.s+s.p),r=2+k*k*6,y=(((s.y-scrollY*.1)%H)+H)%H;g.fillStyle=`rgba(${s.p>4?gold:col},${.15+k*.6})`;
  g.beginPath();g.moveTo(s.x,y-r);g.quadraticCurveTo(s.x,y,s.x+r,y);g.quadraticCurveTo(s.x,y,s.x,y+r);g.quadraticCurveTo(s.x,y,s.x-r,y);g.quadraticCurveTo(s.x,y,s.x,y-r);g.fill()});
 if(!calm){if(!meteor&&t>next)meteor={x:W*(.2+R()*.8),y:R()*H*.5,l:0};
  if(meteor){meteor.l+=dt;const x=meteor.x-meteor.l*520,y=meteor.y+meteor.l*260,gr=g.createLinearGradient(x,y,x+110,y-55),a=Math.sin(Math.min(1,meteor.l/1.1)*Math.PI);
   gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(1,`rgba(${col},0)`);g.strokeStyle=gr;g.lineWidth=1.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+110,y-55);g.stroke();
   if(meteor.l>1.1){meteor=null;next=t+2+R()*4}}}
 const cols=W<700?2:4,rows=12/cols,world=H*(W<700?2.4:1.25),cw=W/cols,S=Math.min(cw*.72,210);
 Z.forEach(z=>{const cx=(z.i%cols+.5)*cw,cy=((((Math.floor(z.i/cols)+.5)*world/rows-scrollY*.15)%world)+world)%world;
  const on=performance.now()<until&&Math.hypot(px-cx,py-cy)<S*.7;z.a+=((on?1:0)-z.a)*(on?.07:.03);if(z.a<.01)return;
  const at=p=>[cx+(p[0]-50)*S/100,cy+(p[1]-50)*S/100];
  const gl=g.createRadialGradient(cx,cy,0,cx,cy,S*.75);gl.addColorStop(0,`rgba(139,92,246,${z.a*.22})`);gl.addColorStop(1,'rgba(139,92,246,0)');g.fillStyle=gl;g.fillRect(cx-S,cy-S,S*2,S*2);
  g.textAlign='center';g.textBaseline='middle';g.font=`${S*.6}px serif`;g.fillStyle=`rgba(${col},${z.a*.12})`;g.fillText(z.sym,cx,cy);
  z.lines.forEach(l=>{g.strokeStyle=`rgba(${col},${z.a*.75})`;g.lineWidth=1;g.beginPath();g.moveTo(...at(l[0]));
   const n=(l.length-1)*Math.min(1,z.a*1.15);for(let i=1;i<=Math.ceil(n);i++){const a=at(l[i-1]),b=at(l[i]),k=Math.min(1,n-i+1);g.lineTo(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k)}g.stroke();
   l.forEach(p=>{const [x,y]=at(p);g.fillStyle=`rgba(${gold},${z.a*.2})`;g.beginPath();g.arc(x,y,7,0,6.29);g.fill();g.fillStyle=`rgba(${col},${z.a})`;g.beginPath();g.arc(x,y,2.2,0,6.29);g.fill()})});
  g.font="11px 'DM Mono',monospace";g.fillStyle=`rgba(${col},${z.a*.9})`;g.fillText(z.sym+'  '+z.name,cx,cy+S*.47)});
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();
