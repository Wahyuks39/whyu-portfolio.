/* liquid glass nav: fase 1 bar → 2 garis cahaya → 3 panel kaca → 4 isi menu; penutupan berjalan terbalik */
(()=>{
const sb=document.getElementById('sidebar'),btn=document.getElementById('menu');if(!sb||!btn)return;
const ph=document.querySelector('.photo'),av=document.getElementById('hbxAv');if(ph&&av)av.src=ph.currentSrc||ph.src;
const RM=matchMedia('(prefers-reduced-motion: reduce)');let T=[],cur=sb.classList.contains('open');
const at=(ms,fn)=>T.push(setTimeout(fn,RM.matches?0:ms)),clr=()=>{T.forEach(clearTimeout);T=[]};
const P=(c,on)=>sb.classList.toggle(c,on);
function open(){clr();btn.classList.add('hbx-x');P('on',true);P('go',true);P('p1',true);at(480,()=>P('p2',true));at(900,()=>P('p3',true));at(1380,()=>P('p4',true))}
function close(){clr();P('go',false);P('p4',false);at(360,()=>P('p3',false));at(760,()=>P('p2',false));at(1160,()=>P('p1',false));at(1560,()=>{P('on',false);btn.classList.remove('hbx-x')})}
new MutationObserver(()=>{const w=sb.classList.contains('open');if(w===cur)return;cur=w;w?open():close()}).observe(sb,{attributes:true,attributeFilter:['class']});
if(cur)open();
})();
