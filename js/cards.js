// Kartu mengikuti putaran globe, terhubung benang cahaya, dan bisa ditarik.
(()=>{
const list=[...document.querySelectorAll('.float-card')].map((el,i)=>{
 const s={el,at:i?.3:.65,x:0,y:0,vx:0,vy:0,tx:0,ty:0,drag:null};
 el.addEventListener('pointerdown',e=>{e.preventDefault();el.setPointerCapture(e.pointerId);s.drag={x:e.clientX-s.x,y:e.clientY-s.y};s.vx=s.vy=0});
 el.addEventListener('pointermove',e=>{if(s.drag){s.x=e.clientX-s.drag.x;s.y=e.clientY-s.drag.y}});
 ['pointerup','pointercancel','lostpointercapture'].forEach(n=>el.addEventListener(n,()=>s.drag=null));
 return s});
window.cards=(g,canvas,project,nodes,dark)=>{
 const box=canvas.getBoundingClientRect();
 list.forEach(s=>{
  const p=project(nodes[Math.floor(nodes.length*s.at)]),k=innerWidth<700?.12:.24;
  // ikuti bintang jangkar (diredam agar kartu tetap terbaca)
  s.tx+=((p.x-box.width/2)*k-s.tx)*.08;s.ty+=((p.y-box.height/2)*k-s.ty)*.08;
  // lepas: memantul kembali seperti pegas
  if(!s.drag){s.vx=(s.vx-s.x*.07)*.84;s.vy=(s.vy-s.y*.07)*.84;s.x+=s.vx;s.y+=s.vy}
  const r=s.el.getBoundingClientRect(),now=parseFloat(s.el.dataset.dx||0),left=r.left-now;
  const dx=Math.max(8-left,Math.min(innerWidth-8-r.width-left,s.tx+s.x)),dy=s.ty+s.y;
  s.el.dataset.dx=dx;s.el.style.translate=`${dx}px ${dy}px`;
  const cx=r.left+r.width/2-box.left,cy=r.top+r.height/2-box.top,col=dark?'216,180,254':'109,40,217',a=.2+p.d*.6;
  g.strokeStyle=`rgba(${col},${a})`;g.lineWidth=s.drag?1.6:.9;g.beginPath();g.moveTo(p.x,p.y);g.quadraticCurveTo((p.x+cx)/2,(p.y+cy)/2+24,cx,cy);g.stroke();
  g.fillStyle=`rgba(${col},${a+.2})`;g.beginPath();g.arc(p.x,p.y,4,0,6.29);g.fill();
 });
};
})();
