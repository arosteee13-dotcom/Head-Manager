// Pasa los cambios exportados del editor a js/plantillas/. Uso: node herramientas/aplicar_editor.js [ruta/editor_datos.js]
const fs=require('fs'),path=require('path');
const raiz=path.join(__dirname,'..'),r=f=>path.join(raiz,f),src=process.argv[2]||r('js/editor_datos.js');
const w={};new Function('window',fs.readFileSync(src,'utf8'))(w);
const OV=w.EDITOR_DATOS||{},html=fs.readFileSync(r('index.html'),'utf8');
const vars={'Sporting Braga':['P','L']};
for(const m of html.matchAll(/SQUADS\['([^']+)'\]=Object\.assign\(\{\},SQUADS(?:\.\w+|\['[^']+'\]),\{sq:(\w+)/g))vars[m[1]]=[m[2]];
for(const m of html.matchAll(/'([^'\n]+)':\{sq:(\w+),/g))vars[m[1]]=vars[m[1]]||[m[2]];
const piel={};// id de piel -> color
{const c={};c.window=c;require('vm').runInNewContext(fs.readFileSync(r('js/personajes.js'),'utf8'),c);((c.PERSONAJES||{}).pieles||[]).forEach(s=>piel[s.id]=s.hex)}
const hechos=new Set();
for(const f of fs.readdirSync(r('js/plantillas'))){
  const ruta=r('js/plantillas/'+f);let bloque=null,cambiado=false;
  const L=fs.readFileSync(ruta,'utf8').split('\n').map(l=>{
    const h=l.match(/^\s*var (\w+)=\[/);if(h)bloque=h[1];else if(/^\s*window\./.test(l))bloque=null;
    const m=bloque&&l.match(/^(\s*)(\[.*\])(,|\];)?\s*$/);if(!m)return l;
    let p;try{p=new Function('return '+m[2])()}catch(e){return l}
    let toca=false;const orig=p[3];
    for(const [k,o] of Object.entries(OV)){
      const [tm,nom]=k.split('|');if(!(vars[tm]||[]).includes(bloque)||(p[3]!==nom&&p[3]!==(o.data||{}).name))continue;
      const d=o.data||{};
      if(d.num!=null)p[0]=String(d.num);if(d.name!=null)p[3]=d.name;if(d.pos)p[4]=d.pos;if(d.pos2!=null)p[9]=d.pos2;
      if(d.at)p[6]=d.at.map(String);if(d.grl!=null)p[8]=String(d.grl);
      if(o.face){if(nom===orig&&piel[o.face.piel])p[5]=piel[o.face.piel];for(let i=p.length;i<13;i++)p[i]=p[i]??0;p[13]=o.face}
      hechos.add(k);toca=true;
    }
    if(!toca)return l;
    cambiado=true;return m[1]+JSON.stringify(p)+(m[3]||'');
  });
  if(cambiado)fs.writeFileSync(ruta,L.join('\n'));
}
// entradas repetidas (nombre antiguo) de un jugador que ya se aplicó con otra clave
const ya=new Set([...hechos].map(k=>k.split('|')[0]+'|'+((OV[k].data||{}).name||k.split('|')[1])));
for(const [k,o] of Object.entries(OV))if(ya.has(k.split('|')[0]+'|'+(o.data||{}).name))hechos.add(k);
const resto=Object.fromEntries(Object.entries(OV).filter(([k])=>!hechos.has(k)));
fs.writeFileSync(r('js/editor_datos.js'),'window.EDITOR_DATOS='+JSON.stringify(resto,null,1)+';\n');
console.log('aplicados',hechos.size,'de',Object.keys(OV).length);
if(Object.keys(resto).length)console.log('sin encontrar (siguen en el editor):',Object.keys(resto).join(', '));
