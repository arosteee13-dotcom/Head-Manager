/* Lesiones: tipos, duración, recaídas y retirada anticipada */
 /* tipos de lesión: [nombre, semanas mín, máx, muscular]; leve 60%, media 30%, grave 10% */
 var LES=[[['Sobrecarga muscular',1,1,1],['Golpe en el gemelo',1,1],['Contusión en la rodilla',1,1],['Molestias en el aductor',1,1,1]],
  [['Esguince de tobillo',2,3],['Rotura fibrilar',2,3,1],['Microrrotura en el isquiotibial',2,3,1],['Lesión en el cuádriceps',2,3,1]],
  [['Rotura del ligamento cruzado',30,40],['Fractura de peroné',10,14],['Rotura de menisco',8,12],['Fractura de metatarso',6,10]]];
 /* recaída: solo sale otra lesión muscular */
 window.SORTEALES=function(recaida){var x=Math.random(),L=LES[x<.6?0:x<.9?1:2];if(recaida)L=LES[x<.6?0:1].filter(function(t){return t[3]});
  var t=L[Math.floor(Math.random()*L.length)];return [t[0],t[1]+Math.floor(Math.random()*(t[2]-t[1]+1))]};
 /* ligamentos con 33 años o más: 10% de dejarlo al final de temporada (25% si es la segunda) */
 window.ANUNCIARET=function(p){var L=TEMP.lig||(TEMP.lig={}),n=p[3];L[n]=(L[n]||0)+1;
  if(playerAge(p)<33||Math.random()>=(L[n]>1?.25:.1))return;(TEMP.lesret||(TEMP.lesret=[])).push(CTEAM[0]+'|'+n);PMSG.push({k:'adios',n:n})};
 window.INJTICK=function(){var R=window.TEMP&&TEMP.rec||{};Object.keys(R).forEach(function(n){if(--R[n]<=0)delete R[n]});
  Object.keys(INJ).forEach(function(n){var o=INJ[n];if(o.k=='v')return;if(o.f){delete o.f;return}o.w--;if(o.w<=0){if(o.k=='l'&&LES.some(function(g){return g.some(function(t){return t[3]&&t[0]==o.t})}))(TEMP.rec||(TEMP.rec={}))[n]=4;delete INJ[n];PMSG.push({k:o.k=='s'?'fsan':'rec',n:n})}})};
;
/* Centro médico: pantalla de lesionados, enfermería, jugadores en riesgo y fisio */
 /* Centro médico: cifras, enfermería en fichas, en riesgo y fisio */
 var TLES=[['Sobrecarga muscular','Golpe en el gemelo','Contusión en la rodilla','Molestias en el aductor'],['Esguince de tobillo','Rotura fibrilar','Microrrotura en el isquiotibial','Lesión en el cuádriceps'],['Rotura del ligamento cruzado','Fractura de peroné','Rotura de menisco','Fractura de metatarso']];
 window.TIPOLES=function(w,n){var L=TLES[w<2?0:w<4?1:2],h=0;if(n==null)return L[Math.floor(Math.random()*L.length)];for(var i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))>>>0;return L[h%L.length]};
 var md=window.pantalla('medico','home','Centro médico'),mc=document.createElement('div');md.appendChild(mc);
 function plant(){var t=window.CTEAM&&window.SQUADS&&SQUADS[CTEAM[0]];return t?t.sq:[]}
 function lesion(p){var o=(window.INJ||{})[p[3]];return o&&o.k=='l'?o:null}
 function cara(p,d){var f=window.FACEOF&&FACEOF(p);return '<div style="flex:none;width:'+d+'px;height:'+d+'px;border-radius:50%;background:#fff;overflow:hidden;display:flex;align-items:flex-end;justify-content:center">'+(f&&window.AVATARHTML?AVATARHTML(f,d-6):'')+'</div>'}
 var NAVY='#25266e',CLARO='background:#e6e6eb;color:#25266e;border-radius:2px';
 function caja(x,y,w,h,st,c){return '<div style="position:absolute;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;box-sizing:border-box;'+st+'">'+c+'</div>'}
 function titulo(x,y,t){return caja(x,y,800,36,'font-size:30px;line-height:36px;font-weight:700;color:#ffd54a',t)}
 function camilla(p){var o=lesion(p);if(!o.t)o.t=TIPOLES(o.w,p[3]);if(!o.d||o.d<o.w)o.d=o.w;
  return '<div style="flex:none;width:431px;'+CLARO+';display:flex;flex-direction:column;align-items:center;overflow:hidden">'
   +'<div style="align-self:stretch;height:56px;line-height:56px;background:'+NAVY+';color:#fff;text-align:center;font-size:27px;font-weight:700;white-space:nowrap">'+p[4]+' · '+APE(p[3])+'</div>'
   +'<div style="position:relative;margin-top:14px">'+cara(p,136)+'<svg style="position:absolute;right:-16px;bottom:-4px" width="54" height="54" viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="#d22"/><path d="M18 10h8v8h8v8h-8v8h-8v-8h-8v-8h8z" fill="#fff"/></svg></div>'
   +'<div style="font-size:60px;line-height:64px;font-weight:700;margin-top:6px">'+o.w+'</div><div style="font-size:24px">'+(o.w==1?'semana':'semanas')+' de baja</div>'
   +'<div style="font-size:23px;font-weight:700;color:#c8102e;margin-top:6px;white-space:nowrap">'+o.t+'</div>'
   +'<div style="align-self:stretch;height:14px;margin:10px 24px 0;background:#25266e33"><i style="display:block;height:100%;width:'+Math.max(4,Math.round((o.d-o.w)/o.d*100))+'%;background:#3dbb6a"></i></div></div>'}
 function pintaMed(){var S=plant(),q=window.CT?CT.q('fis'):0,
  L=S.filter(lesion).sort(function(a,b){return lesion(b).w-lesion(a).w}),R=S.filter(function(p){return !(window.INJ||{})[p[3]]&&ENERG(p[3])<75}).sort(function(a,b){return ENERG(a[3])-ENERG(b[3])}),D=S.filter(function(p){return !(window.INJ||{})[p[3]]}).length;
  var cifra=function(x,n,col,t){return caja(x,190,614,100,CLARO+';display:flex;align-items:center;gap:24px;padding:0 28px','<b style="font-size:58px;color:'+col+'">'+n+'</b><span style="font-size:30px">'+t+'</span>')},
   efecto=function(a,b){return '<div style="'+CLARO+';display:flex;justify-content:space-between;align-items:center;height:64px;margin-top:10px;padding:0 22px;font-size:27px;white-space:nowrap"><span>'+a+'</span><b>'+b+'</b></div>'},
   libres='';for(var k=L.length;k<3;k++)libres+='<div style="flex:none;width:431px;box-sizing:border-box;border:2px dashed #fff6;border-radius:2px;display:flex;align-items:center;justify-content:center;font-size:28px;color:#fff9">Camilla libre</div>';
  mc.innerHTML=cifra(60,L.length,'#d22','Lesionados')+cifra(693,R.length,'#d99a00','En riesgo')+cifra(1326,D,'#1b7a3a','Disponibles')
   +titulo(60,312,'ENFERMERÍA')+caja(60,356,1332,366,'display:flex;gap:19px;overflow-x:auto;overflow-y:hidden',L.map(camilla).join('')+libres).replace('<div ','<div data-sc ')
   +titulo(60,742,'EN RIESGO')+caja(60,786,1332,140,'overflow-y:auto',R.map(function(p){var e=ENERG(p[3]);return '<div style="'+CLARO+';height:66px;margin-bottom:8px;display:flex;align-items:center;gap:20px;padding:0 24px;font-size:28px"><b style="width:80px">'+p[4]+'</b><span style="width:260px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+APE(p[3])+'</span><span style="flex:1;height:14px;background:#25266e33"><i style="display:block;height:100%;width:'+e+'%;background:'+(e>=50?'#d99a00':'#d33')+'"></i></span><b style="width:80px;text-align:right">'+e+'%</b></div>'}).join('')||'<div style="'+CLARO+';height:66px;line-height:66px;padding:0 24px;font-size:28px">Toda la plantilla está fresca</div>')
   +caja(1414,312,526,614,'padding:16px 24px;background:#4a4a88;border-radius:2px;display:flex;flex-direction:column','<div style="text-align:center;font-size:30px;font-weight:700;color:#ffd54a;margin-bottom:10px">FISIOTERAPEUTA</div>'+(window.CT?CT.ficha('fis'):'')+efecto('Riesgo de lesión',q?'−'+Math.round(q*9)+'%':'—')+efecto('Bajas largas',q>=5?'−1 o −2 sem.':q>=3?'−1 sem.':'—')+'<div class="go" data-ct="1" style="margin-top:auto;height:60px;line-height:60px;border-radius:5px;background:#14307a;font-size:27px;font-weight:700;text-align:center">CUERPO TÉCNICO ▸</div>');
  mc.querySelectorAll('div[style*="border-radius:50%"]>*').forEach(function(e){e.style.transform='translateY(-9%)'});
  var sc=mc.querySelector('[data-sc]');sc.onwheel=function(e){sc.scrollLeft+=e.deltaY||e.deltaX;e.preventDefault()}}
 mc.onclick=function(e){if(e.target.closest('[data-ct]')&&window.CT)CT.abrir()};
 window.MEDCARD=function(){var c=document.querySelector('#medCard [data-n]');if(!c)return;var n=plant().filter(lesion).length;c.textContent=n?n+(n==1?' lesionado':' lesionados'):'Sin lesionados'};
 ENTER.medico=pintaMed;
;
/* ===== Cuerpo técnico ===== */
/* Cuerpo técnico: 4 puestos, sin sueldos; se ficha con un pago único del presupuesto del club */
(function(){
  var ROLES={ent:['2º entrenador','Los jóvenes progresan antes y te sugiere el once'],
    ana:['Analista','Destapa GRL y atributos de los mejores del próximo rival'],
    oje:['Ojeador','Potencial y atributos más exactos'],
    fis:['Fisio','Menos lesiones y bajas más cortas']};
  /* cada técnico: estrellas de sus tres atributos (con medias) y su precio fijo */
  var DATOS={
    'Rafael Redondo':[1.5,1,.5,150000],'Danny Wickson':[1,3,1.5,400000],'Mateo Ramos':[3.5,2,2.5,900000],'Luca Ferretti':[3,4.5,3.5,2000000],'Marek Nowak':[5,4,4.5,3500000],
    'Sam Kuzmin':[1,2,.5,100000],'Saúl Silva':[2.5,1,2,250000],'Florian Lorenz':[2.5,4,2,600000],'Nuno Vilar':[4,3,4,1200000],'Sergio Cañizares':[4.5,5,4,2500000],
    'Alberto Costa':[2,.5,1,120000],'Ben Reece':[1.5,3,1,300000],'Antonio Rueda':[3,2.5,4,800000],'Youssef Amrani':[4.5,3,2.5,1600000],'Tomás Ibarra':[4,5,4.5,3000000],
    'Pau Ferrán':[.5,2,1,100000],'João Pais':[2.5,1.5,2,280000],'Iker Solana':[2,3.5,3,650000],'Hugo Bastos':[4,3,3.5,1400000],'Amara Diallo':[5,4.5,4,2800000]};
  /* los efectos del juego usan la media, redondeada de 1 a 5 */
  function media(n){var d=DATOS[n];return d?Math.round((d[0]+d[1]+d[2])/3):0}
  var POOL={ent:['Rafael Redondo','Danny Wickson','Mateo Ramos','Luca Ferretti','Marek Nowak'],
    ana:['Sam Kuzmin','Saúl Silva','Florian Lorenz','Nuno Vilar','Sergio Cañizares'],
    oje:['Alberto Costa','Ben Reece','Antonio Rueda','Youssef Amrani','Tomás Ibarra'],
    fis:['Pau Ferrán','João Pais','Iker Solana','Hugo Bastos','Amara Diallo']};
  var S={},ver=null;
  var CT=window.CT={
    load:function(d){S=d?JSON.parse(JSON.stringify(d)):{};for(var r in S)S[r].q=media(S[r].n)||S[r].q;tarjeta()},
    data:function(){return S},
    q:function(r){return S[r]?S[r].q:0},
    ficha:function(r){var p=S[r];return p?circulo(p.n)+nombre(r,p.n)+'<div style="font-size:44px;line-height:52px;text-align:center">'+est(p.q)+'</div>':'<div style="padding:90px 20px 110px;text-align:center;font-size:30px">Sin contratar</div>'},
    /* el ojeador tarda menos y trae mas jugadores cuantas mas estrellas tiene */
    encarga:function(f){var o=S.oje;if(!o)return;o.busy={f:f,sem:Math.max(1,6-o.q)};cambia()},
    semana:function(){var o=S.oje;if(!o||!o.busy||--o.busy.sem>0||!window.OJEA)return;o.last=OJEA(o.busy.f,o.q+2);o.busy=null},
    tag:function(r){return S[r]?S[r].n+' '+est(S[r].q):'Sin contratar'}
  };
  function est(q){var h='';for(var i=0;i<5;i++){var v=q-i;h+=v>=1?'★':v>0?'<span style="background:linear-gradient(90deg,#f7b500 50%,#e4e4ee 50%);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none">★</span>':'<span style="color:#e4e4ee">★</span>'}return '<span style="color:#f7b500;letter-spacing:2px;text-shadow:0 1px 2px #0008">'+h+'</span>'}
  function din(v){return v>=1e6?String(v/1e6).replace('.',',')+' M€':v/1000+' mil €'}
  var NAC={ent:['ES','ENG','ES','IT','PL'],ana:['RU','PT','DE','PT','ES'],oje:['ES','ENG','ES','MA','AR'],fis:['ES','PT','ES','BR','ES']};
  var PIEL=['#f4c7a0','#e8b48c','#c98d63','#f4c7a0','#8d5a3b'];
  var ATT={ent:['Táctica','Des. de jóvenes','Experiencia'],ana:['Análisis táctico','Lectura de rivales','Experiencia'],oje:['Evaluar Potencial','Canteranos','Experiencia'],fis:['Prevención','Recuperación','Experiencia']};
  function hsh(t){var h=0;for(var i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))>>>0;return h}
  function cara(n,w){
    var f=window.FACEOF&&FACEOF(['','',0,n,'MC',PIEL[hsh(n)%5]]);if(!f||!window.AVATARHTML)return '';
    f=Object.assign({},f,{gafas:hsh(n+'g')%3==0?1:0,barba:f.barba});return AVATARHTML(f,w);
  }
  function circulo(n,extra){return '<div style="position:relative;width:180px;height:180px;margin:0 auto"><div style="width:180px;height:180px;border-radius:50%;background:#fff;overflow:hidden;display:flex;align-items:flex-end;justify-content:center">'+cara(n,170)+'</div>'+(extra||'')+'</div>'}
  function nombre(r,n){var i=POOL[r].indexOf(n);return '<div style="display:flex;justify-content:center;align-items:center;gap:12px;height:44px;font-size:26px;font-weight:700;white-space:nowrap"><span style="line-height:0">'+(window.fl?fl(NAC[r][i]||'ES',38):'')+'</span>'+n.toUpperCase()+'</div>'}
  function atributos(r,n,w){return '<div style="width:'+w+'px;box-sizing:border-box;padding:6px 12px;background:rgba(20,20,45,.45);border-radius:3px;font-size:22px;line-height:34px">'+ATT[r].map(function(a,k){return '<div style="display:flex;justify-content:space-between;white-space:nowrap"><span>'+a+'</span>'+est(DATOS[n]?DATOS[n][k]:0)+'</div>'}).join('')+'</div>'}
  function boton(txt,attr,color,w,on){return '<div class="go" '+attr+' style="width:'+w+'px;height:52px;line-height:52px;border-radius:5px;background:linear-gradient(90deg,'+color+');font-size:25px;font-weight:700;text-align:center;white-space:nowrap;opacity:'+(on===false?.5:1)+'">'+txt+'</div>'}
  var VERDE='#06b476,#1b7a3a',ROJO='#f01010,#8a0030',AZUL='#14307a,#0a1a4a',GRIS='#55555f,#77777f';
  function cinta(t){return '<div style="margin:0 auto 6px;width:230px;height:42px;line-height:42px;background:#14174a;font-size:23px;font-weight:700;text-align:center;clip-path:polygon(0 0,100% 0,94% 50%,100% 100%,0 100%,6% 50%)">'+t+'</div>'}
  function hueco(i){return 'position:absolute;left:'+(110+(i%2)*920)+'px;top:'+(190+Math.floor(i/2)*366)+'px;width:860px;height:350px;background:#80808f;border-radius:5px'}
  /* fichas con la misma estructura que el Centro médico */
  var CLARO='background:#e6e6eb;color:#25266e;border-radius:2px';
  function cifras(){
    var h=Object.keys(ROLES),hay=h.filter(function(r){return S[r]}),m=hay.reduce(function(a,r){return a+S[r].q},0)/(hay.length||1);
    return [[hay.length+'/'+h.length,'#25266e','Contratados'],[hay.length?String(Math.round(m*10)/10).replace('.',',')+'★':'—','#b8860b','Nivel medio'],[h.length-hay.length,'#1b7a3a','Vacantes']].map(function(c,k){
      return '<div style="position:absolute;left:'+(60+k*633)+'px;top:190px;width:614px;height:100px;box-sizing:border-box;'+CLARO+';display:flex;align-items:center;gap:24px;padding:0 28px"><b style="font-size:58px;color:'+c[1]+'">'+c[0]+'</b><span style="font-size:30px">'+c[2]+'</span></div>'}).join('');
  }
  function puesto(r,i){
    var p=S[r],titulo=ROLES[r][0],pos='position:absolute;left:'+(60+i*475)+'px;top:310px;width:455px;height:572px;box-sizing:border-box;';
    if(!p)return '<div style="'+pos+'border:2px dashed #fff6;border-radius:2px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;text-align:center;padding:0 30px"><div style="font-size:32px;font-weight:700">'+titulo.toUpperCase()+'</div><div style="font-size:25px;opacity:.85">'+ROLES[r][1]+'</div>'+boton('CONTRATAR ▸','data-r="'+r+'"',VERDE,260)+'</div>';
    var accion=r==='ent'?boton('SUGERIR ONCE ▸','data-once="1"',VERDE,399)
      :r==='oje'?(p.busy?boton('✕ CANCELAR ('+p.busy.sem+(p.busy.sem>1?' semanas)':' semana)'),'data-cancela="1"',ROJO,399):boton('ASIGNAR ▸','data-asigna="1"',VERDE,399))
        +(p.last?boton(p.last.length?'ÚLTIMO INFORME':'INFORME SIN RESULTADOS','data-inf="1"',GRIS,399,p.last.length>0):'')
      :'<div style="font-size:23px;line-height:30px;color:#25266e;text-align:center">'+ROLES[r][1]+'</div>';
    return '<div style="'+pos+CLARO+';display:flex;flex-direction:column;align-items:center;overflow:hidden">'
      +'<div style="align-self:stretch;height:56px;line-height:56px;background:#25266e;color:#fff;text-align:center;font-size:27px;font-weight:700">'+titulo.toUpperCase()+'</div>'
      +'<div style="width:146px;height:146px;flex:none;margin-top:12px;border-radius:50%;background:#fff;overflow:hidden;display:flex;align-items:flex-end;justify-content:center"><div style="line-height:0;transform:translateY(-9%)">'+cara(p.n,138)+'</div></div>'
      +nombre(r,p.n)+'<div style="font-size:34px;line-height:38px">'+est(p.q)+'</div>'
      +'<div style="align-self:stretch;margin:6px 28px 0">'+ATT[r].map(function(a,k){return '<div style="display:flex;justify-content:space-between;font-size:23px;line-height:36px;border-top:1px solid #25266e22"><span>'+a+'</span><span>'+est(DATOS[p.n]?DATOS[p.n][k]:0)+'</span></div>'}).join('')+'</div>'
      +'<div style="flex:1;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px">'+accion+'</div>'
      +'<div style="display:flex;gap:11px;margin-bottom:14px;color:#fff">'+boton('CAMBIAR','data-r="'+r+'"',AZUL,194)+boton('DESPEDIR','data-d="'+r+'"',ROJO,194)+'</div></div>';
  }
  var BILLETE='<svg width="42" height="26" viewBox="0 0 42 26" style="vertical-align:-5px;margin-right:10px"><rect width="42" height="26" rx="3" fill="#8bd01e"/><rect x="4" y="4" width="34" height="18" fill="none" stroke="#2f6b12" stroke-width="2"/><circle cx="21" cy="13" r="7" fill="#2f6b12"/><text x="21" y="17" text-anchor="middle" font-size="11" font-weight="700" fill="#d8ff9a">$</text></svg>';
  /* confirmacion antes de pagar, igual que los modales del juego */
  function confirma(){
    var b='position:absolute;top:262px;width:76px;height:76px;border-radius:8px;display:flex;align-items:center;justify-content:center;';
    return '<div style="position:absolute;left:0;top:0;width:2000px;height:924px;background:rgba(0,0,0,.55);z-index:3"><div style="position:absolute;left:656px;top:271px;width:688px;height:383px;border-radius:24px;background:linear-gradient(135deg,#fff,#d2d2d8);color:#111;text-align:center">'
      +'<div style="position:absolute;left:296px;top:-42px;width:96px;height:84px;background:linear-gradient(90deg,#06b476,#1b7a3a);color:#fff;font-size:58px;font-weight:700;line-height:68px;clip-path:polygon(0 0,100% 0,100% 80%,60% 80%,50% 100%,40% 80%,0 80%)">?</div>'
      +'<div style="position:absolute;left:0;width:688px;top:74px;font-size:38px;font-weight:700;color:#1a1a5e">CONTRATAR</div>'
      +'<div style="position:absolute;left:60px;width:568px;top:134px;font-size:31px;line-height:40px">¿Estás seguro que quieres contratar a este '+ROLES[ver.rol][0].toLowerCase()+'?</div>'
      +'<div class="go" data-ok="1" style="'+b+'left:249px;background:linear-gradient(135deg,#14307a,#3a2a85)"><svg width="44" height="34" viewBox="0 0 44 34" fill="none" stroke="#fff" stroke-width="8"><path d="M4 17l12 12L40 5"/></svg></div>'
      +'<div class="go" data-no="1" style="'+b+'left:363px;background:#6b6f98"><svg width="34" height="34" viewBox="0 0 34 34" stroke="#fff" stroke-width="8"><path d="M5 5l24 24M29 5L5 29"/></svg></div></div></div>';
  }
  function candidato(r,n,i){
    var c=DATOS[n][3],mio=S[r]&&S[r].n===n,clubes=(window.PVD&&(PVD[2]||PVD[1]))||[],t=clubes.length&&clubes[hsh(n)%clubes.length];
    var escudo=t&&window.CR?'<div style="position:absolute;right:-8px;bottom:0;width:56px;height:56px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center">'+CR(t,56)+'</div>':'';
    return '<div style="position:absolute;left:'+(120+i*356)+'px;top:265px;width:336px;height:520px;background:#80808f;border-radius:5px;display:flex;flex-direction:column;align-items:center;padding-top:20px;box-sizing:border-box;gap:14px">'
      +nombre(r,n)+circulo(n,escudo)+atributos(r,n,306)
      +(mio?'<b style="height:52px;line-height:52px;font-size:25px">EN TU CLUB</b>':boton(BILLETE+din(c),'data-f="'+i+'"',GRIS,230,window.MONEY>=c))+'</div>';
  }
  function pinta(){
    if(!ver)return;
    var h=ver.cab+'<div style="position:absolute;left:0;top:111px;width:2000px;text-align:center;font-size:40px;font-weight:700;line-height:64px">Cuerpo técnico'+(ver.rol?' · '+ROLES[ver.rol][0]:'')+'</div>'
      +'<div class="go" data-x="1" style="position:absolute;left:1668px;top:22px;width:220px;height:67px;line-height:67px;border-radius:6px;background:linear-gradient(90deg,'+AZUL+');text-align:center;font-size:32px;font-weight:700;z-index:2">ATRÁS ◂</div>';
    h+=ver.rol?POOL[ver.rol].map(function(n,i){return candidato(ver.rol,n,i)}).join(''):cifras()+Object.keys(ROLES).map(puesto).join('');
    ver.el.innerHTML=h+(ver.sel!=null?confirma():'')+(ver.msg?'<div style="position:absolute;left:0;top:885px;width:2000px;text-align:center;font-size:26px;font-weight:700">'+ver.msg+'</div>':'');
    window.MONEYSET&&MONEYSET();
  }
  CT.abrir=function(){
    var home=document.getElementById('home'),el=document.createElement('div'),cal=document.getElementById('cal');el.className='abs';
    el.style.cssText='left:0;top:0;width:2000px;height:924px;z-index:55;color:#fff;background:'+(cal.style.background||'#0a0e52');
    home.parentNode.appendChild(el);
    var cab=[].slice.call(cal.children).slice(0,6).filter(function(c){return !/ATR|CONTINUAR/.test(c.textContent)}).concat([].slice.call(document.querySelectorAll('#home .chip')).slice(2)).map(function(c){return c.outerHTML}).join('');
    ver={el:el,rol:null,msg:'',cab:cab};pinta();
    el.onclick=function(e){
      var b=e.target.closest('[data-x],[data-r],[data-d],[data-f],[data-once],[data-ok],[data-no],[data-asigna],[data-cancela],[data-inf]');if(!b)return;ver.msg='';if(ver.sel!=null&&!b.dataset.ok&&!b.dataset.no)return;
      if(b.dataset.x){if(ver.rol)ver.rol=null;else{el.remove();ver=null;return}}
      else if(b.dataset.r)ver.rol=b.dataset.r;
      else if(b.dataset.d){if(!b.dataset.ya){b.dataset.ya=1;b.textContent='¿SEGURO?';return}delete S[b.dataset.d];cambia()}
      else if(b.dataset.once)ver.msg=once();
      else if(b.dataset.no)ver.sel=null;
      else if(b.dataset.asigna){el.remove();ver=null;window.ENCARGO=1;show('fich');return}
      else if(b.dataset.cancela){S.oje.busy=null;cambia()}
      else if(b.dataset.inf){if(!S.oje.last.length)return;el.remove();ver=null;window.SOLO=S.oje.last;window.FPG=0;show('fichr');return}
      else if(b.dataset.ok&&ver.sel!=null){var i=ver.sel,n=POOL[ver.rol][i],c=DATOS[n][3];ver.sel=null;
        if(window.MONEY>=c){window.MONEY-=c;window.MONEYSET&&MONEYSET();S[ver.rol]={n:n,q:media(n)};ver.rol=null;cambia()}}
      else if(b.dataset.f){if(window.MONEY<DATOS[POOL[ver.rol][+b.dataset.f]][3])ver.msg='No tienes dinero suficiente.';else ver.sel=+b.dataset.f}
      pinta();
    };
  };
  function cambia(){tarjeta();try{window.AUTOSAVE()}catch(e){}}
  /* coloca en cada hueco del campo al mejor disponible de la misma línea, moviendo las fichas */
  function once(){
    var P=window.SQUADS&&window.CTEAM&&SQUADS[CTEAM[0]].sq,T=window.TKS;if(!P||!T)return 'Entra antes en Gestión del equipo.';
    var linea=function(p){return p[4]=='PO'?0:/^(LI|LD|DF|DFC)$/.test(p[4])?1:/^(MCD|MC|MCO|MI|MD)$/.test(p[4])?2:3};
    var baja=function(p){return window.INJ&&INJ[p[3]]},nota=function(p){return +p[8]-(window.ENERG&&ENERG(p[3])<70?4:0)};
    var huecos=[];T.forEach(function(t,n){if(P[n]&&t.parentNode.id=='tokens'&&parseInt(t.style.left)<1300)huecos.push({x:t.style.left,y:t.style.top,l:linea(P[n])})});
    if(huecos.length!=11)return 'Pon primero 11 jugadores en el campo.';
    var usados={},cambios=0;
    huecos.forEach(function(h){
      var m=-1;P.forEach(function(p,n){if(!T[n]||usados[n]||baja(p)||linea(p)!=h.l)return;if(m<0||nota(p)>nota(P[m]))m=n});
      if(m<0)return;usados[m]=1;
      var a=-1;T.forEach(function(t,n){if(t.style.left==h.x&&t.style.top==h.y&&t.parentNode.id=='tokens')a=n});
      if(a<0||a==m)return;
      var A=T[a],B=T[m],l=A.style.left,t=A.style.top,pa=A.parentNode,pb=B.parentNode;
      A.style.left=B.style.left;A.style.top=B.style.top;B.style.left=l;B.style.top=t;pb.appendChild(A);pa.appendChild(B);cambios++;
    });
    window.GSTATS&&GSTATS();cambia();
    return cambios?'Once actualizado: '+cambios+(cambios>1?' cambios.':' cambio.'):'Tu once ya es el mejor disponible.';
  }
  function tarjeta(){
    var c=document.getElementById('ctCard');if(!c)return;var n=Object.keys(S).length,m=0;for(var r in S)m+=S[r].q;
    c.querySelector('[data-n]').textContent='Contratados: '+n+'/4';
    c.querySelector('[data-e]').innerHTML=est(n?Math.round(m/n):0);
  }
  var card=document.getElementById('ctCard');if(card){card.classList.add('go');card.onclick=CT.abrir;tarjeta()}
})();
