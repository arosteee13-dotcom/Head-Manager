/* ===== Premios individuales: Balón de Oro, Bota de Oro, Golden Boy, Yashin, Mejor Entrenador y Puskás =====
   Se deciden al cerrar la temporada y se guardan en TEMP.ind. */
(function(){
var TROF=[['bal','Balón de Oro'],['bota','Bota de Oro'],['boy','Golden Boy'],['yas','Trofeo Yashin'],['dt','Mejor Entrenador'],['puskas','Premio Puskás']];
var COMPS=[['li1','Liga Portugal'],['li2','Liga Portugal 2'],['ucl','Champions'],['uel','Europa League'],['uecl','Conference']];
var TIPO={falta:'Falta directa',lejano:'Disparo lejano',vaselina:'Vaselina',cabeza:'Cabezazo',jugada:'Jugada colectiva'};
function ico(k,w){return TROFEOS.svg(k,w)}

/* multiplicador de la Bota de Oro: 5 grandes ×2, ligas 6.ª-22.ª ×1,5, resto ×1 */
var X2={EN:1,ES:1,DE:1,IT:1,FR:1},X15={NL:1,PT:1,BE:1,CZ:1,TR:1,NO:1,GR:1,AT:1,CH:1,DK:1,SC:1,PL:1,IL:1,CY:1,SE:1,HR:1,RS:1,UA:1};
/* puntos por título ganado */
var TIT={ucl:25,uel:12,uecl:6,co:4,tl:2,su:1,se:3};

function ficha(team,name){return (((window.SQUADS||{})[team]||{}).sq||[]).filter(function(p){return p[3]===name})[0]}
function club(n){return (window.FIND&&FIND(n))||(window.EXTFICHA&&EXTFICHA(n))||[n,['#999','#222']]}
function estado(){var T=window.TEMP;if(!T.indc||T.indc.y!==T.y)T.indc={y:T.y,c:{}};return T.indc}

/* al cerrarse una competición se guardan sus cifras: después se borran de la partida */
function anota(comp){
 var T=window.TEMP,C=T&&T.sst&&T.sst[comp];if(!C||!C.players)return;
 estado().c[comp]=Object.keys(C.players).map(function(k){var r=C.players[k];return r.pj>0&&(r.g||r.a||r.pj>=5)?[r.team,r.name,r.pj,r.g,r.a,r.ratingN?+(r.ratingSum/r.ratingN).toFixed(2):0,r.cs||0]:null}).filter(Boolean);
}

var PESO={PO:0,DFC:.08,LD:.1,LI:.1,MCD:.1,MC:.22,MD:.35,MI:.35,MCO:.45,ED:.6,EI:.6,DC:1};
var ASI={ED:.6,EI:.6,MCO:.65,MD:.5,MI:.5,MC:.45,LD:.3,LI:.3,DC:.3};

/* temporada de las ligas extranjeras (no se juegan partido a partido: se estima aquí) */
function extranjeros(campeon){
 var out={},ligas={};
 Object.keys(window.SQUADS||{}).forEach(function(n){
  var t=club(n),e=t&&t.ext;if(!e)return;
  var sq=SQUADS[n].sq,fuerza=sq.slice(0,11).reduce(function(s,p){return s+(+p[8]||60)},0)/11;
  (ligas[e.liga]=ligas[e.liga]||[]).push({n:n,f:fuerza+Math.random()*4});
  sq.forEach(function(p,i){
   var ovr=+p[8]||60,q=Math.max(0,ovr-68),tit=i<11,m=tit?1:.35;
   out[n+'|'+p[3]]={team:n,p:p,liga:e.liga,pais:e.nat,x:X2[e.nat]?2:X15[e.nat]?1.5:1,
    lg:Math.round(q*1.1*(PESO[p[4]]||0)*(.55+Math.random()*.9)*m),
    g:0,a:Math.round(q*(ASI[p[4]]||.1)*(.4+Math.random())*m),
    pj:tit?26+Math.floor(Math.random()*11):8+Math.floor(Math.random()*12),
    r:6+(ovr-72)*.07+Math.random()*.6-.3};
   out[n+'|'+p[3]].g=out[n+'|'+p[3]].lg;
  });
 });
 Object.keys(ligas).forEach(function(l){var L=ligas[l];if(L.length<3)return;L.sort(function(a,b){return b.f-a.f});campeon(L[0].n,10)});
 return out;
}

function candidatos(){
 var T=window.TEMP,IC=estado().c,titulos={},suma=function(n,v){if(n)titulos[n]=(titulos[n]||0)+v};
 /* competiciones aún sin cerrar */
 Object.keys(T.sst||{}).forEach(function(k){if(!IC[k])anota(k)});
 var J=extranjeros(suma);
 function fila(team,name){var k=team+'|'+name;if(J[k])return J[k];var p=ficha(team,name);if(!p)return null;
  return J[k]={team:team,p:p,pais:'PT',x:1.5,lg:0,g:0,a:0,pj:0,r:0}}
 var portugues={};[1,2].forEach(function(d){((window.PVD||{})[d]||[]).forEach(function(t){portugues[t[0]]=d})});
 var mia=window.CTEAM&&CTEAM.seg?'li2':'li1',goles=window.GOLES||{};
 Object.keys(IC).forEach(function(comp){
  var liga=comp==='li1'||comp==='li2';
  IC[comp].forEach(function(z){
   var r=fila(z[0],z[1]);if(!r)return;
   var pj=z[2],g=z[3],a=z[4],n=z[5];
   if(n){r.r=(r.r*r.pj+n*pj)/(r.pj+pj)}r.pj+=pj;r.g+=g;r.a+=a;
   if(liga&&portugues[z[0]]){r.lg+=g;r.x=comp==='li1'?1.5:1}
  });
 });
 /* en tu liga, los goles son los de la pantalla de Goleadores */
 Object.keys(goles).forEach(function(k){var i=k.indexOf('|'),r=fila(k.slice(0,i),k.slice(i+1));if(!r||!portugues[r.team])return;r.g+=goles[k]-r.lg;r.lg=goles[k];r.x=mia==='li1'?1.5:1});
 try{var lc=LIGACAMP();suma(lc[0]&&lc[0][0],6)}catch(e){}
 ['co','tl','su'].forEach(function(k){try{var c=COPAS.campeon(k);suma(c&&c[0],TIT[k])}catch(e){}});
 try{var u=window.UCLG&&UCLG.campeon();suma(u&&u[0],TIT.ucl)}catch(e){}
 try{var el=window.EULG&&EULG.eu.campeon();suma(el&&el[0],TIT.uel)}catch(e){}
 try{var cf=window.EULG&&EULG.cf.campeon();suma(cf&&cf[0],TIT.uecl)}catch(e){}
 ultTit=titulos;
 return Object.keys(J).map(function(k){var r=J[k];r.t=titulos[r.team]||0;return r});
}

function nota(r){return (r.r-6)*30+r.g*.8+r.a*.5+((+r.p[8]||60)-75)*2+r.t}
function mejor(L,v){var b=null,m=-1e9;L.forEach(function(r){var x=v(r);if(x>m){m=x;b=r}});return b}
var ultTit={};
function premio(r,extra){if(!r)return null;var o={n:r.p[3],t:r.team,nat:r.p[1]};for(var k in extra)o[k]=extra[k];return o}
function coma(x){return String(x.toFixed(2)).replace('.',',')}
function cifras(r){return r.g+' goles · '+r.a+' asist. · nota '+coma(r.r)}
function azar(L){return L[Math.floor(Math.random()*L.length)]}

/* Mejor Entrenador: títulos, porcentaje de victorias y objetivo del club */
function entrenador(){
 var T=window.TEMP,me=window.CTEAM&&CTEAM[0],DT=window.DTS||{},liga=window.CLROWS?CLROWS():[],pos={};
 liga.forEach(function(r,i){pos[r.t[0]]=i+1});
 var equipos=[];Object.keys(DT).concat(liga.map(function(r){return r.t[0]}),Object.keys(ultTit),me||[]).forEach(function(t){if(equipos.indexOf(t)<0)equipos.push(t)});
 var L=equipos.map(function(t){
  var yo=t===me,z=(window.STAND||{})[t],tit=ultTit[t]||0,pct=null;
  if(yo&&T.log&&T.log.length)pct=T.log.filter(function(x){return x[1]>x[2]}).length/T.log.length;
  else if(z&&z.j)pct=z.g/z.j;
  else if(tit>=10)pct=.72;
  if(pct===null)return null;
  var sube=0;if(pos[t]&&window.OBJETIVO){var max=OBJETIVO(t).max;if(pos[t]<=max)sube=8+(max-pos[t])}
  var c=club(t),n=yo?((window.MANAGERNAME&&MANAGERNAME())||'Manager'):DT[t]?DT[t].n:'Entrenador del '+t;/* el juego no trae el nombre de todos */
  return {n:n,t:t,nat:!yo&&DT[t]?DT[t].nat:!yo&&c.ext?c.ext.nat:'PT',yo:yo,v:tit*2+pct*60+sube,d:Math.round(pct*100)+'% de victorias'+(sube?' · objetivo cumplido':'')}
 }).filter(Boolean);
 var w=mejor(L,function(x){return x.v});if(w)delete w.v;return w;
}
/* golazos de los partidos jugados en el campo */
function golazo(g){
 var T=window.TEMP;if(!T)return;
 g.y=T.y;g.pts=({falta:40,lejano:30,vaselina:28,cabeza:12,jugada:8}[g.tipo]||0)+g.dist+(g.europa?10:0)+(g.final?15:0);
 T.golazos=(T.golazos||[]).filter(function(x){return x.y===T.y}).concat(g).sort(function(a,b){return b.pts-a.pts}).slice(0,10);
 window.GUARDACOMPS&&GUARDACOMPS();
}
/* sin goles vistos (temporada simulada): un tanto de un buen lanzador en partido oficial, para que no quede desierto */
function golazoSimulado(){
 var IC=estado().c,L=[];
 Object.keys(IC).forEach(function(comp){IC[comp].forEach(function(z){var p=ficha(z[0],z[1]);if(!p||!z[3]||/^PO/.test(p[4]))return;
  var tir=+((p[6]||[])[1])||+p[8]||60;L.push({z:z,p:p,comp:comp,tir:tir,peso:z[3]*Math.pow(tir/70,8)})})});
 if(!L.length)return null;
 var x=Math.random()*L.reduce(function(a,b){return a+b.peso},0),w=L[L.length-1];
 for(var i=0;i<L.length;i++){x-=L[i].peso;if(x<=0){w=L[i];break}}
 var rivales=IC[w.comp].map(function(z){return z[0]}).filter(function(t){return t!==w.z[0]});
 var nombre=(COMPS.filter(function(c){return c[0]===w.comp})[0]||[0,'Copa'])[1];
 return {n:w.z[1],t:w.z[0],nat:w.p[1],riv:rivales.length?azar(rivales):'',comp:nombre,min:5+Math.floor(Math.random()*86),tipo:w.tir>=80&&Math.random()<.5?'falta':'lejano',dist:22+Math.floor(Math.random()*10)};
}
function puskas(){
 var T=window.TEMP,g=(T.golazos||[]).filter(function(x){return x.y===T.y})[0]||golazoSimulado();if(!g)return null;
 return {n:g.n,t:g.t,nat:g.nat,d:TIPO[g.tipo]+' · '+g.dist+' m · min '+g.min+(g.riv?' · vs '+g.riv:''),comp:g.comp};
}

function cierra(){
 var T=window.TEMP;if(!T)return;T.ind=T.ind||[];
 if(T.ind.some(function(x){return x.y===T.y}))return;
 var L=candidatos(),jug=L.filter(function(r){return r.pj>=15});
 if(!jug.length)return;
 var bota=mejor(L,function(r){return r.lg*r.x*1000+r.lg});
 var por=jug.filter(function(r){return /^PO/.test(r.p[4])});
 var bal=mejor(jug,nota),boy=mejor(jug.filter(function(r){return +r.p[11]<=21}),nota),
  yas=mejor(por,function(r){return (r.r-6)*30+((+r.p[8]||60)-75)*2+r.t});
 var seguro=function(f){try{return f()}catch(e){console.error(e);return null}};
 T.ind.push({y:T.y,
  bal:premio(bal,bal&&{d:cifras(bal)}),
  bota:bota&&bota.lg?premio(bota,{g:bota.lg,pts:bota.lg*bota.x,d:bota.lg+' goles · '+bota.lg*bota.x+' puntos'}):null,
  boy:premio(boy,boy&&{d:cifras(boy)}),
  yas:premio(yas,yas&&{d:'nota '+coma(yas.r)}),
  dt:seguro(entrenador),puskas:seguro(puskas)});
 /* las ligas extranjeras se estiman con azar: se guardan ya para que no cambien al recargar */
 window.GUARDACOMPS&&GUARDACOMPS();
}

/* ganador de una categoría en un año */
function ganadores(x,k){return x[k]?[x[k]]:[]}
function historial(){return (window.TEMP&&TEMP.ind)||[]}
/* premios que acumula un futbolista (o el entrenador) */
function cuenta(n,dt){var N=0;historial().forEach(function(x){TROF.forEach(function(t){if((t[0]==='dt')!==!!dt)return;ganadores(x,t[0]).forEach(function(w){if(w.n===n)N++})})});return N}
function bonus(p){return Math.min(.15,cuenta(p[3])*.03)}
function marca(n){var c=cuenta(n);return c?'<span style="display:inline-flex;align-items:center;margin-left:6px;vertical-align:middle;line-height:0">'+ico('bal',20)+'</span><b style="font-size:16px;margin-left:2px">'+c+'</b>':''}

/* cara de un ganador: entrenador (tu perfil o el del club) o futbolista */
function cara(k,w){
 if(k==='dt'){if(w.yo)try{var P=JSON.parse(localStorage.getItem('cm_perfil'));if(P)return P}catch(e){}
  var d=(window.DTS||{})[w.t];if(d&&d.cara)return d.cara}
 return FACEOF(ficha(w.t,w.n)||['',w.nat,0,w.n,'','#d9a066']);
}
function figura(k,w,ancho){
 var st=Object.assign({},cara(k,w),{ropa:'traje',ropaColor:'navy',ropaColor2:'rojo',trofeo:TROFEOS.g(k),agarre:TROFEOS.agarre(k)});
 return BUSTHTML(st,ancho);
}
function escudo(n,w){return window.CR?'<span style="width:'+w+'px;height:'+w+'px;line-height:0;flex:none">'+CR(club(n),w)+'</span>':''}
/* pantallas de la gala, una por premio; el Balón de Oro cierra */
function pases(w){
 var yo=window.CTEAM&&CTEAM[0];
 return ['boy','yas','bota','puskas','dt','bal'].map(function(k){
  var L=ganadores(w,k);if(!L.length)return null;
  var g=L.filter(function(x){return x.t===yo})[0]||L[0],t=TROF.filter(function(t){return t[0]===k})[0][1];
  return {titulo:t,nombre:g.n,club:g.t,mio:g.t===yo,escudo:escudo(g.t,26),figura:figura(k,g,230)};
 }).filter(Boolean);
}
/* resumen de la gala: seis tarjetas */
function tarjetas(w){
 var yo=window.CTEAM&&CTEAM[0],C='clip-path:polygon(24px 0,100% 0,100% 100%,0 100%);';
 return TROF.map(function(t,i){
  var k=t[0],L=ganadores(w,k),g=L[0],x=170+i*278,mio=L.some(function(z){return z.t===yo});
  var fila=function(top,h,css,v){return '<div style="position:absolute;left:8px;right:8px;top:'+top+'px;height:'+h+'px;line-height:'+h+'px;display:flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap;overflow:hidden;'+css+'">'+v+'</div>'};
  var cuerpo=!g?fila(330,40,'font-size:24px','Desierto')
   :fila(318,38,'font-size:23px;font-weight:700',fl(g.nat,30)+'<span>'+(/^Entrenador del /.test(g.n)?'Su entrenador':g.n)+'</span>')+fila(362,34,'font-size:19px',escudo(g.t,30)+'<span>'+g.t+'</span>')
    +'<div style="position:absolute;left:14px;right:14px;top:412px;font-size:17px;line-height:23px;font-weight:700;color:#4a4a6a;text-align:center">'+(g.d||'').split(' · ').join('<br>')+'</div>';
  return '<div style="position:absolute;left:'+x+'px;top:240px;width:268px;height:56px;line-height:56px;background:#3a3a46;font-size:20px;font-weight:700;text-align:center;text-transform:uppercase;white-space:nowrap;'+C+'">'+t[1]+'</div>'
   +'<div style="position:absolute;left:'+x+'px;top:298px;width:268px;height:490px;background:'+(mio?'#fff':'#c9c9d6')+';border-bottom:6px solid #4a4a6a;color:#1c1c40;'+C+'">'
   +(g&&window.BUSTHTML?fila(2,312,'',figura(k,g,196)):fila(90,140,'',ico(k,140)))+cuerpo+'</div>';
 }).join('');
}

window.INDIV={TROF:TROF,ico:ico,anota:anota,cierra:cierra,historial:historial,golazo:golazo,cuenta:cuenta,bonus:bonus,marca:marca,pases:pases,tarjetas:tarjetas};
if(window.AWARDS){var s0=AWARDS.sealAll;AWARDS.sealAll=function(force){s0.apply(this,arguments);if(force)try{cierra()}catch(e){console.error(e)}}}

/* ---- tarjeta del hub ---- */
var card=[].slice.call(document.querySelectorAll('#hin .card')).filter(function(c){var h=c.querySelector('h2');return h&&/Premios individuales/.test(h.textContent)})[0];
function apellido(n){var p=String(n).split(' ');return p.length>1?p.slice(1).join(' '):n}
function tarjeta(){
 if(!card)return;
 var h2=card.querySelector('h2'),H=INDIV.historial(),u=H[H.length-1]||{};
 h2.style.whiteSpace='nowrap';h2.style.fontSize='20px';
 card.innerHTML=h2.outerHTML+TROF.map(function(t,i){var w=ganadores(u,t[0])[0],y=52+i*38;
  return '<div class="abs" style="left:18px;top:'+y+'px;line-height:0">'+ico(t[0],30)+'</div><div class="abs" style="left:56px;top:'+y+'px;width:284px;height:30px;line-height:30px;display:flex;justify-content:space-between;gap:8px;white-space:nowrap"><span style="font-size:15px;opacity:.75">'+t[1]+'</span><b style="font-size:18px;overflow:hidden;text-overflow:ellipsis">'+(w?/^Entrenador del /.test(w.n)?'DT '+w.t:apellido(w.n):'—')+'</b></div>'}).join('');
}

/* ---- pantalla ---- */
var N=document.createElement('div');N.className='scr';N.id='premind';N.style.display='none';
(document.getElementById('cal')||document.getElementById('home')).parentNode.appendChild(N);
var tab='bal',vista='gan';
var CORTE='clip-path:polygon(38px 0,100% 0,100% 100%,0 100%);';
function boton(x,y,w,txt,on,attr){return '<div class="abs go" '+attr+' style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:58px;line-height:58px;text-align:center;font-size:28px;font-weight:700;background:'+(on?'#fff;color:#1a1450':'#4a4a88;color:#fff')+'">'+txt+'</div>'}
function draw(){
 var cal=document.getElementById('cal'),H=INDIV.historial(),me=window.CTEAM&&CTEAM[0],filas=[],ult;
 N.style.background=cal.style.background;N.innerHTML='';
 [].slice.call(cal.children).slice(0,6).forEach(function(c){N.appendChild(c.cloneNode(true))});
 [].slice.call(document.querySelectorAll('#home .chip')).slice(2).forEach(function(c){N.appendChild(c.cloneNode(true))});
 var planos=[];H.forEach(function(x){ganadores(x,tab).forEach(function(w){planos.push({y:x.y,w:w})})});
 if(vista==='gan'){
  ult=tab==='bota'?'PUNTOS':'';
  filas=planos.slice().reverse().map(function(o){var w=o.w;return {i:SEASONLBL(o.y),w:w,v:tab==='bota'?w.g+' goles · '+w.pts:''}});
 }else{
  ult='TOTAL';var M={};
  planos.forEach(function(o){var k=o.w.n+'|'+o.w.nat,m=M[k]||(M[k]={w:o.w,v:0});m.v++;m.w=o.w});
  filas=Object.keys(M).map(function(k){return M[k]}).sort(function(a,b){return b.v-a.v}).map(function(o,i){return {i:i+1,w:o.w,v:o.v}});
 }
 var h='<div class="abs" style="left:0;top:111px;width:2000px;text-align:center;font-size:40px;font-weight:700;line-height:64px">Premios individuales</div>'
  +'<div style="font-size:0">'+TROF.map(function(t,i){return boton(184+i*273,200,266,'<span style="font-size:22px">'+t[1]+'</span>',tab===t[0],'data-t="'+t[0]+'"')}).join('')+'</div>'
  +boton(677,272,316,'Ganadores',vista==='gan','data-v="gan"')+boton(1007,272,316,'Palmarés total',vista==='tot','data-v="tot"')
  +'<div class="abs" style="left:397px;top:356px;width:1206px"><div style="position:relative;height:56px;background:#3d3d3d;'+CORTE+'font-size:30px;font-weight:700;line-height:56px"><span style="position:absolute;left:60px">'+(vista==='gan'?'TEMPORADA':'#')+'</span><span style="position:absolute;left:338px">JUGADOR</span><span style="position:absolute;left:720px">EQUIPO</span><span style="position:absolute;right:16px">'+ult+'</span></div>'
  +'<div style="max-height:490px;overflow-y:auto;scrollbar-width:none">'
  +filas.map(function(f){var w=f.w,own=w.t===me;
   return '<div style="position:relative;height:63px;margin-top:2px;border-bottom:5px solid '+(own?'#e4e4f0':'#8f8fb0')+';box-sizing:border-box;background:'+(own?'#fff':'#c9c9d5')+';'+CORTE+'color:#1c1c40;font-size:32px;line-height:58px;white-space:nowrap"><span style="position:absolute;left:60px">'+f.i+'</span><span style="position:absolute;left:214px;top:0;width:50px">'+(window.AVATARHTML&&window.FACEOF?AVATARHTML(cara(tab,w),50):'')+'</span><span style="position:absolute;left:280px;top:14px;line-height:0">'+fl(w.nat,40)+'</span><span style="position:absolute;left:338px;font-weight:700">'+w.n+'</span><span style="position:absolute;left:720px;top:0;width:58px;height:58px">'+(window.CR?CR(club(w.t),58):'')+'</span><span style="position:absolute;left:792px">'+w.t+'</span><span style="position:absolute;right:22px;font-weight:700">'+f.v+'</span></div>'}).join('')
  +(filas.length?'':'<div style="margin-top:80px;text-align:center;font-size:30px;color:#9a9ab8">Todavía no hay ganadores: se entregan al acabar la temporada</div>')
  +'</div></div>';
 N.insertAdjacentHTML('beforeend',h);
 var bk=window.ATRBK&&ATRBK(cal);if(bk){var b=bk.cloneNode(true);b.onclick=function(){show('home')};N.appendChild(b)}
 N.querySelectorAll('[data-t]').forEach(function(e){e.onclick=function(){tab=e.dataset.t;draw()}});
 N.querySelectorAll('[data-v]').forEach(function(e){e.onclick=function(){vista=e.dataset.v;draw()}});
}
window.ENTER=window.ENTER||{};window.ENTER.premind=function(){tab='bal';vista='gan';draw()};
if(card){card.classList.add('go');card.onclick=function(){if(window.CTEAM)show('premind')}}
var sh=window.show;window.show=function(id){var r=sh.apply(this,arguments);if(id==='home')tarjeta();return r};
tarjeta();
})();
