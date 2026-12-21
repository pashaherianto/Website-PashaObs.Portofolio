// Bola rasi bintang WebGL. Jika gagal, main.js memakai kanvas 2D.
(()=>{
const host=document.querySelector('.hero-art');if(!window.THREE||!host)return;
let r;try{r=new THREE.WebGLRenderer({alpha:true,antialias:true})}catch(e){return}
const T=THREE,cv=r.domElement;cv.id='gl';cv.setAttribute('aria-hidden','true');host.prepend(cv);
let lost=false,w=0,h=0;cv.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;cv.hidden=true});
const scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,20),ball=new T.Group();cam.position.z=4.6;scene.add(ball);
const N=innerWidth<700?140:240,P=[],size=[],phase=[];
for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,q=Math.sqrt(1-y*y),a=i*2.39996;P.push(new T.Vector3(Math.cos(a)*q,y,Math.sin(a)*q));size.push(i%14?3+Math.random()*3:11)}
for(let i=0;i<90;i++){P.push(new T.Vector3().randomDirection().multiplyScalar(1.12+Math.random()*.3));size.push(1.8)}
P.forEach(()=>phase.push(Math.random()*6.28));
const L=[],seen=new Set();
for(let i=0;i<N;i++)P.slice(0,N).map((p,j)=>[p.distanceToSquared(P[i]),j]).sort((a,b)=>a[0]-b[0]).slice(1,3+(i%5==0)).forEach(([,j])=>{const k=Math.min(i,j)+':'+Math.max(i,j);if(!seen.has(k)){seen.add(k);L.push(P[i],P[j])}});
const u={t:{value:0},dpr:{value:1},m:{value:new T.Vector2(9,9)},c:{value:new T.Color()}};
const depth='vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;d=smoothstep(-5.7,-3.5,v.z);';
const mat=(vs,fs)=>new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,vertexShader:vs,fragmentShader:'uniform vec3 c;varying float d;'+fs});
const pg=new T.BufferGeometry().setFromPoints(P);
pg.setAttribute('s',new T.Float32BufferAttribute(size,1));pg.setAttribute('p',new T.Float32BufferAttribute(phase,1));
const pm=mat('attribute float s,p;uniform float t,dpr;uniform vec2 m;varying float d,a;void main(){'+depth+'float n=1.-smoothstep(0.,.22,distance(gl_Position.xy/gl_Position.w,m));float pulse=pow(max(0.,sin(t*.9-position.y*3.)),8.);a=.7+.3*sin(t*1.6+p)+n+pulse*.6;gl_PointSize=s*dpr*(.6+d)*(1.+n+pulse*.35)*2.;}',
 'varying float a;void main(){float l=length(gl_PointCoord-.5)*2.;float g=smoothstep(.45,.1,l)+.35*pow(max(0.,1.-l),2.);gl_FragColor=vec4(c,g*a*(.2+.8*d));}');
const lm=mat('varying float d;void main(){'+depth+'}','void main(){gl_FragColor=vec4(c*.85,.06+.45*d);}');
ball.add(new T.Points(pg,pm),new T.LineSegments(new T.BufferGeometry().setFromPoints(L),lm));
window.glSphere=(W,H,yaw,pitch,t,mouse,dark)=>{
 if(lost)return false;
 if(W!==w||H!==h){w=W;h=H;const d=Math.min(devicePixelRatio||1,W<500?1.5:1.75);u.dpr.value=d;r.setPixelRatio(d);r.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
 ball.rotation.set(pitch,yaw,0);u.t.value=t;u.c.value.set(dark?0xd8c8ff:0x5b35b5);
 u.m.value.set(mouse?mouse.x/W*2-1:9,mouse?1-mouse.y/H*2:9);r.render(scene,cam);return true};
})();
