(()=>{
const root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- SUARA KLIK LEMBUT (Web Audio, tanpa file audio) ---- */
const sfxOn=true;
let sfxCtx=null,sfxOut=null,sfxLast=0;
function sfxEnsure(){
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
  if(!sfxCtx){
    sfxCtx=new C();sfxOut=sfxCtx.createGain();sfxOut.gain.value=.55;
    const lp=sfxCtx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2200;
    sfxOut.connect(lp);lp.connect(sfxCtx.destination);
  }
  if(sfxCtx.state==='suspended')sfxCtx.resume();
  return sfxCtx;
}
function sfxNote(ctx,freq,t,dur,vol,glide){
  const o=ctx.createOscillator(),g=ctx.createGain();
  o.type='sine';o.frequency.setValueAtTime(freq,t);
  if(glide)o.frequency.exponentialRampToValueAtTime(freq*glide,t+dur*.6);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(sfxOut);o.start(t);o.stop(t+dur+.05);
}
function sfx(kind){
  if(!sfxOn)return;
  const now=performance.now();if(now-sfxLast<45)return;sfxLast=now;
  const ctx=sfxEnsure();if(!ctx)return;
  const t=ctx.currentTime;
  if(kind==='chime'){sfxNote(ctx,523.25,t,.8,.05);sfxNote(ctx,783.99,t+.09,1,.04);sfxNote(ctx,1046.5,t+.18,1.1,.022)} /* pindah halaman */
  else if(kind==='soft'){sfxNote(ctx,330,t,.2,.04,1.25)} /* kartu */
  else{sfxNote(ctx,520,t,.22,.06,1.3);sfxNote(ctx,1040,t,.12,.015)} /* tombol */
}
document.addEventListener('click',e=>{
  const t=e.target.closest('.btn,.icon,.social-summary,.social-link,.sb-link,.sb-brand,.sb-mini,.sb-cta-btn,.card,.tile,.menu-item');
  if(!t)return;
  sfx(t.classList.contains('card')&&!e.target.closest('a,summary,button')?'soft':'tap');
});

/* ---- MASKING TEXT: pecah heading jadi kata ---- */
function splitWords(el){
  el.setAttribute('aria-label',el.textContent.replace(/\s+/g,' ').trim());
  let i=0;
  (function walk(node){
    [...node.childNodes].forEach(n=>{
      if(n.nodeType===3){
        const frag=document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part=>{
          if(!part)return;
          if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(' '));return}
          const w=document.createElement('span');w.className='word';w.setAttribute('aria-hidden','true');
          const inner=document.createElement('span');inner.className='word-in';inner.style.setProperty('--i',i++);inner.textContent=part;
          w.appendChild(inner);frag.appendChild(w);
        });
        n.replaceWith(frag);
      }else if(n.nodeType===1&&n.tagName!=='BR')walk(n);
    });
  })(el);
}
const splits=[...document.querySelectorAll('h1.split,h2,h3.split')];
splits.forEach(el=>{el.classList.add('split');splitWords(el)});

/* ---- SKELETON SHIMMER: tampil dulu, lalu diganti konten asli ---- */
function finishLoading(){
  if(!root.classList.contains('is-loading'))return;
  const wait=Math.max(0,1400-performance.now());
  setTimeout(()=>{
    if(!root.classList.contains('is-loading'))return;
    document.querySelectorAll('.sk').forEach((el,i)=>el.style.setProperty('--d',i));
    root.classList.remove('is-loading');root.classList.add('loaded');
    document.querySelector('h1.split')?.classList.add('in');
  },wait);
}
(document.readyState==='complete')?finishLoading():addEventListener('load',finishLoading);
setTimeout(finishLoading,5000);

/* ---- BUTTON PRESS: ripple ---- */
document.addEventListener('pointerdown',e=>{
  const t=e.target.closest('.btn,.icon,.social-summary,.tile,.menu-item');
  if(!t||reduce)return;
  const r=t.getBoundingClientRect(),size=Math.max(r.width,r.height)*2.2;
  const rip=document.createElement('span');rip.className='ripple';
  rip.style.cssText=`width:${size}px;height:${size}px;left:${e.clientX-r.left-size/2}px;top:${e.clientY-r.top-size/2}px`;
  t.appendChild(rip);rip.addEventListener('animationend',()=>rip.remove());
});

/* ---- CARD PRESS: menyusut + glow + mantul saat dilepas ---- */
let pressedCard=null;
document.addEventListener('pointerdown',e=>{
  const c=e.target.closest('.card');
  if(!c||e.target.closest('a,summary,button'))return;
  const r=c.getBoundingClientRect();
  c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px');
  c.classList.remove('pop');c.classList.add('pressed');pressedCard=c;
});
function releaseCard(){
  if(!pressedCard)return;
  const c=pressedCard;pressedCard=null;
  c.classList.remove('pressed');
  if(!reduce){void c.offsetWidth;c.classList.add('pop');c.addEventListener('animationend',()=>c.classList.remove('pop'),{once:true})}
}
document.addEventListener('pointerup',releaseCard);
document.addEventListener('pointercancel',releaseCard);

/* ---- IMAGE PARALLAX ---- */
const pw=document.querySelector('.photo-wrap');
if(pw&&!reduce){
  let tx=0,ty=0,cx=0,cy=0,ts=0,cs=0,raf=0;
  const tick=()=>{
    cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;cs+=(ts-cs)*.14;
    pw.style.setProperty('--mx',cx.toFixed(3));pw.style.setProperty('--my',cy.toFixed(3));pw.style.setProperty('--sy',cs.toFixed(1));
    raf=(Math.abs(tx-cx)>.002||Math.abs(ty-cy)>.002||Math.abs(ts-cs)>.2)?requestAnimationFrame(tick):0;
  };
  const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
  addEventListener('scroll',()=>{ts=Math.min(scrollY,1000);kick()},{passive:true});
  if(matchMedia('(hover:hover) and (pointer:fine)').matches)
    addEventListener('pointermove',e=>{tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2;kick()},{passive:true});
  ts=Math.min(scrollY,1000);kick();
}

/* ---- PAGE TRANSITION: liquid (gelombang cairan) saat pindah section ---- */
const curtain=document.getElementById('curtain'),label=curtain.querySelector('b');
const LQ=['lq1','lq2','lq3'].map(id=>document.getElementById(id));
let busy=false,lqRaf=0;
const easeIO=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const clamp01=v=>v<0?0:v>1?1:v;
/* satu lapisan: 'fill' = permukaan cairan naik menutup layar; 'drain' = tepi bawah cairan naik keluar layar */
function lqPath(el,mode,p,ph,amp){
  const e=easeIO(clamp01(p));
  const y=mode==='fill'?112-e*134:-22-e*112; /* fill: 112 -> -22 ; drain: -22 -> -134 */
  const a=amp*Math.sin(Math.PI*clamp01(p))+0.9; /* gelombang paling tinggi di tengah gerak */
  let d='';
  for(let x=0;x<=100;x+=2.5){
    const yy=y+a*Math.sin(x*.075+ph)+a*.55*Math.sin(x*.14-ph*1.35);
    d+=(x?'L':'M')+x+','+yy.toFixed(2);
  }
  el.setAttribute('d',mode==='fill'?d+'L100,140L0,140Z':d+'L100,-140L0,-140Z');
}
function lqBubbles(){
  const H=innerHeight;
  for(let i=0;i<16;i++){
    const b=document.createElement('i');b.className='bub';
    const sz=10+Math.random()*34;
    b.style.cssText='left:'+(Math.random()*100).toFixed(1)+'%;width:'+sz+'px;height:'+sz+'px';
    curtain.appendChild(b);
    const dur=1100+Math.random()*900,dx=(Math.random()-.5)*90;
    const an=b.animate([
      {transform:'translate(0,0) scale(.6)',opacity:0},
      {transform:'translate('+dx*.4+'px,'+(-H*.35)+'px) scale(1)',opacity:.85,offset:.3},
      {transform:'translate('+dx+'px,'+(-(H+120))+'px) scale(1.15)',opacity:0}
    ],{duration:dur,delay:Math.random()*500,easing:'cubic-bezier(.3,.1,.4,1)',fill:'both'});
    an.onfinish=()=>b.remove();
  }
}
function resetCurtain(){
  cancelAnimationFrame(lqRaf);
  try{label.getAnimations().forEach(x=>x.cancel())}catch(err){}
  curtain.querySelectorAll('.bub').forEach(b=>b.remove());
  curtain.style.visibility='hidden';busy=false;
}
/* satu fase dengan 3 lapisan bertingkat; selesai saat lapisan terakhir selesai */
function lqPhase(mode,dur,stagger){
  return new Promise(res=>{
    const t0=performance.now(),amps=[6.5,5.2,4.2];
    (function tick(now){
      const t=now-t0;let done=true;
      LQ.forEach((el,k)=>{
        const p=(t-k*stagger)/dur;
        if(p<1)done=false;
        lqPath(el,mode,p,t*.006*(1+k*.18)+k*1.7,amps[k]);
      });
      if(done)res();else lqRaf=requestAnimationFrame(tick);
    })(t0);
  });
}
async function pageTransition(go,title){
  if(title)label.textContent=title;
  busy=true;
  LQ.forEach(el=>lqPath(el,'fill',0,0,0));
  curtain.style.visibility='visible';
  const failsafe=setTimeout(resetCurtain,5000); /* jaga-jaga: cairan pasti turun */
  try{
    lqBubbles();
    label.animate([
      {opacity:0,transform:'translateY(26px) scale(.9)',filter:'blur(10px)'},
      {opacity:1,transform:'none',filter:'blur(0)'}
    ],{duration:650,delay:420,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
    await lqPhase('fill',760,110);
    sfx('chime');try{go()}catch(err){}
    await new Promise(r=>setTimeout(r,240));
    label.animate([
      {opacity:1,transform:'none',filter:'blur(0)'},
      {opacity:0,transform:'translateY(-22px) scale(1.05)',filter:'blur(8px)'}
    ],{duration:380,easing:'ease-in',fill:'forwards'});
    await lqPhase('drain',800,110);
  }catch(err){
    /* kalau ada error, tetap lanjut ke section tujuan */
  }finally{
    clearTimeout(failsafe);resetCurtain();
  }
}
/* ---- KUNCI SCROLL (dipakai bareng modal & lightbox) ---- */
let lockN=0;
function lockScroll(){
  if(lockN++===0){root.style.setProperty('--sbw',Math.max(0,innerWidth-root.clientWidth)+'px');root.classList.add('no-scroll')}
}
function unlockScroll(){
  if(lockN>0&&--lockN===0){root.classList.remove('no-scroll');root.style.removeProperty('--sbw')}
}

/* ---- GALERI FOTO + LIGHTBOX ----
   Tambah / ganti foto di daftar ini. src bisa nama file ("foto/2.jpg"), link gambar, atau '@hero' (foto utama).
   Kalau src dikosongkan, tampil kotak "segera hadir". */
const GALLERY=[
  {src:'@hero',cap:'☁️'},
  {src:'https://drive.google.com/thumbnail?id=1QzTX4L3mL_96uCxiWRGgpf0WKYW3jTDf&sz=w1200',cap:'me in merbabu🗻'},
  {src:'https://drive.google.com/thumbnail?id=1lKHUVOb6Q-fHBD1DKjsx8SV47KA8dsKW&sz=w1200',cap:'日本'},
  {src:'https://drive.google.com/thumbnail?id=1bUt2L7i4H--39_1IWLDGuxsNbLRgStSt&sz=w1200',cap:'ilank🥀'},
  {src:'https://drive.google.com/thumbnail?id=1sqQJl2SQkWevNCpR8z3dnLQSBCKxCzDO&sz=w1200',cap:'butterfly era🌿'},
  {src:'https://drive.google.com/thumbnail?id=1dVVWBdt8CgHOLQuwg6GiWzkKWZPNeyc_&sz=w1200',cap:'📕'},
  {src:'https://drive.google.com/thumbnail?id=1rCeT5moncOQqZ5nPNZ_wgj0wJ-E6b1B1&sz=w1200',cap:'📕'}
];
const heroSrc=document.querySelector('.photo')?.getAttribute('src')||'';
const gal=document.getElementById('gallery'),lb=document.getElementById('lb'),lbMedia=document.getElementById('lbMedia'),
      lbCap=document.getElementById('lbCap'),lbCount=document.getElementById('lbCount');
let lbIndex=0,lbOpener=null;
const srcOf=g=>g.src==='@hero'?heroSrc:g.src;
GALLERY.forEach((g,i)=>{
  const b=document.createElement('button');b.type='button';b.className='tile';b.setAttribute('aria-label','buka foto: '+g.cap);
  const src=srcOf(g);
  if(src){
    b.classList.add('loading');
    const img=new Image();img.alt=g.cap;img.decoding='async';
    const done=()=>setTimeout(()=>b.classList.remove('loading'),500+i*140); /* shimmer sebentar, lalu foto muncul */
    img.onload=done;img.onerror=()=>{b.classList.remove('loading');b.innerHTML='<span class="ph"><b>🖼️</b><small>foto gagal dimuat</small></span>'};
    img.src=src;b.appendChild(img);
  }else{
    b.insertAdjacentHTML('beforeend',`<span class="ph"><b>${g.emoji||'🖼️'}</b><small>segera hadir</small></span>`);
  }
  const cap=document.createElement('span');cap.className='cap';cap.textContent=g.cap;b.appendChild(cap);
  b.addEventListener('click',()=>openLb(i,b));
  gal.appendChild(b);
});
function renderLb(){
  const g=GALLERY[lbIndex],src=srcOf(g);let el;
  if(src){el=new Image();el.alt=g.cap;el.src=src}
  else{el=document.createElement('div');el.className='lb-ph';el.innerHTML=`<b>${g.emoji||'🖼️'}</b><small>segera hadir</small>`}
  lbMedia.replaceChildren(el);lbCap.textContent=g.cap;lbCount.textContent=(lbIndex+1)+' / '+GALLERY.length;
}
function openLb(i,opener){
  lbIndex=i;lbOpener=opener||null;renderLb();
  lb.classList.add('open');lb.setAttribute('aria-hidden','false');lockScroll();
  document.getElementById('lbClose').focus({preventScroll:true});
}
function closeLb(){
  if(!lb.classList.contains('open'))return;
  lb.classList.remove('open');lb.setAttribute('aria-hidden','true');unlockScroll();
  lbOpener?.focus({preventScroll:true});
}
const stepLb=d=>{lbIndex=(lbIndex+d+GALLERY.length)%GALLERY.length;renderLb()};
document.getElementById('lbClose').addEventListener('click',closeLb);
document.getElementById('lbPrev').addEventListener('click',()=>stepLb(-1));
document.getElementById('lbNext').addEventListener('click',()=>stepLb(1));
lb.addEventListener('click',e=>{if(e.target===lb||e.target.classList.contains('lb-fig'))closeLb()});
addEventListener('keydown',e=>{
  if(!lb.classList.contains('open'))return;
  if(e.key==='Escape')closeLb();else if(e.key==='ArrowLeft')stepLb(-1);else if(e.key==='ArrowRight')stepLb(1);
});
let swipeX=null;
lb.addEventListener('pointerdown',e=>{if(e.target.closest('.lb-fig'))swipeX=e.clientX});
lb.addEventListener('pointerup',e=>{
  if(swipeX===null)return;const dx=e.clientX-swipeX;swipeX=null;
  if(Math.abs(dx)>50)stepLb(dx<0?1:-1);
});

/* ---- MODAL "tentang wahyu?" ---- */
const aboutBtn=document.getElementById('aboutBtn'),aboutModal=document.getElementById('aboutModal'),aboutClose=document.getElementById('aboutClose');
const menuItems=[...aboutModal.querySelectorAll('.menu-item')];
const modalOpen=()=>aboutModal.classList.contains('open');
function openModal(){
  if(modalOpen())return;
  aboutModal.classList.add('open');aboutModal.setAttribute('aria-hidden','false');aboutBtn.setAttribute('aria-expanded','true');
  lockScroll();
  setTimeout(()=>aboutClose.focus({preventScroll:true}),60);
}
function closeModal(restoreFocus){
  if(!modalOpen())return;
  aboutModal.classList.remove('open');aboutModal.setAttribute('aria-hidden','true');aboutBtn.setAttribute('aria-expanded','false');
  unlockScroll();
  if(restoreFocus)aboutBtn.focus({preventScroll:true});
}
const setMenu=open=>open?openModal():closeModal(false); /* dipakai setView saat pindah halaman */
aboutBtn.addEventListener('click',openModal);
aboutClose.addEventListener('click',()=>closeModal(true));
menuItems.forEach(a=>a.addEventListener('click',()=>closeModal(false)));
/* tutup saat klik area gelap di luar kotak (hanya kalau tekan & lepas sama-sama di luar) */
let downOnOverlay=false;
aboutModal.addEventListener('pointerdown',e=>{downOnOverlay=e.target===aboutModal});
aboutModal.addEventListener('click',e=>{if(e.target===aboutModal&&downOnOverlay)closeModal(true)});
addEventListener('keydown',e=>{
  if(!modalOpen())return;
  if(e.key==='Escape'){closeModal(true);return}
  const items=[aboutClose,...menuItems],i=items.indexOf(document.activeElement);
  if(e.key==='Tab'){ /* fokus tetap di dalam modal */
    e.preventDefault();
    items[(i+(e.shiftKey?-1:1)+items.length)%items.length].focus({preventScroll:true});
  }else if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();
    items[(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length].focus({preventScroll:true});
  }
});

/* ---- HALAMAN TERPISAH (beranda / tentang / foto / media sosial / kontak) ---- */
const views=[...document.querySelectorAll('.view')];
const titles={home:"whyu's corner ☁️",about:'tentang wahyu 🙋',gameDetail:'game corner 🎮',photos:'galeri foto 📸',socials:'media sosial ♡',contact:'kontak 💬',guestbook:'komentar pengunjung ♡'};
const navLinks=[...document.querySelectorAll('#links a')];
let current='home';
function setView(id,animate){
  const v=document.getElementById(id);if(!v||!v.classList.contains('view'))return;
  current=id;setMenu(false);
  views.forEach(x=>x.classList.toggle('active',x===v));
  const navId=id;navLinks.forEach(a=>a.getAttribute('href')==='#'+navId?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));const rl=document.getElementById('railLabel'),curL=navLinks.find(a=>a.getAttribute('href')==='#'+navId);if(rl&&curL)rl.textContent=curL.textContent.trim();
  root.style.scrollBehavior='auto';scrollTo(0,0);root.style.scrollBehavior='';
  const heads=[...v.querySelectorAll('.split')];
  heads.forEach(h=>h.classList.remove('in'));
  if(animate&&!reduce){
    const animatedParts=v.querySelectorAll('.pill,.lead,.btn,.photo-wrap,.kicker,.sub,.card,.tile,.guestbook-heading,.guestbook-kicker,.guestbook-heading h1,.guestbook-card,.guestbook-intro,.guestbook-card-head,.guestbook-card-head > div,.guestbook-form-card label,.guestbook-form-card input,.guestbook-form-card textarea,.guestbook-submit,.guestbook-feedback,.guestbook-list-card .guestbook-comments,.guestbook-footnote');
    animatedParts.forEach((el,i)=>el.style.setProperty('--k',Math.min(i,12)));
    v.classList.remove('enter');void v.offsetWidth;v.classList.add('enter');
    setTimeout(()=>v.classList.remove('enter'),2400);
    setTimeout(()=>heads.forEach(h=>h.classList.add('in')),300);
  }else if(!root.classList.contains('is-loading')||id!=='home'){
    heads.forEach(h=>h.classList.add('in'));
  }
}
const hashId=()=>location.hash.slice(1)||'home';
if(hashId()!=='home')setView(hashId(),false);
addEventListener('hashchange',()=>{const id=hashId();if(id!==current)setView(id,true)});

document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0)return;
  const id=a.getAttribute('href').slice(1),target=id&&document.getElementById(id);
  if(!target||!target.classList.contains('view'))return;
  if(reduce)return; /* tanpa animasi: biarkan hashchange yang pindah halaman */
  e.preventDefault();
  if(busy)return;
  if(id===current){scrollTo({top:0,behavior:'smooth'});return}
  pageTransition(()=>{
    setView(id,true);
    try{history.pushState(null,'','#'+id)}catch(err){} /* di preview sandbox bisa ditolak, aman diabaikan */
  },titles[id]);
});
})();
