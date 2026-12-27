/* ===== ✦ GAME CORNER — logika kartu & pop-up (tidak menyentuh script lain) =====
   Ingin pakai artwork resmi? Isi window.GC_ART sebelum script ini, mis:
   window.GC_ART={banner_ml:'gloo.jpg',hero_gloo:'gloo-avatar.png',logo_ml:'ml-logo.png',hero_kalea:'..',hero_vexana:'..'}
   kunci: logo_/banner_ + (ml|rb|mc|ff|gg), hero_gloo, hero_kalea, hero_vexana */
(()=>{
const sec=document.getElementById('gameDetail'),row=document.getElementById('gcRow'),bg=document.getElementById('gcBg');
if(!sec||!row)return;
const sync=()=>document.body.classList.toggle('gc-active',sec.classList.contains('active'));
new MutationObserver(sync).observe(sec,{attributes:true,attributeFilter:['class']});sync();
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(bg&&!reduce)for(let i=0;i<14;i++){const p=document.createElement('span');p.className='gc-p';p.style.cssText=`left:${(Math.random()*100).toFixed(1)}%;--s:${(3+Math.random()*5).toFixed(1)}px;--d:${(11+Math.random()*12).toFixed(1)}s;--l:-${(Math.random()*20).toFixed(1)}s;--x:${(Math.random()*60-30).toFixed(0)}px`;bg.appendChild(p)}
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ART=window.GC_ART||{};
const art=(k,svg,alt)=>ART[k]?`<img src="${E(ART[k])}" alt="${E(alt||'')}" loading="lazy" decoding="async">`:svg;
const SK='assets/images/minecraft-skin.png';
const S=(p,x)=>`<svg viewBox="0 0 24 24" ${x||'fill="currentColor"'} aria-hidden="true">${p}</svg>`;
const ST='fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
const UI={
 user:S('<circle cx="12" cy="8" r="4.2"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z"/>'),
 id:S('<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.6-2 5.4-2 6 0M14 10h4M14 13.5h3"/>',ST),
 crown:S('<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>'),
 star:S('<path d="M12 2l3 7 7.5.6-5.7 4.9 1.8 7.4L12 18l-6.6 3.9 1.8-7.4L1.5 9.6 9 9z"/>'),
 at:S('<circle cx="12" cy="12" r="3.6"/><path d="M15.6 8.5v5.2c0 1.6 1.3 2.4 2.5 2.4 1.5 0 2.9-1.8 2.9-4.1A9 9 0 1 0 12 21c2 0 3.5-.6 4.7-1.5"/>',ST),
 pad:S('<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><circle cx="16" cy="11.5" r=".9" fill="currentColor"/><circle cx="18.2" cy="13.5" r=".9" fill="currentColor"/>',ST),
 x:S('<path d="M5 5l14 14M19 5L5 19"/>','fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"')
};
const G4='<defs><linearGradient id="@" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#8fb8ff"/></linearGradient></defs>';
const gold='<defs><linearGradient id="@" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset="1" stop-color="#c8923a"/></linearGradient></defs>';
const IC={
 ml:`<svg viewBox="0 0 64 64">${gold.replace('@','im')}<path d="M6 52V14l12 9 14-13 14 13 12-9v38h-9V31l-5 4-12-11-12 11-5-4v21z" fill="url(#im)" stroke="#8a5d1c" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
 rb:`<svg viewBox="0 0 64 64">${G4.replace('@','ir')}<g transform="rotate(14 32 32)"><path fill-rule="evenodd" d="M12 12h40v40H12zM26 26v12h12V26z" fill="url(#ir)" stroke="#6b95e6" stroke-width="1.5"/></g></svg>`,
 mc:`<svg viewBox="0 0 64 64"><path d="M32 6l25 13-25 13L7 19z" fill="#5fae5a"/><path d="M7 19l25 13v26L7 45z" fill="#8a5a3a"/><path d="M57 19L32 32v26l25-13z" fill="#6a4328"/><path d="M7 19l25 13 25-13" fill="none" stroke="#2f6b34" stroke-width="3"/><path d="M13 30h6v5h-6zM38 44h7v6h-7zM22 40h5v5h-5z" fill="#a47a52" opacity=".7"/><path d="M26 13h7v5h-7zM38 20h6v4h-6z" fill="#8fd488"/></svg>`,
 ff:`<svg viewBox="0 0 64 64"><defs><linearGradient id="if" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe29a"/><stop offset=".55" stop-color="#ff9a4a"/><stop offset="1" stop-color="#ff5a3a"/></linearGradient></defs><path d="M33 4c4 12 18 17 18 33a19 19 0 0 1-38 0c0-8 4-12 9-16 0 6 3 9 7 9-3-11-1-20 4-26z" fill="url(#if)" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"/><path d="M32 30c3 6 9 8 9 15a9 9 0 0 1-18 0c0-4 2-6 5-8 0 3 2 4 3 4-1-5-1-8 1-11z" fill="#fff4cf"/></svg>`,
 gg:`<svg viewBox="0 0 64 64">${G4.replace('@','ig')}<circle cx="32" cy="15" r="9" fill="url(#ig)"/><path d="M25 25h14l-3 12h7v6H21v-6h7z" fill="url(#ig)"/><path d="M15 47h34v9H15z" fill="url(#ig)"/><path d="M50 8l1.6 4.4L56 14l-4.4 1.6L50 20l-1.6-4.4L44 14l4.4-1.6z" fill="#fff"/></svg>`
};
const BADGE={
 imm:`<svg class="gc-badge" viewBox="0 0 80 80">${gold.replace('@','bi')}<path d="M40 3l12 10 20-3-6 22 10 12-20 8-16 24-16-24-20-8 10-12-6-22 20 3z" fill="url(#bi)" stroke="#fff3c4" stroke-width="1.5" stroke-linejoin="round"/><path d="M40 19l13 17-13 22-13-22z" fill="#5a3cff"/><path d="M40 26l6 10-6 15-6-15z" fill="#e1d8ff"/></svg>`,
 priv:`<svg class="gc-badge" viewBox="0 0 80 80"><defs><linearGradient id="bp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f7ff"/><stop offset="1" stop-color="#93a9d6"/></linearGradient></defs><path d="M40 6l26 10v22c0 17-12 27-26 34C26 65 14 55 14 38V16z" fill="url(#bp)" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M27 37l13-10 13 10M27 49l13-10 13 10" fill="none" stroke="#4a6bd0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};
const av=(k,name,h1,h2)=>art('hero_'+k,k==='gloo'
 ?`<svg viewBox="0 0 64 64"><defs><linearGradient id="av${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cf0d0"/><stop offset="1" stop-color="#3a6bff"/></linearGradient></defs><rect width="64" height="64" fill="#1c3aa8"/><path d="M32 56c-14 0-22-9-19-20 2-9 8-14 16-14 3-8 14-9 19-1 8 1 13 8 12 17-2 11-12 18-28 18z" fill="url(#av${k})" stroke="#e8f4ff" stroke-width="2"/><circle cx="25" cy="36" r="4.2" fill="#0b1a6e"/><circle cx="40" cy="36" r="4.2" fill="#0b1a6e"/><circle cx="26.5" cy="34.5" r="1.4" fill="#fff"/><circle cx="41.5" cy="34.5" r="1.4" fill="#fff"/><path d="M27 44q6 5 12 0" stroke="#0b1a6e" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`
 :`<svg viewBox="0 0 64 64"><defs><linearGradient id="av${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${h1}"/><stop offset="1" stop-color="${h2}"/></linearGradient></defs><rect width="64" height="64" fill="url(#av${k})"/><path d="M12 64c0-14 8-20 20-20s20 6 20 20z" fill="#0b1a6e" opacity=".65"/><circle cx="32" cy="27" r="11" fill="#eaf3ff"/><path d="M20 28c-2-14 8-20 14-18 10 0 14 8 10 20-2-8-8-12-14-12-5 0-9 3-10 10z" fill="${h2}" stroke="#fff" stroke-opacity=".6"/></svg>`,name);
const stars=[[40,30,1],[120,64,.7],[220,24,.9],[330,52,.6],[430,28,1],[560,44,.8],[604,96,.6],[80,126,.6],[500,120,.5]].map(([x,y,s])=>`<path d="M0-7 2-2 7 0 2 2 0 7-2 2-7 0-2-2z" transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".85"/>`).join('');
const sky=k=>`<defs><linearGradient id="bs${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1a6e"/><stop offset=".6" stop-color="#2a4fd8"/><stop offset="1" stop-color="#86b4ff"/></linearGradient><radialGradient id="bg${k}" cx=".74" cy=".34" r=".5"><stop offset="0" stop-color="#eaf3ff" stop-opacity=".85"/><stop offset="1" stop-color="#eaf3ff" stop-opacity="0"/></radialGradient></defs><rect width="640" height="220" fill="url(#bs${k})"/><rect width="640" height="220" fill="url(#bg${k})"/>${stars}`;
const sw='<path d="M20 176q130-70 260-12M400 60q110-44 230 14" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/>';
const MOTIF={
 ml:`${sw}<path d="M330 198c-48 0-76-30-68-64 6-26 28-42 50-44 12-26 48-28 60-4 26 4 44 28 38 54-6 36-38 58-80 58z" fill="rgba(190,225,255,.6)" stroke="#fff" stroke-opacity=".85" stroke-width="3"/><circle cx="318" cy="138" r="10" fill="#0b1a6e"/><circle cx="356" cy="138" r="10" fill="#0b1a6e"/><circle cx="321" cy="135" r="3.4" fill="#fff"/><circle cx="359" cy="135" r="3.4" fill="#fff"/><path d="M324 160q14 12 28 0" stroke="#0b1a6e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M286 190c-2 16 12 16 10 0M392 190c-2 14 10 14 8 0" fill="rgba(190,225,255,.6)"/>`,
 mc:`<rect x="470" y="34" width="46" height="46" fill="#eaf4ff"/><path d="M60 52h50v14H60zM90 66h40v12H90zM250 40h60v14h-60z" fill="#fff" opacity=".4"/><path d="M0 220V150h40v-30h50v-30h60v30h40v40h60v-50h50v-40h50v40h40v30h50v-20h50v-30h50v50h40v110z" fill="rgba(10,25,120,.6)"/><rect y="188" width="640" height="32" fill="#4f9a6a"/><path d="M0 206h640" stroke="#2c6a47" stroke-width="3"/><path d="M40 196h18v10H40zM210 194h22v12h-22zM380 196h18v10h-18zM540 194h20v12h-20z" fill="#8fd1a0" opacity=".8"/>`,
 rb:`<g fill="rgba(200,225,255,.5)" stroke="#fff" stroke-opacity=".8" stroke-width="2.5"><rect x="90" y="48" width="64" height="64" transform="rotate(18 122 80)"/><rect x="470" y="30" width="48" height="48" transform="rotate(-14 494 54)"/><rect x="330" y="70" width="40" height="40" transform="rotate(30 350 90)"/></g><path d="M40 210l120-56h320l120 56z" fill="rgba(10,25,120,.5)" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><g fill="#d6e8ff" opacity=".8"><circle cx="230" cy="176" r="6"/><circle cx="290" cy="176" r="6"/><circle cx="350" cy="176" r="6"/><circle cx="410" cy="176" r="6"/><circle cx="210" cy="192" r="6"/><circle cx="280" cy="192" r="6"/><circle cx="350" cy="192" r="6"/><circle cx="420" cy="192" r="6"/></g>`,
 ff:`${sw}<circle cx="320" cy="124" r="86" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2.5" stroke-dasharray="3 9"/><path d="M322 24c10 28 44 40 44 80a46 46 0 0 1-92 0c0-20 10-30 22-40 0 14 8 22 18 22-8-28-4-48 8-62z" fill="rgba(255,205,150,.55)" stroke="#fff" stroke-opacity=".85" stroke-width="3"/><path d="M320 84c8 14 22 20 22 36a22 22 0 0 1-44 0c0-10 5-15 12-20 0 7 5 10 8 10-3-12-2-20 2-26z" fill="rgba(255,255,255,.75)"/><g fill="#fff"><circle cx="250" cy="70" r="3"/><circle cx="392" cy="96" r="3.4"/><circle cx="276" cy="40" r="2.4"/></g>`,
 gg:(()=>{let b='';for(let r=0;r<4;r++)for(let c=0;c<8;c++){const y0=120+r*24,y1=y0+24,w0=420+r*60,w1=w0+60,x=c=>320-w0/2+c*(w0/8),X=c=>320-w1/2+c*(w1/8);b+=`<path d="M${x(c)} ${y0}L${x(c+1)} ${y0}L${X(c+1)} ${y1}L${X(c)} ${y1}z" fill="${(r+c)%2?'rgba(10,25,120,.55)':'rgba(220,235,255,.5)'}"/>`}
 return `${sw}${b}<g transform="translate(300 28) scale(1.15)"><circle cx="20" cy="18" r="14" fill="rgba(215,232,255,.8)" stroke="#fff" stroke-width="2"/><path d="M8 38h24l-5 22h12v10H1V60h12z" fill="rgba(215,232,255,.8)" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></g>`})()
};
const banner=k=>art('banner_'+k,`<svg viewBox="0 0 640 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sky(k)}${MOTIF[k]}</svg>`,'');
const wm=(k,a,b)=>`<div class="gc-wm" id="gcT">${art('logo_'+k,IC[k])}<span>${a}${b?`<small>${b}</small>`:''}</span></div>`;
const row_=(ic,l,v,x)=>`<div class="gc-r"><i>${UI[ic]}</i><div><small>${l}</small><b>${v}</b></div>${x||''}</div>`;
const info=h=>`<div class="gc-info">${h}</div>`;
const person=(k,n,sub,h1,h2)=>`<div class="gc-av"><span>${av(k,n,h1,h2)}</span><div><b>${n}</b>${sub?`<small>${sub}</small>`:''}</div></div>`;
const G=[
 {id:'ml',name:'Mobile Legends',l:['Mobile','Legends'],logo:wm('ml','MOBILE<br>LEGENDS','BANG BANG'),
  body:()=>info(row_('user','Nickname',E('Wahyu Nutrijel Balap'))+row_('id','Player ID',`1598045944 <em>(Server ID: 16722)</em>`)+row_('crown','Highest Rank','Immortal',BADGE.imm)+`<div class="gc-r"><i>${UI.star}</i><div><small>Favorite Hero</small>${person('gloo','Gloo')}</div></div>`)},
 {id:'rb',name:'Roblox',l:['Roblox'],logo:wm('rb','ROBLOX'),
  body:()=>info(row_('user','Display Name','Wahyu Batagor')+row_('at','Username','@Wahyuks39')+row_('pad','Favorite Game','Survival'))+'<p class="gc-note">Artwork hanya ilustrasi Roblox, bukan avatar asli.</p>'},
 {id:'mc',name:'Minecraft',l:['Minecraft'],logo:wm('mc','MINECRAFT'),
  body:()=>`<div class="gc-skinbox"><div class="gc-skin"><img src="${SK}" width="187" height="400" alt="Skin Minecraft @Wahyu1728"></div>${info(row_('at','Username','@Wahyu1728')+row_('pad','Favorite Mode','Survival'))}</div>`},
 {id:'ff',name:'Free Fire',l:['Free Fire'],logo:wm('ff','FREE FIRE'),
  body:()=>`<div class="gc-empty"><b>Belum ada akun</b><small>Status: belum memiliki akun Free Fire.</small></div>`},
 {id:'gg',name:'Magic Chess: Go Go',l:['Magic Chess','Go Go (MCGG)'],logo:wm('gg','MAGIC CHESS','GO GO'),
  body:()=>info(row_('user','Nickname',E("'Whyu?"))+row_('id','ID','109810957 <em>(4278)</em>')+row_('crown','Highest Rank','Private',BADGE.priv)+`<div class="gc-r"><i>${UI.star}</i><div><small>Favorite Commander</small><div class="gc-hero">${person('kalea','Kalea','','#7fe0ff','#2f6bff')}${person('vexana','Vexana','','#c9a8ff','#5a3cff')}</div></div></div>`+row_('star','Favorite Skin','Tidak ada'))}
];
row.innerHTML=G.map((g,i)=>`<button type="button" class="gc-card${i?'':' sel'}" data-i="${i}" aria-haspopup="dialog">${IC[g.id]}<span>${g.l.join('<br>')}</span></button>`).join('');
const ov=document.createElement('div');ov.className='gc-ov';
ov.innerHTML=`<div class="gc-dlg" role="dialog" aria-modal="true" aria-label="Detail game"></div>`;document.body.appendChild(ov);
const dlg=ov.firstChild;let last=null;
const focusables=()=>[...dlg.querySelectorAll('button,a[href]')];
function open(i){
 const g=G[i];last=row.children[i];
 [...row.children].forEach(c=>c.classList.toggle('sel',c===last));
 dlg.setAttribute('aria-label',g.name);
 dlg.innerHTML=`<div class="gc-dh">${g.logo}</div><button type="button" class="gc-x" aria-label="Tutup">${UI.x}</button><div class="gc-bn">${banner(g.id)}<i></i></div>${g.body()}<div class="gc-df"><button type="button" class="gc-close">${UI.x}Close</button></div>`;
 document.body.style.overflow='hidden';ov.classList.add('on');dlg.scrollTop=0;
 setTimeout(()=>dlg.querySelector('.gc-close').focus({preventScroll:true}),60);
}
function close(){if(!ov.classList.contains('on'))return;ov.classList.remove('on');document.body.style.overflow='';if(last)last.focus({preventScroll:true})}
row.addEventListener('click',e=>{const c=e.target.closest('.gc-card');if(c)open(+c.dataset.i)});
ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('.gc-x,.gc-close'))close()});
document.addEventListener('keydown',e=>{
 if(!ov.classList.contains('on'))return;
 if(e.key==='Escape'){e.stopPropagation();close()}
 else if(e.key==='Tab'){const f=focusables();if(!f.length)return;const a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
},true);
const all=document.getElementById('gcAll');
all.addEventListener('click',()=>{const on=row.classList.toggle('all');all.setAttribute('aria-expanded',on);all.textContent=on?'Ringkas ←':'Lihat Semua →';row.scrollLeft=0});
})();
