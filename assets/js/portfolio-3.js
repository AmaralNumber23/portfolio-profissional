
{const P=['Use o menu do topo para ir a cada seção.','“Modo recrutador” mostra o site sem efeitos, direto ao conteúdo.','Em Projetos, filtre por tecnologia e abra o site ou o código.','“Mudar tema” alterna entre claro e escuro.','No Calendário, veja as datas, teste os temas ou desligue os enfeites.','Em Contato, use e-mail, WhatsApp, telefone, LinkedIn ou GitHub.'],$=i=>document.getElementById(i);let n=0;
const ver=()=>{$('gx').textContent=(n+1)+'/'+P.length+': '+P[n];$('gv').disabled=!n;$('ga').disabled=n===P.length-1};
$('ajuda').onclick=()=>{n=0;ver();$('guia').showModal()};$('ga').onclick=()=>{n++;ver()};$('gv').onclick=()=>{n--;ver()};$('gf').onclick=()=>$('guia').close()}
