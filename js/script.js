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
const b=document.querySelector('.hang'),strap=b.querySelector('.strap'),clip=b.querySelector('.clip'),card=b.querySelector('.card');
const ring=document.createElement('div');ring.className='ring';clip.after(ring);
card.innerHTML='<div class="top"><span>Portfolio pass</span><span>2026</span></div><i>V</i><strong>Vishaalnessan</strong><small>Student \u00b7 Data engineering</small><div class="row"><em></em><span>UTM</span></div>';
strap.innerHTML='<svg><path id="sp"/><path class="weave"/><path class="rib"/><path class="stitch"/><text><textPath href="#sp" startOffset="6">VISHAALNESSAN \u00b7 PORTFOLIO \u00b7 VISHAALNESSAN \u00b7 PORTFOLIO</textPath></text></svg>';
const paths=strap.querySelectorAll('path');
let x=matchMedia('(prefers-reduced-motion:reduce)').matches?0:45,y=0,vx=0,vy=0,bend=0,held=null;
b.onpointerdown=e=>{held={x:e.clientX-x,y:e.clientY-y};b.setPointerCapture(e.pointerId)};
b.onpointerup=b.onpointercancel=()=>held=null;
b.onpointermove=e=>{
  if(!held)return;
  const nx=Math.max(-170,Math.min(170,e.clientX-held.x)),ny=Math.max(-50,Math.min(90,e.clientY-held.y));
  vx=nx-x;vy=ny-y;x=nx;y=ny;
};
(function swing(){
  if(!held){vx=(vx-x*.018)*.96;vy=(vy-y*.08)*.88;x+=vx;y+=vy}
  bend+=(x-bend)*.12;
  const w=strap.clientWidth/2,H=strap.clientHeight;
  const d=`M${w} 0 Q${w+(x-bend)*-.8} ${H*.55} ${w+x} ${H+y}`;
  paths.forEach(p=>p.setAttribute('d',d));
  clip.style.translate=ring.style.translate=card.style.translate=`${x}px ${y}px`;
  clip.style.rotate=ring.style.rotate=card.style.rotate=`${-x*.12}deg`;
  requestAnimationFrame(swing);
})();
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
const win=document.createElement('dialog');
win.className='win';
win.innerHTML='<h3></h3><div></div><button type="button">Close</button>';
document.body.append(win);
win.querySelector('button').onclick=()=>win.close();
win.onclick=e=>{if(e.target===win)win.close()};
document.querySelectorAll('.rep').forEach(r=>{
  r.setAttribute('role','button');
  const open=()=>{
    const body=win.querySelector('div'),link=r.querySelector('.pdf').cloneNode(true);
    win.querySelector('h3').textContent=r.querySelector('.face').lastChild.textContent.trim();
    body.innerHTML=r.querySelector('.pop p').innerHTML.trim();
    win.querySelector('.pdf')?.remove();
    body.after(link);
    win.showModal();
    body.scrollTop=0;
  };
  r.onclick=open;
  r.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}};
});
const list=document.querySelector('.proj'),peek=document.createElement('div');
peek.className='peek';peek.textContent='Coming soon';document.body.append(peek);
const tints=['#0b2f8f,#3f86e8','#000,#1557ff','#061a5c,#8fd0ff','#101627,#4a729c'];
list.querySelectorAll('li').forEach(li=>{
  li.addEventListener('pointerenter',()=>{peek.style.background=`linear-gradient(150deg,${tints[li.dataset.i]})`;peek.classList.add('on')});
  li.addEventListener('pointerleave',()=>peek.classList.remove('on'));
  li.addEventListener('focus',()=>{peek.style.background=`linear-gradient(150deg,${tints[li.dataset.i]})`;peek.classList.add('on');const r=li.getBoundingClientRect();peek.style.translate=`${r.left+r.width/2+120}px ${r.top-40}px`});
  li.addEventListener('blur',()=>peek.classList.remove('on'));
});
list.addEventListener('pointermove',e=>peek.style.translate=`${e.clientX+24}px ${e.clientY-70}px`);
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
  if(!still)requestAnimationFrame(flow);
}
requestAnimationFrame(flow);
}
