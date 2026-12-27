/* ✦ INTERACTIVE CHIBI COMPANION — terisolasi di IIFE ini; tanpa library & tanpa API luar.
   Sprite ekspresi = potongan transparan dari gambar referensi (tertanam, tidak ada file tambahan).
   Kepribadian: soft yandere tsundere (hanya untuk hiburan: tidak mengancam, tidak membuat bersalah).
   localStorage: whyu-wc-mute, whyu-wc-hide, whyu-wc-seen
   Update: muncul ulang tiap pindah halaman, 7 slot posisi dinamis (dipilih aman), animasi jalan/lompat/melayang, dialog per halaman. */
(()=>{
const SPR={normal:'assets/chibi/sprite-01.webp',happy:'assets/chibi/sprite-02.webp',curious:'assets/chibi/sprite-03.webp',surprised:'assets/chibi/sprite-04.webp',sleepy:'assets/chibi/sprite-05.webp',annoyed:'assets/chibi/sprite-06.webp',blush:'assets/chibi/sprite-07.webp',shades:'assets/chibi/sprite-08.webp',peek:'assets/chibi/sprite-09.webp',shy:'assets/chibi/sprite-10.webp'};
const root=document.getElementById('wcRoot'),char=document.getElementById('wcChar'),bub=document.getElementById('wcBubble'),
 muteB=document.getElementById('wcMute'),hideB=document.getElementById('wcHide'),showB=document.getElementById('wcShow');
if(!root||!char||!bub)return;
const html=document.documentElement,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ls={g(k){try{return localStorage.getItem(k)}catch(e){return null}},s(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const rnd=(a,b)=>a+Math.random()*(b-a),now=()=>Date.now();
let muted=ls.g('whyu-wc-mute')==='1',hidden=ls.g('whyu-wc-hide')==='1',sleeping=false,expr='normal',lastSay=0,wokeAt=0,bT=0,eT=0,rT=0,lastAct=now(),idleSaid=false,hiddenAt=0,gest=false;

/* ---- ekspresi: tiap ekspresi = gambar asli terpisah, ditumpuk & di-crossfade ----
   Nama ekspresi → aset yang tersedia. Aset yang belum ada TIDAK dikarang: pout memakai 'annoyed',
   smug & mystery memakai 'shades' (kacamata hitam), jealous memakai 'peek' (mengintip dari dinding). */
const EXP={normal:'normal',happy:'happy',curious:'curious',surprised:'surprised',sleepy:'sleepy',annoyed:'annoyed',pout:'annoyed',
  blush:'blush',shy:'shy',smug:'shades',mystery:'shades',jealous:'peek'};
const imgs={};
Object.keys(SPR).forEach(k=>{const i=new Image();i.alt='';i.decoding='async';i.src=SPR[k];imgs[k]=i;char.appendChild(i)});
imgs.normal.classList.add('on');
const mini=new Image();mini.alt='';mini.src=SPR.happy;showB.appendChild(mini);
function setExpr(e){const k=EXP[e]||'normal';if(!imgs[k]||k===expr)return;imgs[expr].classList.remove('on');imgs[k].classList.add('on');expr=k}

/* ---- kepribadian: baris = [teks, ekspresi, nada suara, (bubble biru)] ----
   nada suara: soft | shy | tsun | tease | sleepy | myst */
const P={
 greet:{
  normal:[['haii, selamat datang! ✨','happy','soft']],
  tsun:[['A-ah! Kamu datang juga!','blush','shy'],['Aku sudah siap menyambutmu, kok! B-bukan berarti menunggu!','pout','tsun']],
  sweet:[['Ehehe... selamat datang di corner Wahyu~','happy','soft'],['Ehehe, kamu balik lagi~ senang deh!','happy','soft']],
  tease:[['Oh, ada tamu! Aku sempat deg-degan, lho~','smug','tease']],
  myst:[['Fufu... akhirnya kamu datang. Aku sudah punya firasat~','mystery','myst']]},
 click:{
  normal:[['Ada apa? Aku di sini, kok.','curious','soft'],['hmm? ada yang mau dibilang?','curious','soft']],
  tsun:[['E-eh?! Ngapain pencet aku?!','surprised','tsun'],['Hmph! Mau perhatian, ya?','pout','tsun'],['A-apa?! Ada yang mau kamu bilang?','blush','shy']],
  sweet:[['Ehehe~ halo juga!','happy','soft'],['Hehe, geli tau~','blush','shy']],
  tease:[['Pencet lagi, dong~ eh, bercanda!','smug','tease'],['Hihi, jahil ya kamu!','smug','tease']],
  myst:[['Fufu... kamu penasaran sama aku, ya?','mystery','myst']]},
 annoy:{tsun:[['U-udah dong, geli tau! Hmph!','pout','tsun'],['Hmph! Aku ngambek sebentar, ya... sebentar aja!','pout','tsun'],['I-iya, aku di sini... jangan dipencet terus, dong >_<','blush','shy']]},
 idle:{
  normal:[['Heii... masih di sana?','curious','soft']],
  tsun:[['Kok diam saja? Hmph!','pout','tsun']],
  sweet:[['Pelan-pelan aja, aku nggak ke mana-mana~','happy','soft']],
  tease:[['Hihi, lagi melamun, ya?','smug','tease']],
  myst:[['Fufu... diam-diam begitu, mikirin apa?','mystery','myst']]},
 back:{
  normal:[['eh, kamu balik! ✨','happy','soft']],
  tsun:[['Hmph! A-aku nggak nunggu, kok!','pout','tsun']],
  sweet:[['Ehehe, akhirnya lihat aku lagi~','happy','soft']],
  tease:[['Hihi, kangen ya? ...eh, bercanda!','smug','tease']],
  myst:[['Fufu... selamat datang kembali~','mystery','myst']]},
 menu:{
  normal:[['Mau lihat bagian mana?','curious','soft']],
  sweet:[['Jangan tersesat, ya!','happy','soft']],
  tsun:[['E-eh, lihat-lihat saja, jangan lupa aku!','blush','shy']],
  tease:[['Pilih yang bagus, ya~ aku ikut ngintip!','smug','tease']],
  myst:[['Fufu... aku penasaran kamu pilih yang mana~','mystery','myst']]},
 menuClose:{normal:[['hmm... nggak jadi pilih?','curious','soft']],tsun:[['Hmph, nggak jadi? Ya sudah!','pout','tsun']]},
 happy:{
  normal:[['Wah, kamu memperhatikanku!','blush','shy']],
  sweet:[['Ehehe~ aku senang!','happy','soft']],
  tsun:[['Hmph! B-bukan berarti aku senang!','blush','tsun']],
  tease:[['Hihi, aku tahu kamu suka~','smug','tease']],
  myst:[['Fufu... aku senang, tapi rahasia ya~','mystery','myst']]},
 wake:{
  normal:[['eh, kamu masih di sini!','happy','soft'],['hoaam... lanjut lagi yuk','curious','sleepy']],
  tsun:[['Hmph! S-siapa yang ketiduran? B-bukan aku!','pout','tsun']],
  sweet:[['Ehehe, akhirnya lihat aku lagi~','happy','soft']],
  tease:[['Hihi, aku ketiduran ya? Jangan bilang siapa-siapa~','smug','tease']],
  myst:[['Fufu... aku cuma pura-pura tidur, lho.','mystery','myst']]},
 sleepy:{sleepy:[['Hmm... ngantuk...','sleepy','sleepy'],['Zzz... jangan berisik...','sleepy','sleepy'],['Temani sebentar... eh, lupakan!','sleepy','sleepy']]},
 rand:{
  normal:[['lagi lihat-lihat apa? (•ᴗ•)','curious','soft'],['jangan lupa istirahat yaa! ★','normal','soft'],['wah, keren banget! ✨','happy','soft',1],['ohh, menarik! ✦','curious','soft',1],['hmm...','curious','soft',1]],
  tsun:[['Jangan lupa istirahat... b-bukan karena khawatir, ya!','blush','tsun'],['H-hmph, aku cuma lewat sebentar, kok!','pout','tsun']],
  sweet:[['Minum air dulu, yuk~','happy','soft'],['Ehehe~ pelan-pelan aja, ya ☁️','happy','soft']],
  tease:[['Hihi, scroll-nya lucu banget~','smug','tease']],
  myst:[['Fufu... ada rahasia kecil di corner ini, lho~','mystery','myst']]},
 dark:{normal:[['malam ya? tenang banget ✦','sleepy','sleepy']],myst:[['Fufu... malam itu favoritku~','mystery','myst']]},
 light:{normal:[['pagi lagi~ cerah deh ☁️','happy','soft']],sweet:[['Ehehe, terang lagi!','happy','soft']]},
 show:{normal:[['aku balik lagi! ✨','happy','soft']],tsun:[['H-hmph! Aku cuma ngumpet sebentar, kok!','pout','tsun']]},
 unmute:{normal:[['yay, aku boleh ngomong lagi!','happy','soft']],tsun:[['A-akhirnya! B-bukan berarti aku kangen ngomong!','blush','tsun']]},
 view:{
  home:{
   normal:[['Ehehe, kamu datang lagi!','happy','soft'],['balik ke beranda ya ☁️','happy','soft'],['Di sini awal ceritanya, lho~','curious','soft']],
   sweet:[['Ehehe, rumah lagi~ senang kamu balik!','happy','soft'],['Beranda favoritku! Kamu juga, kan?','happy','soft']],
   tsun:[['B-bukan berarti aku kangen beranda, ya!','blush','tsun'],['H-hmph, akhirnya balik juga!','pout','tsun']],
   tease:[['Hihi, muter-muter terus balik lagi~ kangen, ya?','smug','tease']],
   myst:[['Fufu... semua jalan ujungnya ke sini, lho~','mystery','myst']]},
  about:{
   normal:[['Yuk, kenalan lebih dekat denganku!','happy','soft'],['ohh, ini tentang Wahyu ya~ ✦','curious','soft',1]],
   sweet:[['Ehehe, mau tahu lebih banyak soal Wahyu? Senangnya~','blush','shy'],['Wah, kamu memperhatikanku!','blush','shy']],
   tsun:[['H-hmph, bagian ini agak memalukan... baca pelan-pelan, ya!','blush','shy'],['J-jangan baca sambil senyum-senyum, ya!','blush','tsun']],
   tease:[['Hihi, penasaran banget sama Wahyu, ya?','smug','tease']],
   myst:[['Fufu... ada rahasia kecil di sini, cari sendiri, ya~','mystery','myst']]},
  gameDetail:{
   normal:[['Ehh, mau lihat game favoritku?','surprised','soft'],['wah, game! main bareng yuk ✨','happy','soft',1]],
   sweet:[['Ehehe~ yang mana yang paling kamu suka?','happy','soft']],
   tsun:[['B-bukan berarti aku mau diajak main, lho!','blush','tsun'],['Hmph! Pilih game-nya yang bener, ya!','pout','tsun']],
   tease:[['Hihi, jago nggak nih? Awas kalah, ya~','smug','tease']],
   myst:[['Fufu... game apa yang bakal kamu pilih?','mystery','myst']]},
  photos:{
   normal:[['Lihat-lihat foto-fotoku, yuk!','happy','soft'],['wah, keren banget! ✨','happy','soft',1]],
   sweet:[['Ehehe~ ada kenangan kecil di tiap foto, lho.','happy','soft']],
   tsun:[['Hmph, fotonya lebih menarik dariku, ya?','jealous','tsun']],
   tease:[['J-jangan lama-lama lihat fotonya, malu tau!','shy','shy']],
   myst:[['Fufu... tiap foto punya ceritanya sendiri~','mystery','myst']]},
  socials:{
   normal:[['boleh di-follow loh, hehe','happy','soft'],['Mampir ke akun Wahyu juga, ya!','happy','soft']],
   sweet:[['Ehehe~ aku senang kalau kamu mampir!','happy','soft']],
   tsun:[['K-kalau mau follow terserah kamu... t-tapi follow aja, ya!','blush','tsun']],
   tease:[['Hihi, jangan lupa tap follow~','smug','tease']],
   myst:[['Fufu... sampai ketemu di dunia maya, ya~','mystery','myst']]},
  contact:{
   normal:[['mau ngobrol? chat aja yaa!','happy','soft'],['Jangan ragu nyapa, ya!','happy','soft']],
   sweet:[['Ehehe, Wahyu pasti senang dapat pesan dari kamu~','happy','soft']],
   tsun:[['B-bukan berarti aku nunggu chat kamu, ya!','blush','tsun']],
   tease:[['Hihi, malu nyapa duluan? Sini, kusemangatin!','smug','tease']],
   myst:[['Fufu... satu pesan kecil bisa jadi awal cerita~','mystery','myst']]},
  projects:{
   normal:[['Lihat-lihat karyaku, yuk!','happy','soft']],
   tsun:[['H-hmph, ini hasil kerja kerasku... jangan diejek, ya!','blush','tsun']],
   sweet:[['Ehehe~ semoga kamu suka karyanya!','happy','soft']]}},
 viewAny:{normal:[['ohh, halaman baru ya~ ✦','curious','soft',1],['mau lihat apa di sini?','curious','soft']],tsun:[['H-hmph, lihat-lihat saja, jangan lupa aku!','blush','tsun']]},
 /* komentar ringan sesuai halaman (kadang dipakai saat bicara acak / diklik) */
 vrand:{
  home:{normal:[['Pelan-pelan aja bacanya, ya ☁️','happy','soft']],tsun:[['Hmph, Wahyu emang suka cerita panjang...','pout','tsun']],sweet:[['Ehehe~ cerita Wahyu hangat, ya?','happy','soft']]},
  about:{normal:[['Hobi Wahyu seru-seru, ya?','curious','soft']],tease:[['Hihi, ada yang mimpi ke Jepang, nih~','smug','tease']],sweet:[['Mimpi yang besar itu bagus, lho~','happy','soft']]},
  gameDetail:{normal:[['Ketuk kartunya, deh!','curious','soft']],tsun:[['A-aku cuma lihat, bukan mau main, ya!','blush','tsun']],tease:[['Hihi, ada yang mau main bareng?','smug','tease']]},
  photos:{normal:[['Ketuk foto buat lihat lebih besar~','happy','soft']],sweet:[['Foto favoritmu yang mana?','curious','soft']],tsun:[['Hmph, jangan bandingin aku sama fotonya!','jealous','tsun']]},
  socials:{normal:[['Buka kotaknya buat lihat akunnya!','curious','soft']],tease:[['Hihi, kepo ya sama akun Wahyu?','smug','tease']]},
  contact:{normal:[['Tombol WhatsApp-nya di situ, lho!','happy','soft']],tsun:[['K-kalau mau chat, ya chat aja!','blush','tsun']]}}
};
const FIRST=[['A-ah! Kamu datang juga!','blush','shy'],['Ehehe... selamat datang di corner Wahyu~','happy','soft'],['Aku sudah siap menyambutmu, kok! B-bukan berarti menunggu!','pout','tsun']];
const W={normal:40,tsun:25,sweet:20,tease:10,myst:5}; /* bobot variasi, bukan kewajiban bicara */
const lastI=new Map(),T=a=>({t:a[0],e:a[1],m:a[2],b:a[3]});
function pick(a){let i;do{i=Math.floor(Math.random()*a.length)}while(a.length>1&&lastI.get(a)===i);lastI.set(a,i);return T(a[i])}
function line(set){
  if(!set)return null;const ks=Object.keys(set);let tot=0,r,tone=ks[0];ks.forEach(k=>tot+=W[k]||10);r=Math.random()*tot;
  for(const k of ks){r-=W[k]||10;if(r<=0){tone=k;break}}
  return pick(set[tone]);
}
const busy=()=>!!document.querySelector('#aboutModal.open,#lb.open,.gc-ov.on,.whyu-about-modal.open,#sidebar.open');

/* ---- suara: "gumaman" lembut lewat Web Audio (tanpa file/API). Satu suara pada satu waktu. ----
   Mengikuti tombol Mute maskot & volume backsound situs (bila ada); baru aktif setelah pengunjung berinteraksi. */
let ac=null,vg=null,vl=null;
const VM={soft:{f:430,l:.09,g:.05,w:'triangle',gain:1},shy:{f:480,l:.08,g:.065,w:'sine',gain:.7,low:2000},tsun:{f:530,l:.07,g:.04,w:'triangle',gain:1.1,snap:1},
 tease:{f:490,l:.075,g:.05,w:'triangle',gain:.95,bounce:1},sleepy:{f:250,l:.17,g:.1,w:'sine',gain:.5,fall:1,low:1100},myst:{f:310,l:.12,g:.07,w:'sine',gain:.6,vib:1,low:1300}};
function vol(){try{if(typeof backgroundMusic!=='undefined'){if(backgroundMusic.muted)return 0;return Math.max(0,Math.min(1.4,backgroundMusic.volume/.32))}}catch(e){}return 1}
function stopVoice(){if(!vg)return;const a=vg,b=vl,c=ac;vg=vl=null;try{a.gain.cancelScheduledValues(c.currentTime);a.gain.setTargetAtTime(0,c.currentTime,.015)}catch(e){}setTimeout(()=>{try{a.disconnect();b.disconnect()}catch(e){}},250)}
function sylls(t){const o=[];t.toLowerCase().replace(/[^a-z\s'-]/g,' ').split(/\s+/).filter(Boolean).forEach(w=>{const ps=w.split('-');ps.forEach((p,pi)=>{if(!p)return;const v=p.match(/[aiueo]/g)||['a'],n=Math.max(1,Math.min(3,Math.ceil(p.length/3)));for(let i=0;i<n;i++)o.push({v:v[Math.min(i,v.length-1)],st:pi<ps.length-1&&p.length<=2})})});return o.slice(0,16)}
function voice(t,m){
  const V=vol();if(!gest||muted||V<=0||document.hidden)return;
  if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;try{ac=new C()}catch(e){return}}
  if(ac.state==='suspended')ac.resume().catch(()=>{});
  const p=VM[m]||VM.soft;stopVoice();
  vg=ac.createGain();vg.gain.value=p.g*V*p.gain;vl=ac.createBiquadFilter();vl.type='lowpass';vl.frequency.value=p.low||2300;vg.connect(vl);vl.connect(ac.destination);
  const S=sylls(t),n=S.length,q=/\?/.test(t),ex=/!/.test(t),tr=/\.\.\.|…/.test(t),off={a:0,i:3,u:-2,e:1,o:-1};let at=ac.currentTime+.04;
  S.forEach((s,i)=>{const k=i/Math.max(1,n-1);let f=p.f*Math.pow(2,off[s.v]/12);
    if(q&&k>.7)f*=1+.25*(k-.7)/.3;if(tr&&k>.6)f*=1-.18*(k-.6)/.4;if(p.fall)f*=1-.2*k;if(p.bounce)f*=i%2?1.12:.94;if(ex&&i===n-1)f*=1.08;
    const d=s.st?p.l*.55:p.l*(tr&&k>.7?1.5:1),o=ac.createOscillator(),g=ac.createGain();
    o.type=p.w;o.frequency.setValueAtTime(f,at);o.frequency.linearRampToValueAtTime(f*(q&&k>.7?1.12:.96),at+d);
    if(p.vib){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=5.5;lg.gain.value=f*.012;l.connect(lg);lg.connect(o.frequency);l.start(at);l.stop(at+d+.02)}
    g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(1,at+(p.snap?.008:.02));g.gain.exponentialRampToValueAtTime(.0001,at+d);
    o.connect(g);g.connect(vg);o.start(at);o.stop(at+d+.03);at+=d+(m==='sleepy'?.09:.045)*(s.st?.5:1)});
}

/* user:true = respons atas aksi pengunjung (ekspresi tetap berubah walau mute); selain itu hanya bicara bila tidak mute */
function say(o,opt){
  opt=opt||{};if(!o||hidden||html.classList.contains('is-loading'))return;
  if(muted&&!opt.user)return;
  clearTimeout(bT);clearTimeout(eT);setExpr(o.e||'normal');
  const hold=opt.hold||(muted?2200:2800+o.t.length*55);
  if(!muted){bub.textContent=o.t;fitBubble();bub.classList.toggle('blue',!!o.b);bub.classList.add('show');lastSay=now();voice(o.t,o.m)}
  bT=setTimeout(()=>bub.classList.remove('show'),hold);
  eT=setTimeout(()=>{if(!sleeping)setExpr('normal')},hold+250);
}
bub.addEventListener('click',()=>bub.classList.remove('show'));

/* ---- klik karakter ---- */
let clicks=[],ck=0;
char.addEventListener('click',()=>{
  char.classList.remove('poke');void char.offsetWidth;char.classList.add('poke');
  if(now()-wokeAt<700)return;
  const n=now();clicks=clicks.filter(t=>n-t<6000);clicks.push(n);
  say(ck++===0?T(P.click.tsun[0]):clicks.length>=5?line(P.annoy):(P.vrand[view]&&Math.random()<.3?line(P.vrand[view]):line(P.click)),{user:true});
});
/* mouse mampir lama di karakter = "diperhatikan" → senang (desktop saja, jarang) */
let hT=0,lastDwell=0;
char.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;clearTimeout(hT);hT=setTimeout(()=>{if(now()-lastDwell>60000&&!sleeping&&now()-lastSay>6000){lastDwell=now();say(line(P.happy),{user:true})}},2200)});
char.addEventListener('pointerleave',()=>clearTimeout(hT));

/* ---- aktivitas, diam, mengantuk, dan respons acak ---- */
function act(e){
  if(e&&(e.type==='pointerdown'||e.type==='keydown'||e.type==='touchstart'))gest=true;
  lastAct=now();idleSaid=false;
  if(sleeping){sleeping=false;wokeAt=now();say(line(P.wake),{user:true,hold:3200})}
}
['pointerdown','keydown','scroll','touchstart'].forEach(t=>addEventListener(t,act,{passive:true,capture:true}));
let mv=0;addEventListener('pointermove',()=>{const n=now();if(n-mv>1500){mv=n;act()}},{passive:true});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){hiddenAt=now();stopVoice();return}
  lastAct=now();if(hiddenAt&&now()-hiddenAt>25000&&!sleeping&&!busy())say(line(P.back),{user:true});hiddenAt=0;
});
setInterval(()=>{
  if(hidden||document.hidden||sleeping||busy()||html.classList.contains('is-loading'))return;
  const idle=now()-lastAct;
  if(idle>45000){sleeping=true;clearTimeout(bT);clearTimeout(eT);setExpr('sleepy');say(line(P.sleepy),{hold:5200})}
  else if(idle>18000&&!idleSaid){idleSaid=true;if(!bub.classList.contains('show'))say(line(P.idle))}
},4000);
function schedule(ms){clearTimeout(rT);rT=setTimeout(talk,ms||rnd(38000,75000))}
function talk(){
  if(hidden||muted||sleeping||moving||document.hidden||busy()||bub.classList.contains('show')||now()-lastSay<8000)return schedule(15000);
  if(Math.random()<.35)return schedule(rnd(20000,35000)); /* kadang memilih diam */
  const vr=P.vrand[view];say(vr&&Math.random()<.5?line(vr):line(P.rand));schedule();
}

/* ---- respons ke menu, halaman, dan tema ---- */
const curView=()=>(document.querySelector('.view.active')||{}).id||'home';
let view=curView(),viewStamp=0,vT=0;
const vo=new MutationObserver(()=>{const v=curView();if(v===view)return;view=v;viewStamp++;onNav(v)}); /* pindah halaman/menu → karakter ikut pindah (lihat modul posisi dinamis) */
document.querySelectorAll('.view').forEach(v=>vo.observe(v,{attributes:true,attributeFilter:['class']}));
const sb=document.getElementById('sidebar');
if(sb){let was=sb.classList.contains('open');new MutationObserver(()=>{const o=sb.classList.contains('open');if(o&&!was)say(line(P.menu),{user:true});was=o}).observe(sb,{attributes:true,attributeFilter:['class']})}
const am=document.getElementById('aboutModal');
if(am){let was=false;new MutationObserver(()=>{const o=am.classList.contains('open');
  if(o&&!was&&!hidden&&!sleeping){clearTimeout(bT);clearTimeout(eT);bub.classList.remove('show');stopVoice();setExpr('curious')} /* kartu menu menutupi layar: cukup berubah ekspresi */
  if(!o&&was){const st=viewStamp;setTimeout(()=>{if(st===viewStamp)say(line(P.menuClose),{user:true})},900)}
  was=o}).observe(am,{attributes:true,attributeFilter:['class']})}
let dark=document.body.classList.contains('dark');
new MutationObserver(()=>{const d=document.body.classList.contains('dark');if(d===dark)return;dark=d;say(line(d?P.dark:P.light),{user:true})}).observe(document.body,{attributes:true,attributeFilter:['class']});

/* ---- kontrol: mute / hide / show ---- */
function applyMute(){muteB.setAttribute('aria-pressed',String(muted));muteB.setAttribute('aria-label',muted?'nyalakan dialog maskot':'matikan dialog maskot');muteB.title=muted?'Unmute':'Mute'}
applyMute();
muteB.addEventListener('click',()=>{muted=!muted;ls.s('whyu-wc-mute',muted?'1':'0');applyMute();
  if(muted){bub.classList.remove('show');stopVoice()}else say(line(P.unmute))});
function hideChar(){
  hidden=true;ls.s('whyu-wc-hide','1');clearTimeout(bT);clearTimeout(eT);clearTimeout(rT);bub.classList.remove('show');stopVoice();cancelTravel();clearTimeout(navT);goTk++;
  root.classList.remove('wc-in');root.classList.add('wc-off');showB.hidden=false;
  setTimeout(()=>{if(hidden)root.hidden=true},RM?0:450);showB.focus({preventScroll:true});
}
function showChar(){
  hidden=false;ls.s('whyu-wc-hide','0');showB.hidden=true;root.hidden=false;initPlace();void root.offsetWidth;
  root.classList.remove('wc-off');root.classList.add('wc-in');lastAct=now();sleeping=false;setExpr('normal');
  setTimeout(()=>say(line(P.show)),RM?100:600);schedule();char.focus({preventScroll:true});
}
hideB.addEventListener('click',hideChar);showB.addEventListener('click',showChar);

/* ================= POSISI DINAMIS, PERPINDAHAN & KEMUNCULAN PER HALAMAN =================
   - 7 slot: kanan-atas, kiri-atas, kanan-tengah, kiri-tengah, kanan-bawah, kiri-bawah, tengah-bawah.
   - Slot dipilih acak (bergantian, tidak sama berturut-turut) hanya dari slot yang aman: diukur langsung dari DOM
     terhadap sidebar, header/tombol menu, foto profil, tombol/tautan, kartu game/foto, status musik, dan blok teks.
   - Pindah halaman → karakter berjalan / melompat / melayang ke slot baru, mendarat (entrance), lalu menyapa.
   - Scroll TIDAK memicu sapaan/animasi ulang; hanya pengecekan aman yang pelan & jarang (geser tenang bila tertutup). */
const SLOTS=['rt','lt','rm','lm','rb','lb','cb'];
const ANCH={home:'.photo-wrap',about:'#about .whyu-about-title',gameDetail:'#gcRow',photos:'#gallery',socials:'.social-summary',contact:'#contact .btn'};
const HARD='#sidebar,.hbx-bar,#menu,.music-status.show,.whyu-about-top.on,.whyu-about-nav,.photo-wrap .photo,.whyu-about-av,.view.active a[href],.view.active button,.view.active summary,.view.active .tile,.view.active .gc-card';
const SOFT='.view.active :is(h1,h2,h3,h4,p,li,small,.kicker,.sub,.sticker)';
const cur={x:0,y:0,id:null},recent=[];
let moving=false,anim=null,navT=0,goTk=0,lastMove=0,gT=0,rzT=0;const navN=[];
const probe=document.createElement('div');probe.setAttribute('aria-hidden','true');
probe.style.cssText='position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';
document.body.appendChild(probe);
const inset=()=>{const c=getComputedStyle(probe);return{t:parseFloat(c.paddingTop)||0,r:parseFloat(c.paddingRight)||0,b:parseFloat(c.paddingBottom)||0,l:parseFloat(c.paddingLeft)||0}};
const vis=el=>{const c=getComputedStyle(el);return c.visibility!=='hidden'&&c.display!=='none'&&+c.opacity>.05};
const sz=()=>{const w=root.offsetWidth||120;return{w,h:root.offsetHeight||Math.round(w*.95)}};
function region(){
  const vw=innerWidth,vh=innerHeight,s=inset(),m=10;
  let x0=m+s.l,x1=vw-m-s.r,y0=m+s.t,y1=vh-m-s.b;
  const sbar=document.getElementById('sidebar');
  if(sbar&&vw>=900&&vis(sbar)){const r=sbar.getBoundingClientRect();if(r.right>0)x0=Math.max(x0,r.right+16)} /* desktop: sidebar bukan wilayah karakter */
  const bar=document.querySelector('.hbx-bar');
  if(bar&&vw<900&&vis(bar)){const r=bar.getBoundingClientRect();if(r.bottom>0)y0=Math.max(y0,r.bottom+8)} /* Android: di bawah header */
  return{x0,x1,y0,y1};
}
function slotXY(id,R,w,h){
  const X={l:R.x0,r:R.x1-w,c:(R.x0+R.x1-w)/2},Y={t:R.y0,m:(R.y0+R.y1-h)/2,b:R.y1-h};
  const M={rt:'rt',lt:'lt',rm:'rm',lm:'lm',rb:'rb',lb:'lb',cb:'cb'}[id];
  const hx=M[0]==='c'?'c':M[0],vy=M[1];
  return{x:Math.round(Math.max(R.x0,Math.min(X[hx],R.x1-w))),y:Math.round(Math.max(R.y0,Math.min(Y[vy],R.y1-h)))};
}
function boxes(){
  const H=[],S=[],vw=innerWidth,vh=innerHeight,ok=r=>r.width>2&&r.height>2&&r.right>0&&r.bottom>0&&r.left<vw&&r.top<vh;
  document.querySelectorAll(HARD).forEach(el=>{if(root.contains(el)||!vis(el))return;const r=el.getBoundingClientRect();if(ok(r))H.push(r)});
  const rg=document.createRange();
  document.querySelectorAll(SOFT).forEach(el=>{
    const b=el.getBoundingClientRect();if(!ok(b)||!vis(el))return;
    if(el.matches('.sticker')){S.push(b);return}
    rg.selectNodeContents(el);for(const r of rg.getClientRects())if(ok(r)&&r.width<vw)S.push(r);
  });
  return{H,S};
}
const inter=(a,b)=>Math.max(0,Math.min(a.r,b.right)-Math.max(a.l,b.left))*Math.max(0,Math.min(a.b,b.bottom)-Math.max(a.t,b.top));
function overlap(x,y,w,h,B,id){
  const a={l:x+w*.1,t:y+h*.08,r:x+w*.9,b:y+h*.96},A=(a.r-a.l)*(a.b-a.t),L=id==='lt'||id==='lm'||id==='lb';
  const c=L?{l:x+w,r:x+w+32,t:y+h-74,b:y+h-6}:{l:x-32,r:x,t:y+h-74,b:y+h-6}; /* tombol mute/hide di samping karakter */
  let hd=0,sf=0;B.H.forEach(r=>{hd+=inter(a,r)+inter(c,r)});B.S.forEach(r=>{sf+=inter(a,r)});
  return{hard:Math.min(1,hd/A),soft:Math.min(1,sf/A)};
}
function anchorRect(v){
  const q=ANCH[v],el=q&&document.querySelector(q);if(!el||!vis(el))return null;
  const r=el.getBoundingClientRect();return r.width>2&&r.height>2&&r.bottom>0&&r.top<innerHeight?r:null;
}
function pickSlot(o){
  o=o||{};const R=region(),{w,h}=sz(),B=boxes();
  const all=SLOTS.map(id=>{const p=slotXY(id,R,w,h),v=overlap(p.x,p.y,w,h,B,id);return{id,x:p.x,y:p.y,hard:v.hard,soft:v.soft}});
  const ex=o.exclude||(cur.id?[cur.id]:[]);
  let pool=all.filter(s=>!ex.includes(s.id));if(!pool.length)pool=all;
  const good=pool.filter(s=>s.hard<=.06&&s.soft<=.35),fresh=good.filter(s=>!recent.includes(s.id)),list=fresh.length?fresh:good;
  if(list.length){
    const an=o.view&&anchorRect(o.view);
    if(an&&Math.random()<.55){ /* sesekali pilih slot aman yang terdekat dengan konten relevan */
      const cx=an.left+an.width/2,cy=an.top+an.height/2,d=s=>Math.hypot(s.x+w/2-cx,s.y+h/2-cy);
      return list.slice().sort((a,b)=>d(a)-d(b))[0];
    }
    return list[Math.floor(Math.random()*list.length)];
  }
  return pool.slice().sort((a,b)=>(a.hard*4+a.soft)-(b.hard*4+b.soft))[0]; /* tak ada yang benar-benar aman → pilih yang paling sedikit menutupi */
}
function applySide(id){root.classList.toggle('wc-L',id==='lt'||id==='lm'||id==='lb');root.classList.toggle('wc-T',id==='rt'||id==='lt')}
function setPos(x,y,id){cur.x=x;cur.y=y;cur.id=id||cur.id;root.style.setProperty('--wx',x+'px');root.style.setProperty('--wy',y+'px')}
function curXY(){try{const m=new DOMMatrix(getComputedStyle(root).transform);return{x:m.m41,y:m.m42}}catch(e){return{x:cur.x,y:cur.y}}}
function remember(id){recent.push(id);if(recent.length>3)recent.shift()}
function initPlace(){
  root.querySelector('.wc-stage').classList.remove('wc-arrive');cancelTravel();
  const t=pickSlot({view});applySide(t.id);setPos(t.x,t.y,t.id);remember(t.id);lastMove=now();
}
/* gelembung dialog tidak boleh keluar layar / masuk area sidebar */
function fitBubble(){
  bub.style.setProperty('--bx','0px');
  const rr=root.getBoundingClientRect(),bw=bub.offsetWidth,R=region(),L=root.classList.contains('wc-L');
  const left=L?rr.left+2:rr.right-2-bw,right=left+bw;let sh=0;
  if(left<R.x0-4)sh=R.x0-4-left;else if(right>R.x1+4)sh=R.x1+4-right;
  bub.style.setProperty('--bx',Math.round(sh)+'px');
}
/* ---- animasi perpindahan: jalan (melangkah + miring), lompat (busur + squash), melayang (meluncur halus) ---- */
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function pickStyle(dx,dy){
  const ax=Math.abs(dx),ay=Math.abs(dy),r=Math.random();
  if(ay>ax*1.3)return r<.8?'float':'hop';
  if(ax>ay*1.6)return r<.65?'walk':'hop';
  return r<.55?'hop':r<.8?'float':'walk';
}
function path(x0,y0,x1,y1,st,dist){
  const N=st==='walk'?72:40,dx=x1-x0,dy=y1-y0,dir=dx<0?-1:1,k=[];
  const steps=Math.max(3,Math.min(9,Math.round(dist/70))),hops=dist>520?2:1,arc=Math.max(40,Math.min(110,dist*.2));
  for(let i=0;i<=N;i++){
    const t=i/N,e=st==='walk'?.35*(t*t*(3-2*t))+.65*t:ease(t);let off=0,rot=0;
    if(st==='walk'){const p=Math.sin(t*steps*Math.PI);off=-Math.abs(p)*7;rot=p*2.4*dir}
    else if(st==='hop'){const ph=(t*hops)%1;off=-Math.sin(Math.PI*(t>=1?0:ph))*arc;rot=dir*4*Math.sin(Math.PI*t)}
    else{off=-Math.sin(Math.PI*t)*12;rot=dir*3*Math.sin(Math.PI*2*t)}
    k.push({offset:t,transform:`translate3d(${(x0+dx*e).toFixed(1)}px,${Math.max(4,y0+dy*e+off).toFixed(1)}px,0) rotate(${rot.toFixed(2)}deg)`}); /* busur lompat tidak keluar dari atas layar */
  }
  return k;
}
function cancelTravel(){if(anim){const a=anim;anim=null;moving=false;root.classList.remove('wc-moving');a.cancel()}}
function travel(t){
  return new Promise(res=>{
    const f=curXY();cancelTravel();clearTimeout(bT);clearTimeout(eT);bub.classList.remove('show');stopVoice();
    const dx=t.x-f.x,dy=t.y-f.y,dist=Math.hypot(dx,dy);
    applySide(t.id);setPos(t.x,t.y,t.id);remember(t.id);lastMove=now();
    if(RM||dist<8||!root.animate){res();return}
    const st=pickStyle(dx,dy),dur=Math.round(st==='walk'?Math.min(2200,900+dist*1.35):st==='hop'?Math.min(1500,800+dist*.7):Math.min(1700,900+dist*.8));
    moving=true;root.classList.add('wc-moving');setExpr(st==='walk'?'normal':'happy');
    if(st==='hop')char.animate([{transform:'scale(1.07,.9)'},{transform:'scale(.97,1.05)',offset:.45},{transform:'none'}],{duration:300,easing:'ease-out'});
    const a=root.animate(path(f.x,f.y,t.x,t.y,st,dist),{duration:dur,easing:'linear'});
    anim=a;const done=()=>{if(anim===a){anim=null;moving=false;root.classList.remove('wc-moving')}res()};
    a.onfinish=done;a.oncancel=done;
  });
}
function sparkle(){
  const st=root.querySelector('.wc-stage');
  for(let i=0;i<6;i++){const s=document.createElement('i'),a=i/6*Math.PI*2+rnd(-.3,.3),d=rnd(34,62);
    s.className='wc-sp';s.setAttribute('aria-hidden','true');s.textContent='✦';s.style.fontSize=rnd(9,15).toFixed(0)+'px';
    s.style.setProperty('--sx',(Math.cos(a)*d).toFixed(0)+'px');s.style.setProperty('--sy',(Math.sin(a)*d*.8-8).toFixed(0)+'px');
    st.appendChild(s);setTimeout(()=>s.remove(),950)}
}
function arrive(quiet){ /* animasi entrance saat mendarat */
  root.classList.remove('wc-moving');if(RM)return;
  const st=root.querySelector('.wc-stage');st.classList.remove('wc-arrive');void st.offsetWidth;st.classList.add('wc-arrive');
  if(!quiet)sparkle();
}
/* ---- pindah halaman/menu → pindah posisi + sapaan sesuai halaman ---- */
function onNav(v){
  navN.push(now());while(navN.length&&now()-navN[0]>7000)navN.shift();
  clearTimeout(navT);navT=setTimeout(()=>whenIdle(()=>go(v),0),RM?250:650); /* tunggu transisi halaman selesai; klik beruntun digabung */
}
function whenIdle(fn,n){if(!busy()||n>=6)fn();else setTimeout(()=>whenIdle(fn,n+1),450)}
async function go(v){
  const tk=++goTk;
  if(hidden||!started||root.hidden||html.classList.contains('is-loading'))return;
  const t=pickSlot({view:v});
  await travel(t);
  if(tk!==goTk||hidden)return;
  arrive();
  const quick=navN.length>=3; /* pindah cepat berkali-kali: jangan ngoceh, cukup ekspresi */
  setTimeout(()=>{
    if(tk!==goTk||hidden||busy())return;
    if(quick){setExpr('happy');clearTimeout(eT);eT=setTimeout(()=>{if(!sleeping)setExpr('normal')},1800)}
    else say(line(P.view[v]||P.viewAny),{user:true,hold:4200});
  },RM?80:280);
  schedule();
}
/* ---- pengaman posisi: tidak keluar layar, tidak menutupi UI penting, ikut ukuran layar ---- */
function guard(force){
  if(!started||hidden||root.hidden||moving||busy()||html.classList.contains('is-loading'))return;
  if(!force&&(now()-lastMove<9000||bub.classList.contains('show')))return;
  const R=region(),{w,h}=sz(),c=curXY(),v=overlap(c.x,c.y,w,h,boxes(),cur.id);
  const oob=c.x<R.x0-2||c.y<R.y0-2||c.x+w>R.x1+2||c.y+h>R.y1+2;
  if(!oob&&v.hard<=.12&&v.soft<=.5)return;
  const t=pickSlot(),sc=o=>o.hard*4+o.soft;
  if(oob||sc(t)<sc(v)-.2)travel(t).then(()=>{if(!hidden)arrive(true)});
}
function reflow(){
  if(!started||hidden||root.hidden)return;cancelTravel();
  const R=region(),{w,h}=sz(),p=slotXY(cur.id||'rb',R,w,h);setPos(p.x,p.y,cur.id);setTimeout(()=>guard(true),200);
}
addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(reflow,250)},{passive:true});
addEventListener('scroll',()=>{clearTimeout(gT);gT=setTimeout(guard,1100)},{passive:true,capture:true}); /* hanya cek setelah scroll berhenti; tanpa sapaan */
setInterval(guard,6000);

/* ---- mulai: tunggu efek loading situs selesai, lalu menyapa ---- */
let started=false;
function start(){
  if(started)return;started=true;
  if(hidden){showB.hidden=false;return}
  root.hidden=false;initPlace();void root.offsetWidth;root.classList.remove('wc-off');root.classList.add('wc-in');
  const first=!ls.g('whyu-wc-seen');
  setTimeout(()=>{say(first?pick(FIRST):line(P.greet),{hold:4600});ls.s('whyu-wc-seen','1')},RM?300:1100);schedule(rnd(45000,70000));
}
if(!html.classList.contains('is-loading'))start();
else{const mo=new MutationObserver(()=>{if(!html.classList.contains('is-loading')){mo.disconnect();start()}});
  mo.observe(html,{attributes:true,attributeFilter:['class']});setTimeout(()=>{mo.disconnect();start()},6500)}
})();
