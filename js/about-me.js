/* THE REAL ME: semua logika memakai prefix whyu-about- dan terisolasi di IIFE ini */
(()=>{
const P='whyu-about-',$=id=>document.getElementById(P+id),V=document.getElementById('about'),stage=$('stage');
if(!V||!stage)return;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,K='whyuAbout:',mem={};
const ls={g(k){try{return localStorage.getItem(K+k)}catch(e){return mem[k]||null}},s(k,v){try{localStorage.setItem(K+k,v)}catch(e){mem[k]=v}},d(k){try{localStorage.removeItem(K+k)}catch(e){delete mem[k]}}};
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n};
const parse=(k,f)=>{try{return JSON.parse(ls.g(k))||f}catch(e){return f}};
let started=false,io,sio,raf=0,tT=0;

/* ---- navigasi internal ---- */
const nav=$('nav'),pills=[...nav.querySelectorAll('button')];
function goto(t){const s=$(t);if(s)s.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})}
stage.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b&&b.tagName==='BUTTON')goto(b.dataset.t)});
function mark(t){pills.forEach(p=>{const on=p.dataset.t===t;p.classList.toggle('on',on);if(on){p.setAttribute('aria-current','true');nav.scrollTo({left:p.offsetLeft-nav.clientWidth/2+p.clientWidth/2,behavior:RM?'auto':'smooth'})}else p.removeAttribute('aria-current')})}
const prog=$('prog'),top=$('top');
function upd(){raf=0;const r=stage.getBoundingClientRect(),max=r.height-innerHeight,p=max>0?Math.min(1,Math.max(0,-r.top/max)):0;prog.style.transform='scaleX('+p+')';top.classList.toggle('on',scrollY>700)}
const onScroll=()=>{if(!raf)raf=requestAnimationFrame(upd)};
top.addEventListener('click',()=>scrollTo({top:0,behavior:RM?'auto':'smooth'}));

/* ---- mengetik ---- */
function typeLines(node,lines,keep){let l=0,c=0,del=false;clearTimeout(tT);
 (function step(){if(!V.classList.contains('active'))return;const s=lines[l];
  if(!del){node.textContent=s.slice(0,++c);if(c===s.length){if(l===lines.length-1&&keep)return;del=true;tT=setTimeout(step,1300);return}}
  else{node.textContent=s.slice(0,--c);if(!c){del=false;l=(l+1)%lines.length}}
  tT=setTimeout(step,del?28:60)})()}
function typeOnce(node,s){let i=0;(function st(){node.textContent=s.slice(0,++i);if(i<s.length)setTimeout(st,45)})()}

/* ---- modal hobi ---- */
const HB={gaming:['🎮','Gaming',['Mobile Legends','Menikmati permainan kompetitif','Suka mengeksplorasi game']],music:['🎧','Music',['Wave to Earth','Aziz Hedra','Musik sebagai teman ketika menikmati waktu sendiri']],anime:['📺','Anime',['Horimiya','Izumi Miyamura','Menyukai cerita anime bertema kehidupan dan romance']],cooking:['🍳','Cooking',['Suka mencoba eksperimen masakan','Tertarik mencoba resep baru']],japanese:['🇯🇵','Japanese',['Sedang belajar bahasa Jepang','Belajar Hiragana (あいうえお)','Mempelajari kosakata Jepang','Memiliki impian pergi ke Jepang']]};
const M=$('modal'),ml=$('ml');let last=null;
function openM(k,btn){const d=HB[k];if(!d)return;last=btn;$('mi').textContent=d[0];$('mt').textContent=d[1];ml.textContent='';d[2].forEach(t=>ml.appendChild(el('li',0,t)));$('gl').hidden=k!=='gaming';M.classList.add('open');M.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';$('mx').focus({preventScroll:true})}
function closeM(){if(!M.classList.contains('open'))return;M.classList.remove('open');M.setAttribute('aria-hidden','true');document.documentElement.style.overflow='';if(last)last.focus({preventScroll:true})}
stage.addEventListener('click',e=>{const b=e.target.closest('.'+P+'hb');if(b)openM(b.dataset.k,b);const c=e.target.closest('.'+P+'pc');if(c){c.classList.remove('pulse');void c.offsetWidth;c.classList.add('pulse')}});
M.addEventListener('click',e=>{if(e.target===M||e.target.closest('#'+P+'mx')||e.target.closest('#'+P+'gl'))closeM()});
$('mx').addEventListener('click',closeM);document.addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});

/* ---- aktivasi saat halaman dibuka ---- */
function activate(){
 if(!started){started=true;stage.classList.add(P+'js');
  const rv=[...stage.querySelectorAll('.'+P+'rv')];
  if('IntersectionObserver' in window){io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});rv.forEach(r=>io.observe(r));
   sio=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)mark(x.target.dataset.s)}),{rootMargin:'-30% 0px -60% 0px'});stage.querySelectorAll('.'+P+'sec').forEach(s=>sio.observe(s));
   const q=$('qt');new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();RM?q.textContent=q.dataset.t:typeOnce(q,q.dataset.t)}},{threshold:.6}).observe(q)}
  else{rv.forEach(r=>r.classList.add('in'));$('qt').textContent=$('qt').dataset.t}
  mark('home');}
 stage.classList.add(P+'ready');upd();addEventListener('scroll',onScroll,{passive:true});
 const L=['soft spoken & still learning','music, games & anime','dreaming of Japan 🇯🇵'],ty=$('typed');
 RM?ty.textContent=L[2]:setTimeout(()=>typeLines(ty,L,true),RM?0:started&&stage.dataset.once?200:750);stage.dataset.once='1';
}
function deactivate(){removeEventListener('scroll',onScroll);clearTimeout(tT);closeM()}
let was=false;
const chk=()=>{const a=V.classList.contains('active');if(a&&!was){was=true;activate()}else if(!a&&was){was=false;deactivate()}};
new MutationObserver(chk).observe(V,{attributes:true,attributeFilter:['class']});chk();
})();
