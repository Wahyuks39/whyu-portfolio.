/* sisi sidebar melengkung ke dalam (curved glass) */
(function(){
 var sb=document.getElementById('sidebar'),edge=document.getElementById('sbEdge');
 if(!sb||!edge)return;
 function draw(){
  var w=sb.offsetWidth,h=sb.offsetHeight;if(!w||!h)return;
  var r=34,b=Math.min(9,w*.04),m=h/2;
  var d='M'+r+' 0H'+(w-r)+'A'+r+' '+r+' 0 0 1 '+w+' '+r+'Q'+(w-2*b)+' '+m+' '+w+' '+(h-r)+
   'A'+r+' '+r+' 0 0 1 '+(w-r)+' '+h+'H'+r+'A'+r+' '+r+' 0 0 1 0 '+(h-r)+'Q'+(2*b)+' '+m+' 0 '+r+'A'+r+' '+r+' 0 0 1 '+r+' 0Z';
  sb.style.clipPath='path("'+d+'")';sb.style.webkitClipPath='path("'+d+'")';
  edge.setAttribute('viewBox','0 0 '+w+' '+h);
  edge.querySelectorAll('path').forEach(function(p){p.setAttribute('d',d)});
 }
 draw();
 if(window.ResizeObserver)new ResizeObserver(draw).observe(sb);
 window.addEventListener('resize',draw);
 setTimeout(draw,700);
})();
