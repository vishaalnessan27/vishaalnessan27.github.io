const h=document.getElementById('name'),n=h.textContent;
h.setAttribute('aria-label',n);
h.innerHTML=[...n].map((c,i)=>`<span aria-hidden="true" style="animation-delay:${i*45}ms">${c}</span>`).join('');
const s=[...h.children];
addEventListener('pointermove',e=>s.forEach(l=>{
  const r=l.getBoundingClientRect(),k=Math.max(0,1-Math.hypot(e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2)/220);
  l.style.fontWeight=k?600-400*k:'';
  l.style.transform=`translateY(${-18*k}px)`;
  l.style.color=k>.55?'var(--sun)':'';
}));
const b=document.querySelector('.hang'),card=b.querySelector('.card');
let ang=matchMedia('(prefers-reduced-motion:reduce)').matches?0:8,vel=0,held=false;
b.onpointerdown=e=>{held=true;b.setPointerCapture(e.pointerId)};
b.onpointerup=b.onpointercancel=()=>held=false;
b.onpointermove=e=>{
  const r=b.parentElement.getBoundingClientRect(),cr=card.getBoundingClientRect();
  if(held){
    const px=b.offsetLeft+b.offsetWidth/2+(b.offsetParent?b.offsetParent.getBoundingClientRect().left:r.left);
    const py=b.offsetTop+(b.offsetParent?b.offsetParent.getBoundingClientRect().top:r.top);
    const next=Math.max(-55,Math.min(55,-Math.atan2(e.clientX-px,Math.max(40,e.clientY-py))*57.3));
    vel=next-ang;ang=next;
  }
  card.style.transform=`rotateY(${(e.clientX-cr.x-cr.width/2)/6}deg) rotateX(${-(e.clientY-cr.y-cr.height/2)/12}deg)`;
};
b.onpointerleave=()=>card.style.transform='';
(function swing(){if(!held){vel=(vel-ang*.012)*.985;ang+=vel}b.style.rotate=ang+'deg';requestAnimationFrame(swing)})();
const links=document.querySelectorAll('nav a');
links.forEach(a=>{
  a.onpointermove=e=>a.style.setProperty('--x',e.offsetX+'px');
  a.onpointerleave=()=>a.style.removeProperty('--x');
  a.addEventListener('click',()=>{links.forEach(l=>l.removeAttribute('aria-current'));a.setAttribute('aria-current','true')});
});
const spy=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting)document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+(e.target.id==='about'?'home':e.target.id)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
}),{rootMargin:'-45% 0px -54% 0px'});
document.querySelector('.hero').id='home';
document.querySelectorAll('.hero,main>section,main>footer').forEach(v=>spy.observe(v));
const nv=document.querySelector('nav'),menu=document.createElement('div'),btn=document.createElement('button');
menu.className='menu';menu.id='menu';menu.append(...nv.querySelectorAll('a'));
btn.textContent='Menu';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','menu');
nv.append(btn,menu);
const toggle=o=>{nv.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.textContent=o?'Close':'Menu'};
btn.onclick=()=>toggle(!nv.classList.contains('open'));
menu.onclick=e=>{if(e.target.closest('a'))toggle(false)};
addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
menu.onpointermove=e=>menu.style.setProperty('--x',e.clientX-menu.getBoundingClientRect().left+'px');
menu.onpointerleave=()=>menu.style.removeProperty('--x');
document.querySelector('main').prepend(document.getElementById('about'));
const eds=document.querySelectorAll('.edu button');
eds.forEach(b=>['pointerenter','focus','click'].forEach(ev=>b.addEventListener(ev,()=>eds.forEach(o=>o.classList.toggle('on',o===b)))));
const myLinks={email:'rvishaalnessan@gmail.com',github:'https://github.com/vishaalnessan27',linkedin:'https://www.linkedin.com/in/vishaalnessan-ragunathan-200037362/'};
for(const [id,url] of Object.entries(myLinks)){
  const a=document.getElementById(id);
  if(!url)continue;
  a.href=id==='email'?'mailto:'+url:url;
  if(id!=='email'){a.target='_blank';a.rel='noopener'}
}
document.querySelectorAll('.pdf').forEach(a=>{
  if(a.dataset.pdf){a.href=a.dataset.pdf;a.target='_blank';a.rel='noopener';a.textContent='View PDF report'}
});
const t=document.getElementById('t');t.innerHTML+=t.innerHTML;
const c=document.createElement('canvas'),g=c.getContext('2d');
c.setAttribute('aria-hidden','true');
c.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none';
document.body.prepend(c);
let mx=-999,my=-999;
function dots(){
  const w=c.clientWidth,H=c.clientHeight,d=devicePixelRatio||1;
  c.width=w*d;c.height=H*d;g.scale(d,d);
  for(let x=14;x<w;x+=28)for(let y=14;y<H;y+=28){
    const dx=x-mx,dy=y-my,r=Math.hypot(dx,dy),k=Math.max(0,1-r/140);
    g.fillStyle=k?`rgba(180,214,230,${.25+.75*k})`:'rgba(238,246,250,.14)';
    g.beginPath();g.arc(x+dx/(r||1)*10*k,y+dy/(r||1)*10*k,1.4+2.4*k,0,7);g.fill();
  }
}
let wait=false;
function redraw(){if(!wait){wait=true;requestAnimationFrame(()=>{wait=false;dots()})}}
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;redraw()});
addEventListener('resize',redraw);
dots();
{
const a=c.cloneNode(),q=a.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.body.prepend(a);
let px=innerWidth/2,py=-999;
addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY});
function flow(ms){
  const w=a.clientWidth,H=a.clientHeight,T=ms/3000;
  if(a.width!==w||a.height!==H){a.width=w;a.height=H}
  q.clearRect(0,0,w,H);q.globalCompositeOperation='lighter';
  ['52,76,150','82,126,170','150,192,212'].forEach((col,i)=>{
    for(let j=0;j<14;j++){
      q.beginPath();
      for(let x=-20;x<=w+20;x+=20){
        const near=Math.exp(-(((x-px)/180)**2));
        let y=H*(.3+.22*i)+Math.sin(x/260+T+i*2)*90+Math.sin(x/130-T*1.4+j*.11)*(j*4);
        y+=(py-y)*near*(py<0?0:.3);
        q.lineTo(x,y);
      }
      q.strokeStyle=`rgba(${col},.11)`;q.lineWidth=3;q.stroke();
    }
  });
  if(!still)requestAnimationFrame(flow);
}
requestAnimationFrame(flow);
}
