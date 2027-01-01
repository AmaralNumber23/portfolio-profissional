(()=>{'use strict';const section=document.querySelector('#projetos');if(!section)return;const cards=[...section.querySelectorAll('.project-card')];const filters=section.querySelector('.filtros');if(!filters||!cards.length)return;const bar=document.createElement('div');bar.className='project-search';const input=document.createElement('input');input.type='search';input.placeholder='Buscar projetos ou tecnologias';input.setAttribute('aria-label','Buscar projetos ou tecnologias');const status=document.createElement('output');status.setAttribute('aria-live','polite');bar.append(input,status);filters.after(bar);const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();function apply(){const q=normalize(input.value.trim());const f=normalize(filters.querySelector('[aria-pressed="true"]')?.dataset.f||'');let count=0;for(const card of cards){const match=normalize(card.textContent).includes(q)&&normalize(card.textContent).includes(f);card.hidden=!match;if(match)count++;}const en=document.documentElement.lang.startsWith('en');input.placeholder=en?'Search projects or technologies':'Buscar projetos ou tecnologias';input.setAttribute('aria-label',input.placeholder);status.textContent=en?count+' of '+cards.length+' projects':count+' de '+cards.length+' projetos';}input.addEventListener('input',apply);filters.addEventListener('click',()=>queueMicrotask(apply));new MutationObserver(apply).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});apply();})();

// Compact accessible mobile navigation; desktop navigation stays unchanged.
(()=>{
  const toggle=document.getElementById('mobile-menu'),nav=document.getElementById('site-nav');
  if(!toggle||!nav)return;
  const header=toggle.closest('header'),mobile=matchMedia('(max-width: 900px)');
  const expanded=()=>toggle.getAttribute('aria-expanded')==='true';
  function close(restore=false){toggle.setAttribute('aria-expanded','false');if(restore&&mobile.matches)toggle.focus()}
  function sync(){toggle.hidden=!mobile.matches;close()}
  header.classList.add('nav-enhanced');
  toggle.addEventListener('click',()=>toggle.setAttribute('aria-expanded',String(!expanded())));
  nav.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]')&&mobile.matches)close(true)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&expanded()&&!document.querySelector('dialog[open]'))close(true)});
  document.addEventListener('pointerdown',e=>{if(expanded()&&!header.contains(e.target)&&!e.target.closest('dialog'))close()});
  mobile.addEventListener('change',sync);
  function language(){nav.setAttribute('aria-label',document.documentElement.lang.startsWith('en')?'Main navigation':'Navegação principal')}
  new MutationObserver(language).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  sync();language();
})();
