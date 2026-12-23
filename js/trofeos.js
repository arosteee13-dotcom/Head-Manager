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
