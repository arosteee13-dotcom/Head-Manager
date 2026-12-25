/* Banderas del juego: SVG propios en un lienzo de 30 x 20 (sin imágenes externas).
   Uso: flagSVG('ES', 48) -> cadena <svg>. Códigos en PAISES; FLAGS[codigo]() devuelve el dibujo interior.
   Extraído de FCF Futsal. CSS recomendado: .flag{display:inline-block;vertical-align:middle;border-radius:2px;border:1px solid rgba(255,255,255,.25)} */
var PAISES = {
  ES:'España', SC:'Escocia', EN:'Inglaterra', PT:'Portugal', FR:'Francia', IT:'Italia', DE:'Alemania', NL:'Países Bajos', BE:'Bélgica', IE:'Irlanda',
  AT:'Austria', CH:'Suiza', SE:'Suecia', NO:'Noruega', DK:'Dinamarca', FI:'Finlandia', IS:'Islandia', PL:'Polonia',
  CZ:'Chequia', SK:'Eslovaquia', HU:'Hungría', RO:'Rumanía', BG:'Bulgaria', GR:'Grecia', HR:'Croacia', RS:'Serbia',
  SI:'Eslovenia', RU:'Rusia', UA:'Ucrania', TR:'Turquía', IL:'Israel', LT:'Lituania', LV:'Letonia', EE:'Estonia',
  AR:'Argentina', UY:'Uruguay', BR:'Brasil', CL:'Chile', CO:'Colombia', PE:'Perú', EC:'Ecuador', VE:'Venezuela',
  PY:'Paraguay', BO:'Bolivia', MX:'México', US:'Estados Unidos', CR:'Costa Rica', JM:'Jamaica', PA:'Panamá',
  MA:'Marruecos', DZ:'Argelia', TN:'Túnez', EG:'Egipto', SN:'Senegal', ML:'Malí', GN:'Guinea', CI:'Costa de Marfil',
  GH:'Ghana', NG:'Nigeria', CM:'Camerún', CD:'R. D. del Congo', AO:'Angola', ZA:'Sudáfrica', CV:'Cabo Verde',
  GA:'Gabón', BF:'Burkina Faso', TG:'Togo', BJ:'Benín', NE:'Níger', GM:'Gambia', MR:'Mauritania',
  JP:'Japón', KR:'Corea del Sur', CN:'China', TH:'Tailandia', SA:'Arabia Saudí', QA:'Catar', AE:'Emiratos Árabes Unidos',
  IR:'Irán', AU:'Australia', NZ:'Nueva Zelanda',
  AL:'Albania', AD:'Andorra', AM:'Armenia', AZ:'Azerbaiyán', BY:'Bielorrusia', BA:'Bosnia y Herzegovina',
  CY:'Chipre', FO:'Islas Feroe', GE:'Georgia', GI:'Gibraltar', XK:'Kosovo', KZ:'Kazajistán',
  LI:'Liechtenstein', LU:'Luxemburgo', MT:'Malta', MD:'Moldavia', ME:'Montenegro', MK:'Macedonia del Norte',
  SM:'San Marino', SCO:'Escocia', ENG:'Inglaterra', WAL:'Gales', NIR:'Irlanda del Norte',
  AI:'Anguila', AG:'Antigua y Barbuda', AW:'Aruba', BS:'Bahamas', BB:'Barbados', BZ:'Belice',
  BM:'Bermudas', VG:'Islas Vírgenes Británicas', CA:'Canadá', KY:'Islas Caimán', CU:'Cuba', CW:'Curazao',
  DM:'Dominica', DO:'República Dominicana', SV:'El Salvador', GD:'Granada', GT:'Guatemala', GY:'Guyana',
  HT:'Haití', HN:'Honduras', MS:'Montserrat', NI:'Nicaragua', PR:'Puerto Rico', KN:'San Cristóbal y Nieves',
  LC:'Santa Lucía', VC:'San Vicente y las Granadinas', SR:'Surinam', TT:'Trinidad y Tobago',
  TC:'Islas Turcas y Caicos', VI:'Islas Vírgenes de EE. UU.',
  BW:'Botsuana', BI:'Burundi', CF:'Rep. Centroafricana', TD:'Chad', KM:'Comoras', CG:'Congo',
  DJ:'Yibuti', GQ:'Guinea Ecuatorial', ER:'Eritrea', SZ:'Esuatini', ET:'Etiopía', GW:'Guinea-Bisáu',
  KE:'Kenia', LS:'Lesoto', LR:'Liberia', LY:'Libia', MG:'Madagascar', MW:'Malaui', MU:'Mauricio',
  MZ:'Mozambique', NA:'Namibia', RW:'Ruanda', ST:'Santo Tomé y Príncipe', SEY:'Seychelles',
  SL:'Sierra Leona', SO:'Somalia', SS:'Sudán del Sur', SD:'Sudán', TZ:'Tanzania', UG:'Uganda',
  ZM:'Zambia', ZW:'Zimbabue',
  AF:'Afganistán', BH:'Baréin', BD:'Bangladés', BT:'Bután', BN:'Brunéi', KH:'Camboya', GU:'Guam',
  HK:'Hong Kong', IN:'India', ID:'Indonesia', IQ:'Irak', JO:'Jordania', KW:'Kuwait', KG:'Kirguistán',
  LA:'Laos', LB:'Líbano', MO:'Macao', MY:'Malasia', MV:'Maldivas', MN:'Mongolia', MM:'Myanmar',
  NP:'Nepal', KP:'Corea del Norte', OM:'Omán', PK:'Pakistán', PS:'Palestina', PH:'Filipinas',
  SG:'Singapur', LK:'Sri Lanka', SY:'Siria', TW:'Taiwán', TJ:'Tayikistán', TH:'Tailandia',
  TL:'Timor Oriental', TM:'Turkmenistán', UZ:'Uzbekistán', VN:'Vietnam', YE:'Yemen',
  AS:'Samoa Americana', CK:'Islas Cook', FJ:'Fiyi', NC:'Nueva Caledonia', PG:'Papúa Nueva Guinea',
  WS:'Samoa', SB:'Islas Salomón', PF:'Tahití', TO:'Tonga', VU:'Vanuatu',
  MC:'Mónaco', VA:'Vaticano', NR:'Nauru', TV:'Tuvalu', PW:'Palau', MH:'Islas Marshall',
  FM:'Micronesia', KI:'Kiribati'
};
var PIES = {D:'Derecho', I:'Izquierdo', A:'Ambidiestro'};

/* --- Piezas de banderas: todo se dibuja en un lienzo de 30 x 20 --- */
function fR(x, y, w, h, c){ return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'; }
function fH(cs, ws){
  var t = 0, i, y = 0, o = '';
  for(i=0;i<cs.length;i++) t += (ws && ws[i]) || 1;
  for(i=0;i<cs.length;i++){ var hh = 20 * ((ws && ws[i]) || 1) / t; o += fR(0, y, 30, hh, cs[i]); y += hh; }
  return o;
}
function fV(cs, ws){
  var t = 0, i, x = 0, o = '';
  for(i=0;i<cs.length;i++) t += (ws && ws[i]) || 1;
  for(i=0;i<cs.length;i++){ var ww = 30 * ((ws && ws[i]) || 1) / t; o += fR(x, 0, ww, 20, cs[i]); x += ww; }
  return o;
}
function fC(cx, cy, r, c){ return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+c+'"/>'; }
function fStar(cx, cy, r, c){
  var p = '', i;
  for(i=0;i<10;i++){ var a = -Math.PI/2 + i*Math.PI/5, rr = i%2 ? r*.42 : r;
    p += (i?' ':'') + (cx+rr*Math.cos(a)).toFixed(2) + ',' + (cy+rr*Math.sin(a)).toFixed(2); }
  return '<polygon points="'+p+'" fill="'+c+'"/>';
}
/* medialuna: círculo con un agujero desplazado (fill-rule evenodd) */
function fMoon(cx, cy, r, ir, dx, dy, c){
  return '<path fill-rule="evenodd" fill="'+c+'" d="M'+(cx-r)+','+cy+'a'+r+','+r+' 0 1,0 '+(2*r)+',0a'+r+','+r+' 0 1,0 '+(-2*r)+',0 M'+(cx-ir+dx)+','+(cy+dy)+'a'+ir+','+ir+' 0 1,0 '+(2*ir)+',0a'+ir+','+ir+' 0 1,0 '+(-2*ir)+',0"/>';
}
function fJack(x, y, w, h){
  var s = fR(x, y, w, h, '#012169');
  s += '<path d="M'+x+','+y+'L'+(x+w)+','+(y+h)+'M'+(x+w)+','+y+'L'+x+','+(y+h)+'" stroke="#fff" stroke-width="'+(h*.24)+'"/>';
  s += '<path d="M'+x+','+y+'L'+(x+w)+','+(y+h)+'M'+(x+w)+','+y+'L'+x+','+(y+h)+'" stroke="#C8102E" stroke-width="'+(h*.11)+'"/>';
  s += fR(x+w/2-w*.1, y, w*.2, h, '#fff') + fR(x, y+h/2-h*.1, w, h*.2, '#fff');
  s += fR(x+w/2-w*.055, y, w*.11, h, '#C8102E') + fR(x, y+h/2-h*.055, w, h*.11, '#C8102E');
  return s;
}

function fBg(c){ return fR(0,0,30,20,c); }
function fH3(a,b,c){ return fH([a,b,c]); }
function fV3(a,b,c){ return fV([a,b,c]); }
function fEnsign(badge, red){ return fBg(red ? '#C8102E' : '#012169') + fJack(0,0,15,10) + fC(22,13.4,3.4,'#FFFFFF') + fC(22,13.4,2.5,badge); }

var FLAGS = {
  /* Europa */
  EU:function(){ var g='<rect width="30" height="20" fill="#003399"/>'; for(var i=0;i<12;i++){var a=i*Math.PI/6;g+='<circle cx="'+(15+6.5*Math.cos(a)).toFixed(2)+'" cy="'+(10+6.5*Math.sin(a)).toFixed(2)+'" r="1.1" fill="#FFCC00"/>';} return g; },
  ES:function(){ return fH(['#AA151B','#F1BF00','#AA151B'],[1,2,1]); },
  EN:function(){ return '<rect width="30" height="20" fill="#fff"/><path d="M13 0h4v8h13v4H17v8h-4v-8H0V8h13z" fill="#CE1124"/>'; },
  SC:function(){ return '<rect width="30" height="20" fill="#005EB8"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/>'; },
  PT:function(){ return fV(['#046A38','#DA291C'],[2,3]) + fC(12,10,3.1,'#FFE900'); },
  FR:function(){ return fV(['#0055A4','#FFFFFF','#EF4135']); },
  IT:function(){ return fV(['#009246','#FFFFFF','#CE2B37']); },
  IE:function(){ return fV(['#169B62','#FFFFFF','#FF883E']); },
  BE:function(){ return fV(['#000000','#FDDA24','#EF3340']); },
  NL:function(){ return fH(['#AE1C28','#FFFFFF','#21468B']); },
  DE:function(){ return fH(['#000000','#DD0000','#FFCE00']); },
  AT:function(){ return fH(['#ED2939','#FFFFFF','#ED2939']); },
  CH:function(){ return fR(0,0,30,20,'#DA291C') + fR(13,4.4,4,11.2,'#FFFFFF') + fR(9.4,8,11.2,4,'#FFFFFF'); },
  SE:function(){ return fR(0,0,30,20,'#006AA7') + fR(9,0,4,20,'#FECC02') + fR(0,8,30,4,'#FECC02'); },
  NO:function(){ return fR(0,0,30,20,'#BA0C2F') + fR(8.4,0,5.2,20,'#FFFFFF') + fR(0,7.4,30,5.2,'#FFFFFF') + fR(9.9,0,2.2,20,'#00205B') + fR(0,8.9,30,2.2,'#00205B'); },
  DK:function(){ return fR(0,0,30,20,'#C8102E') + fR(9,0,4,20,'#FFFFFF') + fR(0,8,30,4,'#FFFFFF'); },
  FI:function(){ return fR(0,0,30,20,'#FFFFFF') + fR(9,0,4,20,'#002F6C') + fR(0,8,30,4,'#002F6C'); },
  IS:function(){ return fR(0,0,30,20,'#02529C') + fR(8.4,0,5.6,20,'#FFFFFF') + fR(0,7.2,30,5.6,'#FFFFFF') + fR(10,0,2.4,20,'#DC1E35') + fR(0,8.8,30,2.4,'#DC1E35'); },
  PL:function(){ return fH(['#FFFFFF','#DC143C']); },
  CZ:function(){ return fH(['#FFFFFF','#D7141A']) + '<polygon points="0,0 13,10 0,20" fill="#11457E"/>'; },
  SK:function(){ return fH(['#FFFFFF','#0B4EA2','#EE1C25']) + fR(9.6,4.8,6.8,8.8,'#EE1C25') + fR(12.4,6.2,1.2,6.2,'#FFFFFF') + fR(11.4,8.2,3.2,1,'#FFFFFF') + fR(11.4,10.2,3.2,1,'#FFFFFF'); },
  HU:function(){ return fH(['#CE2939','#FFFFFF','#477050']); },
  RO:function(){ return fV(['#002B7F','#FCD116','#CE1126']); },
  BG:function(){ return fH(['#FFFFFF','#00966E','#D62612']); },
  GR:function(){
    var s = '', i;
    for(i=0;i<9;i++) s += fR(0, i*20/9, 30, 20/9, i%2 ? '#FFFFFF' : '#0D5EAF');
    return s + fR(0,0,10,10,'#0D5EAF') + fR(4,0,2,10,'#FFFFFF') + fR(0,4,10,2,'#FFFFFF');
  },
  HR:function(){
    var s = fH(['#FF0000','#FFFFFF','#171796']), i, j, c;
    for(i=0;i<4;i++) for(j=0;j<4;j++){ c = (i+j)%2 ? '#FFFFFF' : '#C8102E'; s += fR(11+i*2, 5.4+j*2, 2, 2, c); }
    return s;
  },
  RS:function(){ return fH(['#C6363C','#0C4076','#FFFFFF']) + fR(11.4,5.6,7.2,8.6,'#C6363C') + fR(14.2,6.8,1.5,6.2,'#FFFFFF') + fR(12.4,8.4,5.2,1.5,'#FFFFFF'); },
  SI:function(){ return fH(['#FFFFFF','#005DA4','#ED1C24']) + fR(11.2,5.4,7.6,9,'#005DA4') + '<polygon points="12.4,12.8 15,8 17.6,12.8" fill="#FFFFFF"/>' + fStar(18.6,7.4,1,'#FCD116'); },
  RU:function(){ return fH(['#FFFFFF','#0039A6','#D52B1E']); },
  UA:function(){ return fH(['#0057B7','#FFD700']); },
  TR:function(){ return fR(0,0,30,20,'#E30A17') + fMoon(12.6,10,5,4.1,1.3,0,'#FFFFFF') + fStar(19.2,10,2.5,'#FFFFFF'); },
  IL:function(){ return fR(0,0,30,20,'#FFFFFF') + fR(0,3,30,2.4,'#0038B8') + fR(0,14.6,30,2.4,'#0038B8') + '<polygon points="15,5.4 19,12.2 11,12.2" fill="none" stroke="#0038B8" stroke-width="1.2"/><polygon points="15,14.6 19,7.8 11,7.8" fill="none" stroke="#0038B8" stroke-width="1.2"/>'; },
  LT:function(){ return fH(['#FDB913','#006A44','#C1272D']); },
  LV:function(){ return fH(['#9E3039','#FFFFFF','#9E3039'],[2,1,2]); },
  EE:function(){ return fH(['#0072CE','#000000','#FFFFFF']); },

  /* América */
  AR:function(){ return fH(['#74ACDF','#FFFFFF','#74ACDF']) + fC(15,10,2.2,'#F6B40E'); },
  UY:function(){
    var s = fR(0,0,30,20,'#FFFFFF'), i;
    for(i=0;i<4;i++) s += fR(0, (2*i+1)*20/9, 30, 20/9, '#0038A8');
    return s + fR(0,0,10,10,'#FFFFFF') + fC(5,5,2.3,'#FCD116');
  },
  BR:function(){
    return fR(0,0,30,20,'#009C3B')
      + '<polygon points="15,2.4 27.6,10 15,17.6 2.4,10" fill="#FFDF00"/>'
      + fC(15,10,3.8,'#002776')
      + '<path d="M11.4,8.9a8.6,8.6 0 019.2,1.9" fill="none" stroke="#FFFFFF" stroke-width="1.2"/>';
  },
  CL:function(){ return fR(0,0,30,20,'#FFFFFF') + fR(0,10,30,10,'#D52B1E') + fR(0,0,10,10,'#0039A6') + fStar(5,5,3,'#FFFFFF'); },
  CO:function(){ return fH(['#FCD116','#003893','#CE1126'],[2,1,1]); },
  PE:function(){ return fV(['#D91023','#FFFFFF','#D91023']); },
  EC:function(){ return fH(['#FFDD00','#0033A0','#EF3340'],[2,1,1]) + fC(15,10,2.6,'#B07C3A'); },
  VE:function(){
    var s = fH(['#FFCC00','#00247D','#CF142B']), i;
    for(i=0;i<6;i++) s += fC(15-6.2*Math.cos(Math.PI*(.18+.64*i/5)), 12.8-2.3*Math.sin(Math.PI*(.18+.64*i/5)), 1, '#FFFFFF');
    return s;
  },
  PY:function(){ return fH(['#D52B1E','#FFFFFF','#0038A8']) + fC(15,10,2.2,'#009739'); },
  BO:function(){ return fH(['#D52B1E','#F9E300','#007934']); },
  BR:function(){ return '<rect width="30" height="20" fill="#009C3B"/><path d="M15 2.7L27.3 10 15 17.3 2.7 10Z" fill="#FFDF00"/><circle cx="15" cy="10" r="4.1" fill="#002776"/><path d="M11.3 9.2q4.2-2 7.4.4" stroke="#ffffff" stroke-width="1.2" fill="none"/>'; },
  MX:function(){ return fV(['#006847','#FFFFFF','#CE1126']) + fC(15,9.6,1.9,'#8C5B2E') + fC(15,12.4,1,'#4C7A34'); },
  US:function(){
    var s = fR(0,0,30,20,'#FFFFFF'), h = 20/13, i, j, ch = h*7;
    for(i=0;i<7;i++) s += fR(0, i*2*h, 30, h, '#B22234');
    s += fR(0,0,12,ch,'#3C3B6E');
    for(i=0;i<9;i++){
      var n = i%2 ? 5 : 6, y = (i+1)*ch/10;
      for(j=0;j<n;j++) s += fStar((i%2 ? 2 : 1)+j*2, y, .46, '#FFFFFF');
    }
    return s;
  },
  CR:function(){ return fH(['#002B7F','#FFFFFF','#CE1126','#FFFFFF','#002B7F'],[1,1,2,1,1]); },
  JM:function(){
    return fR(0,0,30,20,'#009B3A')
      + '<polygon points="0,0 30,10 0,20" fill="#000000" opacity=".0"/>'
      + '<polygon points="0,0 15,10 0,20" fill="#000000"/>'
      + '<polygon points="30,0 15,10 30,20" fill="#000000"/>'
      + '<path d="M0,0L30,20M30,0L0,20" stroke="#FED100" stroke-width="3.4"/>';
  },
  PA:function(){
    return fR(0,0,15,10,'#FFFFFF') + fR(15,0,15,10,'#D21034') + fR(0,10,15,10,'#005293') + fR(15,10,15,10,'#FFFFFF')
      + fStar(7.5,5,2,'#005293') + fStar(22.5,15,2,'#D21034');
  },

  /* África */
  MA:function(){ return fR(0,0,30,20,'#C1272D') + fStar(15,10,5.2,'#006233'); },
  DZ:function(){ return fV(['#006233','#FFFFFF']) + fMoon(15,10,5.2,4.2,1.4,0,'#D21034') + fStar(17.6,10,2.3,'#D21034'); },
  TN:function(){ return fR(0,0,30,20,'#E70013') + fC(15,10,5.6,'#FFFFFF') + fMoon(15,10,3.6,2.9,.9,0,'#E70013') + fStar(16.7,10,1.8,'#E70013'); },
  EG:function(){ return fH(['#CE1126','#FFFFFF','#000000']) + fC(15,10,1.8,'#C09300'); },
  SN:function(){ return fV(['#00853F','#FDEF42','#E31B23']) + fStar(15,10,3.4,'#00853F'); },
  ML:function(){ return fV(['#14B53A','#FCD116','#CE1126']); },
  GN:function(){ return fV(['#CE1126','#FCD116','#009460']); },
  CI:function(){ return fV(['#F77F00','#FFFFFF','#009E60']); },
  GH:function(){ return fH(['#CE1126','#FCD116','#006B3F']) + fStar(15,10,3.2,'#000000'); },
  NG:function(){ return fV(['#008751','#FFFFFF','#008751']); },
  CM:function(){ return fV(['#007A5E','#CE1126','#FCD116']) + fStar(15,10,3,'#FCD116'); },
  CD:function(){
    return fR(0,0,30,20,'#007FFF')
      + '<polygon points="0,20 30,0 30,6.4 8.2,20" fill="#F7D618"/>'
      + '<polygon points="0,20 30,0 30,3.2 3.8,20" fill="#CE1021"/>'
      + fStar(7,5.4,2.6,'#F7D618');
  },
  AO:function(){ return fH(['#CE1126','#000000']) + fC(15,10,2.8,'#FFCB00') + fStar(15,10,1.4,'#000000'); },
  ZA:function(){
    return fH(['#DE3831','#002395'])
      + '<path d="M0,0L13,10L0,20" fill="none" stroke="#FFFFFF" stroke-width="9"/>'
      + '<path d="M0,0L13,10L0,20" fill="none" stroke="#007A4D" stroke-width="6.4"/>'
      + '<polygon points="0,0 9,10 0,20" fill="#000000"/>'
      + '<path d="M0,0L9,10L0,20" fill="none" stroke="#FFB612" stroke-width="1.6"/>';
  },
  CV:function(){
    var s = fR(0,0,30,20,'#003893') + fR(0,7.2,30,5.6,'#FFFFFF') + fR(9.6,8.6,20.4,2.8,'#CF2027'), i;
    for(i=0;i<10;i++){ var a = -Math.PI/2 + i*2*Math.PI/10; s += fC(12+6.4*Math.cos(a), 4.6+2.6*Math.sin(a), .5, '#F7D116'); }
    return s;
  },
  GA:function(){ return fH(['#009E60','#FCD116','#00209F']); },
  BF:function(){ return fH(['#EF2B2D','#009E49']) + fStar(15,10,2.6,'#FCD116'); },
  TG:function(){
    var s = fH(['#006A4E','#FFCE00','#006A4E','#FFCE00','#006A4E']), i;
    s += fR(0,0,11,10,'#D21034') + fStar(5.5,5,2.6,'#FFFFFF');
    return s;
  },
  BJ:function(){ return fR(0,0,12,20,'#008751') + fR(12,0,18,10,'#FCD116') + fR(12,10,18,10,'#E8112D'); },
  NE:function(){ return fH(['#E05206','#FFFFFF','#0DB02B']) + fC(15,10,2.2,'#E05206'); },
  GM:function(){ return fH(['#CE1126','#FFFFFF','#0C1C8C','#FFFFFF','#3A7728'],[3,1,2,1,3]); },
  MR:function(){ return fR(0,0,30,20,'#006233') + fMoon(15,9.6,4.6,3.8,1.2,0,'#FFC400') + fStar(15,9.6,1.8,'#FFC400'); },

  /* Asia y Oceanía */
  JP:function(){ return fR(0,0,30,20,'#FFFFFF') + fC(15,10,5.4,'#BC002D'); },
  KR:function(){
    return fR(0,0,30,20,'#FFFFFF') + fC(15,10,4.4,'#CD2E3A')
      + '<path d="M10.6,10a4.4,4.4 0 008.8,0z" fill="#0047A0"/>'
      + fR(1.6,2.2,4,1.2,'#000000') + fR(1.2,3.9,4.8,1.2,'#000000') + fR(1.6,5.6,4,1.2,'#000000')
      + fR(24.4,2.2,4,1.2,'#000000') + fR(24,3.9,4.8,1.2,'#000000') + fR(24.4,5.6,4,1.2,'#000000')
      + fR(1.6,13.2,4,1.2,'#000000') + fR(1.2,14.9,4.8,1.2,'#000000') + fR(1.6,16.6,4,1.2,'#000000')
      + fR(24.4,13.2,4,1.2,'#000000') + fR(24,14.9,4.8,1.2,'#000000') + fR(24.4,16.6,4,1.2,'#000000');
  },
  CN:function(){
    return fR(0,0,30,20,'#DE2910') + fStar(6,5,3.4,'#FFDE00')
      + fStar(11.4,2.4,1.1,'#FFDE00') + fStar(13.4,5,1.1,'#FFDE00')
      + fStar(13.4,8,1.1,'#FFDE00') + fStar(11.4,10.4,1.1,'#FFDE00');
  },
  SA:function(){ return fR(0,0,30,20,'#006C35') + fR(5.4,7,19.2,2.2,'#FFFFFF') + fR(6.6,12.2,15.8,1.1,'#FFFFFF'); },
  QA:function(){
    return fR(0,0,30,20,'#FFFFFF')
      + '<polygon points="8,0 11,1.4 8,2.8 11,4.2 8,5.6 11,7 8,8.4 11,9.8 8,11.2 11,12.6 8,14 11,15.4 8,16.8 11,18.2 8,19.6 8,20 30,20 30,0" fill="#8A1538"/>';
  },
  AE:function(){ return fH(['#00732F','#FFFFFF','#000000']) + fR(0,0,8,20,'#FF0000'); },
  IR:function(){ return fH(['#239F40','#FFFFFF','#DA0000']) + fC(15,10,2.1,'#DA0000'); },
  AU:function(){
    var s = fR(0,0,30,20,'#00247D') + fJack(0,0,15,10);
    s += fStar(20.6,13.4,2.1,'#FFFFFF') + fStar(24,3.4,1.3,'#FFFFFF') + fStar(26,7.6,1.3,'#FFFFFF')
      + fStar(23,9.4,1.1,'#FFFFFF') + fStar(27.4,11.6,1.1,'#FFFFFF') + fStar(19.6,6.2,1,'#FFFFFF');
    return s;
  },
  NZ:function(){
    return fR(0,0,30,20,'#00247D') + fJack(0,0,15,10)
      + fStar(21.4,5.6,1.8,'#CC142B') + fStar(25.6,9.2,1.8,'#CC142B')
      + fStar(20.8,13.4,1.8,'#CC142B') + fStar(26.2,15.4,1.8,'#CC142B');
  },

  /* --- Europa (resto) --- */
  AL:function(){ return fBg('#E41E20') + '<polygon points="15,5.6 18.4,9 15,14.4 11.6,9" fill="#111"/><polygon points="8.2,7 13,9 12,12.4 7.4,10.4" fill="#111"/><polygon points="21.8,7 17,9 18,12.4 22.6,10.4" fill="#111"/>'; },
  AD:function(){ return fV3('#10069F','#FEDD00','#D50032') + fR(12.6,7.8,4.8,4.8,'#C8102E') + fC(15,10.2,1.2,'#FEDD00'); },
  AM:function(){ return fH3('#D90012','#0033A0','#F2A800'); },
  AZ:function(){ return fH3('#00B5E2','#EF3340','#509E2F') + fMoon(13.4,10,3,2.4,.9,0,'#FFFFFF') + fStar(17.4,10,1.7,'#FFFFFF'); },
  BY:function(){ return fH(['#C8313E','#4AA657'],[2,1]) + fR(0,0,3.4,20,'#FFFFFF') + fR(0.7,2,2,.8,'#C8313E') + fR(0.7,4.4,2,.8,'#C8313E') + fR(0.7,6.8,2,.8,'#C8313E') + fR(0.7,9.2,2,.8,'#C8313E') + fR(0.7,11.6,2,.8,'#C8313E') + fR(0.7,14,2,.8,'#C8313E') + fR(0.7,16.4,2,.8,'#C8313E'); },
  BA:function(){
    var s = fBg('#002F6C') + '<polygon points="0,0 30,0 30,20" fill="#FECB00"/>', i;
    for(i=0;i<7;i++) s += fStar(2.4+i*4.2, 1.6+i*2.8, 1.15, '#FFFFFF');
    return s;
  },
  CY:function(){ return fBg('#FFFFFF') + '<polygon points="11,7.2 15,6 19.4,8 18.2,11.2 14,12.4 11.6,10" fill="#D57800"/>' + '<path d="M6.6,14.2q4.4,2.2 8.8,0M6.6,15.7q4.4,2.2 8.8,0" stroke="#4E5B31" stroke-width=".7" fill="none"/>'; },
  FO:function(){ return fBg('#FFFFFF') + fR(8.4,0,5.2,20,'#0065BD') + fR(0,7.4,30,5.2,'#0065BD') + fR(9.9,0,2.2,20,'#D21034') + fR(0,8.9,30,2.2,'#D21034'); },
  GE:function(){ return fBg('#FFFFFF') + fR(13,0,4,20,'#FF0000') + fR(0,8,30,4,'#FF0000') + fR(3,1.4,2,2,'#FF0000') + fR(25,1.4,2,2,'#FF0000') + fR(3,16.6,2,2,'#FF0000') + fR(25,16.6,2,2,'#FF0000'); },
  GI:function(){ return fR(0,0,30,13.4,'#FFFFFF') + fR(0,13.4,30,6.6,'#DA000C') + '<path d="M12,13.4v-4h2v-1.4h2V9.4h2v4" fill="none" stroke="#DA000C" stroke-width="1.1"/>'; },
  XK:function(){ var s = fBg('#244AA5'), i; for(i=0;i<6;i++) s += fStar(6.6+i*3.36, 6.2, 1, '#FFFFFF'); return s + '<polygon points="12,9 14.2,9.8 16,9 17.4,10.6 16.6,12.4 18,14.2 15.2,14 14,16 12.6,14 10.4,13.4 11.6,11.6 10.6,10" fill="#D0A650"/>'; },
  KZ:function(){ return fBg('#00AFCA') + fC(15,8.6,2.8,'#FEC50C') + '<path d="M10.4,15c1.6-1.6 7.6-1.6 9.2,0-1.4-.4-2.4.4-4.6.4s-3.2-.8-4.6-.4z" fill="#FEC50C"/>'; },
  LI:function(){ return fH(['#002B7F','#CE1126']) + '<circle cx="6" cy="4.6" r="2.6" fill="#FFD83D"/><path d="M4.6,3.2l1.4-1 1.4,1v1.6h-2.8z" fill="#002B7F"/>'; },
  LU:function(){ return fH3('#EF3340','#FFFFFF','#00A3E0'); },
  MT:function(){ return fV(['#FFFFFF','#CF142B']) + '<path d="M3.4,2v5M1.4,3.6h4" stroke="#7F807D" stroke-width="1.3"/>'; },
  MD:function(){ return fV3('#003DA5','#FFD200','#C8102E') + fR(12.4,7.4,5.2,6,'#003DA5') + fStar(15,10.2,1.6,'#FFD200'); },
  ME:function(){ return fBg('#C40308') + '<rect x="1" y="1" width="28" height="18" fill="none" stroke="#D4AF37" stroke-width="1"/>' + '<polygon points="15,6.4 18,9 17,13 15,15 13,13 12,9" fill="#D4AF37"/><circle cx="12.4" cy="6.2" r="1.1" fill="#D4AF37"/><circle cx="17.6" cy="6.2" r="1.1" fill="#D4AF37"/>'; },
  MK:function(){ var s = fBg('#D20000'), i; for(i=0;i<8;i++){ var a = i*Math.PI/4; s += '<rect x="14.2" y="0" width="1.6" height="8" fill="#FFE600" transform="rotate('+(i*45)+' 15 10)"/>'; } return s + fC(15,10,3.4,'#FFE600') + fC(15,10,2.1,'#D20000'); },
  SM:function(){ return fH(['#FFFFFF','#5EB6E4']) + '<path d="M11.6,7.6l1.4-2 1.4,2v4l-1.4,1.4-1.4-1.4z" fill="#0099CC"/><circle cx="13" cy="6.4" r=".8" fill="#FFD700"/>'; },
  SCO:function(){ return fBg('#005EB8') + '<path d="M0,0L30,20M30,0L0,20" stroke="#FFFFFF" stroke-width="4"/>'; },
  ENG:function(){ return fBg('#FFFFFF') + fR(13,0,4,20,'#CE1124') + fR(0,8,30,4,'#CE1124'); },
  WAL:function(){ return fH(['#FFFFFF','#00B140']) + '<path d="M8,13.4c1.6-2.6 4.4-3.8 6.8-3.2 2.2.6 3.8-.4 5-1.8.4 1.8-.8 3.4-2.6 4.2 2 .2 3.4-.6 4.6-1.8.2 2.4-1.6 4.4-4 5-2.8.8-5.6-.2-7.4-1.6-1.2-.8-2.2-.8-3.4-.4z" fill="#D30731"/>'; },
  NIR:function(){ return fBg('#FFFFFF') + fR(13,0,4,20,'#CE1124') + fR(0,8,30,4,'#CE1124') + fStar(15,10,3.4,'#CE1124') + fStar(15,10,2.1,'#FFFFFF') + '<path d="M13.6,9.4h2.8v1.2h-2.8z" fill="#CE1124"/>'; },

  /* --- Norteamérica y Caribe (resto) --- */
  AI:function(){ return fEnsign('#F58220'); },
  AG:function(){ return fBg('#000000') + fR(0,6.4,30,6.8,'#0052B4') + fR(0,13.2,30,6.8,'#FFFFFF') + fC(8,8,3.2,'#FCD116'); },
  AW:function(){ return fBg('#418FDE') + fR(0,11,30,1.8,'#FFD100') + fR(0,14.6,30,1.8,'#FFD100') + fStar(7,6.4,2.6,'#EF3340'); },
  BS:function(){ return fH3('#00A9C6','#FFC72C','#00A9C6') + '<polygon points="0,0 12.4,10 0,20" fill="#000000"/>'; },
  BB:function(){ return fV3('#00267F','#FFC726','#00267F') + '<path d="M15,5.4v9.2M12.6,6.6l2.4-1.2 2.4,1.2M11.6,7.6h6.8M12.4,5.6v6.4" stroke="#000000" stroke-width="1.1" fill="none"/>'; },
  BZ:function(){ return fBg('#003F87') + fR(0,0,30,2.4,'#CE1126') + fR(0,17.6,30,2.4,'#CE1126') + fC(15,10,4.6,'#FFFFFF') + fC(15,10,3.4,'#289400') + fC(15,10,2,'#FFFFFF'); },
  BM:function(){ return fEnsign('#C8102E', true); },
  VG:function(){ return fEnsign('#FCD116'); },
  CA:function(){ return fV(['#D80621','#FFFFFF','#D80621'],[1,2,1]) + '<polygon points="15,5 16.1,8 18.6,7.2 17.6,9.5 20.2,9.7 18.1,11.1 19.1,12.8 16.5,12.6 15.7,15.2 14.3,15.2 13.5,12.6 10.9,12.8 11.9,11.1 9.8,9.7 12.4,9.5 11.4,7.2 13.9,8" fill="#D80621"/>'; },
  KY:function(){ return fEnsign('#0072CE'); },
  CU:function(){ var s = fH(['#002A8F','#FFFFFF','#002A8F','#FFFFFF','#002A8F']) ; return s + '<polygon points="0,0 12,10 0,20" fill="#CF142B"/>' + fStar(4.4,10,2.8,'#FFFFFF'); },
  CW:function(){ return fBg('#002B7F') + fR(0,12.6,30,1.6,'#F9E814') + fStar(7,6,2,'#FFFFFF') + fStar(11,9,1.4,'#FFFFFF'); },
  DM:function(){ return fBg('#006B3F') + fR(13.4,0,3.2,20,'#FFFFFF') + fR(0,8.4,30,3.2,'#FFFFFF') + fR(14,0,2,20,'#FCD116') + fR(0,9,30,2,'#000000') + fC(15,10,2.4,'#D41C30'); },
  DO:function(){ return fR(0,0,15,10,'#002D62') + fR(15,0,15,10,'#CE1126') + fR(0,10,15,10,'#CE1126') + fR(15,10,15,10,'#002D62') + fR(0,8.8,30,2.4,'#FFFFFF') + fR(13.8,0,2.4,20,'#FFFFFF'); },
  SV:function(){ return fH3('#0F47AF','#FFFFFF','#0F47AF') + fC(15,10,2.2,'#D4AF37'); },
  GD:function(){ return fBg('#CE1126') + fR(2.4,2.4,25.2,15.2,'#FCD116') + fR(2.4,2.4,12.6,7.6,'#007A5E') + fR(15,10,12.6,7.6,'#007A5E') + fStar(15,10,2,'#CE1126') + fStar(15,10,1.1,'#FCD116'); },
  GT:function(){ return fH3('#4997D0','#FFFFFF','#4997D0') + fC(15,10,2.6,'#8C5B2E') + fC(15,10,1.4,'#4C7A34'); },
  GY:function(){ return fBg('#009E49') + '<polygon points="0,0 26,10 0,20" fill="#FCD116"/>' + '<polygon points="0,2.4 20,10 0,17.6" fill="#CE1126"/>' + '<polygon points="0,0 9,10 0,20" fill="#000000"/>'; },
  HT:function(){ return fH(['#00209F','#D21034']) + fR(11,6.6,8,6.8,'#FFFFFF') + fC(15,10,1.6,'#009E49'); },
  HN:function(){ var s = fH3('#0073CF','#FFFFFF','#0073CF'), i; for(i=0;i<5;i++) s += fStar(9.4+i*2.8, 10, .9, '#0073CF'); return s; },
  MS:function(){ return fEnsign('#00A2E8'); },
  NI:function(){ return fH3('#0067C6','#FFFFFF','#0067C6') + fC(15,10,2.4,'#D4AF37'); },
  PR:function(){ var s = fH(['#EF3340','#FFFFFF','#EF3340','#FFFFFF','#EF3340']) ; return s + '<polygon points="0,0 11.4,10 0,20" fill="#00205B"/>' + fStar(4,10,2.6,'#FFFFFF'); },
  KN:function(){ return fBg('#009E60') + '<polygon points="0,20 30,0 30,6 4,20" fill="#000000"/><polygon points="0,20 30,0 30,3 2,20" fill="#FCD116"/>' + fStar(8,5.6,1.6,'#FFFFFF') + fStar(12,9.4,1.6,'#FFFFFF'); },
  LC:function(){ return fBg('#65CFFF') + '<polygon points="15,4 20.6,16 9.4,16" fill="#FCD116"/><polygon points="15,7.6 18.4,15 11.6,15" fill="#000000"/>'; },
  VC:function(){ return fV(['#002674','#FCD116','#009E60']) + '<polygon points="15,6 17.4,9 15,12 12.6,9" fill="#009E60"/><polygon points="15,9.6 17.4,12.6 15,15.6 12.6,12.6" fill="#009E60"/>'; },
  SR:function(){ return fH(['#377E3F','#FFFFFF','#B40A2D','#FFFFFF','#377E3F'],[2,1,2,1,2]) + fStar(15,10,2.8,'#ECC81D'); },
  TT:function(){ return fBg('#CE1126') + '<path d="M2,20L28,0" stroke="#FFFFFF" stroke-width="6"/><path d="M2,20L28,0" stroke="#000000" stroke-width="3.6"/>'; },
  TC:function(){ return fEnsign('#FCD116'); },
  VI:function(){ return fBg('#FFFFFF') + fR(0,0,30,5.6,'#0033A0') + fR(0,14.4,30,5.6,'#0033A0') + '<polygon points="15,6.4 17.4,9.8 15,13.6 12.6,9.8" fill="#CE1126"/><circle cx="10" cy="10" r="1.4" fill="#FCD116"/><circle cx="20" cy="10" r="1.4" fill="#FCD116"/>'; },
  /* --- África (resto) --- */
  BW:function(){ return fBg('#6DA9D2') + fR(0,7.4,30,1.4,'#FFFFFF') + fR(0,8.8,30,2.4,'#000000') + fR(0,11.2,30,1.4,'#FFFFFF'); },
  BI:function(){ return fBg('#CE1126') + '<path d="M0,0L30,20M30,0L0,20" stroke="#FFFFFF" stroke-width="3"/>' + fC(15,10,4,'#FFFFFF') + fStar(13.6,10,1.2,'#CE1126') + fStar(16.4,10,1.2,'#CE1126') + fStar(15,8.4,1.2,'#CE1126'); },
  CF:function(){ return fH(['#003082','#FFFFFF','#289728','#FFCE00']) + fR(11.8,0,6.4,20,'#D21034') + fStar(14.6,3,1.7,'#FFCE00'); },
  TD:function(){ return fV3('#002664','#FECB00','#C60C30'); },
  KM:function(){ return fH(['#FFC61E','#FFFFFF','#CE1126','#3A75C4']) + '<polygon points="0,0 12.6,10 0,20" fill="#009543"/>' + fMoon(6.2,10,2.6,2.1,.8,0,'#FFFFFF') + fStar(9.4,7.6,.9,'#FFFFFF') + fStar(10.4,10,.9,'#FFFFFF') + fStar(9.4,12.4,.9,'#FFFFFF'); },
  CG:function(){ return fBg('#DC241F') + '<polygon points="0,0 30,0 0,20" fill="#009543"/>' + '<path d="M0,20L30,0" stroke="#FBDE4A" stroke-width="4.6"/>'; },
  DJ:function(){ return fBg('#6AB2E7') + fR(0,10,30,10,'#12AD2B') + '<polygon points="0,0 12.4,10 0,20" fill="#FFFFFF"/>' + fStar(4.8,10,2.4,'#D7141A'); },
  GQ:function(){ return fH(['#3E9A00','#FFFFFF','#E32118']) + '<polygon points="0,0 10,10 0,20" fill="#0073CE"/>' + '<path d="M13,15v-4M13,11l-2.4-1M13,11l2.4-1M13,13.4l-2.4.8M13,13.4l2.4.8" stroke="#7A4B16" stroke-width="1" fill="none"/>'; },
  ER:function(){ return fBg('#12AD2B') + '<polygon points="0,20 30,20 0,10" fill="#4189DD"/>' + '<polygon points="0,0 0,20 22,10" fill="#EA0437"/>' + '<path d="M3,8.4a5,5 0 016.4,3.4" stroke="#FFC726" stroke-width="1.2" fill="none"/>'; },
  SZ:function(){ return fH(['#3E5EB9','#FFD900','#B10C0C','#FFD900','#3E5EB9'],[3,1,6,1,3]) + '<path d="M12,10l3-3 3,3-3,3z" fill="#000000"/><path d="M12,10l3-2.2 3,2.2-3,2.2z" fill="#FFFFFF"/><rect x="12.4" y="9.5" width="5.2" height="1" fill="#B10C0C"/>'; },
  ET:function(){ return fH(['#078930','#FCDD09','#DA121A']) + fC(15,10,3.6,'#0F47AF') + fStar(15,10,2.2,'#FCDD09'); },
  GW:function(){ return fH(['#FCD116','#CE1126']) + fR(0,0,9,20,'#009E49') + fStar(4.5,10,2.6,'#000000'); },
  KE:function(){ return fH(['#000000','#BB0000','#006600'],[3,3,3]) + fR(0,6.2,30,1,'#FFFFFF') + fR(0,12.8,30,1,'#FFFFFF') + '<path d="M15,6.6c-1.6,2-1.6,4.8 0,6.8 1.6-2 1.6-4.8 0-6.8z" fill="#BB0000" stroke="#FFFFFF" stroke-width=".7"/>'; },
  LS:function(){ return fH3('#00209F','#FFFFFF','#009543') + '<ellipse cx="15" cy="9.4" rx="3.6" ry="1.6" fill="#000000"/>'; },
  LR:function(){ var s = fBg('#FFFFFF'), i; for(i=0;i<6;i++) s += fR(0, i*20/11*2, 30, 20/11, '#BF0A30'); return s + fR(0,0,12,10,'#002868') + fStar(6,5,2.6,'#FFFFFF'); },
  LY:function(){ return fH3('#E70013','#000000','#239E46') + fMoon(13.2,10,3.2,2.5,1,0,'#FFFFFF') + fStar(17.2,10,1.7,'#FFFFFF'); },
  MG:function(){ return fR(0,0,30,10,'#FC3D32') + fR(0,10,30,10,'#007E3A') + fR(0,0,10,20,'#FFFFFF'); },
  MW:function(){ return fH3('#000000','#CE1126','#339E35') + '<path d="M9,10a6,6 0 0112,0z" fill="#CE1126"/>'; },
  MU:function(){ return fH(['#EA2839','#1A206D','#FFD500','#00A551']); },
  MZ:function(){ return fH(['#009739','#000000','#FCD400'],[3,3,2]) + fR(0,12.4,30,1.4,'#FFFFFF') + '<polygon points="0,0 12,10 0,20" fill="#D21034"/>' + fStar(4.6,10,2.6,'#FCD400') + '<path d="M3.4,5.6v5.4" stroke="#FFFFFF" stroke-width=".9"/>'; },
  NA:function(){ return fBg('#003580') + '<path d="M0,20L30,0" stroke="#FFFFFF" stroke-width="9"/><path d="M0,20L30,0" stroke="#D21034" stroke-width="6"/>' + fC(7,6.4,2.6,'#FFCE00') + '<path d="M7,4.8l.8,1.8 2-.3-1.4,1.5.8,1.8-1.8-1-1.8,1 .8-1.8-1.4-1.5 2,.3z" fill="#003580"/>'; },
  RW:function(){ return fH(['#00A1DE','#FAD201','#20603D'],[2,1,1]) + fC(20,7.6,2.4,'#E5BE01'); },
  ST:function(){ return fH(['#12AD2B','#FFCE00','#12AD2B'],[2,1,2]) + '<polygon points="0,0 10,10 0,20" fill="#D21034"/>' + fStar(5.4,7.4,1.4,'#000000') + fStar(6.8,12.6,1.4,'#000000'); },
  SEY:function(){ return '<polygon points="0,20 12,0 16,0" fill="#003F87"/><polygon points="0,20 16,0 21,0" fill="#FCD856"/><polygon points="0,20 21,0 25,0" fill="#D62828"/><polygon points="0,20 25,0 30,0" fill="#FFFFFF"/><polygon points="0,20 30,0 30,20" fill="#007A3D"/>'; },
  SL:function(){ return fH3('#1EB53A','#FFFFFF','#0072C6'); },
  SO:function(){ return fBg('#4189DD') + fStar(15,10,5,'#FFFFFF'); },
  SS:function(){ return fH(['#000000','#DA121A','#078930'],[2,1,2]) + fR(0,6.2,30,1,'#FFFFFF') + fR(0,12.8,30,1,'#FFFFFF') + '<polygon points="0,0 12,10 0,20" fill="#0F47AF"/>' + fStar(4.6,10,2.4,'#FCDD09'); },
  SD:function(){ return fH3('#D21034','#FFFFFF','#000000') + '<polygon points="0,0 12,10 0,20" fill="#007229"/>'; },
  TZ:function(){ return fBg('#1EB53A') + '<polygon points="0,20 30,0 30,20" fill="#00A3DD"/>' + '<path d="M0,20L30,0" stroke="#000000" stroke-width="7.4"/><path d="M0,20L30,0" stroke="#FCD116" stroke-width="2.2"/>'; },
  UG:function(){ return fH(['#000000','#FCDC04','#D90000','#000000','#FCDC04','#D90000'],[2,2,2,2,2,2]) + fC(15,10,4.2,'#FFFFFF') + '<path d="M13.2,12.4l1.8-3 1.8,3z" fill="#000000"/>'; },
  ZM:function(){ return fBg('#198A00') + '<path d="M20,6c-2.6.6-3.4 3-2.6 5 .4-1.8 1.6-2.6 3.2-3.4 1.6-.8 1.6-2.4.4-3.2-.4.6-.6 1.2-1 1.6z" fill="#EF7D00"/>' + fR(19,13,3.4,7,'#DE2010') + fR(22.4,13,3.4,7,'#000000') + fR(25.8,13,3.4,7,'#EF7D00'); },
  ZW:function(){ return fH(['#006400','#FFD200','#D40000','#000000','#D40000','#FFD200','#006400']) + '<polygon points="0,0 10,10 0,20" fill="#FFFFFF"/>' + fStar(3.4,10,2.4,'#D40000') + '<path d="M1.8,8.4l1-1.4 1,1.4z" fill="#FFD200"/>'; },
  /* --- Asia (resto) --- */
  AF:function(){ return fV3('#000000','#D32011','#007A36') + fC(15,10,2.2,'#FFFFFF') + fC(15,10,1.4,'#D32011'); },
  BH:function(){ return fBg('#FFFFFF') + '<polygon points="10,0 13,1.4 10,2.8 13,4.2 10,5.6 13,7 10,8.4 13,9.8 10,11.2 13,12.6 10,14 13,15.4 10,16.8 13,18.2 10,19.6 10,20 30,20 30,0" fill="#CE1126"/>'; },
  BD:function(){ return fBg('#006A4E') + fC(12.6,10,5,'#F42A41'); },
  BT:function(){ return fBg('#FFD520') + '<polygon points="0,20 30,0 30,20" fill="#FF4E12"/>' + '<path d="M6,12c3-2 6-1 7,1 1-2 4-2 6,0 1,1 .6,2.6-1,3-2.6.6-5.4-.6-7-2-1.4,1.4-3.6,1.4-5,0z" fill="#FFFFFF"/>'; },
  BN:function(){ return fBg('#F7E017') + '<path d="M0,0L30,0 30,3 0,17z" fill="#000000"/><path d="M0,3L30,17 30,20 0,6z" fill="#FFFFFF"/>' + fC(15,10,2.6,'#CE1126'); },
  KH:function(){ return fH(['#032EA1','#E00025','#032EA1'],[1,2,1]) + '<path d="M10,14v-3h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v3z" fill="#FFFFFF"/>'; },
  GU:function(){ return fBg('#0072CE') + '<rect x="1" y="1" width="28" height="18" fill="none" stroke="#C8102E" stroke-width="2"/>' + fC(15,10,3,'#FFFFFF') + fC(15,10,1.6,'#0072CE'); },
  HK:function(){ var s = fBg('#DE2910'), i; for(i=0;i<5;i++){ var a=i*2*Math.PI/5; s += fC(15+2.2*Math.cos(a),10+2.2*Math.sin(a),1.2,'#FFFFFF'); } return s + fC(15,10,.7,'#DE2910'); },
  IN:function(){ return fH3('#FF9933','#FFFFFF','#138808') + fC(15,10,2.8,'#FFFFFF') + '<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".8"/>' + '<path d="M15,7.4v5.2M12.4,10h5.2M13.2,8.2l3.6,3.6M16.8,8.2l-3.6,3.6" stroke="#000080" stroke-width=".4"/>'; },
  ID:function(){ return fH(['#CE1126','#FFFFFF']); },
  IQ:function(){ return fH3('#CE1126','#FFFFFF','#000000') + '<path d="M9,6.4l1.2,2.2h-2.4z" fill="#007A3D"/><path d="M15,6.4l1.2,2.2h-2.4z" fill="#007A3D"/><path d="M21,6.4l1.2,2.2h-2.4z" fill="#007A3D"/>'; },
  JO:function(){ return fH3('#000000','#FFFFFF','#007A3D') + '<polygon points="0,0 12.4,10 0,20" fill="#CE1126"/>' + fStar(4.4,10,1.7,'#FFFFFF'); },
  KW:function(){ return fH3('#007A3D','#FFFFFF','#CE1126') + '<polygon points="0,0 7,6 7,14 0,20" fill="#000000"/>'; },
  KG:function(){ return fBg('#E8112D') + fC(15,10,4,'#FFEF00') + '<path d="M15,6.4v1.6M15,12v1.6M11.4,10h1.6M17,10h1.6M12.6,7.6l1.2,1.2M16.2,11.2l1.2,1.2M17.4,7.6l-1.2,1.2M13.8,11.2l-1.2,1.2" stroke="#E8112D" stroke-width=".7"/>'; },
  LA:function(){ return fH(['#CE1126','#002868','#CE1126'],[1,2,1]) + fC(15,10,3.6,'#FFFFFF'); },
  LB:function(){ return fH(['#EE161F','#FFFFFF','#EE161F'],[1,2,1]) + '<path d="M15,5.6l1.4,2.4h1.2l-1.6,1.4.6,2.2-1.6-1.2-1.6,1.2.6-2.2-1.6-1.4h1.2z" fill="#00A651"/>'; },
  MO:function(){ return fBg('#00785E') + '<path d="M15,12.6c-2.6,0-4.4-1.4-4.4-3.2 0-1.4 1.2-2.4 2.6-2.4M15,12.6c2.6,0 4.4-1.4 4.4-3.2 0-1.4-1.2-2.4-2.6-2.4" stroke="#FFFFFF" stroke-width=".9" fill="none"/>' + fStar(12,5.4,.9,'#FFFFFF') + fStar(18,5.4,.9,'#FFFFFF') + fC(15,5,.6,'#FFFFFF'); },
  MY:function(){ var s = fBg('#FFFFFF'), i; for(i=0;i<7;i++) s += fR(0, i*20/14, 30, 20/14, '#CC0001'); return s + fR(0,0,15,10,'#010066') + fMoon(6.4,5,2.6,2.1,.8,0,'#FFCC00') + fStar(10,5,1.7,'#FFCC00'); },
  MV:function(){ return fBg('#D21034') + fR(3.4,4.4,23.2,11.2,'#007E3A') + fMoon(15,10,3.4,2.7,1,0,'#FFFFFF'); },
  MN:function(){ return fV3('#DA2032','#0066B3','#DA2032') + fC(8,10,1.6,'#FFD900') + '<path d="M8,4v3M6.6,5.2h2.8M6.6,7h2.8M8,13v3M6.6,14.2h2.8M6.6,16h2.8" stroke="#FFD900" stroke-width=".8"/>'; },
  MM:function(){ return fH3('#FECB00','#34B233','#EA2839') + fStar(15,10,4.4,'#FFFFFF'); },
  NP:function(){ return '<polygon points="2,1 2,19 21,19 21,11 27,11 27,1" fill="#DC143C" stroke="#003893" stroke-width="1.6"/>' + fC(8.4,6,1.5,'#FFFFFF') + '<path d="M5.6,12.6a3,3 0 016,0z" fill="#FFFFFF"/>'; },
  KP:function(){ return fBg('#024FA2') + fR(0,4.2,30,11.6,'#ED1C27') + fR(0,2.6,30,1.6,'#FFFFFF') + fR(0,15.8,30,1.6,'#FFFFFF') + fC(9.6,10,3.4,'#FFFFFF') + fStar(9.6,10,2,'#ED1C27'); },
  OM:function(){ return fH(['#FFFFFF','#CE1126','#008000'],[1,1,1]) + fR(0,0,7.4,20,'#CE1126') + '<path d="M9,7l2-2 2,2M10,9h2M9,7v4h4V7" stroke="#FFFFFF" stroke-width=".7" fill="none"/>'; },
  PK:function(){ return fBg('#01411C') + fR(0,0,7.4,20,'#FFFFFF') + fMoon(17,10,4.2,3.4,1.2,0,'#FFFFFF') + fStar(21.4,7.4,1.6,'#FFFFFF'); },
  PS:function(){ return fH3('#000000','#FFFFFF','#007A3D') + '<polygon points="0,0 10.4,10 0,20" fill="#CE1126"/>'; },
  PH:function(){ return fBg('#0038A8') + fR(0,10,30,10,'#CE1126') + '<polygon points="0,0 12,10 0,20" fill="#FFFFFF"/>' + fC(4.4,10,1.8,'#FCD116') + fStar(4.4,5,.9,'#FCD116') + fStar(4.4,15,.9,'#FCD116') + fStar(8.4,10,.9,'#FCD116'); },
  SG:function(){ return fH(['#EF3340','#FFFFFF']) + fMoon(7,5,2.8,2.3,.9,0,'#FFFFFF') + fStar(11.4,2.8,.9,'#FFFFFF') + fStar(13.4,5,.9,'#FFFFFF') + fStar(11.4,7.2,.9,'#FFFFFF') + fStar(9.4,5,.9,'#FFFFFF'); },
  LK:function(){ return fBg('#FFB700') + fR(2,2,26,16,'#8D153A') + fR(2,2,5.2,16,'#00534E') + fR(7.2,2,3.2,16,'#EB7400') + '<path d="M17,8.4c1.4-.8 3-.2 3.4,1 .4 1.2-.4,2.4-1.8,2.8-1.2.4-2.4,0-3-.8" fill="none" stroke="#FFB700" stroke-width="1.2"/>' + fStar(24,6,1.2,'#FFB700'); },
  SY:function(){ return fH3('#CE1126','#FFFFFF','#000000') + fStar(11,10,1.4,'#007A3D') + fStar(19,10,1.4,'#007A3D'); },
  TW:function(){ return fBg('#FE0000') + fR(0,0,15,10,'#000095') + fC(7.5,5,2.6,'#FFFFFF') + fC(7.5,5,1.7,'#000095'); },
  TJ:function(){ return fH(['#CC0000','#FFFFFF','#006600'],[2,1,2]) + fC(15,7,1.6,'#F8C300') + fStar(15,10,.9,'#F8C300'); },
  TH:function(){ return fH(['#A51931','#F4F5F8','#2D2A4A','#F4F5F8','#A51931'],[1,1,2,1,1]); },
  TL:function(){ return fBg('#DC1F26') + '<polygon points="0,0 0,20 13,10" fill="#FFC726"/><polygon points="0,0 7.4,10 0,20" fill="#000000"/>' + fStar(4.6,10,1.8,'#FFFFFF'); },
  TM:function(){ var s = fBg('#00843D') + fR(7,0,3.4,20,'#D22630'), i; for(i=0;i<5;i++) s += '<rect x="8" y="'+(2+i*3.2)+'" width="1.4" height="1.4" fill="#FFFFFF"/>'; return s + fMoon(17,7,2.4,1.9,.8,0,'#FFFFFF') + fStar(20.4,4.8,1.1,'#FFFFFF') + fStar(20.4,7.4,1.1,'#FFFFFF') + fStar(20.4,10,1.1,'#FFFFFF') + fStar(20.4,12.6,1.1,'#FFFFFF'); },
  UZ:function(){ return fH(['#0099B5','#FFFFFF','#1EB53A'],[2,1,2]) + fR(0,6.6,30,.6,'#CE1126') + fR(0,12.8,30,.6,'#CE1126') + fMoon(6.4,4.6,3,2.4,1,0,'#FFFFFF') + fStar(13,2.8,1.3,'#FFFFFF') + fStar(16.4,4.6,1.3,'#FFFFFF') + fStar(13,6.4,1.3,'#FFFFFF'); },
  VN:function(){ return fBg('#DA251D') + fStar(15,10,5.6,'#FFFF00'); },
  YE:function(){ return fH3('#CE1126','#FFFFFF','#000000'); },

  /* --- Oceanía --- */
  AS:function(){ return fBg('#002868') + '<polygon points="30,0 14,10 30,20" fill="#BF0A30"/>' + '<polygon points="24,6 27,10 24,14 21,10" fill="#FFFFFF"/>'; },
  CK:function(){ var s = fBg('#00247D') + fJack(0,0,15,10), i; for(i=0;i<8;i++){ var a=i*Math.PI/4; s += fStar(21+4*Math.cos(a), 9+3.4*Math.sin(a), 1, '#FFFFFF'); } return s; },
  FJ:function(){ return fBg('#68BFE6') + fJack(0,0,15,10) + fR(20,4,6,7,'#FFFFFF') + fR(20.8,4.8,4.4,5.4,'#CE1126') + '<path d="M22,6h2v2h-2z" fill="#FFFFFF"/>'; },
  NC:function(){ return fH(['#002D6E','#CE1126','#002D6E'],[1,1,1]) + fC(9,10,2.4,'#FFFFFF') + '<path d="M9,7.6v4.8M7.6,8.8h2.8M7.6,11.2h2.8" stroke="#002D6E" stroke-width=".7"/>'; },
  PG:function(){ return '<polygon points="0,0 30,0 0,20" fill="#CE1126"/><polygon points="30,0 30,20 0,20" fill="#000000"/>' + '<path d="M20,6c2,2 2,5 0,7" stroke="#FFD100" stroke-width="1.4" fill="none"/>' + fStar(24,3.6,.9,'#FFFFFF') + fStar(26.4,6,1.1,'#FFFFFF') + fStar(24,8.4,.9,'#FFFFFF'); },
  WS:function(){ return fBg('#CE1126') + fR(0,0,30,8.4,'#002868') + fStar(7,4,.9,'#FFFFFF') + fStar(10.4,4,.9,'#FFFFFF') + fStar(8.6,6.4,.9,'#FFFFFF') + fStar(12.6,6.4,.9,'#FFFFFF') + fStar(15,4,.9,'#FFFFFF'); },
  SB:function(){ return fBg('#0051BA') + '<polygon points="0,20 30,0 30,20" fill="#215B33"/>' + '<path d="M0,20L30,0" stroke="#FCD116" stroke-width="2.4"/>' + fStar(7,5,.9,'#FFFFFF') + fStar(11,4,.9,'#FFFFFF') + fStar(15,3.4,.9,'#FFFFFF') + fStar(9,8,.9,'#FFFFFF') + fStar(6,10.6,.9,'#FFFFFF'); },
  PF:function(){ return fH(['#CE1126','#FFFFFF','#CE1126'],[1,2,1]) + fC(15,10,3.2,'#FFFFFF') + fC(15,10,2.2,'#CE1126') + '<path d="M12.4,10h5.2M15,7.4v5.2" stroke="#FFFFFF" stroke-width=".6"/>'; },
  TO:function(){ return fBg('#C10000') + fR(0,0,12,10,'#FFFFFF') + fR(4.6,0,2.8,10,'#C10000') + fR(0,3.8,12,2.8,'#C10000'); },
  VU:function(){ return fBg('#009543') + '<polygon points="0,0 30,0 0,20" fill="#D21034"/>' + '<path d="M0,0L16,10 0,20" stroke="#000000" stroke-width="4"/><path d="M0,0L16,10 0,20" stroke="#FDCE12" stroke-width="2"/>' + fC(6,10,2,'#FDCE12') + '<path d="M6,8.4l1.6,1.6-1.6,1.6-1.6-1.6z" fill="#009543"/>'; },
  MC:function(){ return fH(['#CE1126','#FFFFFF']); },
  VA:function(){ return fV(['#FFE000','#FFFFFF']) + '<path d="M11.6,7.6l2.6,2.6M18.4,7.6l-2.6,2.6" stroke="#C8B400" stroke-width="1.2"/><circle cx="15" cy="11.6" r="1.4" fill="#C8B400"/>'; },
  NR:function(){ return fBg('#002B7F') + fR(0,8,30,2.4,'#FFC61E') + fStar(8,14.6,1.9,'#FFFFFF'); },
  TV:function(){ var s = fBg('#5B97B1') + fJack(0,0,15,10), i; for(i=0;i<9;i++){ var a=-Math.PI/2+i*2*Math.PI/9; s += fStar(22+5.2*Math.cos(a), 10.6+5.6*Math.sin(a), 1.05, '#FFCE00'); } return s; },
  PW:function(){ return fBg('#4AADD6') + fC(12.4,10,4.4,'#FFDE00'); },
  MH:function(){ return fBg('#003893') + '<path d="M0,20L30,0" stroke="#FFFFFF" stroke-width="4.4"/><path d="M0,20L30,0" stroke="#DD7500" stroke-width="2.4"/>' + fStar(7,5.6,2.6,'#FFFFFF'); },
  FM:function(){ return fBg('#6797D5') + fStar(15,5.4,1.5,'#FFFFFF') + fStar(15,14.6,1.5,'#FFFFFF') + fStar(8.6,10,1.5,'#FFFFFF') + fStar(21.4,10,1.5,'#FFFFFF'); },
  KI:function(){ return fR(0,0,30,11,'#CE1126') + fR(0,11,30,9,'#003F87') + '<path d="M2,11q3-3 6,0t6,0 6,0 6,0" stroke="#FFFFFF" stroke-width="1.4" fill="none"/><path d="M2,13.6q3-3 6,0t6,0 6,0 6,0" stroke="#FFFFFF" stroke-width="1.4" fill="none"/>' + '<path d="M12,8.6c1.6-2 4-2 5,.4.8-1.4 2.4-1.4 3.4-.4-1.2.2-1.6.8-2 1.6l1.6,1.2-1.8.2.4,1.6-1.8-1-1.4,1.2-.2-1.6-1.6.2 1-1.4c-1-.4-1.8-1-2.4-2z" fill="#FFD100"/>'; }


};

function flagSVG(code, w){
  var h = Math.round(w * 2 / 3), g = FLAGS[code] ? FLAGS[code]() : '<rect width="30" height="20" rx="2.5" fill="#33456b"/><text x="15" y="14.2" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700" fill="#dce6fb">'+code+'</text>';
  return '<svg class="flag" width="'+w+'" height="'+h+'" viewBox="0 0 30 20" aria-label="'+(PAISES[code]||code)+'">'+g+'</svg>';
}
if(typeof window!=='undefined'){window.PAISES=PAISES;window.FLAGS=FLAGS;window.flagSVG=flagSVG;}
if(typeof module!=='undefined'){module.exports={PAISES:PAISES,FLAGS:FLAGS,flagSVG:flagSVG};}

/* Gales e Irlanda del Norte (XN: NI es Nicaragua) */
PAISES.WA='Gales';PAISES.XN='Irlanda del Norte';
FLAGS.WA=function(){return '<rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#00a650"/><path d="M7 13l3-3-2-3 4 2 2-4 2 3 4-2-1 3 5 1-5 2 2 3-4-1-1 3-2-3-4 2 1-3z" fill="#d30731"/>'};
FLAGS.XN=function(){return '<rect width="30" height="20" fill="#fff"/><path d="M13 0h4v8h13v4H17v8h-4v-8H0V8h13z" fill="#CE1124"/><path d="M15 4.5l1.6 2.8h3.2L18.2 10l1.6 2.7h-3.2L15 15.5l-1.6-2.8h-3.2L11.8 10l-1.6-2.7h3.2z" fill="#fff" stroke="#CE1124" stroke-width=".5"/><circle cx="15" cy="10" r="1.8" fill="#CE1124"/>'};
