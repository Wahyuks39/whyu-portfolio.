const theme=document.getElementById('theme'),menu=document.getElementById('menu'),links=document.getElementById('sidebar'),tc=document.querySelector('meta[name=theme-color]');
function setTheme(d){document.body.classList.toggle('dark',d);theme.textContent=d?'☀':'☾';theme.setAttribute('aria-pressed',d);tc.content=d?'#101c2b':'#dce9f4'}
let saved=null;try{saved=localStorage.getItem('whyu-theme')}catch(e){}
setTheme(saved?saved==='dark':matchMedia('(prefers-color-scheme: dark)').matches);
theme.onclick=()=>{const d=!document.body.classList.contains('dark');setTheme(d);try{localStorage.setItem('whyu-theme',d?'dark':'light')}catch(e){}};
function closeMenu(){links.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>menu.setAttribute('aria-expanded',links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a=>a.onclick=closeMenu);
/* sidebar: ciutkan (desktop) / tutup laci (mobile) */
const sbCollapse=document.getElementById('sbCollapse'),sbScrim=document.querySelector('.sb-scrim'),sbWide=matchMedia('(min-width:900px)');
function setCollapsed(c){document.body.classList.toggle('sb-collapsed',c);sbCollapse.setAttribute('aria-expanded',String(!c));sbCollapse.setAttribute('aria-label',c?'lebarkan sidebar':'ciutkan sidebar');try{localStorage.setItem('whyu-sb',c?'1':'0')}catch(e){}}
let sbSaved=null;try{sbSaved=localStorage.getItem('whyu-sb')}catch(e){}
if(sbSaved==='1')setCollapsed(true);
sbCollapse.onclick=()=>sbWide.matches?setCollapsed(!document.body.classList.contains('sb-collapsed')):closeMenu();
sbScrim.onclick=closeMenu;
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

// BACKSOUND AMBIENT: pad lembut, otomatis menyala; tombol musik untuk mematikan.
const musicButton = document.getElementById('musicToggle');
const musicStatus = document.getElementById('musicStatus');
const backgroundMusic = new Audio('assets/audio/backsound.mp3');
backgroundMusic.loop = true;
backgroundMusic.preload = 'auto';
backgroundMusic.volume = 0.32;
let musicOn = false;

async function setMusic(on){
  if(on){
    try{
      await backgroundMusic.play();
      musicOn = true;
      musicButton.textContent = '♫';
      musicButton.setAttribute('aria-pressed','true');
      musicButton.setAttribute('aria-label','matikan backsound');
      musicStatus.textContent = 'backsound · aktif';
    }catch(error){
      musicOn = false;
      musicStatus.textContent = 'audio belum bisa diputar · coba tekan lagi';
    }
  }else{
    backgroundMusic.pause();
    musicOn = false;
    musicButton.textContent = '♫';
    musicButton.setAttribute('aria-pressed','false');
    musicButton.setAttribute('aria-label','nyalakan backsound');
    musicStatus.textContent = 'backsound dimatikan';
  }
  musicStatus.classList.add('show');
  clearTimeout(window.musicStatusTimer);
  window.musicStatusTimer = setTimeout(()=>musicStatus.classList.remove('show'),2200);
}
musicButton.setAttribute('aria-pressed','false');
musicButton.addEventListener('click',()=>setMusic(!musicOn));
/* AUTOPLAY: coba putar otomatis; kalau diblokir browser, mulai di sentuhan/klik pertama. Tombol musik tetap untuk mematikan. */
(()=>{let done=false;
const off=()=>{done=true;['pointerup','keydown'].forEach(t=>removeEventListener(t,go,true))};
function go(e){if(done)return;const onBtn=e.target&&e.target.closest&&e.target.closest('#musicToggle');off();if(!onBtn&&!musicOn)setMusic(true)}
['pointerup','keydown'].forEach(t=>addEventListener(t,go,true));
musicButton.addEventListener('click',off);
backgroundMusic.play().then(()=>{off();musicOn=false;setMusic(true)}).catch(()=>{});
})();
document.addEventListener('visibilitychange',()=>{
  if(!musicOn) return;
  if(document.hidden) backgroundMusic.pause();
  else backgroundMusic.play().catch(()=>{});
});

// SFX klik lembut ada di blok script bawah.
