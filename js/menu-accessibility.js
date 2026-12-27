/* hamburger kaca: sinkronkan label aksesibilitas dengan status buka/tutup */
(()=>{const m=document.getElementById('menu');if(!m)return;new MutationObserver(()=>m.setAttribute('aria-label',m.getAttribute('aria-expanded')==='true'?'tutup menu':'buka menu')).observe(m,{attributes:true,attributeFilter:['aria-expanded']})})();
