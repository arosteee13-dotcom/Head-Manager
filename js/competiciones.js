/* ===== Trofeos individuales dibujados a partir de las fotos de referencia =====
   Lienzo de 100x130; la peana apoya en y=128. TROFEOS.g(clave) va dentro de otro SVG; TROFEOS.svg(clave,ancho) es suelto. */
(function(){
var n=0;
function grad(u){
  var lin=function(id,st,dir){return '<linearGradient id="'+id+u+'" '+(dir||'x1="0" y1="0" x2="1" y2="1"')+'>'+st.map(function(s){return '<stop offset="'+s[0]+'" stop-color="'+s[1]+'"/>'}).join('')+'</linearGradient>'};
  return '<defs>'+lin('o',[[0,'#fff6c2'],[.28,'#f4c63a'],[.55,'#a86f08'],[.75,'#ffe27a'],[1,'#8a5a06']])
    +lin('h',[[0,'#8a5a06'],[.2,'#ffe27a'],[.45,'#c58d12'],[.68,'#fff3b8'],[1,'#8a5a06']],'x1="0" y1="0" x2="1" y2="0"')
    +lin('p',[[0,'#ffffff'],[.4,'#b9c0cc'],[.6,'#6d7482'],[.82,'#eef1f6'],[1,'#7b828f']])
    +'<radialGradient id="b'+u+'" cx=".34" cy=".3" r=".75"><stop offset="0" stop-color="#fffbe0"/><stop offset=".25" stop-color="#ffd54a"/><stop offset=".7" stop-color="#b87d0a"/><stop offset="1" stop-color="#5f3c02"/></radialGradient>'
    +'<radialGradient id="c'+u+'" cx=".34" cy=".28" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#e7d3a0"/><stop offset=".65" stop-color="#8d7440"/><stop offset="1" stop-color="#2c2212"/></radialGradient></defs>';
}
/* balón: pentágono central y costuras hasta el borde */
function balon(cx,cy,r,fill,linea,u){
  var P=[],Q=[],i,a,s='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="url(#'+fill+u+')" stroke="'+linea+'" stroke-width="1.2"/>';
  var pt=function(a,k){return (cx+Math.cos(a)*r*k).toFixed(1)+' '+(cy+Math.sin(a)*r*k).toFixed(1)};
  for(i=0;i<5;i++){a=-Math.PI/2+i*Math.PI*2/5;P.push(pt(a,.34))}
  var d='M'+P.join('L')+'Z';
  for(i=0;i<5;i++){a=-Math.PI/2+i*Math.PI*2/5;d+='M'+pt(a,.34)+'L'+pt(a,.66)+'M'+pt(a-.34,.95)+'L'+pt(a,.66)+'L'+pt(a+.34,.95)+'M'+pt(a+.34,.95)+'L'+pt(a+Math.PI*2/5-.34,.95)}
  return s+'<path d="'+d+'" fill="none" stroke="'+linea+'" stroke-width="1.1" stroke-linejoin="round"/><ellipse cx="'+(cx-r*.38)+'" cy="'+(cy-r*.45)+'" rx="'+(r*.22)+'" ry="'+(r*.13)+'" transform="rotate(-35 '+(cx-r*.38)+' '+(cy-r*.45)+')" fill="#fff" opacity=".75"/>';
}
var D={
 /* Balón de Oro: esfera sobre peana de roca */
 bal:function(u){var roca='M17 122L20 104L28 96L36 97L44 90L57 92L70 84L80 90L84 104L82 122Z';
   return '<path d="M15 120Q50 130 85 120L84 126Q50 135 16 126Z" fill="url(#h'+u+')" stroke="#5f3c02" stroke-width="1"/><path d="'+roca+'" fill="url(#p'+u+')" stroke="#4a3608" stroke-width="1.2"/>'
   +['M20 104L32 108L28 96Z','M32 108L44 90L48 106Z','M48 106L57 92L66 104Z','M66 104L70 84L84 104Z','M22 122L34 111L44 122Z','M46 121L56 108L70 120Z','M70 122L76 106L82 122Z','M34 111L48 106L46 121Z'].map(function(d,i){return '<path d="'+d+'" fill="url(#'+(i%2?'o':'p')+u+')" stroke="#6b4c0a" stroke-width=".6" opacity=".9"/>'}).join('')
   +balon(48,52,42,'b','#7a4f04',u)+'<text x="48" y="58" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="8" fill="#6a4303">BALLON D\'OR</text>'},
 /* Golden Boy: balón cromado dorado en copa sobre peana de madera */
 boy:function(u){return '<path d="M20 128V106L26 100H74L80 106V128Z" fill="#5a150d" stroke="#2a0704" stroke-width="1.2"/><path d="M26 100H74V106H26Z" fill="#8a2a1a"/><rect x="31" y="111" width="38" height="11" rx="1" fill="url(#h'+u+')" stroke="#5f3c02" stroke-width=".8"/><path d="M36 115H64M40 118.5H60" stroke="#5f3c02" stroke-width=".9"/>'
   +'<path d="M36 100Q37 92 45 90Q40 84 45 79H55Q60 84 55 90Q63 92 64 100Z" fill="url(#h'+u+')" stroke="#6b4604" stroke-width="1"/>'+balon(50,45,36,'c','#4a3510',u)},
 /* Bota de Oro: bota de perfil sobre peana dorada */
 bota:function(u){return '<rect x="6" y="110" width="88" height="18" rx="4" fill="url(#o'+u+')" stroke="#6b4604" stroke-width="1.2"/><path d="M8 114H92" stroke="#fff3b8" stroke-width="1.4"/><path d="M24 110V99h10v11Z" fill="url(#h'+u+')"/>'
   +'<g stroke="#6b4604" stroke-width="1.2" stroke-linejoin="round"><path d="M62 82l3 12h7l1-13ZM78 74l5 11 6-3-3-12ZM28 98l-1 8h8l1-8ZM44 95l1 9h8l-1-10Z" fill="url(#o'+u+')"/>'
   +'<path d="M5 92C6 80 18 74 34 68C44 63 50 50 60 42L74 37Q78 46 87 40L93 42Q97 56 93 68C82 76 70 82 52 88C36 94 18 100 9 99Q4 97 5 92Z" fill="url(#o'+u+')"/>'
   +'<path d="M8 93C24 92 40 88 54 82C70 76 83 70 93 62" fill="none" stroke="#fff3b8" stroke-width="1.6"/><path d="M60 42Q62 52 74 52Q86 52 93 46" fill="none"/></g>'
   +'<path d="M36 67L52 62M41 62L56 57M47 56L62 51M52 50L66 45M40 59L52 66M46 53L58 60M52 47L63 54" stroke="#fff3b8" stroke-width="2" stroke-linecap="round" fill="none"/>'},
 /* Yashin: disco-balón arriba, cinco prismas con la punta en bisel y peana con placa negra */
 yas:function(u){var s=balon(50,37,35,'b','#7a4f04',u);
   [['M23 114V64L32 56V114Z',27.5,62],['M32 114V36L45 21V114Z',40,30],['M68 114V21L81 36V114Z',73,30],['M81 114V56L86 62V114Z',83.5,64],['M44 114V52L50 40H60L69 52V114Z',56,42]].forEach(function(q){
    s+='<path d="'+q[0]+'" fill="url(#h'+u+')" stroke="#6b4604" stroke-width="1" stroke-linejoin="round"/><path d="M'+q[1]+' 112V'+q[2]+'" stroke="#fff3b8" stroke-width="1"/>'});
   return s+'<g text-anchor="middle" font-family="Arial" font-weight="700" fill="#4a3102"><text x="56.500" y="68" font-size="5.500">WINNER</text><text x="56.500" y="76" font-size="5">YASHIN</text><text x="56.500" y="83" font-size="5">TROPHY</text></g>'
    +'<path d="M14 128L20 112H80L86 128Z" fill="url(#o'+u+')" stroke="#6b4604" stroke-width="1"/><rect x="23" y="117" width="54" height="8" fill="#14120c"/><text x="50" y="123" text-anchor="middle" font-family="Arial" font-weight="700" font-size="5.500" fill="#ffe27a">BALLON D\'OR</text>'},
 /* Guante de Oro: guante abierto sobre taco negro */
 guante:function(u){return '<path d="M33 128V106H38V100H64V106H69V128Z" fill="#17171c" stroke="#000" stroke-width="1.2"/><path d="M38 106H64" stroke="#3a3a44" stroke-width="1.5"/>'
   +'<g fill="url(#o'+u+')" stroke="#6b4604" stroke-width="1.3" stroke-linejoin="round"><path d="M36 100V84C28 78 22 68 14 56C9 48 6 40 11 37Q17 35 22 45L31 56V18Q31 11 37 11Q43 11 43 18L44 48L46 9Q46 2 52 2Q58 2 58 9V48L61 14Q61 8 66.500 8Q72 9 72 15L70 52L75 28Q76 22 81 23Q86 25 85 31L79 66Q76 80 68 86V100Z"/></g>'
   +'<path d="M36 84Q52 90 68 85M34 60L68 82M70 58L40 84M33 66L60 86" fill="none" stroke="#7a5205" stroke-width="1.6"/><rect x="42" y="88" width="22" height="9" rx="3" fill="none" stroke="#fff3b8" stroke-width="1.4"/><path d="M36 22V46M50 14V44M66 19L63 48" stroke="#fff3b8" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>'},
 /* Mejor Entrenador: disco dorado, media cara facetada */
 dt:function(u){var s='<path d="M28 128L36 108H64L72 128Z" fill="url(#h'+u+')" stroke="#6b4604" stroke-width="1.2"/><circle cx="50" cy="63" r="46" fill="url(#o'+u+')" stroke="#6b4604" stroke-width="1.2"/><clipPath id="k'+u+'"><path d="M50 17A46 46 0 0 0 50 109Q68 62 50 17Z"/></clipPath><g clip-path="url(#k'+u+')">';
   for(var y=14,f=0;y<112;y+=10,f++)for(var x=2+(f%2)*5;x<72;x+=10)s+='<path d="M'+x+' '+(y+5)+'L'+(x+5)+' '+y+'L'+(x+10)+' '+(y+5)+'L'+(x+5)+' '+(y+10)+'Z" fill="url(#'+((x+f)%3?'b':'o')+u+')" stroke="#7a5205" stroke-width=".5"/>';
   return s+'</g><g text-anchor="middle" font-family="Arial" font-weight="700" fill="#3d2902"><text x="74" y="52" font-size="9">COACH</text><text x="74" y="61" font-size="6">OF THE YEAR</text></g>'},
 /* Puskás: marco plateado con balón de cristal */
 puskas:function(u){return '<path d="M2 118Q50 108 98 118L92 128Q50 118 8 128Z" fill="url(#p'+u+')" stroke="#4f5663" stroke-width="1"/>'
   +'<path d="M13 116V66H91V114H86V71H18V115Z" fill="url(#p'+u+')" stroke="#4f5663" stroke-width="1"/>'
   +'<g opacity=".95">'+balon(36,97,17,'p','#5b6370',u)+'</g><text x="68" y="112" text-anchor="middle" font-family="Arial" font-weight="700" font-size="7" fill="#e9ecf2">PUSKÁS</text>'},
 /* Máximo asistente: figura dorada golpeando el balón, con el cuerpo partido por una cinta en C */
 asis:function(u){var o='url(#o'+u+')';
  function f(d){return '<path d="'+d+'" fill="'+o+'" stroke="#8a6210" stroke-width=".8" stroke-linejoin="round"/>'}
  return ''
   /* brazo atrás y brazo delante, con la mano abierta */
   +f('M56 24 C49 22 43 18 37 14 L27 9 L18 3 L16 5 L22 9 L15 8 L15 10 L24 13 L34 19 C41 25 48 31 55 32 Z')
   +f('M65 24 C72 26 79 31 82 39 L88 49 L95 56 L93 58 L90 55 L91 61 L88 61 L84 52 L77 45 C73 39 68 35 63 33 Z')
   /* pierna levantada detrás y pierna de apoyo */
   +f('M51 63 C46 70 42 76 36 81 C29 81 22 79 16 76 L11 70 L8 72 L12 78 L13 83 C21 87 30 91 37 90 C45 87 52 79 59 71 Z')
   +f('M52 66 C55 75 60 82 66 89 C67 97 65 104 62 111 L60 115 L77 116 L76 113 L68 111 C71 103 74 95 74 88 C69 79 66 71 62 64 Z')
   /* cinta en C: sale del pecho y entra en la cadera */
   +f('M54 34 C40 38 32 46 33 55 C34 64 42 70 55 71 L63 66 L58 60 C50 60 44 58 44 53 C44 48 51 45 60 42 Z')
   /* torso y cabeza */
   +f('M55 23 C59 20 66 20 70 24 C69 31 65 37 63 44 L53 40 C54 34 53 28 55 23 Z')
   +f('M66 21 C62 18 62 11 66 8 C71 5 77 8 77 14 C76 19 72 22 66 21 Z')
   +'<circle cx="85" cy="108" r="8" fill="'+o+'"/><path d="M85 104.5l3.3 2.4-1.3 3.9h-4l-1.3-3.9zM85 104.5V100M88.3 106.9l4.3-1.4M87 110.8l2.7 3.7M83 110.8l-2.7 3.7M81.7 106.9l-4.3-1.4" fill="none" stroke="#8a6210" stroke-width=".8"/><circle cx="85" cy="108" r="8" fill="none" stroke="#8a6210" stroke-width=".8"/>'
   +'<rect x="12" y="116" width="78" height="4" fill="'+o+'"/><rect x="12" y="120" width="78" height="8" fill="#15151c"/>'
   +'<text x="51" y="126" text-anchor="middle" font-family="Arial Narrow,Arial" font-weight="900" font-size="6" fill="#e8c768">ASISTENTE</text>'}
};
function g(k){var u='tf'+(n++);return grad(u)+(D[k]||D.bal)(u)}
/* dónde pone la mano izquierda quien lo coge (la derecha va en espejo) */
var MANOS={bal:[20,106],boy:[25,112],bota:[14,116],yas:[19,118],guante:[34,114],dt:[24,94],puskas:[9,118],asis:[14,118]};
window.TROFEOS={g:g,agarre:function(k){return MANOS[k]||MANOS.bal},svg:function(k,w){return '<svg width="'+w+'" height="'+w+'" viewBox="0 0 100 130">'+g(k)+'</svg>'}};
})();

/* ===== Premios individuales: Balón de Oro, Bota de Oro, Golden Boy, Yashin, Mejor Entrenador y Puskás =====
   Se deciden al cerrar la temporada y se guardan en TEMP.ind. */
(function(){
var TROF=[['bal','Balón de Oro'],['bota','Bota de Oro'],['boy','Golden Boy'],['yas','Trofeo Yashin'],['dt','Mejor Entrenador'],['puskas','Premio Puskás']];
var COMPS=[['li1','Primeira Liga'],['li2','Segunda Liga'],['li3','Premier League'],['ucl','Champions'],['uel','Europa League'],['uecl','Conference']];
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
 var portugues={};[1,2,3].forEach(function(d){((window.PVD||{})[d]||[]).forEach(function(t){portugues[t[0]]=d})});
 var mia=window.LIGAKEY?LIGAKEY():'li1',goles=window.GOLES||{};
 Object.keys(IC).forEach(function(comp){
  var liga=comp==='li1'||comp==='li2'||comp==='li3';
  IC[comp].forEach(function(z){
   var r=fila(z[0],z[1]);if(!r)return;
   var pj=z[2],g=z[3],a=z[4],n=z[5];
   if(n){r.r=(r.r*r.pj+n*pj)/(r.pj+pj)}r.pj+=pj;r.g+=g;r.a+=a;
   if(liga&&portugues[z[0]]){r.lg+=g;r.x=comp==='li3'?2:comp==='li1'?1.5:1}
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
 return {n:g.n,t:g.t,nat:g.nat,d:TIPO[g.tipo]+' · '+g.dist+' m · min '+g.min+(g.riv?' · vs '+g.riv:''),comp:g.comp,gol:{tipo:g.tipo,n:g.n,t:g.t,riv:g.riv}};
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

/* ---- historial real hasta 2026: 'año,nombre,país,equipo' (un año repetido = premio compartido; sin nombre = no entregado) ---- */
var HIST={
bal:`2026,Harry Kane,EN,Bayern Múnich;2025,Ousmane Dembélé,FR,Paris Saint-Germain;2024,Rodri,ES,Manchester City;2023,Lionel Messi,AR,Inter Miami;2022,Karim Benzema,FR,Real Madrid;2021,Lionel Messi,AR,Paris Saint-Germain;2020;2019,Lionel Messi,AR,FC Barcelona;2018,Luka Modrić,HR,Real Madrid;2017,Cristiano Ronaldo,PT,Real Madrid;2016,Cristiano Ronaldo,PT,Real Madrid;2015,Lionel Messi,AR,FC Barcelona;2014,Cristiano Ronaldo,PT,Real Madrid;2013,Cristiano Ronaldo,PT,Real Madrid;2012,Lionel Messi,AR,FC Barcelona;2011,Lionel Messi,AR,FC Barcelona;2010,Lionel Messi,AR,FC Barcelona;2009,Lionel Messi,AR,FC Barcelona;2008,Cristiano Ronaldo,PT,Manchester United;2007,Kaká,BR,AC Milan;2006,Fabio Cannavaro,IT,Real Madrid;2005,Ronaldinho,BR,FC Barcelona;2004,Andriy Shevchenko,UA,AC Milan;2003,Pavel Nedvěd,CZ,Juventus;2002,Ronaldo Nazário,BR,Real Madrid;2001,Michael Owen,EN,Liverpool;2000,Luís Figo,PT,Real Madrid;1999,Rivaldo,BR,FC Barcelona;1998,Zinedine Zidane,FR,Juventus;1997,Ronaldo Nazário,BR,Inter de Milán;1996,Matthias Sammer,DE,Borussia Dortmund;1995,George Weah,LR,AC Milan;1994,Hristo Stoichkov,BG,FC Barcelona;1993,Roberto Baggio,IT,Juventus;1992,Marco van Basten,NL,AC Milan;1991,Jean-Pierre Papin,FR,Olympique de Marsella;1990,Lothar Matthäus,DE,Inter de Milán;1989,Marco van Basten,NL,AC Milan;1988,Marco van Basten,NL,AC Milan;1987,Ruud Gullit,NL,AC Milan;1986,Igor Belánov,UA,Dinamo Kiev;1985,Michel Platini,FR,Juventus;1984,Michel Platini,FR,Juventus;1983,Michel Platini,FR,Juventus;1982,Paolo Rossi,IT,Juventus;1981,Karl-Heinz Rummenigge,DE,Bayern Múnich;1980,Karl-Heinz Rummenigge,DE,Bayern Múnich;1979,Kevin Keegan,EN,Hamburgo;1978,Kevin Keegan,EN,Hamburgo;1977,Allan Simonsen,DK,Borussia Mönchengladbach;1976,Franz Beckenbauer,DE,Bayern Múnich;1975,Oleg Blojín,UA,Dinamo Kiev;1974,Johan Cruyff,NL,FC Barcelona;1973,Johan Cruyff,NL,FC Barcelona;1972,Franz Beckenbauer,DE,Bayern Múnich;1971,Johan Cruyff,NL,Ajax;1970,Gerd Müller,DE,Bayern Múnich;1969,Gianni Rivera,IT,AC Milan;1968,George Best,NIR,Manchester United;1967,Flórián Albert,HU,Ferencváros;1966,Bobby Charlton,EN,Manchester United;1965,Eusébio,PT,SL Benfica;1964,Denis Law,SC,Manchester United;1963,Lev Yashin,RU,Dinamo Moscú;1962,Josef Masopust,CZ,Dukla Praga;1961,Omar Sívori,IT,Juventus;1960,Luis Suárez Miramontes,ES,FC Barcelona;1959,Alfredo Di Stéfano,ES,Real Madrid;1958,Raymond Kopa,FR,Real Madrid;1957,Alfredo Di Stéfano,ES,Real Madrid;1956,Stanley Matthews,EN,Blackpool`,
bota:`2026,Harry Kane,EN,Bayern Múnich;2025,Kylian Mbappé,FR,Real Madrid;2024,Harry Kane,EN,Bayern Múnich;2023,Erling Haaland,NO,Manchester City;2022,Robert Lewandowski,PL,Bayern Múnich;2021,Robert Lewandowski,PL,Bayern Múnich;2020,Ciro Immobile,IT,Lazio;2019,Lionel Messi,AR,FC Barcelona;2018,Lionel Messi,AR,FC Barcelona;2017,Lionel Messi,AR,FC Barcelona;2016,Luis Suárez,UY,FC Barcelona;2015,Cristiano Ronaldo,PT,Real Madrid;2014,Cristiano Ronaldo,PT,Real Madrid;2014,Luis Suárez,UY,Liverpool;2013,Lionel Messi,AR,FC Barcelona;2012,Lionel Messi,AR,FC Barcelona;2011,Cristiano Ronaldo,PT,Real Madrid;2010,Lionel Messi,AR,FC Barcelona;2009,Diego Forlán,UY,Atlético de Madrid;2008,Cristiano Ronaldo,PT,Manchester United;2007,Francesco Totti,IT,AS Roma;2006,Luca Toni,IT,Fiorentina;2005,Thierry Henry,FR,Arsenal;2005,Diego Forlán,UY,Villarreal;2004,Thierry Henry,FR,Arsenal;2003,Roy Makaay,NL,Deportivo La Coruña;2002,Mário Jardel,BR,Sporting CP;2001,Henrik Larsson,SE,Celtic;2000,Kevin Phillips,EN,Sunderland;1999,Mário Jardel,BR,FC Porto;1998,Nikos Machlas,GR,Vitesse;1997,Ronaldo Nazário,BR,FC Barcelona;1996,Zviad Endeladze,GE,Margveti;1995,Arsen Avetisyan,AM,Homenetmen;1994,David Taylor,WAL,Porthmadog;1993,Ally McCoist,SC,Rangers;1992,Ally McCoist,SC,Rangers;1991,Darko Pančev,MK,Estrella Roja;1990,Hugo Sánchez,MX,Real Madrid;1990,Hristo Stoichkov,BG,CSKA Sofía;1989,Dorin Mateuț,RO,Dinamo Bucarest;1988,Tanju Çolak,TR,Galatasaray;1987,Toni Polster,AT,Austria Viena;1986,Marco van Basten,NL,Ajax;1985,Fernando Gomes,PT,FC Porto;1984,Ian Rush,WAL,Liverpool;1983,Fernando Gomes,PT,FC Porto;1982,Wim Kieft,NL,Ajax;1981,Georgi Slavkov,BG,Trakia Plovdiv;1980,Erwin Vandenbergh,BE,Lierse;1979,Kees Kist,NL,AZ Alkmaar;1978,Hans Krankl,AT,Rapid Viena;1977,Dudu Georgescu,RO,Dinamo Bucarest;1976,Sotiris Kaiafas,CY,Omonia Nicosia;1975,Dudu Georgescu,RO,Dinamo Bucarest;1974,Héctor Yazalde,AR,Sporting CP;1973,Eusébio,PT,SL Benfica;1972,Gerd Müller,DE,Bayern Múnich;1971,Josip Skoblar,HR,Olympique de Marsella;1970,Gerd Müller,DE,Bayern Múnich;1969,Petar Zhekov,BG,CSKA Sofía;1968,Eusébio,PT,SL Benfica`,
boy:`2026,Pau Cubarsí,ES,FC Barcelona;2025,Désiré Doué,FR,Paris Saint-Germain;2024,Lamine Yamal,ES,FC Barcelona;2023,Jude Bellingham,EN,Real Madrid;2022,Gavi,ES,FC Barcelona;2021,Pedri,ES,FC Barcelona;2020,Erling Haaland,NO,Borussia Dortmund;2019,João Félix,PT,Atlético de Madrid;2018,Matthijs de Ligt,NL,Ajax;2017,Kylian Mbappé,FR,Paris Saint-Germain;2016,Renato Sanches,PT,Bayern Múnich;2015,Anthony Martial,FR,Manchester United;2014,Raheem Sterling,EN,Liverpool;2013,Paul Pogba,FR,Juventus;2012,Isco,ES,Málaga;2011,Mario Götze,DE,Borussia Dortmund;2010,Mario Balotelli,IT,Manchester City;2009,Alexandre Pato,BR,AC Milan;2008,Anderson,BR,Manchester United;2007,Sergio Agüero,AR,Atlético de Madrid;2006,Cesc Fàbregas,ES,Arsenal;2005,Lionel Messi,AR,FC Barcelona;2004,Wayne Rooney,EN,Manchester United;2003,Rafael van der Vaart,NL,Ajax`,
puskas:`2025,Santiago Montiel,AR,Independiente;2024,Alejandro Garnacho,AR,Manchester United;2023,Guilherme Madruga,BR,Botafogo-SP;2022,Marcin Oleksy,PL,Warta Poznań;2021,Érik Lamela,AR,Tottenham Hotspur;2020,Son Heung-min,KR,Tottenham Hotspur;2019,Dániel Zsóri,HU,Debrecen;2018,Mohamed Salah,EG,Liverpool;2017,Olivier Giroud,FR,Arsenal;2016,Mohd Faiz Subri,MY,Penang;2015,Wendell Lira,BR,Goianésia;2014,James Rodríguez,CO,Colombia;2013,Zlatan Ibrahimović,SE,Suecia;2012,Miroslav Stoch,SK,Fenerbahçe;2011,Neymar,BR,Santos;2010,Hamit Altıntop,TR,Turquía;2009,Cristiano Ronaldo,PT,Manchester United`,
yas:`2026,Unai Simón,ES,Athletic Club;2025,Gianluigi Donnarumma,IT,Paris Saint-Germain;2024,Emiliano Martínez,AR,Aston Villa;2023,Emiliano Martínez,AR,Aston Villa;2022,Thibaut Courtois,BE,Real Madrid;2021,Gianluigi Donnarumma,IT,Paris Saint-Germain;2020;2019,Alisson Becker,BR,Liverpool`,
dt:`2026,Luis Enrique,ES,Paris Saint-Germain;2025,Luis Enrique,ES,Paris Saint-Germain;2024,Carlo Ancelotti,IT,Real Madrid;2023,Pep Guardiola,ES,Manchester City;2022,Carlo Ancelotti,IT,Real Madrid;2021,Thomas Tuchel,DE,Chelsea;2020,Jürgen Klopp,DE,Liverpool;2019,Jürgen Klopp,DE,Liverpool;2018,Didier Deschamps,FR,Francia;2017,Zinedine Zidane,FR,Real Madrid;2016,Claudio Ranieri,IT,Leicester City;2015,Luis Enrique,ES,FC Barcelona;2014,Joachim Löw,DE,Alemania;2013,Jupp Heynckes,DE,Bayern Múnich;2012,Vicente del Bosque,ES,España;2011,Pep Guardiola,ES,FC Barcelona;2010,José Mourinho,PT,Inter de Milán`
};
Object.keys(HIST).forEach(function(k){HIST[k]=HIST[k].split(';').map(function(f){var c=f.split(',');return {a:+c[0],w:c[1]?{n:c[1],nat:c[2],t:c[3]}:null}})});

/* en el juego los nombres van abreviados («K. Mbappé»): se reconocen junto con el país, para no confundir homónimos */
var OTROS={'Alisson Becker':['Alisson','A. Becker'],'Son Heung-min':['H. Son','Son'],'Neymar':['Neymar Jr'],'Rodri':['Rodrigo Hernández'],'Vicente del Bosque':['Del Bosque']};
function norm(n){return String(n).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
var NOMBRES={jug:{},dt:{}};
Object.keys(HIST).forEach(function(k){HIST[k].forEach(function(h){var w=h.w;if(!w)return;
 var M=NOMBRES[k==='dt'?'dt':'jug'],p=w.n.split(' '),formas=[w.n].concat(OTROS[w.n]||[]);
 if(p.length>1)formas.push(p[0][0]+'. '+p.slice(1).join(' '));
 formas.forEach(function(f){M[norm(f)+'|'+w.nat]=w.n});M[norm(w.n)]=w.n})});
/* nombre único de un ganador, venga del historial o de la partida */
function canon(n,nat,dt){var M=NOMBRES[dt?'dt':'jug'];return M[nat?norm(n)+'|'+nat:norm(n)]||n}

/* ganadores de una categoría en una temporada de la partida */
function ganadores(x,k){return x[k]?[x[k]]:[]}
function historial(){return (window.TEMP&&TEMP.ind)||[]}
/* palmarés año por año, del más reciente al más antiguo: partida (temporada 1 = 2027) + historial real */
function palmares(k){
 var L=[];historial().slice().reverse().forEach(function(x){ganadores(x,k).forEach(function(w){L.push({a:2026+x.y,y:x.y,w:w})})});
 return L.concat(HIST[k])
}
/* máximos ganadores; a igualdad, primero el que ganó más recientemente */
function ranking(k){
 var M={},L=[];palmares(k).forEach(function(o){var w=o.w;if(!w)return;var n=canon(w.n,w.nat,k==='dt'),id=n+'|'+w.nat,m=M[id];
  if(!m){m=M[id]={n:n,nat:w.nat,t:w.t,w:w,v:0,a:o.a};L.push(m)}m.v++});
 return L.sort(function(a,b){return b.v-a.v||b.a-a.a})
}
/* un premio real solo cuenta si por edad pudo ganarlo (16 o más aquel año, por margen): un juvenil «Káká» no hereda el del Balón de Oro */
function pudo(edad,a){return !(edad>0)||edad-(2025+((window.TEMP&&TEMP.y)||1)-a)>=16}
function edadDe(p){return typeof window.playerAge==='function'?playerAge(p):+p[11]}
/* premios de un futbolista (o entrenador, con dt); sin historial real si soloJuego */
function premiosDe(n,nat,dt,soloJuego,edad){
 var R={total:0},yo=canon(n,nat,dt);
 TROF.forEach(function(t){var k=t[0];if((k==='dt')!==!!dt)return;
  (soloJuego?palmares(k).filter(function(o){return o.y}):palmares(k)).forEach(function(o){var w=o.w;
   if(w&&(o.y||pudo(edad,o.a))&&(!nat||w.nat===nat)&&canon(w.n,w.nat,dt)===yo){R[k]=(R[k]||0)+1;R.total++}})});
 return R
}
function cuenta(n,dt){return premiosDe(n,null,dt).total}
/* el valor de mercado solo sube con los premios ganados en la partida */
function bonus(p){return Math.min(.15,premiosDe(p[3],p[1],false,true).total*.03)}
function marca(p){var c=premiosDe(p[3],p[1],false,false,edadDe(p)).total;return c?'<span style="display:inline-flex;align-items:center;margin-left:6px;vertical-align:middle;line-height:0">'+ico('bal',20)+'</span><b style="font-size:16px;margin-left:2px">'+c+'</b>':''}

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
    +'<div style="position:absolute;left:14px;right:14px;top:412px;font-size:17px;line-height:23px;font-weight:700;color:#4a4a6a;text-align:center">'+(g.d||'').split(' · ').join('<br>')+'</div>'
    +(k==='puskas'?'<div style="position:absolute;left:54px;top:516px;width:160px;height:44px;line-height:44px;border-radius:8px;background:#14307a;color:#fff;text-align:center;font-size:19px;font-weight:700;cursor:pointer;z-index:2" onclick="event.stopPropagation();VERGOL(0)">▶ VER GOL</div>':'');
  return '<div style="position:absolute;left:'+x+'px;top:240px;width:268px;height:56px;line-height:56px;background:#3a3a46;font-size:20px;font-weight:700;text-align:center;text-transform:uppercase;white-space:nowrap;'+C+'">'+t[1]+'</div>'
   +'<div style="position:absolute;left:'+x+'px;top:298px;width:268px;height:490px;background:'+(mio?'#fff':'#c9c9d6')+';border-bottom:6px solid #4a4a6a;color:#1c1c40;'+C+'">'
   +(g&&window.BUSTHTML?fila(2,312,'',figura(k,g,196)):fila(90,140,'',ico(k,140)))+cuerpo+'</div>';
 }).join('');
}

window.INDIV={TROF:TROF,ico:ico,anota:anota,cierra:cierra,historial:historial,golazo:golazo,cuenta:cuenta,premiosDe:premiosDe,ranking:ranking,avatarDe:avatarDe,palmares:palmares,bonus:bonus,marca:marca,pases:pases,tarjetas:tarjetas};
if(window.AWARDS){var s0=AWARDS.sealAll;AWARDS.sealAll=function(force){s0.apply(this,arguments);if(force)try{cierra()}catch(e){console.error(e)}}}

/* ---- tarjeta del hub ---- */
var card=[].slice.call(document.querySelectorAll('#hin .card')).filter(function(c){var h=c.querySelector('h2');return h&&/Premios individuales/.test(h.textContent)})[0];
function apellido(n){var p=String(n).split(' ');return p.length>1?p.slice(1).join(' '):n}
function tarjeta(){
 if(!card)return;
 var h2=card.querySelector('h2'),H=INDIV.historial(),u=H[H.length-1]||{};
 h2.style.whiteSpace='nowrap';h2.style.fontSize='20px';
 /* en la tarjeta solo caben bien tres; el resto se ve dentro */
 card.innerHTML=h2.outerHTML+TROF.slice(0,3).map(function(t,i){var w=ganadores(u,t[0])[0],y=89+i*58;
  return '<div class="abs" style="left:28px;top:'+(y+2)+'px;line-height:0">'+ico(t[0],48)+'</div><div class="rw" style="left:89px;top:'+y+'px;width:230px;text-align:left;font-size:23px;line-height:26px;overflow:hidden;text-overflow:ellipsis"><span style="font-weight:700">'+t[1]+'</span><br>'+(w?/^Entrenador del /.test(w.n)?'DT '+w.t:apellido(w.n):'-')+'</div>'}).join('');
}

/* ---- pantalla ---- */
var N=document.createElement('div');N.className='scr';N.id='premind';N.style.display='none';
(document.getElementById('cal')||document.getElementById('home')).parentNode.appendChild(N);
var tab='bal';
var CORTE='clip-path:polygon(38px 0,100% 0,100% 100%,0 100%);';
function boton(x,y,w,txt,on,attr){return '<div class="abs go" '+attr+' style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:58px;line-height:58px;text-align:center;font-size:28px;font-weight:700;background:'+(on?'#fff;color:#1a1450':'#4a4a88;color:#fff')+'">'+txt+'</div>'}
/* nombre de equipo del historial -> nombre en el juego, para el escudo */
var EQ={'Bayern Múnich':'FC Bayern Múnich','AC Milan':'Milan','Olympique de Marsella':'Olympique Marseille','Liverpool':'Liverpool FC','Chelsea':'Chelsea FC','Arsenal':'Arsenal FC','Villarreal':'Villarreal CF','SL Benfica':'Benfica','Sporting CP':'Sporting','Galatasaray':'Galatasaray SK'};
/* goles marcados con la selección: bandera redonda en lugar de escudo */
var SELEC={'Colombia':'CO','Suecia':'SE','Turquía':'TR'};
function crest(t,w){if(SELEC[t]){var d=Math.round(w*.68);return '<span style="display:flex;align-items:center;justify-content:center;width:'+w+'px;height:'+w+'px;border-radius:50%;background:#fff;line-height:0"><span style="display:block;width:'+d+'px;height:'+d+'px;border-radius:50%;overflow:hidden"><span style="display:block;width:'+d*1.5+'px;margin-left:-'+d/4+'px">'+fl(SELEC[t],d*1.5)+'</span></span></span>'}
 if(!window.CR)return '';var h=CR(club(EQ[t]||t),w);return /^<img/.test(h)?h:''}
/* la ficha del ganador si juega en la partida (los históricos retirados van sin cara) */
function enJuego(w){
 var S=window.SQUADS||{},yo=canon(w.n,w.nat);
 for(var t in S){var p=((S[t]||{}).sq||[]).filter(function(p){return p[1]===w.nat&&canon(p[3],p[1])===yo&&premiosDe(p[3],p[1],false,false,edadDe(p)).total})[0];if(p)return p}
}
/* caras de ganadores que no están en el juego: 'Nombre':{piel,pelo,peloColor,barba,barbaColor} */
var HCARAS={"Luis Enrique":{"piel":"medio_calido","pelo":"crew","peloColor":"gris_medio","barba":"barba","barbaColor":"gris_medio"},
"Carlo Ancelotti":{"piel":"melocoton_claro","pelo":"hacia_atras","peloColor":"gris_medio","barba":"ninguna","barbaColor":"gris_medio"},
"Pep Guardiola":{"piel":"melocoton_claro","pelo":"calvo","peloColor":"gris_medio","barba":"barba","barbaColor":"gris_medio"},
"Jürgen Klopp":{"piel":"melocoton_claro","pelo":"corto_despeinado","peloColor":"castano_medio","barba":"barba","barbaColor":"gris_medio","gafas":1},
"Thomas Tuchel":{"piel":"melocoton_claro","pelo":"rapado_texturado","peloColor":"castano_claro","barba":"ninguna","barbaColor":"castano_claro"},
"Didier Deschamps":{"piel":"melocoton_claro","pelo":"crew","peloColor":"gris_medio","barba":"ninguna","barbaColor":"gris_medio"},
"Zinedine Zidane":{"piel":"medio_calido","pelo":"calvo","peloColor":"castano_oscuro","barba":"barba","barbaColor":"castano_oscuro"},
"Claudio Ranieri":{"piel":"melocoton_claro","pelo":"hacia_atras","peloColor":"gris_claro","barba":"ninguna","barbaColor":"gris_claro","gafas":1},
"Joachim Löw":{"piel":"melocoton_claro","pelo":"librito","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Jupp Heynckes":{"piel":"melocoton_claro","pelo":"tupe_lado","peloColor":"gris_claro","barba":"ninguna","barbaColor":"gris_claro"},
"Vicente del Bosque":{"piel":"melocoton_claro","pelo":"rapado_texturado","peloColor":"gris_medio","barba":"bigote","barbaColor":"gris_medio"},
"José Mourinho":{"piel":"medio_calido","pelo":"crew","peloColor":"gris_claro","barba":"barba","barbaColor":"gris_claro"},
"Unai Simón":{"piel":"melocoton_claro","pelo":"crew","peloColor":"castano_oscuro","barba":"barba","barbaColor":"castano_oscuro"},
"João Félix":{"piel":"melocoton_claro","pelo":"tupe","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Renato Sanches":{"piel":"oscuro","pelo":"rastas_largas","peloColor":"negro","barba":"ninguna","barbaColor":"negro"},
"Anthony Martial":{"piel":"oscuro","pelo":"rapado","peloColor":"negro","barba":"candado","barbaColor":"negro"},
"Raheem Sterling":{"piel":"oscuro","pelo":"mota","peloColor":"negro","barba":"bigote","barbaColor":"negro"},
"Paul Pogba":{"piel":"oscuro","pelo":"hightop","peloColor":"negro","barba":"candado","barbaColor":"negro"},
"Mario Götze":{"piel":"melocoton_claro","pelo":"tupe","peloColor":"castano_claro","barba":"ninguna","barbaColor":"castano_claro"},
"Mario Balotelli":{"piel":"oscuro","pelo":"tupe","peloColor":"negro","barba":"perilla","barbaColor":"negro"},
"Alexandre Pato":{"piel":"medio_calido","pelo":"ondulado_medio","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Anderson":{"piel":"oscuro","pelo":"trenzas_largas","peloColor":"negro","barba":"ninguna","barbaColor":"negro"},
"Sergio Agüero":{"piel":"medio_calido","pelo":"tupe","peloColor":"negro","barba":"barba","barbaColor":"negro"},
"Cesc Fàbregas":{"piel":"melocoton_claro","pelo":"crew","peloColor":"castano_oscuro","barba":"candado","barbaColor":"castano_oscuro"},
"Wayne Rooney":{"piel":"melocoton_claro","pelo":"rapado_texturado","peloColor":"castano_claro","barba":"ninguna","barbaColor":"castano_claro"},
"Rafael van der Vaart":{"piel":"melocoton_claro","pelo":"hacia_atras","peloColor":"rubio_oscuro_sucio","barba":"ninguna","barbaColor":"rubio_oscuro_sucio"},
"Santiago Montiel":{"piel":"medio_calido","pelo":"crew","peloColor":"negro","barba":"perilla","barbaColor":"negro"},
"Guilherme Madruga":{"piel":"medio_calido","pelo":"rapado","peloColor":"negro","barba":"barba","barbaColor":"negro"},
"Marcin Oleksy":{"piel":"melocoton_claro","pelo":"rapado","peloColor":"castano_claro","barba":"barba","barbaColor":"castano_claro"},
"Érik Lamela":{"piel":"melocoton_claro","pelo":"tupe","peloColor":"castano_oscuro","barba":"barba","barbaColor":"castano_oscuro"},
"Son Heung-min":{"piel":"melocoton_claro","pelo":"flequillo","peloColor":"negro","barba":"ninguna","barbaColor":"negro"},
"Dániel Zsóri":{"piel":"melocoton_claro","pelo":"tupe","peloColor":"castano_claro","barba":"ninguna","barbaColor":"castano_claro"},
"Mohamed Salah":{"piel":"medio_calido","pelo":"afroGrande","peloColor":"negro","barba":"barba_espesa","barbaColor":"negro"},
"Mohd Faiz Subri":{"piel":"medio_calido","pelo":"tupe","peloColor":"negro","barba":"ninguna","barbaColor":"negro"},
"Wendell Lira":{"piel":"medio_calido","pelo":"rapado","peloColor":"negro","barba":"ninguna","barbaColor":"negro"},
"James Rodríguez":{"piel":"medio_calido","pelo":"afrofade","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Zlatan Ibrahimović":{"piel":"melocoton_claro","pelo":"mono","peloColor":"castano_oscuro","barba":"candado","barbaColor":"castano_oscuro"},
"Miroslav Stoch":{"piel":"melocoton_claro","pelo":"texturizado_corto","peloColor":"rubio_medio","barba":"ninguna","barbaColor":"rubio_medio"},
"Neymar":{"piel":"medio_calido","pelo":"rizadopuntas","peloColor":"negro","barba":"candado","barbaColor":"negro"},
"Hamit Altıntop":{"piel":"medio_calido","pelo":"rapado_texturado","peloColor":"negro","barba":"barba","barbaColor":"negro"},
"Lionel Messi":{"piel":"melocoton_claro","pelo":"tupe","peloColor":"castano_oscuro","barba":"barba","barbaColor":"castano_oscuro"},
"Cristiano Ronaldo":{"piel":"medio_calido","pelo":"tupe_lado","peloColor":"negro","barba":"ninguna","barbaColor":"negro"},
"Marco van Basten":{"piel":"melocoton_claro","pelo":"ondulado_medio","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Michel Platini":{"piel":"melocoton_claro","pelo":"rizado","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Johan Cruyff":{"piel":"melocoton_claro","pelo":"ondulado_medio","peloColor":"castano_claro","barba":"ninguna","barbaColor":"castano_claro"},
"Ronaldo Nazário":{"piel":"medio_calido","pelo":"calvo","peloColor":"negro","barba":"ninguna","barbaColor":"negro"},
"Karl-Heinz Rummenigge":{"piel":"melocoton_claro","pelo":"cortinas","peloColor":"rubio_medio","barba":"ninguna","barbaColor":"rubio_medio"},
"Kevin Keegan":{"piel":"melocoton_claro","pelo":"rizosReflejos","peloColor":"castano_claro","barba":"ninguna","barbaColor":"castano_claro"},
"Franz Beckenbauer":{"piel":"melocoton_claro","pelo":"cortinas","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Alfredo Di Stéfano":{"piel":"melocoton_claro","pelo":"hacia_atras","peloColor":"rubio_claro","barba":"ninguna","barbaColor":"rubio_claro"},
"Karim Benzema":{"piel":"medio_calido","pelo":"rapado","peloColor":"negro","barba":"barba_espesa","barbaColor":"negro"},
"Luka Modrić":{"piel":"melocoton_claro","pelo":"librito","peloColor":"rubio_oscuro_sucio","barba":"ninguna","barbaColor":"rubio_oscuro_sucio"},
"Kaká":{"piel":"melocoton_claro","pelo":"hacia_atras","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Fabio Cannavaro":{"piel":"medio_calido","pelo":"rapado","peloColor":"castano_oscuro","barba":"barba","barbaColor":"castano_oscuro"},
"Ronaldinho":{"piel":"medio_calido","pelo":"melena","peloColor":"negro","barba":"perilla","barbaColor":"negro","cinta":1},
"Andriy Shevchenko":{"piel":"melocoton_claro","pelo":"tupe_lado","peloColor":"castano_claro","barba":"ninguna","barbaColor":"castano_claro"},
"Pavel Nedvěd":{"piel":"melocoton_claro","pelo":"ondulado_medio","peloColor":"rubio_medio","barba":"ninguna","barbaColor":"rubio_medio"},
"Michael Owen":{"piel":"melocoton_claro","pelo":"tupe_lado","peloColor":"castano_claro","barba":"ninguna","barbaColor":"castano_claro"},
"Luís Figo":{"piel":"medio_calido","pelo":"hacia_atras","peloColor":"negro","barba":"barba","barbaColor":"negro"},
"Rivaldo":{"piel":"moreno","pelo":"rapado","peloColor":"negro","barba":"bigote","barbaColor":"negro"},
"Matthias Sammer":{"piel":"melocoton_claro","pelo":"hacia_atras","peloColor":"pelirrojo_claro_cobrizo","barba":"ninguna","barbaColor":"pelirrojo_claro_cobrizo"},
"George Weah":{"piel":"oscuro","pelo":"rapado","peloColor":"negro","barba":"candado","barbaColor":"negro"},
"Hristo Stoichkov":{"piel":"melocoton_claro","pelo":"crew","peloColor":"castano_oscuro","barba":"bigote","barbaColor":"castano_oscuro"},
"Roberto Baggio":{"piel":"melocoton_claro","pelo":"rizado","peloColor":"negro","barba":"perilla","barbaColor":"negro","coleta":1},
"Jean-Pierre Papin":{"piel":"melocoton_claro","pelo":"rizado","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Lothar Matthäus":{"piel":"melocoton_claro","pelo":"librito","peloColor":"castano_claro","barba":"ninguna","barbaColor":"castano_claro"},
"Ruud Gullit":{"piel":"moreno","pelo":"rastas_largas","peloColor":"negro","barba":"bigote","barbaColor":"negro"},
"Igor Belánov":{"piel":"melocoton_claro","pelo":"tupe_lado","peloColor":"rubio_claro","barba":"bigote","barbaColor":"rubio_claro"},
"Paolo Rossi":{"piel":"melocoton_claro","pelo":"rizosReflejos","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Allan Simonsen":{"piel":"melocoton_claro","pelo":"ondulado_medio","peloColor":"rubio_medio","barba":"ninguna","barbaColor":"rubio_medio"},
"Oleg Blojín":{"piel":"melocoton_claro","pelo":"ondulado_medio","peloColor":"castano_medio","barba":"ninguna","barbaColor":"castano_medio"},
"Gerd Müller":{"piel":"melocoton_claro","pelo":"cortinas","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Gianni Rivera":{"piel":"melocoton_claro","pelo":"hacia_atras","peloColor":"negro","barba":"ninguna","barbaColor":"negro"},
"George Best":{"piel":"melocoton_claro","pelo":"ondulado_medio","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Flórián Albert":{"piel":"melocoton_claro","pelo":"tupe_lado","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Bobby Charlton":{"piel":"melocoton_claro","pelo":"calvo","peloColor":"castano_claro","barba":"ninguna","barbaColor":"castano_claro"},
"Eusébio":{"piel":"oscuro","pelo":"rapado","peloColor":"negro","barba":"bigote","barbaColor":"negro"},
"Denis Law":{"piel":"melocoton_claro","pelo":"ondulado_medio","peloColor":"rubio_medio","barba":"ninguna","barbaColor":"rubio_medio"},
"Lev Yashin":{"piel":"melocoton_claro","pelo":"hacia_atras","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Josef Masopust":{"piel":"melocoton_claro","pelo":"hacia_atras","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Omar Sívori":{"piel":"melocoton_claro","pelo":"corto_despeinado","peloColor":"negro","barba":"ninguna","barbaColor":"negro"},
"Luis Suárez Miramontes":{"piel":"melocoton_claro","pelo":"tupe_lado","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Raymond Kopa":{"piel":"melocoton_claro","pelo":"ondulado","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Stanley Matthews":{"piel":"melocoton_claro","pelo":"tupe_lado","peloColor":"castano_claro","barba":"ninguna","barbaColor":"castano_claro"},
"Robert Lewandowski":{"piel":"melocoton_claro","pelo":"tupe","peloColor":"castano_claro","barba":"barba","barbaColor":"castano_claro"},
"Luis Suárez":{"piel":"medio_calido","pelo":"crew","peloColor":"castano_oscuro","barba":"barba","barbaColor":"castano_oscuro"},
"Diego Forlán":{"piel":"melocoton_claro","pelo":"ondulado_medio","peloColor":"rubio_medio","barba":"ninguna","barbaColor":"rubio_medio","cinta":1},
"Thierry Henry":{"piel":"oscuro","pelo":"calvo","peloColor":"negro","barba":"perilla","barbaColor":"negro"},
"Mário Jardel":{"piel":"medio_calido","pelo":"rapado","peloColor":"negro","barba":"ninguna","barbaColor":"negro"},
"Ally McCoist":{"piel":"melocoton_claro","pelo":"rizado","peloColor":"rubio_medio","barba":"ninguna","barbaColor":"rubio_medio"},
"Fernando Gomes":{"piel":"melocoton_claro","pelo":"rizado","peloColor":"castano_oscuro","barba":"bigote","barbaColor":"castano_oscuro"},
"Dudu Georgescu":{"piel":"melocoton_claro","pelo":"ondulado_medio","peloColor":"castano_oscuro","barba":"bigote","barbaColor":"castano_oscuro"},
"Ciro Immobile":{"piel":"melocoton_claro","pelo":"tupe","peloColor":"castano_claro","barba":"barba","barbaColor":"castano_claro"},
"Francesco Totti":{"piel":"medio_calido","pelo":"ondulado_medio","peloColor":"castano_claro","barba":"barba","barbaColor":"castano_claro"},
"Luca Toni":{"piel":"melocoton_claro","pelo":"cortinas","peloColor":"castano_oscuro","barba":"barba","barbaColor":"castano_oscuro"},
"Roy Makaay":{"piel":"melocoton_claro","pelo":"crew","peloColor":"castano_claro","barba":"ninguna","barbaColor":"castano_claro"},
"Henrik Larsson":{"piel":"moreno","pelo":"calvo","peloColor":"negro","barba":"perilla","barbaColor":"negro"},
"Kevin Phillips":{"piel":"melocoton_claro","pelo":"rapado","peloColor":"castano_claro","barba":"ninguna","barbaColor":"castano_claro"},
"Nikos Machlas":{"piel":"medio_calido","pelo":"rizado","peloColor":"negro","barba":"barba","barbaColor":"negro"},
"Zviad Endeladze":{"piel":"melocoton_claro","pelo":"crew","peloColor":"castano_oscuro","barba":"bigote","barbaColor":"castano_oscuro"},
"Arsen Avetisyan":{"piel":"medio_calido","pelo":"hacia_atras","peloColor":"negro","barba":"barba","barbaColor":"negro"},
"David Taylor":{"piel":"melocoton_claro","pelo":"tupe_lado","peloColor":"castano_claro","barba":"ninguna","barbaColor":"castano_claro"},
"Darko Pančev":{"piel":"melocoton_claro","pelo":"rizado","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Hugo Sánchez":{"piel":"medio_calido","pelo":"afroGrande","peloColor":"negro","barba":"bigote","barbaColor":"negro"},
"Dorin Mateuț":{"piel":"melocoton_claro","pelo":"ondulado_medio","peloColor":"castano_medio","barba":"bigote","barbaColor":"castano_medio"},
"Tanju Çolak":{"piel":"medio_calido","pelo":"crew","peloColor":"negro","barba":"bigote","barbaColor":"negro"},
"Toni Polster":{"piel":"melocoton_claro","pelo":"rizado","peloColor":"castano_claro","barba":"ninguna","barbaColor":"castano_claro"},
"Ian Rush":{"piel":"melocoton_claro","pelo":"librito","peloColor":"castano_oscuro","barba":"bigote","barbaColor":"castano_oscuro"},
"Wim Kieft":{"piel":"melocoton_claro","pelo":"ondulado_medio","peloColor":"rubio_medio","barba":"ninguna","barbaColor":"rubio_medio"},
"Georgi Slavkov":{"piel":"melocoton_claro","pelo":"flequillo","peloColor":"castano_oscuro","barba":"bigote","barbaColor":"castano_oscuro"},
"Erwin Vandenbergh":{"piel":"melocoton_claro","pelo":"flequillo","peloColor":"castano_medio","barba":"ninguna","barbaColor":"castano_medio"},
"Kees Kist":{"piel":"melocoton_claro","pelo":"rizado","peloColor":"castano_claro","barba":"ninguna","barbaColor":"castano_claro"},
"Hans Krankl":{"piel":"melocoton_claro","pelo":"cortinas","peloColor":"castano_oscuro","barba":"bigote","barbaColor":"castano_oscuro"},
"Sotiris Kaiafas":{"piel":"medio_calido","pelo":"ondulado","peloColor":"negro","barba":"bigote","barbaColor":"negro"},
"Héctor Yazalde":{"piel":"melocoton_claro","pelo":"ondulado_medio","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Josip Skoblar":{"piel":"melocoton_claro","pelo":"hacia_atras","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"},
"Petar Zhekov":{"piel":"melocoton_claro","pelo":"tupe_lado","peloColor":"castano_oscuro","barba":"ninguna","barbaColor":"castano_oscuro"}};
/* cara de un nombre del historial (null si aún no tiene) */
function avatarDe(n,nat,dt){
 if(HCARAS[n])return HCARAS[n];
 if(dt){var D=window.DTS||{};for(var t in D){if(canon(D[t].n,D[t].nat,true)===n&&D[t].cara)return D[t].cara}return null}
 var p=enJuego({n:n,nat:nat});return p&&window.FACEOF?FACEOF(p):null
}
function pinta(cv,x){return celda(x,'top:0;width:50px',cv&&window.AVATARHTML?AVATARHTML(cv,50):'')}
function tabla(x,w,cab,filas,vacio){
 return '<div class="abs" style="left:'+x+'px;top:290px;width:'+w+'px"><div style="position:relative;height:56px;background:#3d3d3d;'+CORTE+'font-size:26px;font-weight:700;line-height:56px">'+cab+'</div>'
  +'<div style="max-height:570px;overflow-y:auto;scrollbar-width:none">'+(filas||'<div style="margin-top:80px;text-align:center;font-size:30px;color:#9a9ab8">'+vacio+'</div>')+'</div></div>'
}
function linea(own,html){return '<div style="position:relative;height:63px;margin-top:2px;border-bottom:5px solid '+(own?'#e4e4f0':'#8f8fb0')+';box-sizing:border-box;background:'+(own?'#fff':'#c9c9d5')+';'+CORTE+'color:#1c1c40;font-size:28px;line-height:58px;white-space:nowrap">'+html+'</div>'}
function celda(x,css,v){return '<span style="position:absolute;left:'+x+'px;'+(css||'')+'">'+v+'</span>'}
function draw(){
 var cal=document.getElementById('cal'),me=window.CTEAM&&CTEAM[0];
 N.style.background=cal.style.background;N.innerHTML='';
 [].slice.call(cal.children).slice(0,6).forEach(function(c){N.appendChild(c.cloneNode(true))});
 [].slice.call(document.querySelectorAll('#home .chip')).slice(2).forEach(function(c){N.appendChild(c.cloneNode(true))});
 var anos=palmares(tab).map(function(o){
  var w=o.w,ano=o.y?SEASONLBL(o.y):o.a;
  if(!w)return linea(false,celda(50,'',ano)+celda(262,'opacity:.6','No entregado'));
  var own=!!o.y&&w.t===me,cv=o.y?cara(tab,w):avatarDe(canon(w.n,w.nat,tab==='dt'),w.nat,tab==='dt');
  return linea(own,celda(50,'',ano)+pinta(cv,170)+celda(222,'top:15px;line-height:0',fl(w.nat,36))
   +celda(268,'font-weight:700;width:370px;overflow:hidden;text-overflow:ellipsis',w.n)+celda(652,'top:2px;width:50px;height:50px',crest(w.t,50))
   +celda(712,'width:'+(tab==='bota'&&o.y?280:460)+'px;overflow:hidden;text-overflow:ellipsis',w.t)
   +(tab==='bota'&&o.y?'<span style="position:absolute;right:20px;font-size:22px;font-weight:700">'+w.g+' goles · '+w.pts+'</span>':''))
 }).join('');
 var tops=ranking(tab).map(function(m,i){
  return linea(false,celda(46,'',i+1)+pinta(avatarDe(m.n,m.nat,tab==='dt')||(m.a>2026?cara(tab,m.w):null),96)+celda(156,'top:15px;line-height:0',fl(m.nat,36))+celda(204,'font-weight:700;width:320px;overflow:hidden;text-overflow:ellipsis',m.n)
   +'<span style="position:absolute;right:22px;font-weight:700;font-size:32px">'+m.v+'</span>')
 }).join('');
 var h='<div class="abs" style="left:0;top:111px;width:2000px;text-align:center;font-size:40px;font-weight:700;line-height:64px">Premios individuales</div>'
  +'<div style="font-size:0">'+TROF.map(function(t,i){return boton(184+i*273,200,266,'<span style="font-size:22px">'+t[1]+'</span>',tab===t[0],'data-t="'+t[0]+'"')}).join('')+'</div>'
  +tabla(70,1230,celda(50,'','AÑO')+celda(268,'',tab==='dt'?'ENTRENADOR':'JUGADOR')+celda(712,'','EQUIPO'),anos,'')
  +tabla(1330,600,celda(46,'','#')+celda(156,'','MÁS LAUREADOS')+'<span style="position:absolute;right:16px">TOTAL</span>',tops,'');
 N.insertAdjacentHTML('beforeend',h);
 var bk=window.ATRBK&&ATRBK(cal);if(bk){var b=bk.cloneNode(true);b.onclick=function(){show('home')};N.appendChild(b)}
 N.querySelectorAll('[data-t]').forEach(function(e){e.onclick=function(){tab=e.dataset.t;draw()}});
}
window.ENTER=window.ENTER||{};window.ENTER.premind=function(){tab='bal';draw()};
if(card){card.classList.add('go');card.onclick=function(){if(window.CTEAM)show('premind')}}
var sh=window.show;window.show=function(id){var r=sh.apply(this,arguments);if(id==='home')tarjeta();return r};
tarjeta();
})();
;
/* Estadísticas de entrenador: temporada y carrera. Se guardan en TEMP.ent (va con la partida) */
(function(){
  var CEROS=function(){return {p:0,v:0,e:0,d:0,gf:0,gc:0,t:0,r:0,mr:0}};
  function suma(o,gf,gc){o.p++;o[gf>gc?'v':gf<gc?'d':'e']++;o.gf+=gf;o.gc+=gc;o.r=gf>=gc?o.r+1:0;o.mr=Math.max(o.mr,o.r)}
  function titulosAnteriores(){return (TEMP.h||[]).reduce(function(n,h){return n+Object.keys(h.camp||{}).filter(function(k){return h.camp[k]===h.club}).length},0)}
  function datos(){
    var E=TEMP.ent;
    if(!E){/* partidas empezadas antes: solo se puede recuperar la liga de esta temporada y los títulos */
      E=TEMP.ent={y:TEMP.y,sea:CEROS(),car:CEROS()};(TEMP.log||[]).forEach(function(x){suma(E.sea,x[1],x[2]);suma(E.car,x[1],x[2])});E.car.t=titulosAnteriores()}
    if(E.y!==TEMP.y){E.y=TEMP.y;E.sea=CEROS()}
    return E;
  }
  /* cuentan todos los partidos oficiales (no los amistosos) */
  var reg=window.REGPARTIDO;
  window.REGPARTIDO=function(){
    var L=window.LASTRES;
    if(L&&!L._ent&&L.D&&!L.D.am&&window.CTEAM&&window.TEMP){var m=L.res[0],h=m.h[0]==CTEAM[0];
      if(h||m.a[0]==CTEAM[0]){L._ent=1;var E=datos(),gf=h?m.sh:m.sa,gc=h?m.sa:m.sh;suma(E.sea,gf,gc);suma(E.car,gf,gc);anota(E,gf,gc,h?m.a[0]:m.h[0])}}
    if(reg)reg.apply(this,arguments);
  };
  var gana=window.GANA;
  window.GANA=function(n){if(window.CTEAM&&window.TEMP&&n===CTEAM[0]){var E=datos();E.sea.t++;E.car.t++;club(E).t++}if(gana)return gana.apply(this,arguments)};

  function club(E){var C=E.cl||(E.cl={});return C[CTEAM[0]]||(C[CTEAM[0]]={p:0,v:0,t:0})}
  function temp(){return window.SEASONLBL?SEASONLBL():(2025+TEMP.y)+'/'+String(2026+TEMP.y).slice(2)}
  /* jugadores de mi club esta temporada, sumando todas las competiciones */
  function jugadores(){
    var T={},I=['g','a'],POS={pj:0,min:1,g:2,a:3,team:17,name:18};
    var lee=function(r,k){return Array.isArray(r)?r[POS[k]]:r[k]};
    Object.keys(TEMP.sst||{}).forEach(function(c){var P=TEMP.sst[c].players||{};Object.keys(P).forEach(function(id){var r=P[id];if(lee(r,'team')!==CTEAM[0])return;
      var n=lee(r,'name'),o=T[n]||(T[n]={n:n,g:0,a:0});I.forEach(function(k){o[k]+=+lee(r,k)||0})})});
    return Object.keys(T).map(function(n){return T[n]});
  }
  function mejor(L,k){var m=L.slice().sort(function(a,b){return b[k]-a[k]})[0];return m&&m[k]?m:null}
  function records(E){
    var L=jugadores(),R=E.rec||(E.rec={});
    ['g','a'].forEach(function(k){var m=mejor(L,k);if(m&&(!R[k]||m[k]>R[k].v))R[k]={n:m.n,v:m[k],t:temp()}});
    if(E.sea.gf&&(!R.gf||E.sea.gf>R.gf.v))R.gf={v:E.sea.gf,t:temp()};
    return R;
  }
  function anota(E,gf,gc,riv){
    var c=club(E),d=gf-gc,R;c.p++;if(d>0)c.v++;R=records(E);
    var m={gf:gf,gc:gc,riv:riv,t:temp()};
    if(d>0&&(!R.mv||d>R.mv.gf-R.mv.gc))R.mv=m;
    if(d<0&&(!R.md||d<R.md.gf-R.md.gc))R.md=m;
  }

  var NAVY='#25266e',GRIS='#e6e6eb';
  function abs(x,y,w,h,extra,txt){return '<div style="position:absolute;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;'+(extra||'')+'">'+(txt==null?'':txt)+'</div>'}
  function panel(x,y,w,h,txt,extra){return abs(x,y,w,h,'background:'+GRIS+';color:'+NAVY+';border-radius:3px;overflow:hidden;white-space:nowrap;'+(extra||''),txt)}
  function cab(x,y,w,txt){return abs(x,y,w,56,'background:#4a4a78;color:#fff;font-size:26px;font-weight:700;line-height:56px;white-space:nowrap;box-sizing:border-box;padding-left:24px',txt)}
  function pc(o){return o.p?Math.round(o.v*100/o.p)+'%':'0%'}
  function escudo(n,w){return window.CR?CR([n],w):''}
  function cifras(o,y,h){
    return [['Partidos',o.p,o.v+' V · '+o.e+' E · '+o.d+' D'],['Victorias',pc(o),o.v+' de '+o.p+' partidos'],['Goles',o.gf+' : '+o.gc,'marcados : encajados']].map(function(k,i){
      return panel(520+i*464,y,452,h,'<div style="font-size:28px;line-height:52px">'+k[0]+'</div><div style="font-size:'+(h>220?96:70)+'px;font-weight:700;line-height:'+(h-104)+'px">'+k[1]+'</div><div style="font-size:23px;line-height:40px">'+k[2]+'</div>','text-align:center')}).join('');
  }
  function fila(x,y,w,i,txt,h){return abs(x,y+i*(h||66),w,(h||66)-6,'background:'+(i%2?'#d6d6de':GRIS)+';color:'+NAVY+';font-size:28px;font-weight:700;line-height:'+((h||66)-6)+'px;white-space:nowrap',txt)}
  function en(x,w,t,al){return '<span style="position:absolute;left:'+x+'px;width:'+w+'px;overflow:hidden;text-align:'+(al||'left')+'">'+t+'</span>'}
  function titulos(E){
    var L=[];(TEMP.h||[]).forEach(function(h){Object.keys(h.camp||{}).forEach(function(k){if(h.camp[k]===h.club)L.push([k,h.club,(2025+h.y)+'/'+String(2026+h.y).slice(2)])})});
    return L.reverse();
  }

  var VISTAS={
    carrera:function(E){
      var L=titulos(E),h=cifras(E.car,262,260)+cab(520,542,1380,'Títulos en la carrera: '+E.car.t);
      if(!E.car.t)return h+panel(520,598,1380,296,'El primer título todavía está por llegar','text-align:center;font-size:32px;font-weight:700;line-height:296px');
      if(E.car.t>L.length)L.unshift([(E.car.t-L.length)+' título(s) en esta temporada',CTEAM[0],temp()]);
      return h+abs(520,598,1380,296,'overflow:auto',L.map(function(t,i){return fila(0,0,1380,i,en(24,60,'🏆')+en(96,640,t[0])+en(760,380,t[1])+en(1180,170,t[2],'right'))}).join(''));
    },
    temporada:function(E){
      var s=E.sea,L=jugadores(),sq=(typeof SQUADS!='undefined'&&SQUADS[CTEAM[0]]&&SQUADS[CTEAM[0]].sq)||[],top=sq.slice().sort(function(a,b){return b[8]-a[8]})[0],g=mejor(L,'g'),a=mejor(L,'a');
      var filas=[['Valoración',top?top[3]:'Nadie todavía',top?top[8]:''],['Goles',g?g.n:'Nadie todavía',g?g.g:''],['Asistencias',a?a.n:'Nadie todavía',a?a.a:'']];
      return panel(520,262,1380,130,abs(28,20,90,90,'',escudo(CTEAM[0],90))+abs(140,22,1100,48,'font-size:40px;font-weight:700',CTEAM[0])+abs(140,76,1100,36,'font-size:25px','Temporada '+temp()+', en curso · '+s.t+' título(s)'))
        +cifras(s,404,220)+cab(520,640,1380,'Mejores jugadores')
        +filas.map(function(f,i){return fila(520,696,1380,i,en(24,300,f[0])+en(360,760,f[1])+en(1180,170,f[2],'right'))}).join('');
    },
    clubes:function(E){
      var C={},orden=[];(TEMP.h||[]).concat([{club:CTEAM[0],y:TEMP.y}]).forEach(function(h){if(!C[h.club]){C[h.club]=[];orden.push(h.club)}C[h.club].push(h.y)});
      var cols=function(n,t,j,v,c){return en(110,560,n)+en(700,230,t,'center')+en(950,130,j,'center')+en(1090,140,v,'center')+en(1230,130,c,'center')};
      return cab(520,262,1380,'').replace('padding-left:24px">','padding-left:0">'+cols('Club','Temporadas','Partidos','Victorias','Títulos'))
        +abs(520,318,1380,576,'overflow:auto',orden.reverse().map(function(n,i){var d=(E.cl||{})[n],t=titulos(E).filter(function(x){return x[1]===n}).length;
          return fila(0,0,1380,i,abs(24,12,64,64,'',escudo(n,64))+cols(n,C[n].length,d?d.p:'–',d?pc(d):'–',d&&d.t>t?d.t:t),94)}).join(''));
    },
    records:function(E){
      var R=records(E),marc=function(m){return m?m.gf+' - '+m.gc+' a '+m.riv:null};
      return [['Mayor victoria',marc(R.mv),R.mv],['Mayor derrota',marc(R.md),R.md],['Más goles en una temporada',R.gf&&R.gf.v+' goles',R.gf],['Racha sin perder',E.car.mr?E.car.mr+' partidos':null],
        ['Goleador en una temporada',R.g&&R.g.n+' · '+R.g.v,R.g],['Más asistencias en una temporada',R.a&&R.a.n+' · '+R.a.v,R.a]].map(function(k,i){
        return panel(520+(i%2)*696,262+Math.floor(i/2)*214,684,202,'<div style="font-size:26px;line-height:38px">'+k[0]+'</div><div style="font-size:38px;font-weight:700;line-height:70px">'+(k[1]||'Todavía no')+'</div><div style="font-size:22px">'+(k[2]&&k[2].t||'')+'</div>','box-sizing:border-box;padding:28px 34px')}).join('');
    }
  };

  function abrir(){
    if(!window.TEMP||!window.CTEAM)return;
    var E=datos(),el=document.createElement('div'),cal=document.getElementById('cal'),vista='carrera';el.className='abs';
    el.style.cssText='left:0;top:0;width:2000px;height:924px;z-index:55;color:#fff;background:'+(cal.style.background||'#0a0e52');
    var top=[].slice.call(cal.children).slice(0,6).filter(function(e){return !/ATR|CONTINUAR/.test(e.textContent)}).concat([].slice.call(document.querySelectorAll('#home .chip')).slice(2)).map(function(e){return e.outerHTML}).join('')
      +abs(0,111,2000,64,'text-align:center;font-size:40px;font-weight:700;line-height:64px','Estadísticas de entrenador')
      +'<div class="go" data-x="1" style="position:absolute;left:1668px;top:22px;width:220px;height:67px;line-height:67px;border-radius:6px;background:linear-gradient(90deg,#14307a,#0a1a4a);text-align:center;font-size:32px;font-weight:700">ATRÁS ◂</div>';
    function pinta(){
      var P={};try{P=JSON.parse(localStorage.getItem('cm_perfil'))||{}}catch(e){}
      var st=Object.assign({piel:'melocoton_claro',pelo:'calvo',peloColor:'castano_oscuro',barba:'ninguna',barbaColor:'castano_oscuro',ropa:'traje',ropaColor:'navy',ropaColor2:'rojo'},P);
      var clubes={};(TEMP.h||[]).forEach(function(h){clubes[h.club]=1});clubes[CTEAM[0]]=1;
      var h=top+cab(100,190,400,'Entrenador')
        +panel(100,246,400,648,abs(20,20,72,72,'',escudo(CTEAM[0],72))+abs(60,40,280,443,'',window.MANAGERHTML?MANAGERHTML(st,280):'')
          +abs(0,482,400,46,'text-align:center;font-size:34px;font-weight:700',((P.nombre||'Manager')+' '+(P.apellido||'')).trim())
          +[[TEMP.y,'temporadas'],[Object.keys(clubes).length,'clubes'],[E.car.t,'títulos']].map(function(k,i){return abs(i*133,548,134,80,'text-align:center','<div style="font-size:42px;font-weight:700;line-height:48px">'+k[0]+'</div><div style="font-size:20px">'+k[1]+'</div>')}).join(''));
      [['carrera','Carrera'],['temporada','Temporada'],['clubes','Clubes'],['records','Récords']].forEach(function(t,i){var on=t[0]===vista;
        h+='<div class="go" data-v="'+t[0]+'" style="position:absolute;left:'+(520+i*348)+'px;top:190px;width:336px;height:60px;line-height:60px;border-radius:3px;text-align:center;font-size:30px;font-weight:700;background:'+(on?'#f7c31b':GRIS)+';color:'+NAVY+'">'+t[1]+'</div>'});
      el.innerHTML=h+VISTAS[vista](E);window.MONEYSET&&MONEYSET();
    }
    document.getElementById('home').parentNode.appendChild(el);pinta();
    el.onclick=function(e){if(e.target.closest('[data-x]'))return el.remove();var v=e.target.closest('[data-v]');if(v){vista=v.getAttribute('data-v');pinta()}};
  }
  var card=document.querySelector('.card[data-k="eent"]');if(card){card.classList.add('go');card.onclick=abrir}
})();
;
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
