// Works: galeri horizontal, kartu di tengah membesar.
(()=>{
const track=document.querySelector('.project-grid');if(!track)return;
track.className='works-track';track.tabIndex=0;track.setAttribute('aria-label','Galeri karya, geser ke samping');
const slides=[...track.querySelectorAll('.project')].map(p=>{const d=document.createElement('div');d.className='slide';p.before(d);d.append(p);return d});
const nav=document.createElement('div');nav.className='works-nav';
nav.innerHTML=`<button class="works-nav-arrow" aria-label="Karya sebelumnya">←</button><div class="works-dots" aria-live="polite"></div><button class="works-nav-arrow" aria-label="Karya berikutnya">→</button>`;track.after(nav);
const [prev,next]=nav.querySelectorAll('.works-nav-arrow'),dots=nav.querySelector('.works-dots');let active=0;
dots.innerHTML=slides.map((_,i)=>`<button class="works-dot${i===0?' active':''}" type="button" aria-label="Ke proyek ${i+1}" aria-current="${i===0?'true':'false'}">${i+1}</button>`).join('');
const dotButtons=[...dots.querySelectorAll('.works-dot')];
dotButtons.forEach((dot,i)=>dot.onclick=()=>go(i));
const offset=s=>s.offsetLeft+s.offsetWidth/2-track.scrollLeft-track.clientWidth/2;
const go=i=>{const s=slides[Math.max(0,Math.min(slides.length-1,i))];track.scrollBy({left:offset(s),behavior:'smooth'})};
const update=()=>{let best=1e9;slides.forEach((s,i)=>{const o=offset(s),k=Math.max(0,1-Math.abs(o)/s.offsetWidth);
  s.style.scale=.84+.16*k;s.style.opacity=.5+.5*k;const sky=s.querySelector('.sky');if(sky)sky.style.translate=`${-o*.07}px 0`;
  if(Math.abs(o)<best){best=Math.abs(o);active=i}});
 slides.forEach((s,i)=>s.classList.toggle('focus',i===active));
 dotButtons.forEach((dot,i)=>{dot.classList.toggle('active',i===active);dot.setAttribute('aria-current',i===active?'true':'false')});
 prev.disabled=!active;next.disabled=active===slides.length-1};
track.addEventListener('scroll',()=>requestAnimationFrame(update),{passive:true});addEventListener('resize',update);
prev.onclick=()=>go(active-1);next.onclick=()=>go(active+1);
track.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(active+d)}});
// geser trackpad ke samping jangan ditangkap smooth scroll halaman
track.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))e.stopPropagation()},{passive:true});
// tarik dengan mouse (sentuhan sudah bawaan browser)
let start=null,moved=false;
track.addEventListener('pointerdown',e=>{moved=false;if(e.pointerType==='mouse'&&!e.button)start={x:e.clientX,l:track.scrollLeft}});
addEventListener('pointermove',e=>{if(!start)return;const d=e.clientX-start.x;if(Math.abs(d)>6){moved=true;track.classList.add('dragging')}if(moved)track.scrollLeft=start.l-d});
addEventListener('pointerup',()=>{if(!start)return;start=null;track.classList.remove('dragging');if(moved)go(active)});
track.addEventListener('dragstart',e=>e.preventDefault());
// klik kartu samping: bawa ke tengah dulu
track.addEventListener('click',e=>{const i=slides.indexOf(e.target.closest('.slide'));if(moved||(i>=0&&i!==active)){e.preventDefault();e.stopImmediatePropagation();if(!moved)go(i)}},true);
update();
})();
