
{const b=document.getElementById('modo'),usar=v=>{document.documentElement.classList.toggle('recrutador',v);b.setAttribute('aria-pressed',v);b.textContent=v?'Modo completo':'Modo recrutador'};
let v=false;try{v=localStorage.getItem('modo')==='1'}catch{}usar(v);
b.onclick=()=>{v=!v;usar(v);try{localStorage.setItem('modo',v?'1':'0')}catch{}}}
