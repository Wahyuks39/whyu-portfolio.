/* Mengetikkan perkenalan Wahyu secara bertahap, paragraf demi paragraf. */
(()=>{
  const intro=document.getElementById('introTyping');
  if(!intro || intro.dataset.typewriterInit) return;
  intro.dataset.typewriterInit='true';
  const paragraphs=[...intro.querySelectorAll('p')];
  const originals=paragraphs.map(p=>p.textContent.trim());
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced) return;
  paragraphs.forEach(p=>p.textContent='');
  let pIndex=0, charIndex=0;
  const speed=13, paragraphPause=280;
  function type(){
    const p=paragraphs[pIndex];
    if(!p) return;
    p.classList.add('is-typing');
    p.textContent=originals[pIndex].slice(0,charIndex+1);
    charIndex++;
    if(charIndex<originals[pIndex].length){
      setTimeout(type,speed);
    }else{
      p.classList.remove('is-typing');
      pIndex++;charIndex=0;
      if(pIndex<paragraphs.length) setTimeout(type,paragraphPause);
    }
  }
  // Mulai setelah efek loading halaman selesai agar teks tidak bertabrakan dengan shimmer.
  const start=()=>setTimeout(type,350);
  if(document.documentElement.classList.contains('loaded')) start();
  else {
    const observer=new MutationObserver(()=>{
      if(document.documentElement.classList.contains('loaded')){
        observer.disconnect();start();
      }
    });
    observer.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
    // Fallback bila skrip loading halaman gagal menambahkan class.
    setTimeout(()=>{observer.disconnect();if(!paragraphs.some(p=>p.textContent))start();},5500);
  }
})();
