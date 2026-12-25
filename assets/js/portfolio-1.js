
const R=document.documentElement,calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(matchMedia('(prefers-color-scheme: light)').matches)R.dataset.theme='light';
try{const t=localStorage.getItem('tema');if(t)R.dataset.theme=t}catch{}
document.getElementById('tema').onclick=()=>{R.dataset.theme=R.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('tema',R.dataset.theme)}catch{}};
const fb=document.querySelectorAll('.filtros button');
fb.forEach(b=>b.onclick=()=>{fb.forEach(o=>o.setAttribute('aria-pressed',o===b));document.querySelectorAll('#projetos article.card').forEach(c=>c.hidden=!c.textContent.includes(b.dataset.f))});
const topo=document.getElementById('topo');
topo.onclick=()=>scrollTo({top:0});
addEventListener('scroll',()=>topo.hidden=scrollY<600,{passive:true});
document.querySelectorAll('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}));
if(!calmo&&'IntersectionObserver'in window){
R.classList.add('js');
const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');o.unobserve(e.target)}}),{threshold:0});
document.querySelectorAll('.rev').forEach(s=>{s.classList.add('on');});
const el=document.getElementById('digita'),pt=['Desenvolvedor Front-End','Engenheiro da Computação em formação','HTML, CSS e JavaScript'],en=['Front-End Developer','Computer Engineering graduate candidate','HTML, CSS and JavaScript'];let f=pt;
let i=0,n=0,d=1;
(function t(){const next=R.lang.startsWith('en')?en:pt;if(next!==f){f=next;n=0;d=1}n+=d;el.textContent=f[i].slice(0,n);let w=d>0?70:35;
if(n===f[i].length){d=-1;w=1600}else if(n===0){d=1;i=(i+1)%f.length}
setTimeout(t,w)})();
document.querySelectorAll('article.card').forEach(c=>{
c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.transform=`perspective(700px) rotateY(${((e.clientX-r.left)/r.width-.5)*10}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*10}deg)`};
c.onpointerleave=()=>c.style.transform=''});
}
const cv=document.getElementById('fundo'),x=cv.getContext('2d');let P=[];
function medir(){cv.width=innerWidth;cv.height=innerHeight;P=Array.from({length:Math.min(innerWidth<760?32:65,innerWidth/14|0)},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,u:Math.random()-.5,v:Math.random()-.5}))}
let frame=0;function desenhar(){if(!x)return;if(document.hidden||R.classList.contains('recrutador')){frame=0;return}x.clearRect(0,0,cv.width,cv.height);x.fillStyle=x.strokeStyle=getComputedStyle(R).getPropertyValue('--a');
P.forEach((p,k)=>{if(!calmo){p.x=(p.x+p.u*.5+cv.width)%cv.width;p.y=(p.y+p.v*.5+cv.height)%cv.height}
x.globalAlpha=.6;x.fillRect(p.x,p.y,2,2);
for(let j=k+1;j<P.length;j++){const q=P[j],h=Math.hypot(p.x-q.x,p.y-q.y);if(h<110){x.globalAlpha=(1-h/110)*.3;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}});
if(!calmo)frame=requestAnimationFrame(desenhar)}
const links=[...document.querySelectorAll('nav a')];
function rolar(){const max=R.scrollHeight-innerHeight;document.getElementById('barra').style.width=(max>0?scrollY/max*100:0)+'%';
let atual=links[0];links.forEach(a=>{const href=a.getAttribute('href');const s=href?.startsWith('#')?document.getElementById(href.slice(1)):null;if(s&&s.getBoundingClientRect().top<innerHeight*.4)atual=a});
links.forEach(a=>{a.classList.toggle('ativo',a===atual);if(a===atual)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
addEventListener('scroll',rolar,{passive:true});rolar();
let largura=innerWidth;
addEventListener('resize',()=>{if(innerWidth!==largura){largura=innerWidth;medir();if(calmo)desenhar()}});medir();desenhar();
function retomar(){if(frame)cancelAnimationFrame(frame);frame=0;desenhar()}document.addEventListener('visibilitychange',retomar);new MutationObserver(retomar).observe(R,{attributes:true,attributeFilter:['class','data-theme']});
document.getElementById('copiar').onclick=async e=>{const bt=e.currentTarget;try{await navigator.clipboard.writeText('amaralnumber23@gmail.com');bt.textContent=R.lang.startsWith('en')?'Email copied ✓':'E-mail copiado ✓'}catch{bt.textContent=R.lang.startsWith('en')?'Select the email link to send':'Toque no e-mail para enviar'}};
if(!calmo&&'IntersectionObserver'in window){const v=new IntersectionObserver(l=>l.forEach(e=>{if(!e.isIntersecting)return;v.unobserve(e.target);e.target.classList.add('on');const b=e.target.querySelector('b[data-n]');if(b){const t0=performance.now();(function c(t){const p=Math.max(0,Math.min(1,(t-t0)/1200));b.textContent=Math.round(p*b.dataset.n);if(p<1)requestAnimationFrame(c)})(t0)}}));document.querySelectorAll('.linha .card,.nums .card').forEach(c=>v.observe(c))}
