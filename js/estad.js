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
      if(h||m.a[0]==CTEAM[0]){L._ent=1;var E=datos(),gf=h?m.sh:m.sa,gc=h?m.sa:m.sh;suma(E.sea,gf,gc);suma(E.car,gf,gc)}}
    if(reg)reg.apply(this,arguments);
  };
  var gana=window.GANA;
  window.GANA=function(n){if(window.CTEAM&&window.TEMP&&n===CTEAM[0]){var E=datos();E.sea.t++;E.car.t++}if(gana)return gana.apply(this,arguments)};

  var AZUL='linear-gradient(90deg,#14307a,#0a1a4a)';
  function abs(x,y,w,h,extra,txt){return '<div style="position:absolute;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;'+(extra||'')+'">'+(txt==null?'':txt)+'</div>'}
  function tabla(x,titulo,filas){
    var cols=function(a,b,c){return '<span style="position:absolute;left:30px">'+a+'</span><span style="position:absolute;left:430px;width:170px;text-align:center">'+b+'</span><span style="position:absolute;left:600px;width:170px;text-align:center">'+c+'</span>'};
    return abs(x,372,780,48,'background:#4a4a78;font-size:21px;font-weight:700;line-height:48px;white-space:nowrap;clip-path:polygon(30px 0,100% 0,100% 100%,0 100%)',cols(titulo,'TEMPORADA','CARRERA'))
      +filas.map(function(f,i){return abs(x,426+i*66,780,60,'background:'+(i%2?'#bdbdca':'#c9c9d6')+';border-bottom:4px solid #8f8fb0;box-sizing:border-box;color:#1c1c40;font-size:30px;font-weight:700;line-height:56px;white-space:nowrap',cols(f[0],f[1],f[2]))}).join('');
  }
  function abrir(){
    if(!window.TEMP||!window.CTEAM)return;
    var E=datos(),s=E.sea,c=E.car,clubes={};(TEMP.h||[]).forEach(function(h){clubes[h.club]=1});clubes[CTEAM[0]]=1;
    var pc=function(o){return o.p?Math.round(o.v*100/o.p)+'%':'0%'},dif=function(o){var d=o.gf-o.gc;return (d>0?'+':'')+d};
    var temporada=window.SEASONLBL?SEASONLBL():(2025+TEMP.y)+'/'+String(2026+TEMP.y).slice(2);
    var el=document.createElement('div'),cal=document.getElementById('cal');el.className='abs';
    el.style.cssText='left:0;top:0;width:2000px;height:924px;z-index:55;color:#fff;background:'+(cal.style.background||'#0a0e52');
    var h=[].slice.call(cal.children).slice(0,6).filter(function(e){return !/ATR|CONTINUAR/.test(e.textContent)}).concat([].slice.call(document.querySelectorAll('#home .chip')).slice(2)).map(function(e){return e.outerHTML}).join('')
      +abs(0,111,2000,64,'text-align:center;font-size:40px;font-weight:700;line-height:64px','Estadísticas de entrenador')
      +'<div class="go" data-x="1" style="position:absolute;left:1668px;top:22px;width:220px;height:67px;line-height:67px;border-radius:6px;background:'+AZUL+';text-align:center;font-size:32px;font-weight:700">ATRÁS ◂</div>';
    [[c.t,'Títulos de carrera'],[pc(c),'Victorias en carrera'],[temporada,'Temporada actual'],[Object.keys(clubes).length,'Clubes dirigidos']].forEach(function(k,i){
      h+=abs(202+i*404,200,384,142,'background:#2d2d58;border-radius:4px;text-align:center','<div style="font-size:58px;font-weight:700;color:#f7b500;line-height:92px">'+k[0]+'</div><div style="font-size:24px">'+k[1]+'</div>')});
    h+=tabla(202,CTEAM[0],[['Partidos dirigidos',s.p,c.p],['Victorias',s.v,c.v],['Empates',s.e,c.e],['Derrotas',s.d,c.d],['% de victorias',pc(s),pc(c)]])
      +tabla(1014,'GOLES Y TÍTULOS',[['Goles a favor',s.gf,c.gf],['Goles en contra',s.gc,c.gc],['Diferencia de goles',dif(s),dif(c)],['Títulos ganados',s.t,c.t],['Racha sin perder',s.mr,c.mr]]);
    var trozo=function(n,col){return '<i style="display:block;flex:'+n+';background:'+col+'"></i>'};
    h+=abs(202,788,1596,26,'display:flex;border-radius:13px;overflow:hidden;background:#4a4a78',trozo(c.v,'#2fc468')+trozo(c.e,'#f7c31b')+trozo(c.d,'#e0452e'))
      +abs(202,826,1596,34,'display:flex;justify-content:space-between;font-size:23px','<span>'+c.v+' victorias</span><span>'+c.e+' empates</span><span>'+c.d+' derrotas</span>');
    el.innerHTML=h;document.getElementById('home').parentNode.appendChild(el);window.MONEYSET&&MONEYSET();
    el.onclick=function(e){if(e.target.closest('[data-x]'))el.remove()};
  }
  var card=document.querySelector('.card[data-k="eent"]');if(card){card.classList.add('go');card.onclick=abrir}
})();
