// Ligas y calendario (las plantillas están en js/plantillas/)
// [color1, color2, estadio, capacidad, presupuesto M€, palmares, entrenador, nacionalidad, 1a|2a|portero, descripcion]
// da de alta los 11 clubes en las tablas del juego
window.altaPremier=function(){
 var SLOTS=['PO','LI','DF','DF','LD','MCD','MCD','MI','MCO','MD','DC'],POS={POR:'PO',DFC:'DF'};
 Object.keys(PREMIER_CLUBES).forEach(function(n){var c=PREMIER_CLUBES[n],filas=PREMIER[n].map(function(f,i){
   var p=f.slice(0,13);p[0]=String(i+1);p[4]=POS[p[4]]||p[4];p[9]=POS[p[9]]||p[9];p[5]='#d3976c';p[6]=p[6].slice();return p});
  var sq=benchSel(sortSquad(filas,SLOTS),PBN,1);sq.forEach(function(p){p[7]=STR(+p[8])});
  SQUADS[n]=Object.assign({},SQUADS.Benfica,{sq:sq});
  BUDGET[n]=c[4];
  TITLES[n]=c[5];if(c[9])STAD[n]=[c[2],c[3],c[9]];
  if(window.DTS)DTS[n]=DTS[n]||{n:c[6],nat:c[7],cara:{piel:'melocoton_claro',pelo:'crew',peloColor:'castano_oscuro',barba:'ninguna',barbaColor:'castano_oscuro'}}});
};
// ficha de club y equipaciones: estas tablas viven dentro de index.html
window.fichaPremier=function(INFO,LIGAEXT){for(var n in PREMIER_CLUBES){var c=PREMIER_CLUBES[n];INFO[n]=[n,c[0],c[1],76];LIGAEXT[n]=['Inglaterra - Premier League','EN']}};
window.kitsPremier=function(FAB){for(var n in PREMIER_CLUBES)FAB[n]=PREMIER_CLUBES[n][8]};

/* división de mi equipo: 1 y 2 Portugal, 3 Inglaterra (se usa desde el arranque) */
window.DIVN=function(){var c=window.CTEAM,P=window.PVD||{};return c&&c.eng&&c.lo&&P[5]?5:c&&c.eng&&c.ch&&P[4]?4:c&&c.eng&&P[3]?3:c&&c.seg&&P[2]?2:1};
window.LIGAKEY=function(){return 'li'+DIVN()};
window.LIGASLUG=function(){return ['liga-portugal','liga-portugal2','premier','championship','league_one'][DIVN()-1]};
window.SEMLBL=function(w){return w<1?'Pretemporada':'Semana '+w};
window.FINSEM=function(){return DIVN()>=4?51:DIVN()==3?45:37};
/* semanas europeas según las fechas UEFA 2026/27; en Portugal la temporada acaba en la 37 y las eliminatorias se comprimen */
window.EUSEMANAS=function(k){var pt=DIVN()<=2;return {lg:{cl:[7,12,13,15,18,20,26,27],eu:[8,12,13,15,18,20,26,27],cf:[12,13,15,18,20,21]}[k],
 po:pt?[29,30]:[30,31],r16:pt?[31,32]:[33,34],qf:pt?[33,34]:[37,38],sf:pt?[35,36]:[40,41],f:[pt?37:k=='eu'?44:45]}};

/* ---- la Premier como liga jugable: PVD[3] (solo liga, sin descensos) ---- */
window.montaPremier=function(){
  var VIEJOS={'Arsenal FC':['#ef0107','#ffffff'],'Aston Villa':['#670e36','#95bfe5'],'AFC Bournemouth':['#da291c','#111111'],'Chelsea FC':['#034694','#ffffff'],'Crystal Palace':['#1b458f','#c4122e'],'Liverpool FC':['#c8102e','#ffffff'],'Manchester City':['#6cabdd','#1c2c5b'],'Manchester United':['#da291c','#111111'],'Sunderland':['#eb172b','#ffffff']};
  var L=Object.keys(VIEJOS).concat(Object.keys(PREMIER_CLUBES)).map(function(n){
    var c=VIEJOS[n]||PREMIER_CLUBES[n],v=teamStats(SQUADS[n].sq),t=[n,[c[0],c[1]],v[0],v[1],v[2],STR((v[0]+v[1]+v[2])/3),Math.round(40+Math.max(0,(v[0]+v[1]+v[2])/3-70)*8)];
    t.eng=1;t.ext={liga:'Inglaterra - Premier League',nat:'EN'};return t});
  L.sort(function(a,b){return b[5]-a[5]||(b[2]+b[3]+b[4])-(a[2]+a[3]+a[4])});
  PVD[3]=L;
  Object.assign(CRU,{'Brentford':9179,'Coventry City':9189,'Everton FC':1017,'Fulham FC':1183,'Hull City':1341,'Ipswich Town':1387,'Leeds United':1533,'Newcastle United':1796,'Nottingham Forest':1825,'Tottenham Hotspur':2523}); /* escudos */
  window.LGSEL&&LGSEL.add('EN','Inglaterra',L.map(function(t){return t[5]}));
};
;
;
;
/* ---- Championship como liga jugable: PVD[4] y League One: PVD[5] (ascensos y descensos) ---- */
window.LOGOS_CHAMP={'Southampton':2369,'Middlesbrough':1689,'Stoke City':2429,'Wolves':5651,'West Bromwich Albion':2748,'Cardiff City':636,'Wrexham':9761,'Swansea City':2453,'Queens Park Rangers':2044,'Sheffield United':9182,'Charlton Athletic':751,'Blackburn Rovers':507,'West Ham United':2804,'Birmingham City':502,'Norwich City':1824,'Watford':2743,'Portsmouth':2004,'Millwall FC':1694,'Bolton Wanderers':526,'Derby County':916,'Lincoln City':9756,'Burnley':569,'Preston North End':9184,'Bristol City':548};
/* segunda y tercera división inglesas: [clubes, plantillas, liga] */
function INGLESAS(){return [[CHAMPIONSHIP_CLUBES,CHAMPIONSHIP,'Championship'],[LEAGUEONE_CLUBES,LEAGUEONE,'League One']]}
window.altaChampionship=function(){
 var SLOTS=['PO','LI','DF','DF','LD','MCD','MCD','MI','MCO','MD','DC'],POS={POR:'PO',DFC:'DF'};
 INGLESAS().forEach(function(G){var C=G[0];Object.keys(C).forEach(function(n){var c=C[n],filas=G[1][n].map(function(f,i){
   var p=f.slice(0,13);p[0]=String(i+1);p[4]=POS[p[4]]||p[4];p[9]=POS[p[9]]||p[9];p[5]='#d3976c';p[6]=p[6].slice();return p});
  var sq=benchSel(sortSquad(filas,SLOTS),PBN,1);sq.forEach(function(p){p[7]=STR(+p[8])});
  SQUADS[n]=Object.assign({},SQUADS.Benfica,{sq:sq});
  BUDGET[n]=c.budget;TITLES[n]=c.tit;STAD[n]=[c.estadio,c.aforo.toLocaleString('es-ES'),''];FUND[n]=c.fundado;
  if(window.DTS)DTS[n]=DTS[n]||{n:c.entrenador,nat:c.nat,cara:{piel:'melocoton_claro',pelo:'crew',peloColor:'castano_oscuro',barba:'ninguna',barbaColor:'castano_oscuro'}}})});
};
window.fichaChampionship=function(INFO,LIGAEXT){INGLESAS().forEach(function(G){for(var n in G[0]){var c=G[0][n];INFO[n]=[n,c.col[0],c.col[1],72];LIGAEXT[n]=['Inglaterra - '+G[2],'EN']}})};
window.montaChampionship=function(){
 var orden=function(a,b){return b[5]-a[5]||(b[2]+b[3]+b[4])-(a[2]+a[3]+a[4])};
 INGLESAS().forEach(function(G,g){PVD[4+g]=Object.keys(G[0]).map(function(n){var c=G[0][n],v=teamStats(SQUADS[n].sq),m=(v[0]+v[1]+v[2])/3,
   t=[n,c.col.slice(),v[0],v[1],v[2],STR(m),Math.round(30+Math.max(0,m-67)*7)];t.eng=1;t[g?'lo':'ch']=1;t.ext={liga:'Inglaterra - '+G[2],nat:'EN'};return t}).sort(orden)});
 /* divisiones inglesas de la partida: TEMP.eng=[Premier, Championship, League One] (nombres) */
 var TODOS=PVD[3].concat(PVD[4],PVD[5]),ORIG=[PVD[3],PVD[4],PVD[5]].map(function(l){return l.map(function(t){return t[0]})});
 window.APLICAENG=function(e){if(e&&!e.every(function(l){return l.every(function(n){return TODOS.some(function(t){return t[0]==n})})}))e=0;
  ORIG.forEach(function(O,i){var N=(e&&e[i])||O,l=PVD[3+i];l.length=0;TODOS.forEach(function(t){if(N.indexOf(t[0])<0)return;delete t.ch;delete t.lo;if(i)t[i>1?'lo':'ch']=1;l.push(t)});l.sort(orden)})};
 var ad=window.APLICADIV;window.APLICADIV=function(div){ad.apply(this,arguments);APLICAENG(arguments.length&&window.TEMP?TEMP.eng:null)};
 /* cierre de temporada: 3 descensos de la Premier y del Championship; suben 2 directos y 1 por play-off (3.º-6.º) */
 window.CIERRAENG=function(){COPAS.resolver(99);var t=TABLAS();
  function gana(a,b){var x=FIND(a),y=FIND(b),p=1/(1+Math.pow(10,-((x[2]+x[3]+x[4])-(y[2]+y[3]+y[4]))/30));return Math.random()<p?a:b}
  function suben(r){return r.slice(0,2).concat(gana(gana(r[2],r[5]),gana(r[3],r[4])))}
  var baja=t[2].slice(-3),sube=suben(t[3]),baja2=t[3].slice(-3),sube2=suben(t[4]);
  /* títulos para el museo */
  [[t[3][0],'eng2'],[t[4][0],'eng3']].forEach(function(q){var c=q[0],h=TEMP.hon||(TEMP.hon={}),z=h[c]||(h[c]={});window.GANA&&GANA(c,q[1]);z[q[1]]=(z[q[1]]||0)+1});
  COPAS.cerrarTemporada();
  var cambia=function(L,sale,entra){return L.map(function(x){return x[0]}).filter(function(n){return sale.indexOf(n)<0}).concat(entra)};
  TEMP.eng=[cambia(PVD[3],baja,sube),cambia(PVD[4],sube.concat(baja2),baja.concat(sube2)),cambia(PVD[5],sube2,baja2)]};
 for(var n in LOGOS_CHAMP)CRU[n]=LOGOS_CHAMP[n];
};
window.kitsLeagueOne=function(FAB){Object.assign(FAB,{'AFC Wimbledon':'lisa Az Am Az Am Az Az|lisa Am Az Am Az Am Am|lisa V N V N V V',
'Barnsley':'lisa R B R B B R|lisa B R B R B B|lisa V N V N V V',
'Blackpool':'lisa Na B Na B B Na|lisa B Na B Na B B|lisa V N V N V V',
'Bradford City':'rayas Gr Am Gr Gr N Gr|lisa B Gr B Gr B B|lisa V N V N V V',
'Bromley':'lisa B N B N B B|lisa N B N B N N|lisa Am N Am N Am Am',
'Burton Albion':'lisa Am N Am N N Am|lisa N Am N Am N N|lisa Az N Az N Az Az',
'Cambridge United':'lisa Am N Am N N Am|lisa B Am B Am B B|lisa V N V N V V',
'Doncaster Rovers':'aros R B R B R R|lisa Mn B Mn B Mn Mn|lisa V N V N V V',
'Huddersfield Town':'rayas Az B Az B B B|lisa N B N B N N|lisa V N V N V V',
'Leicester City':'lisa Az B Az B Az Az|lisa N B N B N N|lisa V N V N V V',
'Leyton Orient':'lisa R B R B R R|lisa B R B R B B|lisa V N V N V V',
'Luton Town':'lisa Na Mn Na B Mn Na|lisa B Na B Na B B|lisa V N V N V V',
'Mansfield Town':'lisa Am Az Am Az Az Am|lisa Az Am Az Am Az Az|lisa V N V N V V',
'MK Dons':'lisa B N B D B B|lisa N D N D N N|lisa V N V N V V',
'Notts County':'rayas B N N N N N|lisa Az B Az B Az Az|lisa V N V N V V',
'Oxford United':'lisa Am Mn Am Mn Mn Am|lisa Mn Am Mn Am Mn Mn|lisa V N V N V V',
'Peterborough United':'lisa Az B Az B B Az|lisa B Az B Az B B|lisa V N V N V V',
'Plymouth Argyle':'lisa Vo B Vo N B Vo|lisa B Vo B Vo B B|lisa Am N Am N Am Am',
'Reading':'aros Az B Az B Az Az|lisa R B R B R R|lisa V N V N V V',
'Sheffield Wednesday':'rayas Az B Az B N Az|lisa N Am N Am N N|lisa V N V N V V',
'Stevenage':'rayas R B R B R R|lisa Mn B Mn B Mn Mn|lisa V N V N V V',
'Stockport County':'lisa Az B Az B Az Az|lisa B Az B Az B B|lisa V N V N V V',
'Wigan Athletic':'rayas Az B Az B Az Az|lisa N B N B N N|lisa V N V N V V',
'Wycombe Wanderers':'mitades Mn Ce Mn Ce Mn Mn|lisa B Mn B Mn B B|lisa V N V N V V'})};
