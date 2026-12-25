/* ---- Championship como liga jugable: PVD[4] (ascensos y descensos con la Premier) ---- */
window.LOGOS_CHAMP={'Southampton':2369,'Middlesbrough':1689,'Stoke City':2429,'Wolves':5651,'West Bromwich Albion':2748,'Cardiff City':636,'Wrexham':9761,'Swansea City':2453,'Queens Park Rangers':2044,'Sheffield United':9182,'Charlton Athletic':751,'Blackburn Rovers':507,'West Ham United':2804,'Birmingham City':502,'Norwich City':1824,'Watford':2743,'Portsmouth':2004,'Millwall FC':1694,'Bolton Wanderers':526,'Derby County':916,'Lincoln City':9756,'Burnley':569,'Preston North End':9184,'Bristol City':548};
window.altaChampionship=function(){
 var SLOTS=['PO','LI','DF','DF','LD','MCD','MCD','MI','MCO','MD','DC'],POS={POR:'PO',DFC:'DF'};
 Object.keys(CHAMPIONSHIP_CLUBES).forEach(function(n){var c=CHAMPIONSHIP_CLUBES[n],filas=CHAMPIONSHIP[n].map(function(f,i){
   var p=f.slice(0,13);p[0]=String(i+1);p[4]=POS[p[4]]||p[4];p[9]=POS[p[9]]||p[9];p[5]='#d3976c';p[6]=p[6].slice();return p});
  var sq=benchSel(sortSquad(filas,SLOTS),PBN,1);sq.forEach(function(p){p[7]=STR(+p[8])});
  SQUADS[n]=Object.assign({},SQUADS.Benfica,{sq:sq});
  BUDGET[n]=c.budget;TITLES[n]=c.tit;STAD[n]=[c.estadio,c.aforo.toLocaleString('es-ES'),''];FUND[n]=c.fundado;
  if(window.DTS)DTS[n]=DTS[n]||{n:c.entrenador,nat:c.nat,cara:{piel:'melocoton_claro',pelo:'crew',peloColor:'castano_oscuro',barba:'ninguna',barbaColor:'castano_oscuro'}}});
};
window.fichaChampionship=function(INFO,LIGAEXT){for(var n in CHAMPIONSHIP_CLUBES){var c=CHAMPIONSHIP_CLUBES[n];INFO[n]=[n,c.col[0],c.col[1],72];LIGAEXT[n]=['Inglaterra - Championship','EN']}};
window.montaChampionship=function(){
 var L=Object.keys(CHAMPIONSHIP_CLUBES).map(function(n){var c=CHAMPIONSHIP_CLUBES[n],v=teamStats(SQUADS[n].sq),m=(v[0]+v[1]+v[2])/3,
   t=[n,c.col.slice(),v[0],v[1],v[2],STR(m),Math.round(30+Math.max(0,m-67)*7)];t.eng=1;t.ch=1;t.ext={liga:'Inglaterra - Championship',nat:'EN'};return t});
 var orden=function(a,b){return b[5]-a[5]||(b[2]+b[3]+b[4])-(a[2]+a[3]+a[4])};
 PVD[4]=L.sort(orden);
 /* divisiones inglesas de la partida: TEMP.eng=[nombres Premier, nombres Championship] */
 var TODOS=PVD[3].concat(PVD[4]),ORIG=[PVD[3],PVD[4]].map(function(l){return l.map(function(t){return t[0]})});
 window.APLICAENG=function(e){if(e&&!e[0].concat(e[1]).every(function(n){return TODOS.some(function(t){return t[0]==n})}))e=0;
  (e||ORIG).forEach(function(N,i){var l=PVD[3+i];l.length=0;TODOS.forEach(function(t){if(N.indexOf(t[0])>=0){if(i)t.ch=1;else delete t.ch;l.push(t)}});l.sort(orden)})};
 var ad=window.APLICADIV;window.APLICADIV=function(div){ad.apply(this,arguments);APLICAENG(arguments.length&&window.TEMP?TEMP.eng:null)};
 /* cierre de temporada: 3 descensos de la Premier, 2 ascensos directos y 1 por play-off (3.º-6.º) */
 window.CIERRAENG=function(){COPAS.resolver(99);var t=TABLAS();
  function gana(a,b){var x=FIND(a),y=FIND(b),p=1/(1+Math.pow(10,-((x[2]+x[3]+x[4])-(y[2]+y[3]+y[4]))/30));return Math.random()<p?a:b}
  var baja=t[2].slice(-3),r=t[3],po=gana(gana(r[2],r[5]),gana(r[3],r[4])),sube=r.slice(0,2).concat(po);
  /* título del Championship para el museo */
 var c=r[0],h=TEMP.hon||(TEMP.hon={}),z=h[c]||(h[c]={});window.GANA&&GANA(c,'eng2');z.eng2=(z.eng2||0)+1;
 COPAS.cerrarTemporada();
  var cambia=function(L,sale,entra){return L.map(function(x){return x[0]}).filter(function(n){return sale.indexOf(n)<0}).concat(entra)};
  TEMP.eng=[cambia(PVD[3],baja,sube),cambia(PVD[4],sube,baja)]};
 for(var n in LOGOS_CHAMP)CRU[n]=LOGOS_CHAMP[n];
};
