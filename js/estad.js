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
