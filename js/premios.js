/* ===== Premios individuales: Balón de Oro, Bota de Oro, Golden Boy, Yashin, Mejor Entrenador y Puskás =====
   Se deciden al cerrar la temporada y se guardan en TEMP.ind. */
(function(){
var TROF=[['bal','Balón de Oro'],['bota','Bota de Oro'],['boy','Golden Boy'],['yas','Trofeo Yashin'],['dt','Mejor Entrenador'],['puskas','Premio Puskás']];
var COMPS=[['li1','Liga Portugal'],['li2','Liga Portugal 2'],['li3','Premier League'],['ucl','Champions'],['uel','Europa League'],['uecl','Conference']];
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
