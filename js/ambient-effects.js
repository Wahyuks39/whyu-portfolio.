/* partikel latar: orb lembut, kilau, dan kelopak sakura */
(()=>{
const c=document.getElementById('fx');
if(!c||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const x=c.getContext('2d');let W=0,H=0,P=[],last=0,raf=0,mx=-999,my=-999,rt;
const R=(a,b)=>a+Math.random()*(b-a);
function make(t,init){
  const p={t,x:R(0,W),y:init?R(0,H):(t==='petal'?-20:H+20),ph:R(0,6.28),vx:0,vy:0,c:Math.random()<.5};
  if(t==='orb'){p.s=R(4,14);p.v=R(10,24);p.a=R(.3,.6)}
  else if(t==='spark'){p.s=R(2,4.5);p.v=R(4,10);p.a=R(.6,1)}
  else{p.s=R(6,10);p.v=R(18,32);p.r=R(0,6.28);p.rv=R(-1.2,1.2)}
  return p;
}
function build(){
  W=innerWidth;H=innerHeight;const D=Math.min(devicePixelRatio||1,2);
  c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0);
  const k=Math.max(.5,Math.min(1.3,W/900));P=[];
  [['orb',16],['spark',10],['petal',7]].forEach(([t,n])=>{for(let i=0;i<Math.round(n*k);i++)P.push(make(t,true))});
}
function frame(ts){
  const dt=Math.min(.05,(ts-last)/1000||0);last=ts;
  const dark=document.body.classList.contains('dark');
  x.clearRect(0,0,W,H);
  for(const p of P){
    p.ph+=dt;
    const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);
    if(d<110){const f=(1-d/110)*240*dt;p.vx+=dx/(d||1)*f;p.vy+=dy/(d||1)*f}
    const k=1-3*dt;p.vx*=k;p.vy*=k;
    const pet=p.t==='petal';
    p.y+=((pet?1:-1)*p.v+p.vy)*dt;
    p.x+=(Math.sin(p.ph*(pet?1.3:.7))*(pet?26:12)+p.vx)*dt;
    if(pet)p.r+=p.rv*dt*2;
    if(p.y<-30||p.y>H+30||p.x<-30||p.x>W+30){Object.assign(p,make(p.t,false));continue}
    if(p.t==='orb'){
      const col=dark?'162,201,236':(p.c?'255,255,255':'109,159,201'),a=dark?p.a*.45:(p.c?p.a:p.a*.5);
      const g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.s);
      g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);
      x.fillStyle=g;x.beginPath();x.arc(p.x,p.y,p.s,0,6.283);x.fill();
    }else if(p.t==='spark'){
      const tw=.5+.5*Math.sin(p.ph*3),s=p.s*(.5+tw)+1;
      x.fillStyle=dark?`rgba(214,235,255,${.75*tw})`:`rgba(90,145,200,${.7*tw})`;
      x.beginPath();x.moveTo(p.x,p.y-s*2);
      x.quadraticCurveTo(p.x,p.y,p.x+s*2,p.y);x.quadraticCurveTo(p.x,p.y,p.x,p.y+s*2);
      x.quadraticCurveTo(p.x,p.y,p.x-s*2,p.y);x.quadraticCurveTo(p.x,p.y,p.x,p.y-s*2);x.fill();
    }else{
      x.save();x.translate(p.x,p.y);x.rotate(p.r);x.scale(.7,1);
      x.fillStyle=dark?'rgba(255,190,210,.4)':'rgba(255,183,203,.8)';
      x.beginPath();x.moveTo(0,-p.s);x.bezierCurveTo(p.s*.9,-p.s*.5,p.s*.7,p.s*.7,0,p.s);
      x.bezierCurveTo(-p.s*.7,p.s*.7,-p.s*.9,-p.s*.5,0,-p.s);x.fill();x.restore();
    }
  }
  raf=requestAnimationFrame(frame);
}
function start(){if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}
function stop(){cancelAnimationFrame(raf);raf=0}
build();start();
addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(innerWidth!==W||Math.abs(innerHeight-H)>150)build()},200)});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX;my=e.clientY}},{passive:true});
document.addEventListener('pointerleave',()=>{mx=my=-999});
document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
})();
