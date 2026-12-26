
// Aniversário do programador: preencher como [mês, dia], por exemplo [3, 15]
const ANIVERSARIO=[8,30];
function pascoa(a){const g=a%19,c=a/100|0,h=(c-(c/4|0)-((8*c+13)/25|0)+19*g+15)%30,i=h-(h/28|0)*(1-(29/(h+1)|0)*((21-g)/11|0)),j=(a+(a/4|0)+i+2-c+(c/4|0))%7,l=i-j,m=3+((l+40)/44|0);return new Date(a,m-1,l+28-31*(m/4|0))}
const mais=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const domingo=(a,m,n)=>new Date(a,m,1+(7-new Date(a,m,1).getDay())%7+7*(n-1));
function datasDoAno(a){const L=[],add=(d,t,f)=>L.push({d,t,f}),fx=(m,d,t,f)=>add(new Date(a,m-1,d),t,f),P=pascoa(a);
[[1,1,'Confraternização Universal'],[4,21,'Tiradentes'],[5,1,'Dia do Trabalho'],[9,7,'Independência do Brasil'],[10,12,'Nossa Senhora Aparecida'],[11,2,'Finados'],[11,15,'Proclamação da República'],[11,20,'Consciência Negra'],[12,25,'Natal']].forEach(x=>fx(...x,'Feriado nacional'));
add(mais(P,-47),'Carnaval','Ponto facultativo');add(mais(P,-2),'Sexta-feira Santa','Feriado');add(P,'Páscoa','Data comemorativa');add(mais(P,60),'Corpus Christi','Ponto facultativo');
[[3,8,'Dia da Mulher'],[6,12,'Dia dos Namorados'],[6,24,'São João'],[10,31,'Halloween'],[12,24,'Véspera de Natal'],[12,31,'Véspera de Ano Novo']].forEach(x=>fx(...x,'Data comemorativa'));
add(domingo(a,4,2),'Dia das Mães','Data comemorativa');add(domingo(a,7,2),'Dia dos Pais','Data comemorativa');add(new Date(a,0,256),'Dia do Programador','Data comemorativa');
if(ANIVERSARIO)fx(...ANIVERSARIO,'Aniversário do Luis Gustavo','Aniversário');
return L.sort((x,y)=>x.d-y.d)}
function tema(h){const a=h.getFullYear(),m=h.getMonth()+1,d=h.getDate(),n=m*100+d,P=pascoa(a),entre=(i,f)=>h>=i&&h<=f;
if(ANIVERSARIO&&m===ANIVERSARIO[0]&&d===ANIVERSARIO[1])return['Hoje é aniversário do Luis Gustavo!','🎂🎈🎉'];
if(n===501)return['Dia do Trabalho','⚙️🛠️'];
if(n===907)return['Independência do Brasil','🇧🇷✨'];
if(n>=1224&&n<=1225)return['Feliz Natal!','❄️🎄🎁⭐'];
if(n>=1226&&n<=1230)return['Contagem regressiva para o Ano Novo',''];
if(n===1231||n===101)return['Feliz Ano Novo!','🎆✨🥂🎇'];
if(entre(mais(P,-50),mais(P,-47)))return['É Carnaval!','🎭🎊🎉'];
if(n===(P.getMonth()+1)*100+P.getDate())return['Feliz Páscoa!','🐰🥚🌷'];
if(n===624)return['Temporada de festa junina','🌽🔥🎏'];
if(n===1031)return['Halloween','🎃🦇👻'];
const evento=datasDoAno(a).find(x=>+x.d===+h);return evento?[evento.t,'']:['Portfólio profissional','']}
const agora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return new Date(+p.year,+p.month-1,+p.day)};
const segmentar=s=>typeof Intl.Segmenter==='function'?[...new Intl.Segmenter().segment(s)].map(x=>x.segment):Array.from(s);
let hoje,ver,selecionada;
const $=i=>document.getElementById(i);
const calEn=()=>document.documentElement.lang.startsWith('en');const calLocale=()=>calEn()?'en-US':'pt-BR';
const calDict={"Confraternização Universal":"New Year's Day","Tiradentes":"Tiradentes Day","Dia do Trabalho":"Labor Day","Independência do Brasil":"Brazilian Independence Day","Nossa Senhora Aparecida":"Our Lady of Aparecida","Finados":"All Souls' Day","Proclamação da República":"Republic Proclamation Day","Consciência Negra":"Black Awareness Day","Natal":"Christmas","Carnaval":"Carnival","Sexta-feira Santa":"Good Friday","Páscoa":"Easter","Corpus Christi":"Corpus Christi","Dia da Mulher":"Women's Day","Dia dos Namorados":"Brazilian Valentine's Day","São João":"Saint John's Day","Halloween":"Halloween","Véspera de Natal":"Christmas Eve","Véspera de Ano Novo":"New Year's Eve","Dia das Mães":"Mother's Day","Dia dos Pais":"Father's Day","Dia do Programador":"Programmers' Day","Aniversário do Luis Gustavo":"Luis Gustavo's birthday","Feriado nacional":"National holiday","Feriado":"Holiday","Ponto facultativo":"Optional public holiday","Data comemorativa":"Observance","Aniversário":"Birthday"};const ct=s=>calEn()?(calDict[s]||s):s;
function calendario(){const a=ver.getFullYear(),m=ver.getMonth(),L=datasDoAno(a).filter(x=>x.d.getMonth()===m);
$('mes').textContent=ver.toLocaleDateString(calLocale(),{month:'long',year:'numeric'});
let h=(calEn()?['S','M','T','W','T','F','S']:['D','S','T','Q','Q','S','S']).map(x=>'<b>'+x+'</b>').join('')+'<span></span>'.repeat(ver.getDay());
for(let d=1;d<=new Date(a,m+1,0).getDate();d++){const k=new Date(a,m,d);h+='<button type="button" data-dia="'+d+'" aria-label="'+k.toLocaleDateString(calLocale(),{dateStyle:'full'})+'" aria-pressed="'+(+k===+selecionada)+'" class="'+(+k===+hoje?'hoje':L.some(x=>+x.d===+k)?'marca':'')+'">'+d+'</button>'}
$('dias').innerHTML=h;$('datas').innerHTML=L.map(x=>'<p><b>'+x.d.getDate()+'</b> · '+ct(x.t)+' ('+ct(x.f)+')</p>').join('')||(calEn()?'<p>No special dates this month.</p>':'<p>Nenhuma data especial cadastrada neste mês.</p>')}
function atualizar(){const n=agora();if(+n===+hoje)return;const acompanhar=!ver||(hoje&&ver.getFullYear()===hoje.getFullYear()&&ver.getMonth()===hoje.getMonth()&&!selecionada);hoje=n;if(acompanhar)ver=new Date(n.getFullYear(),n.getMonth(),1);
$('previa').value='';const[texto,icones]=tema(hoje),E=segmentar(icones);
const doDia=datasDoAno(hoje.getFullYear()).filter(x=>+x.d===+hoje).map(x=>x.t);
$('faixa').textContent=texto+(doDia.length?' · Hoje: '+doDia.join(', '):'');
$('enfeites').innerHTML=Array.from({length:E.length?16:0},(_,i)=>'<span style="left:'+(i*6.3)+'%;animation-duration:'+(9+i*7%8)+'s;animation-delay:-'+(i*5%13)+'s">'+(E[i%E.length]||'')+'</span>').join('');
const prox=[...datasDoAno(hoje.getFullYear()),...datasDoAno(hoje.getFullYear()+1)].find(x=>x.d>hoje),faltam=Math.round((prox.d-hoje)/864e5);
$('proxima').textContent='Próxima data: '+prox.t+(faltam===1?', amanhã':', em '+faltam+' dias');
efeitos(texto);calendario()}
let quadro;
function efeitos(texto){const natal=texto==='Feliz Natal!',novo=texto==='Feliz Ano Novo!'||texto==='Contagem regressiva para o Ano Novo';document.documentElement.dataset.seasonKey=natal?'natal':novo?'novo':texto==='É Carnaval!'?'carnaval':texto==='Feliz Páscoa!'?'pascoa':texto==='Temporada de festa junina'?'junina':texto==='Halloween'?'halloween':'';document.getElementById('faixa').hidden=texto==='Portfólio profissional';cancelAnimationFrame(quadro);
$('luzes').innerHTML=natal?'<i></i>'.repeat(44):'';$('luzes').className=natal?'luzes':'';
if(!natal||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const c=document.createElement('canvas'),g=c.getContext('2d');if(!g)return;$('enfeites').replaceChildren(c);
let W=c.width=innerWidth,H=c.height=innerHeight;const r=Math.random;
const F=Array.from({length:Math.min(W<760?90:200,Math.max(45,W/5|0))},(_,i)=>({x:r()*W,y:r()*H,z:.3+r()*.7,f:r()*6,ouro:i%9===0}));let E=[],ult=0;
(function passo(t){if(!c.isConnected)return;quadro=requestAnimationFrame(passo);if($('enfeites').hidden||document.hidden||document.documentElement.classList.contains('recrutador'))return;if(W!==innerWidth||H!==innerHeight){W=c.width=innerWidth;H=c.height=innerHeight}g.clearRect(0,0,W,H);
if(natal)F.forEach(n=>{n.y=(n.y+n.z*1.45)%H;n.x=(n.x+Math.sin(t/1400+n.f)*n.z*.85+W)%W;g.globalAlpha=n.z*.85;g.fillStyle=n.ouro?'#ffdf9a':'#f5fbff';g.beginPath();g.arc(n.x,n.y,n.z*3.6,0,7);g.fill()});
else{if(t-ult>1100){ult=t;const x=W*(.15+r()*.7),y=H*(.12+r()*.35),cor=['#ffcf5c','#d9e1f2','#8b7bff','#35d6e8'][r()*4|0];for(let k=0;k<36;k++){const a=k/36*6.283,v=1+r()*1.8;E.push({x,y,u:Math.cos(a)*v,v:Math.sin(a)*v,vida:1,cor})}}
E=E.filter(q=>(q.vida-=.012)>0);E.forEach(q=>{q.x+=q.u;q.y+=q.v+=.018;g.globalAlpha=q.vida*.8;g.fillStyle=q.cor;g.fillRect(q.x,q.y,2.5,2.5)})}})(0)}
$('previa').onchange=e=>{if(!e.target.value){hoje=null;atualizar();return}
const[m,d]=e.target.value.split(',').map(Number),P=pascoa(hoje.getFullYear()),[texto,icones]=tema(m===1&&d===0?mais(P,-47):m===2&&d===0?P:new Date(hoje.getFullYear(),m,d)),I=segmentar(icones);
$('faixa').textContent='Prévia: '+texto;$('enfeites').innerHTML=I.concat(I,I).map((x,i,a)=>'<span style="left:'+(i*100/a.length)+'%;animation-duration:'+(9+i*7%8)+'s;animation-delay:-'+(i*5%13)+'s">'+x+'</span>').join('');efeitos(texto)};
$('alternar').onclick=e=>{const c=$('enfeites');c.hidden=!c.hidden;$('luzes').hidden=c.hidden;try{localStorage.setItem('enfeites',c.hidden?'0':'1')}catch{};e.currentTarget.textContent=c.hidden?'Enfeites desligados':'Enfeites ligados';e.currentTarget.setAttribute('aria-pressed',!c.hidden)};
$('ant').onclick=()=>{ver=new Date(ver.getFullYear(),ver.getMonth()-1,1);calendario()};
$('prox').onclick=()=>{ver=new Date(ver.getFullYear(),ver.getMonth()+1,1);calendario()};
function consultar(k){selecionada=k;ver=new Date(k.getFullYear(),k.getMonth(),1);calendario();$('cal-date').value=[k.getFullYear(),String(k.getMonth()+1).padStart(2,'0'),String(k.getDate()).padStart(2,'0')].join('-');const eventos=datasDoAno(k.getFullYear()).filter(x=>+x.d===+k);$('cal-result').textContent=k.toLocaleDateString(calLocale(),{dateStyle:'full'})+' — '+(eventos.map(x=>ct(x.t)+' ('+ct(x.f)+')').join('; ')||(calEn()?'No special dates.':'Nenhuma data especial cadastrada.'));}
$('cal-search').addEventListener('submit',e=>{e.preventDefault();const [a,m,d]=$('cal-date').value.split('-').map(Number);const k=new Date(a,m-1,d);if(a>=1900&&a<=2100&&k.getMonth()===m-1&&k.getDate()===d)consultar(k);else $('cal-result').textContent=calEn()?'Enter a valid date between 1900 and 2100.':'Informe uma data válida entre 1900 e 2100.'});
$('dias').addEventListener('click',e=>{const b=e.target.closest('button[data-dia]');if(b)consultar(new Date(ver.getFullYear(),ver.getMonth(),+b.dataset.dia))});
$('cal-today').addEventListener('click',()=>consultar(agora()));
new MutationObserver(()=>{if(ver)calendario()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});atualizar();try{if(localStorage.getItem('enfeites')==='0')$('alternar').click()}catch{};setInterval(atualizar,15000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)atualizar()});window.addEventListener('pageshow',atualizar);window.addEventListener('focus',atualizar);
