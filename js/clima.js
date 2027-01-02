/* Clima de cada partido: sale de la zona climática del local (o de la sede neutral) y del mes.
   Es determinista (mismo partido, mismo clima), así que no hay que guardarlo. */
(function(){
 var ZONAS={
  Mediterranea:'Portugal,España,Italia,Grecia,Turquía,Chipre,Israel,Malta,Gibraltar,Andorra,San Marino,Albania,Macedonia,Macedonia del Norte,Montenegro,Croacia',
  Atlantica:'Inglaterra,Francia,Bélgica,Países Bajos,Holanda,Alemania,Irlanda,Escocia,Gales,Irlanda del Norte,Luxemburgo,Suiza',
  Continental:'Austria,Hungría,Rep. Checa,República Checa,Chequia,Polonia,Eslovaquia,Eslovenia,Rumanía,Rumania,Bulgaria,Serbia,Bosnia,Bosnia y Herzegovina,Kosovo,Ucrania,Moldavia,Georgia,Armenia,Azerbaiyán,Liechtenstein',
  Nordica:'Noruega,Suecia,Dinamarca,Finlandia,Islandia,Estonia,Letonia,Lituania,Bielorrusia,Kazajistán,Islas Feroe'};
 // por zona, de agosto a mayo: [% soleado, % nublado, % lluvia, % nieve] y temperatura media
 var P={
  Mediterranea:[[75,18,7,0],[68,20,12,0],[35,35,30,0],[25,40,35,0],[28,42,28,2],[28,42,28,2],[32,42,24,2],[45,33,22,0],[50,30,20,0],[65,25,10,0]],
  Atlantica:[[55,30,15,0],[50,32,18,0],[22,42,36,0],[18,45,37,0],[18,44,33,5],[18,44,33,5],[22,43,30,5],[35,37,28,0],[42,35,23,0],[50,32,18,0]],
  Continental:[[65,22,13,0],[55,28,17,0],[28,42,30,0],[20,40,30,10],[15,25,22,38],[15,22,20,43],[18,25,22,35],[32,34,24,10],[45,32,23,0],[55,28,17,0]],
  Nordica:[[50,30,20,0],[45,32,23,0],[22,43,35,0],[17,38,30,15],[12,23,20,45],[12,23,20,45],[15,25,20,40],[28,32,25,15],[40,35,25,0],[48,32,20,0]]};
 var T={Mediterranea:[29,26,22,17,14,13,14,17,19,23],Atlantica:[22,19,15,10,8,6,8,11,14,18],Continental:[25,20,14,7,3,1,3,9,15,20],Nordica:[19,15,9,4,0,-2,-2,2,8,14]};
 window.CLIMAZONA=function(pais){for(var z in ZONAS)if(ZONAS[z].split(',').indexOf(pais)>=0)return z;return null};
 /* sedes neutrales: la primera de cada lista es la de 2026/27 (TEMP.y=1) y el ciclo se repite al acabarse */
 function lista(t){return t.split(';').map(function(x){var p=x.split(',');return {n:p[0],p:p[1]}})}
 var SEDES=[
  [/^Champions League - Final$/,lista('Estadio Metropolitano,España;Allianz Arena,Alemania;Wembley,Inglaterra;San Siro,Italia;Stade de France,Francia;Estádio da Luz,Portugal')],
  [/^Europa League - Final$/,lista('Waldstadion,Alemania;Arena Națională,Rumanía;San Mamés,España;Aviva Stadium,Irlanda;Hampden Park,Escocia;Puskás Aréna,Hungría')],
  [/^Conference League - Final$/,lista('Beşiktaş Stadium,Turquía;Juventus Stadium,Italia;Puskás Aréna,Hungría;Fortuna Arena,Rep. Checa;Stadion Wrocław,Polonia;Agia Sophia Stadium,Grecia')],
  [/^Supercopa de Europa/,lista('Red Bull Arena,Austria;Windsor Park,Irlanda del Norte;Stadio Friuli,Italia')],
  [/^Taça de Portugal - Final$/,lista('Estádio Nacional do Jamor,Portugal')],
  [/^Taça da Liga - (Semifinales|Final)$/,lista('Estádio Dr. Magalhães Pessoa,Portugal')],
  [/^Supertaça/,lista('Estádio Cidade de Coimbra,Portugal;Estádio Municipal de Aveiro,Portugal;Estádio Algarve,Portugal')]];
 /* estadio neutral de esa competición en la temporada y (por defecto, la actual), o null */
 window.SEDE=function(comp,y){y=y||(window.TEMP&&TEMP.y)||1;
  for(var i=0;i<SEDES.length;i++)if(SEDES[i][0].test(comp||''))return SEDES[i][1][(y-1)%SEDES[i][1].length];
  return null};
 /* las finales en sede neutral no usan el país del local */
 window.CLIMA=function(local,visitante,semana,comp){
  var f=window.FIND&&FIND(local),pais=f&&f.ext?f.ext.liga.split(' - ')[0]:'Portugal';
  var sede=SEDE(comp);if(sede)pais=sede.p;
  var z=CLIMAZONA(pais)||'Atlantica',w=semana??window.CWEEK??1,i,m=Math.max(0,Math.min(9,Math.floor((w-1)*10/37)));
  var s=2166136261,k=[(window.TEMP&&TEMP.y)||0,w,local,visitante].join('|');
  for(i=0;i<k.length;i++)s=Math.imul(s^k.charCodeAt(i),16777619)>>>0;
  function azar(){s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}
  azar();azar();
  var r=azar()*100,d=P[z][m],tipo=r<d[0]?'sol':r<d[0]+d[1]?'nub':r<d[0]+d[1]+d[2]?'llu':'nie',t=Math.round(T[z][m]+(azar()-.5)*8);
  /* franja horaria, fija por partido. Europa, supercopas y finales o semifinales de copa: de noche.
     El resto: 25% día, 45% tarde, 30% noche; en agosto y mayo en el Mediterráneo casi no se juega de día */
  var x=azar(),calor=z=='Mediterranea'&&(m==0||m==9),c=comp||'',
   noche=/^(Champions|Europa|Conference|Supercopa de Europa|Supertaça)/.test(c)||/^Taça.* - (Semifinal|Final$)/.test(c),
   h=noche?'noc':x<(calor?.1:.25)?'dia':x<(calor?.65:.7)?'tar':'noc';
  t+=h=='noc'?-3:h=='dia'?2:0;
  if(tipo=='nie')t=Math.min(t,1);else if(tipo=='llu')t=Math.max(t,2);
  return {t:tipo,g:t,s:sede,h:h,v:tipo=='sol'&&h=='noc'?'des':tipo}};
 window.CLIMAHORA={dia:'Día',tar:'Tarde',noc:'Noche'};
 window.CLIMANOMBRE={des:'Despejado',sol:'Soleado',nub:'Nublado',llu:'Lluvia',nie:'Nieve'};
 window.CLIMAICO=function(tipo,px){
  var nube=function(c){return '<path d="M8 25a6 6 0 0 1 1-12 8 8 0 0 1 15-1 6.5 6.5 0 0 1 0 13z" fill="'+c+'" stroke="#1c1c40" stroke-width="1.6" stroke-linejoin="round"/>'},o='';
  if(tipo=='des')o='<path d="M20 4a12 12 0 1 0 8 20A10 10 0 0 1 20 4z" fill="#ffe27a" stroke="#1c1c40" stroke-width="1.6" stroke-linejoin="round"/>';
  else if(tipo=='sol'){o='<circle cx="16" cy="16" r="7" fill="#ffc400" stroke="#1c1c40" stroke-width="1.6"/>';
   for(var i=0;i<8;i++){var a=i*Math.PI/4;o+='<path d="M'+(16+10*Math.cos(a))+' '+(16+10*Math.sin(a))+'L'+(16+14*Math.cos(a))+' '+(16+14*Math.sin(a))+'" stroke="#f29a00" stroke-width="2.6" stroke-linecap="round"/>'}}
  else if(tipo=='nub')o=nube('#e8ebf2');
  else{o='<g transform="translate(0 -4)">'+nube(tipo=='llu'?'#9aa3b8':'#e8ebf2')+'</g>';
   [9,16,23].forEach(function(x,i){o+=tipo=='llu'?'<path d="M'+x+' 24l-2 6" stroke="#1d7fe0" stroke-width="2.6" stroke-linecap="round"/>':'<circle cx="'+x+'" cy="'+(i==1?28:26)+'" r="2.4" fill="#fff" stroke="#3a8fd8" stroke-width="1.2"/>'})}
  return '<svg width="'+px+'" height="'+px+'" viewBox="0 0 32 32" style="vertical-align:middle">'+o+'</svg>'};
})();
