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
