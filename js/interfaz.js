// Animaciones de interfaz: abrir/cerrar modales, respuesta al pulsar
(function(){
if(!Element.prototype.animate||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var EASE='cubic-bezier(.22,.8,.3,1)';
// las animaciones de tacto van con su duración real (sin el recorte de ANIM_SPEED)
function real(e,k,o){o.duration/=window.ANIM_SPEED||1;return nativo.call(e,k,o)}
// modal = capa grande con fondo negro translúcido
function esModal(e){if(e.offsetWidth<1200||e.offsetHeight<600)return false;
 var m=/^rgba\(0, 0, 0, ([\d.]+)\)$/.exec(getComputedStyle(e).backgroundColor);return !!m&&+m[1]>=.25}
var vivos=new Map();
// si el modal ya trae su propia animación de cierre, no repetirla
var nativo=Element.prototype.animate;
Element.prototype.animate=function(k,o){var u=Array.isArray(k)?k[k.length-1]:k;if(u&&String([].concat(u.opacity).pop())==='0')this._cerrando=1;return nativo.apply(this,arguments)}; // modal -> {padre, display}
function abre(e){real(e,[{opacity:0},{opacity:1}],{duration:220,easing:'ease-out'});
 for(var i=0;i<e.children.length;i++)real(e.children[i],[{scale:'.9',translate:'0 24px'},{scale:'1',translate:'0 0'}],{duration:340,easing:'cubic-bezier(.34,1.4,.64,1)'})}
function cierra(e,v){if(!v.padre.isConnected||e._cerrando||[].some.call(e.children,function(c){return c._cerrando}))return;
 var g=e.cloneNode(true);g.removeAttribute('id');g.querySelectorAll('[id]').forEach(function(x){x.removeAttribute('id')});
 g.querySelectorAll('iframe,script').forEach(function(x){x.remove()});
 g.style.display=v.display;g.style.pointerEvents='none';g._fantasma=1;v.padre.appendChild(g);
 for(var i=0;i<g.children.length;i++)real(g.children[i],[{scale:'1'},{scale:'.94'}],{duration:180,fill:'forwards'});
 real(g,[{opacity:1},{opacity:0}],{duration:180,easing:'ease-in',fill:'forwards'});setTimeout(function(){g.remove()},200)}
function visible(e){return e.isConnected&&e.offsetParent!==null}
var cand=new Set();
function mira(n){if(n.nodeType!=1||n._fantasma)return;cand.add(n);for(var i=0;i<n.children.length;i++){var c=n.children[i];cand.add(c)}}
new MutationObserver(function(ms){
 cand.clear();
 ms.forEach(function(m){if(m.type=='childList')m.addedNodes.forEach(mira);else if(!m.target._fantasma)cand.add(m.target)});
 var idos=[],nuevos=[];
 vivos.forEach(function(v,e){if(!visible(e)){idos.push([e,v]);vivos.delete(e)}});
 cand.forEach(function(e){if(!vivos.has(e)&&e.style&&visible(e)&&esModal(e)){nuevos.push(e);vivos.set(e,{padre:e.parentNode,display:e.style.display})}});
 // si en el mismo cambio se cierra uno y se abre otro, es un repintado: no animar
 if(nuevos.length&&idos.length)return;
 nuevos.forEach(abre);
 // si cambia la pantalla entera, no dejar el fantasma
 idos.forEach(function(p){if(p[1].padre.offsetParent!==null)cierra(p[0],p[1])});
}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class']});
// entrada escalonada de la lista más larga de la pantalla (filas anchas, mismo padre y tamaño)
window.ANIMLISTA=function(n){var g=new Map(),mejor=[];
 n.querySelectorAll('div').forEach(function(e){var w=e.offsetWidth,h=e.offsetHeight;if(w<500||h<30||h>170)return;
  var m=g.get(e.parentNode)||g.set(e.parentNode,{}).get(e.parentNode),k=w+'x'+h,l=m[k]||(m[k]=[]);l.push(e);if(l.length>mejor.length)mejor=l});
 if(mejor.length<4)return;
 mejor.slice(0,16).forEach(function(e,i){e.animate([{opacity:0,translate:'-60px 0'},{opacity:1,translate:'0 0'}],{duration:700,delay:i*100,easing:EASE,fill:'backwards'})})};
// respuesta al pulsar: el botón se hunde mientras se mantiene y rebota al soltar; con el ratón encima se ilumina
function boton(e){if(!e||!e.closest)return null;e=e.closest('*');
 if(e.ownerSVGElement)e=e.closest('svg').parentNode;
 if(getComputedStyle(e).cursor!='pointer')return null;
 while(e.parentElement&&getComputedStyle(e.parentElement).cursor=='pointer')e=e.parentElement;
 return e.offsetWidth&&e.offsetWidth<=900&&e.offsetHeight<=500?e:null}
addEventListener('pointerdown',function(ev){var e=boton(ev.target);if(!e)return;
 var a=real(e,[{scale:'1'},{scale:'.94'}],{duration:90,easing:'ease-out',fill:'forwards'});
 function suelta(){removeEventListener('pointerup',suelta,true);removeEventListener('pointercancel',suelta,true);
  real(e,[{scale:'.94'},{scale:'1.03',offset:.55},{scale:'1'}],{duration:320,easing:'ease-out'});a.cancel()}
 addEventListener('pointerup',suelta,true);addEventListener('pointercancel',suelta,true)},true);
var encima=null,luz=null;
addEventListener('pointerover',function(ev){if(ev.pointerType!='mouse')return;var e=boton(ev.target);if(e===encima)return;
 if(luz){var v=luz;v.reverse();v.onfinish=function(){v.cancel()};luz=null}
 encima=e;
 if(e&&getComputedStyle(e).filter=='none')luz=real(e,[{filter:'brightness(1)'},{filter:'brightness(1.12)'}],{duration:160,fill:'forwards'})},true);
})();
;
/* Menú principal: continuar la última carrera, mis carreras y tres jugadores de ese club */
(function(){
var d=document.getElementById('mainmenu');if(!d)return;
var box=document.createElement('div');d.appendChild(box);
document.head.insertAdjacentHTML('beforeend','<style>'
+'.mmj{position:absolute;left:0;top:0;width:0;height:0}.mmj>div{position:absolute;left:0;top:0;animation:mmResp 2.6s ease-in-out infinite}'
+'.mmj .salta{animation:mmSalta 6s ease-in-out infinite}.mmj .a{animation:mmA 6s step-end infinite}.mmj .b{opacity:0;animation:mmB 6s step-end infinite}'
+'@keyframes mmResp{50%{translate:0 -5px}}'
+'@keyframes mmSalta{0%,70%,88%,100%{translate:0 0}76%{translate:0 -34px}82%{translate:0 0}85%{translate:0 -12px}}'
+'@keyframes mmA{0%{opacity:1}70%{opacity:0}88%{opacity:1}}@keyframes mmB{0%{opacity:0}70%{opacity:1}88%{opacity:0}}'
+'@media (prefers-reduced-motion:reduce){.mmj *{animation:none!important}}</style>');

var IC='fill="none" stroke="#4a2fd0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';
function ico(p){return '<svg width="44" height="44" viewBox="0 0 56 56" '+IC+'>'+p+'</svg>'}
var I={
 list:ico('<path d="M20 14h26M20 28h26M20 42h26M9 14h1M9 28h1M9 42h1"/>'),
 crown:ico('<path d="M8 18l9 11 11-17 11 17 9-11-4 24H12zM12 46h32"/>'),
 boot:ico('<circle cx="26" cy="38" r="11"/><path d="M26 30l6 4-2 7h-8l-2-7zM22 8c6 2 6 10 12 14 4 2 8 2 10 6l-8 4"/>'),
 cup:ico('<path d="M16 8h24v14c0 8-6 13-12 13S16 30 16 22zM16 12H8c0 8 3 12 9 13M40 12h8c0 8-3 12-9 13M28 35v9M18 46h20"/>'),
 cart:ico('<path d="M10 46l2-10L38 10l8 8-26 26zM32 16l8 8M12 36l8 8"/>'),
 gear:ico('<circle cx="28" cy="28" r="8"/><path d="M24 6h8l2 6 5 3 6-2 4 7-5 5v6l5 5-4 7-6-2-5 3-2 6h-8l-2-6-5-3-6 2-4-7 5-5v-6l-5-5 4-7 6 2 5-3z"/>'),
 info:ico('<circle cx="28" cy="28" r="22"/><path d="M28 24v14M28 16v3"/>')};

function abs(x,y,w,h,css){return '<div class="abs" style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;'+css+'">'}
function btn(x,y,w,ic,t,go){return '<div class="abs'+(go?' go':'')+'" '+(go?'onclick="'+go+'" ':'')+'style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:90px;border-radius:3px;background:#e6e6eb;box-shadow:0 3px 6px rgba(0,0,0,.35);display:flex;align-items:center;gap:18px;padding-left:22px;box-sizing:border-box;font-size:28px;font-weight:700;color:#25266e;white-space:nowrap">'+ic+t+'</div>'}
function escudo(n,w){return window.CR?CR([n],w):''}

/* estadio: focos, grada y césped */
var fondo=(function(){var o='<rect width="2000" height="813" fill="#0a0d24"/>',x,y;
 for(x=60;x<2000;x+=134){o+='<rect x="'+x+'" y="24" width="46" height="18" rx="3" fill="#fff"/>'}
 o+='<path d="M1060 0h60l220 560h-200zM1840 0h60l-80 560h-200z" fill="#fff" opacity=".08"/>';
 var C=['#2b3566','#3d4c8f','#6d7290','#9a9db5','#2b3566'];
 for(y=0;y<7;y++)for(x=0;x<50;x++){var c=C[(x*7+y*3+x*y)%C.length],px=x*41+(y%2)*20,py=95+y*66;
  o+='<g fill="'+c+'" opacity=".75"><circle cx="'+px+'" cy="'+py+'" r="11"/><rect x="'+(px-15)+'" y="'+(py+12)+'" width="30" height="40" rx="8"/></g>'}
 o+='<rect y="560" width="2000" height="253" fill="#2f8f43"/>';
 for(x=0;x<2000;x+=250)o+='<rect x="'+x+'" y="560" width="125" height="253" fill="#38a04d"/>';
 o+='<g fill="none" stroke="#fff" stroke-width="5" opacity=".8"><path d="M0 590H2000"/><ellipse cx="1000" cy="860" rx="520" ry="140"/></g>';
 return '<svg class="abs" style="left:0;top:111px" width="2000" height="813" viewBox="0 0 2000 813">'+o+'</svg>'})();

/* figura del fichaje/MVP (paginas/fichaje.html) con la equipación del club, sin trofeo */
function jugador(p,club,cx,suelo,W,retardo){var H=Math.round(W*1370/772),Hb=Math.round(W*1260/772),r='animation-delay:'+retardo+'s';
 return '<div class="abs" style="left:'+(cx-W*.3)+'px;top:'+(suelo-W*.06)+'px;width:'+W*.6+'px;height:'+W*.1+'px;border-radius:50%;background:rgba(0,0,0,.3)"></div>'
  +'<div class="mmj" style="position:absolute;left:'+(cx-W/2)+'px;top:'+(suelo+Hb*.07-H)+'px;width:'+W+'px"><div class="salta" style="'+r+'"><div style="position:relative;animation:mmResp 2.6s ease-in-out infinite;animation-delay:'+retardo/3+'s"><img data-menu alt="" style="display:block;width:'+W+'px;height:'+H+'px"></div></div></div>'}
function vestir(top,club){[].forEach.call(box.querySelectorAll('img[data-menu]'),function(img,i){var p=top[i];
 if(p&&window.TOTFIG)TOTFIG({team:club,name:p[3],nat:p[1],num:p[0],pos:p[4]},'menu',img,'menu')})}

function ultima(){var D=window.SLDATA?SLDATA():[],i=window.CURSLOT;if(i==null||!D[i]){for(i=0;i<D.length&&!D[i];i++);}return D[i]?{i:i,q:D[i]}:null}

window.MMCONT=function(){var u=ultima();show('slots');if(u)SL.play(u.i);else SL.new(0)};

function pinta(){
 var u=ultima(),q=u&&u.q,t=q&&q.team&&window.FIND&&FIND(q.team),o=fondo;
 var k=t?(Array.isArray(t[1])?t[1]:[t[1],t[2]]):['#25266e','#ffffff'];
 /* tarjeta de continuar */
 o+='<div class="abs go" onclick="MMCONT()" style="left:110px;top:170px;width:900px;height:360px;border-radius:3px;overflow:hidden;background:#e6e6eb;box-shadow:0 6px 16px rgba(0,0,0,.45);border-left:22px solid '+k[0]+';box-sizing:border-box;color:#25266e;white-space:nowrap">'
  +(t?abs(640,50,260,260,'opacity:.13')+escudo(t[0],260)+'</div>':'')
  +abs(40,80,200,200,'display:flex;align-items:center;justify-content:center')+(t?escudo(t[0],200):I.list)+'</div>'
  +abs(280,82,580,40,'font-size:28px;font-weight:700;color:#4a2fd0')+(q?'CONTINUAR CARRERA':'EMPIEZA A JUGAR')+'</div>'
  +abs(280,130,590,90,'font-size:'+(q&&String(q.n).length>15?54:70)+'px;font-weight:800;line-height:90px;overflow:hidden;text-overflow:ellipsis')+(q?q.n:'Nueva carrera')+'</div>'
  +abs(280,228,580,40,'font-size:30px')+(q?'Año '+q.y+' ('+q.t+') · Semana '+q.s:'Elige tu primer club')+'</div>'
  +abs(280,282,580,34,'font-size:24px;color:#6a6a8c')+'Toca para jugar</div></div>';
 o+=btn(110,552,900,I.list,'MIS CARRERAS',"show('slots')")
  +btn(110,660,290,I.crown,'PERFIL',"window.PFBACK=0;show('perfil')")
  +btn(415,660,290,I.boot,'PRACTICAR',"window.open('paginas/partido_escenas.html','_blank')")
  +btn(720,660,290,I.cup,'MUSEO',"show('museo')")
  +btn(110,768,290,I.cart,'EDITOR',"show('editor')")
  +btn(415,768,290,I.gear,'AJUSTES',"show('ajustes')")
  +btn(720,768,290,I.info,'ACERCA DE');
 /* los tres mejores de campo del último club */
 var sq=(t&&typeof SQUADS!='undefined'&&SQUADS[t[0]]&&SQUADS[t[0]].sq)||[];
 var top=sq.filter(function(p){return p[4]!='PO'}).sort(function(a,b){return b[8]-a[8]}).slice(0,3);
 var orden=[];[[1,1215,780,245,.5],[0,1525,792,268,0],[2,1825,780,245,1.1]].forEach(function(q){var p=top[q[0]];if(p){orden.push(p);o+=jugador(p,t[0],q[1],q[2],q[3],q[4])}});
 box.innerHTML=o;if(t)vestir(orden,t[0])}

var sh=window.show;window.show=function(id){var r=sh.apply(this,arguments);if(id=='mainmenu')pinta();return r};
addEventListener('load',pinta);
})();
