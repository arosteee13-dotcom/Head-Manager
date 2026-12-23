/* ===== Gala de premios animada (mismo guion que la de FCF Futsal): portada y una pantalla por trofeo =====
   Se dibuja en 1266x585 y se escala al lienzo de 2000x924. */
(function(){
var CSS='<style>@keyframes gaF{from{opacity:0}to{opacity:1}}@keyframes gaZ{from{opacity:0;transform:scale(.55)}to{opacity:1;transform:none}}@keyframes gaUp{from{opacity:0;transform:translateY(60px)}to{opacity:1;transform:none}}@keyframes gaL{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(9deg)}}@keyframes gaR{0%,100%{transform:rotate(7deg)}50%{transform:rotate(-9deg)}}@keyframes gaP{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}@keyframes gaS{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:1;transform:scale(1)}}@keyframes gaC{from{transform:translateY(-30px) rotate(0)}to{transform:translateY(640px) rotate(620deg)}}</style>';
var SALTAR='<div class="go" data-gs style="position:absolute;right:30px;top:20px;width:130px;height:40px;line-height:40px;text-align:center;border-radius:6px;background:linear-gradient(90deg,#14307a,#0a1a4a);font-size:17px;font-weight:700;z-index:5">SALTAR</div>';
var TM=null;
function foco(x,flip){var id='gaG'+(flip?2:1);
  return '<div style="position:absolute;left:'+(x-170)+'px;top:20px;width:340px;height:470px;transform-origin:50% 0;animation:'+(flip?'gaR':'gaL')+' 4s ease-in-out infinite"><svg width="340" height="470" viewBox="0 0 340 470"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdefff" stop-opacity=".85"/><stop offset="1" stop-color="#5ab4e0" stop-opacity="0"/></linearGradient></defs><path d="M155 14L20 470h300L185 14z" fill="url(#'+id+')"/><path d="M138 16a32 24 0 0 1 64 0z" fill="#14161c"/><ellipse cx="170" cy="18" rx="36" ry="7" fill="#fff"/></svg></div>'}
function chispas(n){var h='',i;for(i=0;i<n;i++)h+='<i style="position:absolute;left:'+(40+(i*197)%1190)+'px;top:'+(30+(i*89)%420)+'px;width:6px;height:6px;border-radius:50%;background:#dff4ff;animation:gaS '+(1.4+(i%5)*.35)+'s '+((i%7)*.3)+'s infinite"></i>';return h}
function portada(se){
  return '<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 0,#6f82b1 0,#3a4e81 35%,#101f38 80%)"></div>'+foco(300,false)+foco(966,true)+chispas(26)
    +'<div style="position:absolute;left:233px;top:420px;width:800px;height:52px;border-radius:50%;background:radial-gradient(ellipse,#c6efff 0,rgba(140,205,235,.7) 45%,rgba(120,190,230,0) 72%)"></div>'
    +'<div style="position:absolute;left:0;top:200px;width:100%;text-align:center;animation:gaZ .9s .2s cubic-bezier(.2,1.3,.4,1) both"><div style="font-size:50px;font-weight:700">PREMIOS INDIVIDUALES</div><div style="font-size:34px;font-weight:700;color:#b4cfee;margin-top:8px">Temporada '+se+'</div></div>'}
function publico(base,col,seed){var h='',x,i=0;
  var r=function(){var v=Math.sin(seed*97+(++i)*12.9898)*43758.5453;return v-Math.floor(v)};
  for(x=-20;x<1290;x+=58){var y=base+Math.floor(r()*22),brazo=r()<.62,d=r()<.5?-1:1,dx=x+Math.floor(r()*24);
    h+='<g style="animation:gaP '+(.8+r()*.9).toFixed(2)+'s -'+(r()*1.5).toFixed(2)+'s ease-in-out infinite" fill="'+col+'" stroke="'+col+'"><circle cx="'+dx+'" cy="'+y+'" r="19"/><path d="M'+(dx-34)+' 600Q'+(dx-32)+' '+(y+18)+' '+dx+' '+(y+18)+'T'+(dx+34)+' 600z" stroke="none"/>'
      +(brazo?'<path d="M'+(dx+d*18)+' '+(y+36)+'L'+(dx+d*34)+' '+(y+4)+'L'+(dx+d*26)+' '+(y-34)+'" fill="none" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><circle cx="'+(dx+d*26)+'" cy="'+(y-38)+'" r="9" stroke="none"/>':'')+'</g>'}
  return h}
function escenario(){
  var h='<svg style="position:absolute;left:0;top:0" width="1266" height="585" viewBox="0 0 1266 585"><defs><linearGradient id="gaBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b3a74"/><stop offset="1" stop-color="#0a0a38"/></linearGradient><linearGradient id="gaSc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0c8a90"/><stop offset="1" stop-color="#08d8c8"/></linearGradient><linearGradient id="gaHz" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#22c8ff" stop-opacity=".9"/><stop offset="1" stop-color="#22c8ff" stop-opacity="0"/></linearGradient></defs><rect width="1266" height="585" fill="url(#gaBg)"/>';
  [[40,250],[1000,1226]].forEach(function(a){h+='<rect x="'+a[0]+'" y="20" width="'+(a[1]-a[0])+'" height="470" fill="#06265c"/><rect x="'+(a[0]+28)+'" y="44" width="'+(a[1]-a[0]-56)+'" height="446" fill="#04123a"/>'});
  h+='<path d="M80 0h120l230 490h-90zM1120 0h-90L810 490h110z" fill="#2aa7e8" opacity=".16"/><rect x="333" y="22" width="600" height="352" fill="#071a4a"/><rect x="346" y="34" width="574" height="326" fill="url(#gaSc)"/><path d="M640 34h110L560 360H450zM780 34h60L650 360h-60z" fill="#fff" opacity=".1"/><path d="M0 505L333 470h600l333 35z" fill="#0a5f78"/><ellipse cx="633" cy="490" rx="250" ry="15" fill="#49e6e6" opacity=".35"/><path d="M0 505h1266v24H0z" fill="#06384c"/><path d="M0 505h1266v3H0z" fill="#7ff4ff"/><rect y="529" width="1266" height="56" fill="#040c22"/><ellipse cx="633" cy="493" rx="66" ry="8" fill="#02141c" opacity=".55"/>';
  [75,298,420,846,968,1191].forEach(function(x,i){var f=i===0||i===5;h+='<rect x="'+(x-13)+'" y="270" width="26" height="'+(215+(f?25:0))+'" fill="url(#gaHz)"/><ellipse cx="'+x+'" cy="'+(f?511:486)+'" rx="14" ry="6" fill="#eaffff"/>'});
  return h+'</svg>'}
function premio(w){var i,conf='',cols=['#ffd400','#ffffff','#25e0d0','#ff8a3a'];
  for(i=0;i<44;i++)conf+='<i style="position:absolute;left:'+((i*83)%1260)+'px;top:0;width:9px;height:14px;background:'+cols[i%4]+';animation:gaC '+(2.6+(i%6)*.45)+'s '+((i%11)*.22)+'s linear infinite both"></i>';
  return escenario()
    +'<div style="position:absolute;left:346px;top:44px;width:574px;text-align:center;text-shadow:0 0 3px #064,2px 2px 2px rgba(0,0,0,.5)"><div style="font-size:38px;font-weight:700;animation:gaZ .5s .15s cubic-bezier(.2,1.4,.4,1) both">'+w.titulo.toUpperCase()+'</div><div style="animation:gaF .6s 1s both"><div style="font-size:34px;font-weight:700;line-height:42px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+w.nombre+'</div>'
    +'<div style="display:flex;justify-content:center;align-items:center;gap:8px;font-size:18px;font-weight:700">'+w.escudo+'<span>'+w.club+'</span></div></div></div>'
    +'<div style="position:absolute;left:518px;width:230px;bottom:80px;display:flex;justify-content:center;line-height:0;animation:gaUp .7s .6s both">'+w.figura+'</div>'
    +'<svg style="position:absolute;left:0;top:0;pointer-events:none" width="1266" height="585" viewBox="0 0 1266 585">'+publico(568,'#0c2c46',1)+publico(590,'#02061a',2)+'</svg>'
    +(w.mio?conf:'')}
function parar(){clearTimeout(TM);TM=null}
/* o: capa del cierre; extra: cabecera fija (botón de menú); L: premios con ganador; fin: al acabar o saltar */
function play(o,extra,se,L,fin){
  var paso=0;
  function salir(){parar();fin()}
  function pinta(){parar();
    o.innerHTML=CSS+'<div id="gaBox" style="position:absolute;left:0;top:0;width:1266px;height:585px;overflow:hidden;transform-origin:0 0;transform:scale('+(2000/1266)+')">'+(paso?premio(L[paso-1]):portada(se))+SALTAR+'</div>'+extra;
    o.querySelector('#gaBox').onclick=function(e){if(e.target.closest('[data-gs]'))salir();else sigue()};
    TM=setTimeout(sigue,paso?5000:3400)}
  function sigue(){if(++paso>L.length)salir();else pinta()}
  pinta()}
window.GALA={play:play,parar:parar};
})();
