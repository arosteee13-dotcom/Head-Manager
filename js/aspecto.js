/* Caras nuevas (mismo dibujo que partido.html). Generado a partir de sus funciones de cabeza, pelo y barba. */
(function(){
const PIELES=["#fee1cd", "#ffc2a2", "#e4a079", "#ba835b", "#84533d"];
function capasCabeza(s){
 const m=f=>'#'+[1,3,5].map(i=>Math.min(255,Math.round(parseInt(s.substr(i,2),16)*f)).toString(16).padStart(2,'0')).join('');
 const linea=m(.48), sombra=m(.87), pelo='#3f241c';
 const oreja=`<path d="M108,392 C62,345 26,385 32,436 C38,494 78,532 124,520 Z" fill="${s}" stroke="${linea}" stroke-width="9" stroke-linejoin="round"/>
<path d="M92,405 C66,388 54,412 60,444 C66,476 82,494 102,492 C92,470 96,436 92,405 Z" fill="${sombra}"/>`;
 const craneo='M376,32 C203,32 98,165 98,345 C98,420 103,470 112,510 C136,607 250,668 376,668 C502,668 616,607 640,510 C649,470 654,420 654,345 C654,165 549,32 376,32 Z';
 const espejo=x=>x+`<g transform="translate(752,0) scale(-1,1)">${x}</g>`;
 return {
  cuello:`<path d="M318,625 L434,625 L436,706 Q376,724 316,706 Z" fill="${s}" stroke="${linea}" stroke-width="9"/>`,
  orejas:espejo(oreja),
  base:`<clipPath id="cr"><path d="${craneo}"/></clipPath><path d="${craneo}" fill="${s}"/>
<g clip-path="url(#cr)"><path d="M90,500 C130,610 250,655 376,655 C502,655 622,610 662,500 L662,690 L90,690 Z" fill="${sombra}" opacity=".55"/></g>
<path d="${craneo}" fill="none" stroke="${linea}" stroke-width="9"/>`,
  cejas:espejo(`<path d="M169,349 C190,315 245,305 303,323 C312,328 310,346 299,347 C255,337 215,338 178,353 C170,356 166,354 169,349 Z" fill="${pelo}"/>`),
  ojos:espejo(`<rect x="209" y="374" width="66" height="84" rx="31" fill="${pelo}"/>`),
  nariz:`<path d="M347,475 Q376,465 405,475 Q396,495 376,495 Q356,495 347,475 Z" fill="${m(.8)}"/>`,
  boca:`<path d="M293,524 Q376,536 459,524 C476,524 474,540 466,552 C446,581 415,595 376,595 C337,595 306,581 286,552 C278,540 276,524 293,524 Z" fill="#fff" stroke="${linea}" stroke-width="10" stroke-linejoin="round"/>
<path d="M289,546 Q310,549 322,561 M463,546 Q442,549 430,561" fill="none" stroke="${linea}" stroke-width="7" stroke-linecap="round"/>`
 };
}
function cabeza(s){return Object.entries(capasCabeza(s)).map(([k,v])=>`<g id="${k}">${v}</g>`).join('')}

const TORSO='M318,664 C270,656 222,676 201,707 C190,724 180,750 166,766 C185,785 210,800 232,806 L240,792 C240,830 234,870 232,898 C300,918 450,918 520,900 C518,870 512,830 512,792 L520,806 C542,800 566,785 584,766 C570,748 560,724 549,707 C528,676 480,656 432,664 C420,690 398,715 376,718 C354,715 330,690 318,664 Z';
const MANGAS='M150,640 H262 C250,700 240,760 240,800 L150,830 Z M600,640 H490 C502,700 512,760 512,800 L600,830 Z';
const oscuro=(h,f)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.substr(i,2),16)*f).toString(16).padStart(2,'0')).join('');
// Peinados: se dibujan en las coordenadas de la muestra y se llevan a la cabeza con PELO_T
const PELO_T='translate(376,668) scale(1.073) translate(-518,-768)';
function tono(h,f){const calido=h==='#f8e04e'&&f<1; // al rubio pollo las sombras le van a ambar, no a verde oliva
 return '#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(h.substr(i,2),16)*(calido&&i===1?Math.pow(f,.45):f)))).toString(16).padStart(2,'0')).join('')}
// borde rizado: une los puntos con pequenas ondas; s>0 abomba hacia fuera
function ondas(pts,paso,s,inicio=true){
 let d=inicio?`M${pts[0]}`:'';
 for(let i=1;i<pts.length;i++){const [ax,ay]=pts[i-1],[bx,by]=pts[i],l=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.round(l/paso)),nx=(by-ay)/l,ny=-(bx-ax)/l;
  for(let k=0;k<n;k++){const x=ax+(bx-ax)*(k+.5)/n,y=ay+(by-ay)*(k+.5)/n;
   d+=` Q${(x+nx*s).toFixed(1)},${(y+ny*s).toFixed(1)} ${(ax+(bx-ax)*(k+1)/n).toFixed(1)},${(ay+(by-ay)*(k+1)/n).toFixed(1)}`}}
 return d;
}
const PEINADOS={
 calvo:['Calvo',()=>''],
 rapado:['Rapado',c=>{
  const id='rp'+c.slice(1), linea=tono(c,.5);
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="20" x2="0" y2="385"><stop offset="0" stop-color="${tono(c,.72)}"/><stop offset=".45" stop-color="${tono(c,.82)}"/><stop offset="1" stop-color="${c}" stop-opacity=".45"/></linearGradient>
<path d="M97,385 L95,340 C96,152 204,25 376,25 C548,25 656,152 657,340 L655,385 L629,387 C627,352 630,330 620,306 C606,290 604,262 604,210 C604,160 590,138 556,130 C500,120 440,140 376,138 C312,140 252,120 196,130 C162,138 148,160 148,210 C148,262 146,290 132,306 C122,330 125,352 123,387 Z" fill="url(#${id})"/>
<path d="M95,350 C92,152 204,25 376,25 C548,25 660,152 657,350" fill="none" stroke="${linea}" stroke-width="9" stroke-linecap="round"/>`;
 },true],
 cortinas:['Cortinas',c=>{
  const linea=tono(c,.48), raiz=tono(c,.6), luz=tono(c,1.18);
  const medio=`<path d="M234,385 L292,405 C280,440 272,480 272,532 C254,505 238,450 234,385 Z" fill="${raiz}" stroke="${linea}" stroke-width="7" stroke-linejoin="round"/>
<path d="M519,106 C494,76 440,66 392,82 C300,110 228,200 200,305 C192,330 186,345 180,362 L196,368 C190,385 184,398 182,407 C196,406 206,402 214,396 C212,412 209,422 207,434 C236,430 258,418 275,400 C278,418 280,432 283,446 C326,415 355,365 368,305 C384,255 420,232 458,236 C488,240 508,262 519,292 Z" fill="${c}" stroke="${linea}" stroke-width="10" stroke-linejoin="round"/>
<path d="M370,285 C386,240 420,226 458,230 C488,234 508,256 519,292 C490,272 470,262 442,262 C412,262 390,270 370,285 Z" fill="${raiz}"/>
<path d="M521,108 C500,104 472,96 445,104 C468,112 482,122 490,136 C470,134 450,136 430,142 C460,148 478,156 488,168 C472,168 456,172 442,182 C478,188 505,225 521,290 Z" fill="${raiz}"/>
<path d="M448,184 C370,172 290,230 250,340 C285,262 355,208 448,184 Z M430,142 C345,140 270,210 232,300 C285,222 350,170 430,142 Z" fill="${luz}"/>
<path d="M360,250 C325,300 320,350 292,412 M300,235 C262,280 240,330 222,388" fill="none" stroke="${raiz}" stroke-width="8" stroke-linecap="round"/>`;
  return medio+`<g transform="translate(1038,0) scale(-1,1)">${medio}</g><path d="M519,122 L519,276" stroke="${raiz}" stroke-width="12"/>`;
 }],
 afroCorto:['Afro corto',c=>{
  const id='ac'+c.slice(1), linea=tono(c,.55);
  const fuera=[[264,500],[240,450],[220,405],[204,355],[198,295],[208,228],[238,170],[288,116],[352,74],[432,47],[518,38],[604,47],[688,76],[754,122],[806,182],[832,250],[840,312],[830,372],[810,422],[796,462],[774,500]];
  const dentro=[[774,500],[766,440],[748,390],[734,335],[698,300],[640,278],[580,270],[518,268],[455,271],[392,278],[342,296],[306,320],[298,375],[276,430],[264,500]];
  const d=ondas(fuera,34,15)+ondas(dentro,28,7,false)+' Z';
  const luz=ondas([[196,345],[198,250],[250,150],[360,62],[518,30],[676,62],[790,150],[842,250],[842,345]],60,10)+ondas([[842,345],[785,270],[700,190],[610,150],[518,142],[425,150],[335,190],[252,270],[196,345]],36,12,false)+' Z';
  const rizos=[[255,250],[300,195],[360,135],[300,265],[400,95],[462,110],[545,105],[600,85],[655,130],[715,150],[750,215],[800,265],[228,315],[812,325],[500,70],[378,165]];
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${tono(c,.72)}"/>
<g clip-path="url(#${id})"><path d="${luz}" fill="${c}"/>
<path d="${rizos.map(([x,y])=>`M${x-20},${y+6} q6,-20 22,-14 q14,4 16,12`).join(' ')}" fill="none" stroke="${tono(c,1.35)}" stroke-width="8" stroke-linecap="round"/></g>
<path d="${d}" fill="none" stroke="${linea}" stroke-width="8" stroke-linejoin="round"/>`;
 }],
 tupe:['Tupé',c=>{
  const id='tp'+c.slice(1), linea=tono(c,.5);
  const d='M262,495 C245,470 232,440 232,410 C224,385 226,365 232,345 C222,315 226,290 248,268 C244,220 248,185 262,160 C272,135 285,125 292,108 C300,88 318,76 342,74 L336,92 C360,70 392,66 425,76 C460,90 480,92 505,88 C560,80 630,92 678,126 C720,155 735,185 735,205 C770,225 800,250 802,290 C812,330 806,370 796,395 C800,430 790,465 772,500 C772,470 768,445 762,425 C748,400 740,375 737,340 C730,305 710,290 680,284 C640,272 590,282 535,286 C480,292 440,280 395,278 C355,278 320,288 302,315 C292,340 294,370 290,395 C272,420 264,455 262,495 Z';
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${c}"/>
<g clip-path="url(#${id})"><path d="M180,330 C260,310 290,250 370,255 C450,262 560,285 640,255 C700,235 725,200 735,205 C715,240 725,275 760,300 L850,330 L850,520 L180,520 Z" fill="${tono(c,.7)}"/>
<path d="M262,175 C300,215 370,255 470,272 C440,235 380,190 300,165 Z M370,135 C450,160 515,215 535,286 C565,235 520,150 405,118 Z M505,120 C585,135 640,195 640,262 C680,195 630,115 540,100 Z" fill="${tono(c,.75)}"/>
<path d="M320,175 C345,215 385,235 425,248 M435,135 C505,150 560,200 585,262 M560,118 C620,135 665,175 678,230 M480,178 C505,200 520,225 525,250 M748,250 C775,270 785,295 785,325" fill="none" stroke="${tono(c,1.35)}" stroke-width="10" stroke-linecap="round"/></g>
<path d="${d}" fill="none" stroke="${linea}" stroke-width="9" stroke-linejoin="round"/>
<path d="M735,205 C715,235 705,265 712,290" fill="none" stroke="${linea}" stroke-width="7" stroke-linecap="round"/>`;
 }],
 mono:['Moño',c=>{
  const id='mn'+c.slice(1), linea=tono(c,.5), luz=tono(c,1.35), osc=tono(c,.72);
  const d='M244,560 C250,540 248,520 246,500 C232,470 230,430 232,400 L234,350 C232,300 244,255 270,225 C310,170 370,130 440,120 C480,108 560,108 598,120 C670,135 735,190 770,250 C795,290 804,345 802,400 L800,455 C790,462 782,470 776,482 C776,500 772,515 766,528 C766,480 766,450 758,425 C742,400 735,370 735,340 C722,305 700,282 668,268 C620,260 580,280 540,282 C490,282 450,262 390,268 C350,272 320,290 305,320 C295,345 295,375 292,400 C275,420 266,450 265,485 C262,515 258,540 244,560 Z';
  const bollo='M430,118 C410,95 415,62 445,50 C460,28 490,18 525,22 C565,22 595,40 602,62 C625,75 620,105 598,120 C560,108 480,108 430,118 Z';
  return `<path d="M428,116 C400,110 378,92 386,58 C392,76 400,82 408,86 C400,100 416,108 432,108 Z" fill="${c}" stroke="${linea}" stroke-width="7" stroke-linejoin="round"/>
<path d="${bollo}" fill="${c}" stroke="${linea}" stroke-width="9" stroke-linejoin="round"/>
<path d="M462,100 C445,75 452,55 470,45 M520,95 C500,70 505,45 528,34 M575,100 C585,80 580,62 565,50" fill="none" stroke="${luz}" stroke-width="9" stroke-linecap="round"/>
<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${c}"/>
<g clip-path="url(#${id})"><path d="M220,330 C300,230 420,245 530,255 C640,245 730,240 820,340 L830,600 L200,600 Z" fill="${osc}"/>
<path d="M300,300 C300,240 360,170 450,125 M390,268 C380,210 420,150 480,122 M560,278 C600,220 590,160 545,122 M668,268 C690,220 650,160 590,128 M760,330 C750,260 700,190 630,140 M250,400 C270,340 290,310 330,285 M785,420 C780,350 760,310 720,280" fill="none" stroke="${linea}" stroke-width="7" stroke-linecap="round"/>
<path d="M350,230 C355,205 370,185 385,172 M430,240 C420,200 428,170 440,150 M465,235 C450,200 455,175 462,160 M600,240 C615,210 612,185 608,170 M660,235 C680,212 682,195 678,182" fill="none" stroke="${luz}" stroke-width="9" stroke-linecap="round"/></g>
<path d="${d}" fill="none" stroke="${linea}" stroke-width="9" stroke-linejoin="round"/>
<path d="M432,116 C480,136 550,136 598,118" fill="none" stroke="${linea}" stroke-width="14" stroke-linecap="round"/>`;
 }],
 ondulado:['Ondulado',c=>{
  const linea=tono(c,.5), raiz=tono(c,.72), luz=tono(c,1.18);
  const atras=`<path d="M262,420 C215,450 170,470 152,515 C148,550 165,580 215,600 C228,625 215,645 190,648 C200,675 225,682 250,672 C255,695 245,712 232,716 C255,728 275,722 285,712 C290,735 290,745 288,752 C325,765 350,745 368,740 C330,715 300,670 288,628 C262,625 235,605 224,575 C215,535 225,505 245,495 Z" fill="${raiz}" stroke="${linea}" stroke-width="9" stroke-linejoin="round"/>`;
  const frente=`<path d="M521,108 C500,82 440,78 385,100 C310,122 260,190 235,235 C200,265 188,310 192,345 C185,385 172,412 136,425 C150,445 168,452 188,452 C170,475 150,490 152,530 C165,520 175,515 188,515 C180,550 190,580 214,598 C212,560 222,530 248,505 C246,535 262,560 298,578 C290,540 286,505 292,465 C300,462 310,462 318,478 C360,450 385,400 390,350 C392,300 410,262 448,250 C480,248 505,265 519,292 Z" fill="${c}" stroke="${linea}" stroke-width="10" stroke-linejoin="round"/>
<path d="M400,285 C415,255 450,238 470,242 C490,248 508,265 519,292 C495,276 475,270 455,268 C432,268 415,272 400,285 Z" fill="${raiz}"/>
<path d="M521,118 C502,125 480,128 432,148 C462,148 485,154 496,168 C470,168 452,176 440,188 C485,186 510,220 521,292 Z" fill="${raiz}"/>
<path d="M440,188 C380,180 325,215 310,265 C295,310 250,325 235,370 C280,345 315,330 335,285 C355,235 390,200 440,188 Z M430,142 C365,135 300,170 275,225 C255,265 220,285 215,325 C250,295 280,285 300,245 C325,190 370,155 430,142 Z" fill="${luz}"/>
<path d="M455,215 C400,215 362,255 360,310 C358,370 320,385 295,420 M330,190 C290,230 298,275 265,310 C232,345 235,395 190,425 M260,365 C255,405 240,430 205,445 M350,335 C352,385 335,425 310,448 M250,455 C225,480 205,490 185,498 M268,475 C268,510 272,530 282,545" fill="none" stroke="${linea}" stroke-width="7" stroke-linecap="round"/>`;
  const espejo=x=>x+`<g transform="translate(1040,0) scale(-1,1)">${x}</g>`;
  return espejo(atras)+espejo(frente)+`<path d="M520,124 L520,278" stroke="${raiz}" stroke-width="12"/>`;
 }],
 mota:['Mota',c=>{
  const id='mt'+c.slice(1), linea=tono(c,.5), osc=tono(c,.75), luz=tono(c,1.22);
  const d='M232,575 C215,560 200,540 208,515 C190,520 172,508 182,490 C170,470 170,455 180,440 C160,452 135,445 132,420 C155,420 172,410 178,392 C150,390 135,362 150,340 C155,355 165,362 180,360 C150,335 155,300 185,295 C175,270 172,250 180,240 C190,252 200,255 214,250 C215,215 245,190 275,192 C262,165 275,130 300,122 C295,142 310,155 335,152 C350,120 395,105 425,115 C450,118 465,115 470,110 C462,98 452,92 444,90 C460,68 495,72 505,95 C512,108 525,118 532,120 C535,95 560,85 575,92 C595,80 620,90 628,102 C600,102 588,112 592,125 C640,108 680,125 690,155 C715,162 740,160 752,145 C772,165 765,190 745,195 C775,195 800,225 798,250 C820,270 850,270 858,258 C870,285 850,305 830,305 C865,315 870,355 850,375 C860,395 875,405 892,402 C888,425 862,435 848,428 C865,450 862,480 845,490 C850,505 858,512 868,515 C855,535 835,532 825,522 C825,545 815,560 800,570 C798,545 790,528 778,515 C775,535 765,552 738,556 C750,525 740,500 740,475 C720,465 712,440 718,420 C690,445 655,435 650,405 C640,415 628,420 615,415 C628,400 628,385 622,372 C600,400 565,405 545,385 C552,420 545,460 505,478 C490,482 475,475 476,462 C505,465 505,440 488,420 C465,415 445,405 440,385 C432,420 410,440 378,432 C385,415 382,405 374,395 C360,425 330,440 305,438 C320,450 305,465 290,465 C280,480 280,495 285,505 C290,525 298,545 290,560 C270,545 255,520 252,500 C235,520 228,545 232,575 Z';
  // cada rizo: media luna oscura + brillo, [x,y,radio,giro]
  const R=[[320,205,46,-30],[440,185,52,-10],[575,180,50,25],[690,225,46,40],[250,280,44,-55],[370,275,50,20],[500,275,48,-35],[610,265,50,30],[760,320,44,55],[220,370,42,-60],[310,330,46,-20],[430,330,44,35],[555,335,50,-15],[690,325,46,-40],[290,400,40,10],[395,385,38,-30],[500,395,42,50],[650,385,40,25],[740,400,42,10],[815,390,36,60],[210,455,32,-30],[800,465,32,35],[505,150,36,0]];
  const rizos=R.map(([x,y,r,g])=>`<g transform="translate(${x},${y}) rotate(${g}) scale(${r/50})"><path d="M-48,8 C-42,-38 28,-55 48,-8 C55,18 35,40 12,32 C35,20 30,-14 4,-18 C-20,-22 -38,-6 -48,8 Z" fill="${osc}" stroke="${linea}" stroke-width="7" stroke-linejoin="round"/><path d="M-36,-18 C-18,-42 18,-44 36,-24" fill="none" stroke="${luz}" stroke-width="12" stroke-linecap="round"/></g>`).join('');
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${c}"/><g clip-path="url(#${id})">${rizos}</g>
<path d="${d}" fill="none" stroke="${linea}" stroke-width="9" stroke-linejoin="round"/>`;
 }],
 rastas:['Rastas',c=>{
  const id='rs'+c.slice(1), linea=tono(c,.45), osc=tono(c,.78), luz=tono(c,1.25);
  // cada rasta: trazo grueso con borde y un brillo fino
  const rasta=(d,w=34)=>`<path d="${d}" fill="none" stroke="${linea}" stroke-width="${w+14}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${luz}" stroke-width="7" stroke-linecap="round" stroke-dasharray="22 30" opacity=".8"/>`;
  const atras=['M500,265 C430,200 310,190 178,122','M530,250 C510,200 515,130 518,70','M550,245 C555,170 580,110 598,54','M545,255 C530,190 495,150 492,105','M565,260 C590,215 630,195 648,152','M610,290 C680,240 730,200 795,156'].map(d=>rasta(d)).join('');
  const base='M300,520 C278,480 272,450 295,420 C300,350 360,275 450,255 C480,235 590,235 625,265 C700,295 750,360 768,440 C778,475 775,500 760,515 C745,475 720,465 660,452 C590,440 520,436 460,448 C390,455 350,470 325,515 C318,530 308,535 300,520 Z';
  const lados=`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="430" x2="0" y2="660"><stop offset="0" stop-color="${osc}"/><stop offset="1" stop-color="${c}" stop-opacity=".25"/></linearGradient>
<path d="M258,665 C250,590 258,510 300,440 L355,455 C318,500 300,540 298,590 C285,610 275,640 272,665 Z M778,665 C786,590 778,510 736,440 L690,450 C722,490 732,530 734,580 C750,605 762,635 764,665 Z" fill="url(#${id})"/>`;
  const delante=['M480,265 C380,240 260,290 150,372','M490,285 C400,280 270,330 188,402','M470,300 C340,310 230,415 148,530','M600,285 C700,340 790,420 872,482','M745,405 C760,420 775,425 790,430','M510,330 C470,300 390,340 370,420 C355,480 320,500 295,550'].map(d=>rasta(d)).join('');
  const surcos='M380,450 C380,380 420,310 485,270 M440,445 C430,380 460,315 505,272 M505,438 C485,370 500,310 525,272 M565,440 C560,370 560,320 550,272 M625,445 C630,370 605,310 575,272 M690,458 C690,390 650,320 595,272 M740,475 C735,410 690,340 615,280';
  return atras+lados+`<path d="${base}" fill="${osc}" stroke="${linea}" stroke-width="9" stroke-linejoin="round"/>
<path d="${surcos}" fill="none" stroke="${linea}" stroke-width="8" stroke-linecap="round"/>`+delante+rasta('M455,258 C510,232 580,235 640,278',26);
 },false,'translate(0,-180)'],
 trenzas:['Trenzas',c=>{
  const id='tz'+c.slice(1), linea=tono(c,.45), fondo=tono(c,.68), eslabon=tono(c,.92), luz=tono(c,1.25);
  const espejo=p=>[1036-p[0],p[1]];
  const P=[[261,335],[282,258],[356,194],[518,166]], H=[[306,338],[348,305],[424,278],[518,270]];
  const fuera=P.concat(P.slice(0,3).reverse().map(espejo)), raiz=H.concat(H.slice(0,3).reverse().map(espejo));
  const bulto=[[240,282],[280,178],[418,116],[618,116],[756,178],[796,282]];
  let trozos='',rayas='';
  for(let i=0;i<6;i++){
   const d=`M${raiz[i]} L${fuera[i]} Q${bulto[i]} ${fuera[i+1]} L${raiz[i+1]} Q${[(raiz[i][0]+raiz[i+1][0])/2+(518-(raiz[i][0]+raiz[i+1][0])/2)*.12,(raiz[i][1]+raiz[i+1][1])/2+30]} ${raiz[i]} Z`;
   const a=[0,1].map(k=>(raiz[i][k]+raiz[i+1][k])/2), b=[0,1].map(k=>.5*bulto[i][k]+.25*(fuera[i][k]+fuera[i+1][k]));
   const g=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI, l=Math.hypot(b[0]-a[0],b[1]-a[1]);
   let e='';
   for(let x=12;x<l-6;x+=25){const s=.7+.4*x/l;
    e+=`<g transform="translate(${x},0) scale(${s.toFixed(2)})"><path d="M-14,-31 C10,-31 25,-16 24,-1 C7,-3 -10,-13 -14,-31 Z M-14,31 C10,31 25,16 24,1 C7,3 -10,13 -14,31 Z" fill="${eslabon}" stroke="${linea}" stroke-width="5" stroke-linejoin="round"/><path d="M-4,-23 Q10,-20 16,-10" fill="none" stroke="${luz}" stroke-width="5" stroke-linecap="round"/></g>`}
   trozos+=`<clipPath id="${id}${i}"><path d="${d}"/></clipPath><path d="${d}" fill="${fondo}"/><g clip-path="url(#${id}${i})"><g transform="translate(${a}) rotate(${g.toFixed(1)})">${e}</g></g><path d="${d}" fill="none" stroke="${linea}" stroke-width="8" stroke-linejoin="round"/>`;
   if(i)rayas+=`M${raiz[i]} L${fuera[i]} `;
  }
  const lado=`<path d="M262,328 L308,332 L308,396 C286,424 272,450 262,478 C257,436 258,380 262,328 Z" fill="url(#${id})"/>`;
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="325" x2="0" y2="480"><stop offset="0" stop-color="${fondo}"/><stop offset="1" stop-color="${c}" stop-opacity=".3"/></linearGradient>
${lado}<g transform="translate(1036,0) scale(-1,1)">${lado}</g>${trozos}<path d="${rayas}" stroke="#f1c9a8" stroke-width="7" stroke-linecap="round" opacity=".55"/>`;
 }],
 crew:['Crew',c=>{
  const id='cr_'+c.slice(1), linea=tono(c,.5), osc=tono(c,.75), luz=tono(c,1.35);
  const d='M247,345 C236,300 238,265 243,245 C248,222 268,205 290,195 L286,178 C300,170 315,165 325,160 L335,135 C352,140 362,135 372,128 L385,120 C400,125 415,115 425,103 C450,112 465,100 485,105 C510,95 535,103 550,105 C575,100 590,112 605,112 L625,125 C640,130 655,128 668,135 L690,150 C700,160 715,168 730,180 L738,198 C750,205 748,215 755,225 C775,232 785,250 784,265 C796,285 796,310 790,340 L732,345 C728,320 715,300 685,292 C640,282 590,305 520,310 C450,305 390,292 350,300 C320,305 305,318 298,345 Z';
  const lado=`<path d="M247,338 L299,338 L299,400 C280,425 265,450 258,478 C248,440 245,385 247,338 Z" fill="url(#${id})"/>`;
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="338" x2="0" y2="475"><stop offset="0" stop-color="${osc}"/><stop offset="1" stop-color="${c}" stop-opacity=".25"/></linearGradient>
${lado}<g transform="translate(1036,0) scale(-1,1)">${lado}</g>
<clipPath id="${id}c"><path d="${d}"/></clipPath><path d="${d}" fill="${c}"/>
<g clip-path="url(#${id}c)"><path d="M230,360 L240,270 C300,240 380,270 450,268 C550,280 660,220 720,235 C745,265 765,275 810,270 L810,370 Z" fill="${osc}"/>
<path d="M300,265 C340,225 390,215 430,225 C390,225 350,240 300,265 Z M370,285 C420,215 490,185 545,185 C490,205 440,240 405,290 Z M470,295 C520,230 590,200 640,200 C590,225 545,255 520,300 Z M585,285 C620,240 660,230 700,235 C665,245 635,265 620,290 Z" fill="${osc}"/>
<path d="M290,230 C320,200 355,188 390,188 M360,160 C410,140 450,145 480,160 M440,240 C470,200 505,180 535,170 M530,255 C560,220 600,200 630,195 M565,140 C610,140 645,160 670,180 M690,250 C720,240 745,255 760,280 M330,275 C350,255 375,245 395,245" fill="none" stroke="${luz}" stroke-width="10" stroke-linecap="round"/></g>
<path d="${d}" fill="none" stroke="${linea}" stroke-width="8" stroke-linejoin="round"/>`;
 }],
 flequillo:['Flequillo',c=>{
  const id='fl'+c.slice(1), linea=tono(c,.5), osc=tono(c,.76), luz=tono(c,1.32);
  const d='M224,445 C205,415 200,375 208,345 C205,310 215,280 225,262 C240,215 275,180 320,155 C350,130 380,122 412,115 L418,95 C440,88 455,95 465,103 C485,110 505,108 520,110 C545,95 575,95 605,105 L612,115 C650,122 690,135 715,160 C750,180 775,205 785,232 C810,255 815,290 810,330 L822,350 C815,385 808,420 790,445 L760,432 L748,452 L725,415 L712,432 L690,385 L675,428 L650,400 L630,435 L612,390 L590,425 L565,405 L545,440 L515,420 L492,442 L470,400 L445,425 L425,385 L405,420 L380,398 L362,425 L355,380 L325,420 L312,400 L290,440 L268,425 L262,450 L240,430 Z';
  const lado=`<path d="M240,420 L285,420 C280,455 268,490 262,520 C245,492 238,455 240,420 Z" fill="url(#${id})"/>`;
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="425" x2="0" y2="520"><stop offset="0" stop-color="${osc}" stop-opacity=".8"/><stop offset="1" stop-color="${c}" stop-opacity=".3"/></linearGradient>
${lado}<g transform="translate(1036,0) scale(-1,1)">${lado}</g>
<clipPath id="${id}c"><path d="${d}"/></clipPath><path d="${d}" fill="${c}"/>
<g clip-path="url(#${id}c)"><path d="M190,360 C300,290 420,330 520,300 C620,330 720,290 840,360 L840,470 L190,470 Z" fill="${osc}"/>
<path d="M245,285 L300,220 L290,262 L335,215 L330,262 L385,205 L372,270 L412,240 L395,290 L370,268 L350,300 L320,262 L295,292 L285,270 Z M505,245 L528,285 L545,240 L548,300 L520,315 Z M585,215 L615,285 L600,305 Z M640,220 L680,265 L690,235 L730,300 L702,308 L678,282 L662,295 L640,262 Z" fill="${luz}" opacity=".75"/>
<path d="M462,120 C420,190 430,300 505,350 M485,160 C475,220 490,280 525,320" fill="none" stroke="${linea}" stroke-width="8" stroke-linecap="round"/></g>
<path d="${d}" fill="none" stroke="${linea}" stroke-width="8" stroke-linejoin="round"/>`;
 }],
 rizado:['Rizado',c=>{
  const id='rz'+c.slice(1), linea=tono(c,.45), raiz=tono(c,.68), luz=tono(c,1.3);
  const d='M232,385 C212,375 205,355 218,340 C195,335 192,310 210,298 C188,285 195,255 222,256 C205,232 222,205 250,210 C242,182 255,155 285,160 C285,135 310,125 330,135 C325,105 345,85 368,90 C370,108 390,108 402,95 C415,75 440,68 462,82 C480,95 485,82 505,62 C525,62 525,78 530,85 C550,60 590,62 602,75 C585,80 588,92 600,95 C630,78 665,90 668,110 C690,85 720,100 712,125 C745,120 780,135 772,165 C800,175 800,205 790,215 C820,210 840,235 820,255 C845,260 858,285 838,295 C852,315 830,335 815,332 C835,355 815,375 790,368 C780,385 755,395 738,385 C715,395 700,385 700,370 C670,395 635,385 628,360 C625,350 622,340 610,335 C590,365 565,375 555,362 C550,390 530,385 538,412 C515,412 498,390 500,370 C488,380 470,375 465,360 C450,375 430,372 425,358 C415,385 385,392 372,372 C355,388 330,390 320,378 C305,395 280,390 285,375 C265,390 240,395 232,385 Z';
  const lado=`<path d="M246,350 L310,355 L308,400 C290,420 270,450 262,480 C248,450 244,400 246,350 Z" fill="url(#${id})"/>`;
  // rizos en forma de C: [x,y,radio,giro,brillo]
  const R=[[300,190,34,-30,1],[380,140,32,20,0],[462,125,34,-10,0],[555,115,34,30,0],[650,140,34,45,1],[735,185,32,50,1],[255,260,32,-60,1],[345,235,36,20,1],[440,200,38,-40,1],[545,190,40,35,0],[620,215,36,70,1],[710,255,36,20,1],[790,285,28,70,1],[240,325,28,-40,1],[320,310,36,-10,1],[405,320,38,25,1],[500,255,34,-80,1],[590,305,38,-25,1],[690,330,36,15,1],[765,340,30,45,1],[370,355,26,10,1],[465,325,30,-20,1],[545,340,32,40,1],[650,355,24,0,1],[280,360,22,-20,1]];
  // mechones en coma que se van solapando de arriba abajo, con las puntas mas claras
  const rizos=R.slice().sort((p,q)=>p[1]-q[1]).map(([x,y,r,g],i)=>{const esp=(x<518)!==(i%4==0)?1:-1, tono1=y>290?1.12:y>200?.98:.86;
   return `<g transform="translate(${x},${y}) rotate(${((x-518)/7+(i%3-1)*22).toFixed(0)}) scale(${(esp*r/31).toFixed(2)},${(r/31).toFixed(2)})"><path d="M-30,-38 C14,-48 46,-14 34,20 C24,48 -10,56 -28,34 C-8,40 10,28 8,10 C6,-10 -16,-14 -30,-38 Z" fill="${tono(c,tono1)}" stroke="${linea}" stroke-width="6" stroke-linejoin="round"/><path d="M-4,-28 C20,-20 30,2 22,22" fill="none" stroke="${tono(c,tono1*1.28)}" stroke-width="7" stroke-linecap="round"/></g>`}).join('');
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="355" x2="0" y2="480"><stop offset="0" stop-color="${tono(c,.55)}"/><stop offset="1" stop-color="${c}" stop-opacity=".35"/></linearGradient>
${lado}<g transform="translate(1036,0) scale(-1,1)">${lado}</g>
<clipPath id="${id}c"><path d="${d}"/></clipPath><path d="${d}" fill="${raiz}"/><g clip-path="url(#${id}c)">${rizos}</g>
<path d="${d}" fill="none" stroke="${linea}" stroke-width="9" stroke-linejoin="round"/>`;
 }],
 melena:['Melena',c=>{
  const id='me'+c.slice(1), linea=tono(c,.42), raiz=tono(c,.66);
  let s=7; const az=()=>(s=(s*16807)%2147483647)/2147483647;   // azar fijo: siempre sale igual
  const fuera=[[520,112],[455,78],[360,96],[278,150],[232,225],[180,300],[166,390],[124,470],[134,545],[104,625],[132,700],[118,765],[165,800],[185,845],[240,830],[285,862],[325,815],[372,790]];
  const dentro=[[372,790],[350,735],[300,690],[272,625],[286,560],[292,495],[316,440],[312,375],[356,330],[398,268],[455,235],[520,222]];
  const d=ondas(fuera,30,13)+ondas(dentro,30,10,false)+' Z';
  const q=(a,k,b,t)=>[0,1].map(i=>(1-t)*(1-t)*a[i]+2*(1-t)*t*k[i]+t*t*b[i]);
  // tirabuzon: sigue una curva serpenteando
  const tira=(a,k,b,amp,paso,fase)=>{let p='',l=0,prev=a;for(let i=0;i<=70;i++){const t=i/70,[x,y]=q(a,k,b,t),[x2,y2]=q(a,k,b,t+.01);
    l+=Math.hypot(x-prev[0],y-prev[1]);prev=[x,y];const n=Math.hypot(x2-x,y2-y)||1,o=Math.sin(l/paso+fase)*amp*Math.min(1,.25+t*2);
    p+=`${i?'L':'M'}${(x-(y2-y)/n*o).toFixed(1)},${(y+(x2-x)/n*o).toFixed(1)}`}return p};
  // caminos del pelo: nacen en la raya y caen hacia fuera
  const F=[[[505,125],[235,110],[180,420]],[[505,130],[270,160],[140,600]],[[510,150],[290,200],[200,500]],[[510,170],[330,180],[250,380]],[[508,200],[390,205],[320,370]],
   [[240,260],[120,500],[150,780]],[[330,230],[200,380],[190,660]],[[370,270],[220,440],[275,590]],[[290,380],[180,520],[230,720]],[[200,470],[130,640],[200,820]],
   [[310,450],[240,560],[285,680]],[[250,560],[220,700],[300,840]],[[270,620],[260,720],[360,775]],[[220,340],[140,420],[135,560]],[[420,150],[260,220],[215,330]]];
  const lado=(id)=>{
   let m='';
   for(let v=0;v<3;v++)for(const [a,k,b] of F){
    const j=()=>(az()-.5)*(v?52:16), p=tira([a[0]+j()*.4,a[1]+j()*.4],[k[0]+j(),k[1]+j()],[b[0]+j(),b[1]+j()],6+az()*6,11+az()*5,az()*6.3);
    const ancho=(v?14:24)+az()*6;
    m+=`<path d="${p}" stroke="${linea}" stroke-width="${(ancho+5).toFixed(1)}" opacity=".5"/><path d="${p}" stroke="url(#${id}g${v})" stroke-width="${ancho.toFixed(1)}"/>`;
    if(v==2)m+=`<path d="${p}" stroke="${tono(c,1.55)}" stroke-width="4" opacity=".55" stroke-dasharray="22 ${(40+az()*50).toFixed(0)}" stroke-dashoffset="${(-az()*90).toFixed(0)}"/>`;
   }
   // puntas sueltas que rompen el contorno
   let puntas='';
   for(const [a,b] of [[[240,240],[196,232]],[[190,330],[140,345]],[[150,450],[106,478]],[[140,560],[92,590]],[[130,680],[104,722]],[[160,780],[140,832]],[[230,825],[222,880]],[[300,830],[322,872]],[[340,110],[304,82]],[[440,88],[420,56]],[[185,390],[128,400]],[[140,620],[106,650]]]){
    const e=[a[0]+(b[0]-a[0])*.62,a[1]+(b[1]-a[1])*.62];
    const p=tira(a,[(a[0]+e[0])/2,(a[1]+e[1])/2-6],e,6,8,az()*6.3);
    puntas+=`<path d="${p}" stroke="${linea}" stroke-width="13"/><path d="${p}" stroke="url(#${id}g1)" stroke-width="8"/>`}
   for(const [a,k,b] of [[[505,215],[390,225],[352,335]],[[352,335],[292,400],[302,500]],[[302,500],[262,570],[282,650]],[[280,620],[300,700],[368,760]]]){
    const p=tira(a,k,b,8,11,az()*6.3);
    m+=`<path d="${p}" stroke="${linea}" stroke-width="25" opacity=".55"/><path d="${p}" stroke="url(#${id}g1)" stroke-width="18"/><path d="${p}" stroke="${tono(c,1.55)}" stroke-width="4" opacity=".55" stroke-dasharray="24 44"/>`}
   const grad=[.82,1,1.14].map((f,v)=>`<linearGradient id="${id}g${v}" gradientUnits="userSpaceOnUse" x1="0" y1="200" x2="0" y2="830"><stop offset="0" stop-color="${tono(c,f)}"/><stop offset=".55" stop-color="${tono(c,f*1.04)}"/><stop offset="1" stop-color="${tono(c,f*1.42)}"/></linearGradient>`).join('');
   return `${grad}<clipPath id="${id}"><path d="${d}"/></clipPath><g fill="none" stroke-linecap="round" stroke-linejoin="round">${puntas}</g><path d="${d}" fill="${raiz}" stroke="${linea}" stroke-width="8" stroke-linejoin="round"/><g clip-path="url(#${id})" fill="none" stroke-linecap="round" stroke-linejoin="round">${m}</g>`;
  };
  return lado(id+'i')+`<g transform="translate(1036,0) scale(-1,1)">${lado(id+'d')}</g>`;
 },false,'translate(518,0) scale(.93,1) translate(-518,0)'],
 afroFade:['Afro fade',c=>{
  const id='af'+c.slice(1), linea=tono(c,.55);
  const d=ondas([[232,385],[210,340],[212,285],[232,228],[276,174],[340,122],[425,90],[518,80],[610,90],[696,122],[760,174],[804,228],[824,285],[826,340],[804,385]],34,13)
   +ondas([[804,385],[748,388],[726,345],[690,308],[620,295],[518,292],[416,295],[346,308],[310,345],[288,388],[232,385]],26,6,false)+' Z';
  const luz=ondas([[200,330],[212,230],[300,135],[420,70],[518,60],[620,70],[736,135],[824,230],[838,330]],60,9)+ondas([[838,330],[770,260],[690,200],[610,180],[518,174],[426,180],[346,200],[266,260],[200,330]],36,11,false)+' Z';
  const rizos=[[268,262],[320,205],[385,165],[465,132],[552,128],[640,160],[712,205],[768,262],[410,118],[600,112],[505,95],[250,315],[786,318],[335,250],[700,250]];
  const lado=`<path d="M240,370 L312,366 L310,398 C288,424 272,455 264,492 C248,455 240,410 240,370 Z" fill="url(#${id}g)"/>`;
  return `<linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="0" y1="375" x2="0" y2="488"><stop offset="0" stop-color="${tono(c,.72)}"/><stop offset="1" stop-color="${c}" stop-opacity=".25"/></linearGradient>
${lado}<g transform="translate(1036,0) scale(-1,1)">${lado}</g>
<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${tono(c,.72)}"/>
<g clip-path="url(#${id})"><path d="${luz}" fill="${c}"/><path d="${rizos.map(([x,y])=>`M${x-18},${y+6} q6,-18 20,-12 q13,4 14,11`).join(' ')}" fill="none" stroke="${tono(c,1.35)}" stroke-width="8" stroke-linecap="round"/></g>
<path d="${d}" fill="none" stroke="${linea}" stroke-width="8" stroke-linejoin="round"/>`;
 }],
 texturado:['Rapado texturado',c=>{
  const id='tx'+c.slice(1), linea=tono(c,.55), base=tono(c,.82);
  // puntas cortas en el borde: s>0 asoman hacia fuera
  const pincho=(pts,paso,s)=>{let d='';for(let i=1;i<pts.length;i++){const [ax,ay]=pts[i-1],[bx,by]=pts[i],l=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.round(l/paso));
   for(let k=0;k<n;k++){const t=(k+.5)/n;d+=` L${(ax+(bx-ax)*t+(by-ay)/l*s).toFixed(1)},${(ay+(by-ay)*t-(bx-ax)/l*s).toFixed(1)} L${(ax+(bx-ax)*(k+1)/n).toFixed(1)},${(ay+(by-ay)*(k+1)/n).toFixed(1)}`}}return d};
  const d='M232,335'+pincho([[232,335],[228,245],[255,175],[305,120],[390,72],[518,54],[640,72],[728,120],[782,175],[806,245],[804,335]],24,5)
   +' L738,345'+pincho([[738,345],[722,290],[680,268],[600,265],[518,286],[436,265],[356,268],[314,290],[298,345]],24,3)+' Z';
  const lado=`<path d="M234,318 L299,322 L298,385 C282,420 268,450 262,495 C244,455 230,400 233,325 Z" fill="url(#${id})"/>`;
  const T=[[300,200],[350,160],[420,125],[500,105],[580,118],[650,150],[715,195],[330,235],[400,190],[470,165],[555,180],[630,215],[700,250],[270,255],[455,225],[540,235],[380,245],[605,155]];
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="325" x2="0" y2="480"><stop offset="0" stop-color="${base}"/><stop offset=".45" stop-color="${c}" stop-opacity=".8"/><stop offset="1" stop-color="${c}" stop-opacity=".25"/></linearGradient>
<path d="${d}" fill="${base}" stroke="${linea}" stroke-width="7" stroke-linejoin="round"/>
${lado}<g transform="translate(1036,0) scale(-1,1)">${lado}</g>
<path d="${T.map(([x,y],i)=>`M${x-13},${y+9} q6,-13 ${22+i%3*4},-${16+i%2*4}`).join(' ')}" fill="none" stroke="${tono(c,1.18)}" stroke-width="8" stroke-linecap="round"/>`;
 }],
 highTop:['High top',c=>{
  const id='hi'+c.slice(1), linea=tono(c,.55), base=tono(c,.68);
  const d=ondas([[238,440],[225,375],[214,290],[222,218],[268,152],[352,100],[455,72],[528,66],[600,72],[705,102],[792,152],[838,218],[846,290],[834,375],[818,440]],38,17)
   +' L742,440 L738,378 Q530,330 322,378 L318,440 Z';
  const borde=ondas([[238,440],[225,375],[214,290],[222,218],[268,152],[352,100],[455,72],[528,66],[600,72],[705,102],[792,152],[838,218],[846,290],[834,375],[822,440]],38,17)+' M742,440 L738,378 Q530,330 322,378 L318,440';
  const luz=ondas([[190,310],[200,190],[300,90],[528,40],[760,90],[862,190],[868,310]],70,10)+ondas([[868,310],[760,272],[650,248],[528,240],[405,248],[295,272],[190,310]],40,14,false)+' Z';
  const rizos=[[280,235],[335,180],[405,135],[480,108],[575,112],[655,140],[730,182],[780,238],[370,230],[455,190],[550,180],[640,215],[700,265],[320,285],[525,135],[250,295],[805,295]];
  const lado=`<path d="M236,412 C262,418 296,420 320,414 L316,478 C298,505 284,540 272,585 C254,545 242,480 236,412 Z" fill="url(#${id}g)"/>`;
  return `<linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="0" y1="440" x2="0" y2="575"><stop offset="0" stop-color="${base}"/><stop offset="1" stop-color="${c}" stop-opacity=".25"/></linearGradient>
<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${base}"/>
<g clip-path="url(#${id})"><path d="${luz}" fill="${tono(c,.9)}"/><path d="${rizos.map(([x,y])=>`M${x-18},${y+6} q6,-18 20,-12 q13,4 14,11`).join(' ')}" fill="none" stroke="${tono(c,1.28)}" stroke-width="8" stroke-linecap="round"/></g>
<path d="${borde}" fill="none" stroke="${linea}" stroke-width="8" stroke-linejoin="round"/>
${lado}<g transform="translate(1060,0) scale(-1,1)">${lado}</g>`;
 },false,'translate(-12,-84)'],
 afroGrande:['Afro grande',c=>{
  const id='ag'+c.slice(1), linea=tono(c,.5);
  let s=11; const az=()=>(s=(s*16807)%2147483647)/2147483647;
  const fuera=[[345,800],[260,785],[195,735],[140,660],[112,590],[90,545],[105,500],[82,420],[115,370],[92,320],[130,290],[160,225],[220,185],[205,135],[275,135],[330,90],[420,55],[518,48],[615,55],[705,90],[790,115],[805,170],[875,235],[905,290],[900,340],[945,390],[925,420],[950,480],[925,550],[945,565],[905,610],[880,680],[835,740],[775,785],[690,800]];
  const dentro=[[690,800],[745,700],[755,610],[790,575],[745,560],[725,490],[680,440],[665,405],[625,440],[610,385],[565,350],[520,385],[465,395],[465,430],[420,425],[400,395],[370,420],[365,450],[330,450],[295,500],[285,580],[245,565],[285,615],[290,700],[345,800]];
  const d=ondas(fuera,52,22)+ondas(dentro,45,11,false)+' Z';
  // rizos repartidos por toda la melena: arco oscuro y, arriba, brillo
  let rizos='';
  for(let y=80;y<790;y+=54)for(let x=95+(y/54%2|0)*30;x<950;x+=62){
   const px=x+(az()-.5)*28, py=y+(az()-.5)*26, r=15+az()*9, g=(az()-.5)*110;
   rizos+=`<g transform="translate(${px.toFixed(0)},${py.toFixed(0)}) rotate(${g.toFixed(0)}) scale(${(r/20).toFixed(2)})"><path d="M-24,4 C-20,-22 22,-24 24,4 C25,18 12,24 4,16" stroke="${linea}" stroke-width="10" opacity=".85"/>${py<460&&az()>.35?`<path d="M-16,-16 q14,-12 30,-2" stroke="${tono(c,1.38)}" stroke-width="8"/>`:''}</g>`}
  return `<linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="0" y2="800"><stop offset="0" stop-color="${tono(c,1.08)}"/><stop offset="1" stop-color="${tono(c,.74)}"/></linearGradient>
<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="url(#${id}g)"/><g clip-path="url(#${id})" fill="none" stroke-linecap="round">${rizos}</g>
<path d="${d}" fill="none" stroke="${linea}" stroke-width="9" stroke-linejoin="round"/>`;
 },false,'translate(518,-78) scale(.92,1) translate(-518,0)'],
 tupeLado:['Tupé de lado',c=>{
  const id='tl'+c.slice(1), linea=tono(c,.5), osc=tono(c,.75), luz=tono(c,1.4);
  const d='M243,566 C225,520 208,440 204,385 L204,350 L186,354 C184,300 205,245 245,200 C262,180 280,168 300,158 C285,148 274,136 268,122 C296,130 330,124 358,108 C400,82 452,68 500,58 C570,44 630,62 668,100 C692,122 708,145 716,172 C760,172 795,195 815,228 C835,262 846,300 852,345 L840,342 C848,400 830,500 782,575 C778,520 772,470 744,440 C732,396 720,354 694,322 L668,300 C620,310 575,318 525,328 C490,312 440,303 390,308 C340,318 305,350 298,390 L296,440 C270,470 258,510 260,575 Z';
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${c}"/>
<g clip-path="url(#${id})"><path d="M180,335 C250,330 300,250 390,232 C480,215 540,250 560,318 L525,340 C440,295 330,300 298,395 L296,600 L180,600 Z M668,300 C700,310 750,380 744,440 C775,470 782,520 782,600 L850,600 L850,350 C790,360 730,320 668,300 Z" fill="${osc}"/>
<path d="M250,318 C290,240 370,200 450,210 C500,215 540,240 560,300 C520,255 440,235 380,250 C320,265 285,285 250,318 Z M318,195 C380,140 480,115 560,140 C610,158 640,200 645,240 C600,185 540,160 470,162 C410,165 360,180 318,195 Z" fill="${tono(c,.82)}"/>
<path d="M300,285 C335,230 400,190 470,183 M345,150 C420,105 540,95 610,140 C640,162 655,190 660,220" fill="none" stroke="${luz}" stroke-width="20" stroke-linecap="round" opacity=".75"/>
<path d="M265,310 C310,235 390,205 460,215 M330,190 C420,130 540,125 610,180 C640,205 650,240 648,275 M400,100 C500,72 620,90 672,150 C692,180 695,215 685,250 M430,240 C500,240 550,270 565,318 M735,225 C770,240 795,270 805,305 M730,280 C755,290 775,315 785,345 M225,385 C245,370 265,350 275,330 M232,440 C250,425 265,400 272,385" fill="none" stroke="${linea}" stroke-width="8" stroke-linecap="round"/>
<path d="M742,215 C778,232 805,262 815,295" fill="none" stroke="${luz}" stroke-width="14" stroke-linecap="round" opacity=".7"/></g>
<path d="${d}" fill="none" stroke="${linea}" stroke-width="9" stroke-linejoin="round"/>
<path d="M716,172 C712,225 695,265 668,300" fill="none" stroke="${linea}" stroke-width="9" stroke-linecap="round"/>`;
 },false,'translate(3,-77)'],
 rizosReflejos:['Rizos reflejos',c=>{
  const id='rr'+c.slice(1), linea=tono(c,.55), raiz=tono(c,.68);
  const mez=(t)=>'#'+[1,3,5].map((i,k)=>Math.round(parseInt(c.substr(i,2),16)*(1-t)+[205,180,155][k]*t).toString(16).padStart(2,'0')).join('');
  const d=ondas([[222,432],[180,420],[160,375],[168,300],[158,262],[185,215],[215,205],[250,160],[285,140],[345,95],[420,85],[505,62],[590,82],[670,85],[715,125],[800,165],[815,210],[868,268],[850,320],[872,385],[850,420],[800,438]],30,17)
   +ondas([[800,438],[748,420],[705,402],[650,425],[600,392],[548,440],[505,400],[450,408],[390,385],[330,420],[280,415],[222,432]],38,-9,false)+' Z';
  const lado=`<path d="M200,405 L300,405 C292,450 285,475 268,500 C258,520 258,545 262,578 C232,540 210,480 200,405 Z" fill="url(#${id})"/>`;
  // rizos: [x,y,radio,giro]
  const R=[[235,250,40,-40],[320,185,42,-25],[405,140,42,10],[500,125,44,-5],[595,140,42,25],[680,180,42,40],[770,240,40,55],[205,340,36,-55],[285,285,44,-15],[360,230,44,30],[450,205,46,-30],[550,200,46,20],[640,245,44,-10],[735,310,42,35],[825,335,34,60],[250,370,38,20],[335,340,44,-35],[425,300,46,15],[515,285,48,-20],[600,320,44,30],[690,370,42,-25],[785,385,34,30],[320,390,30,10],[400,370,36,-15],[480,372,34,20],[555,380,38,-10],[630,385,32,25]];
  // cada rizo es una media luna abierta, con las puntas afinadas y reflejo por fuera
  const rizo=(x,y,r,g,i)=>{const k=r/36, punta=y>300||y<200||x<250||x>780;
   return `<g transform="translate(${x},${y}) rotate(${g}) scale(${(x<518?k:-k).toFixed(2)},${k.toFixed(2)})"><path d="M34,-18 C20,-48 -42,-46 -42,4 C-42,46 18,56 42,12 C24,28 -10,30 -14,4 C-18,-22 10,-34 34,-18 Z" fill="${tono(c,i%3?.98:1.1)}" stroke="${linea}" stroke-width="5" stroke-linejoin="round"/><path d="M-4,-31 C-36,-28 -40,22 -8,34 C4,38 16,36 24,30 C-2,30 -26,18 -27,-2 C-28,-16 -18,-27 -4,-31 Z" fill="${mez(punta?.5:.28)}"/></g>`};
  const rizos=R.slice().sort((p,q)=>p[1]-q[1]).map(([x,y,r,g],i)=>rizo(x,y,r+4,Math.round(60+(x-518)/5+((i*67)%120-60)),i)).join('');
  // rizos sueltos del flequillo y de los bordes
  const sueltos=[[215,235,26,-60],[255,165,24,-30],[345,108,24,-10],[505,80,26,0],[670,104,24,20],[790,180,26,45],[850,285,24,70],[848,390,24,100],[180,300,24,-80],[185,400,24,-110],[310,418,26,20],[385,398,24,-30],[455,408,26,40],[535,428,30,-20],[625,405,26,25],[705,395,24,-35]].map(([x,y,r,g],i)=>rizo(x,y,r+3,x>=310&&x<=705&&y>380?60+g:g,i)).join('');
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="405" x2="0" y2="575"><stop offset="0" stop-color="${tono(c,.55)}"/><stop offset=".5" stop-color="${tono(c,.8)}" stop-opacity=".85"/><stop offset="1" stop-color="${c}" stop-opacity=".2"/></linearGradient>
${lado}<g transform="translate(1036,0) scale(-1,1)">${lado}</g>
<clipPath id="${id}c"><path d="${d}"/></clipPath><path d="${d}" fill="${raiz}"/><g clip-path="url(#${id}c)">${rizos}</g>
<path d="${d}" fill="none" stroke="${linea}" stroke-width="9" stroke-linejoin="round"/>${sueltos}`;
 },false,'translate(3,-77)'],
 rastasLargas:['Rastas largas',c=>{
  const linea=tono(c,.45), osc=tono(c,.7), luz=tono(c,1.25);
  const rasta=(d,col=c,w=38)=>`<path d="${d}" fill="none" stroke="${linea}" stroke-width="${w+12}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${luz}" stroke-width="7" stroke-linecap="round" stroke-dasharray="34 46" opacity=".55" transform="translate(-6,-3)"/>`;
  const espejo=x=>x+`<g transform="translate(1036,0) scale(-1,1)">${x}</g>`;
  // fondo oscuro que cae por detras, a los lados del cuello
  const fondo=`<path d="M270,330 C200,450 185,700 210,850 C250,905 340,910 405,880 L425,848 C370,835 305,795 275,720 C248,640 245,480 270,330 Z" fill="${tono(c,.58)}"/>`;
  // de atras hacia delante: las largas, las intermedias y las que enmarcan la cara
  const atras=['M350,300 C280,420 270,640 300,800 C315,860 345,880 365,905','M330,340 C250,470 240,650 250,780 C255,860 290,930 305,995','M300,370 C230,480 215,660 225,770 C228,840 215,890 212,950'].map(d=>rasta(d,osc)).join('');
  const medias=['M420,240 C300,290 240,420 230,560 C222,680 250,760 265,860','M400,250 C290,300 215,440 205,590 C198,700 205,790 172,890','M430,225 C310,240 230,350 205,470 C190,560 175,640 160,720'].map(d=>rasta(d)).join('');
  // copa: una sola cupula y los mechones salen de la raya sin puntas sueltas
  const id='rl'+c.slice(1);
  const borde='M519,184 C485,142 420,140 372,166 C295,205 240,292 208,418';
  const cupula=borde+' L325,480 C350,385 405,272 519,270 Z';
  const delante=['M545,205 C490,148 400,158 335,215 C285,262 252,335 232,425 C214,510 205,620 200,715','M545,226 C480,178 385,196 312,285 C268,345 245,420 215,500 C196,580 185,690 180,790','M545,246 C475,212 392,240 338,335 C300,415 285,510 250,600','M545,266 C478,240 400,305 364,410 C335,495 305,540 300,615'].map(d=>rasta(d)).join('');
  const copa=`<clipPath id="${id}"><path d="${borde} L0,520 L0,1000 L519,1000 Z"/></clipPath><clipPath id="${id}m"><rect x="0" y="0" width="519" height="1100"/></clipPath>
<g clip-path="url(#${id}m)"><path d="${cupula}" fill="${c}"/><g clip-path="url(#${id})">${delante}</g><path d="${borde}" fill="none" stroke="${linea}" stroke-width="9" stroke-linecap="round"/></g>`;
  return espejo(fondo+atras+medias+copa)+`<path d="M519,186 L519,280" stroke="${linea}" stroke-width="7" stroke-linecap="round"/>`;
 },false,'translate(3,-77)'],
 haciaAtras:['Hacia atrás',c=>{
  const id='ha'+c.slice(1), linea=tono(c,.5), osc=tono(c,.76), luz=tono(c,1.3);
  const d='M262,615 C240,575 222,520 216,450 C208,420 206,370 212,340 C225,270 260,215 318,185 C350,155 410,140 455,140 C495,120 550,120 590,142 C640,140 690,170 708,232 C765,245 812,305 818,370 C826,420 815,480 806,500 C805,545 790,590 766,620 C762,570 752,530 744,495 C754,440 738,375 714,345 L668,316 C620,322 575,338 520,338 C460,338 410,318 345,322 C310,345 285,390 280,450 L286,485 C270,520 262,565 262,615 Z';
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${c}"/>
<g clip-path="url(#${id})"><path d="M150,430 C200,425 250,405 285,370 L285,700 L150,700 Z M860,430 C815,420 770,390 735,350 L730,700 L860,700 Z" fill="${osc}"/>
<path d="M340,325 C380,300 440,290 480,338 C440,330 390,318 340,325 Z M520,338 C540,270 500,210 460,190 C540,205 575,270 560,336 Z M668,316 C690,280 700,260 706,236 C712,285 698,320 668,316 Z" fill="${osc}"/>
<path d="M235,350 C280,280 340,250 420,250 M265,250 C340,190 420,180 500,215 M335,185 C420,145 520,160 575,225 M445,150 C530,140 610,180 630,255 M575,160 C640,170 690,210 690,270 M730,265 C775,290 805,340 805,400 M722,310 C750,335 775,375 780,420" fill="none" stroke="${luz}" stroke-width="22" stroke-linecap="round" opacity=".6"/>
<path d="M225,410 C250,340 300,300 370,295 M232,335 C290,250 370,225 455,250 C490,265 515,295 520,335 M270,265 C350,200 450,190 520,240 C550,265 565,295 565,330 M318,188 C420,150 540,170 595,245 C610,270 612,300 605,322 M455,142 C560,140 650,190 655,270 L650,315 M590,145 C660,165 705,200 708,232 M708,232 C715,275 700,300 672,314 M720,285 C755,305 785,345 795,400 M715,330 C740,350 765,385 768,440 M232,455 C240,420 260,385 285,370 M802,460 C795,420 780,395 760,380" fill="none" stroke="${linea}" stroke-width="8" stroke-linecap="round"/></g>
<path d="${d}" fill="none" stroke="${linea}" stroke-width="9" stroke-linejoin="round"/>`;
 },false,'translate(3,-77)'],
 onduladoMedio:['Ondulado medio',c=>{
  const id='om'+c.slice(1), linea=tono(c,.48), osc=tono(c,.74), luz=tono(c,1.35);
  const d='M262,615 C240,585 236,565 232,540 C212,552 192,556 168,548 C188,535 196,522 196,508 C172,505 155,492 144,470 C164,474 178,470 182,462 C150,440 130,400 126,358 C142,376 158,380 170,376 C160,345 162,315 190,298 C180,270 188,240 215,222 C225,195 245,180 272,172 C255,160 247,145 246,128 C265,145 290,150 310,140 C350,100 420,66 500,68 C545,68 575,85 600,98 C592,75 575,62 555,55 C600,58 635,85 645,122 C675,108 715,108 750,130 C722,130 705,138 700,145 C750,148 790,170 810,200 C840,225 865,260 872,312 C862,298 852,295 846,296 C868,320 885,355 920,360 C900,368 892,385 890,392 C898,420 895,450 882,475 C880,462 876,455 872,452 C875,490 860,520 835,530 C850,540 862,545 875,546 C850,556 820,560 800,550 C798,590 785,620 766,645 C766,590 760,540 744,480 C748,420 738,370 722,345 C690,325 660,320 630,330 C610,318 595,322 575,330 C555,336 540,345 520,342 C500,325 470,322 440,325 C415,320 390,335 370,332 C355,340 350,360 348,400 C340,430 320,455 285,465 L292,445 C270,490 262,555 262,615 Z';
  // mechones de la nuca, por fuera de la cara
  const nuca=`<path d="M250,662 C245,690 235,712 215,722 C225,745 230,765 244,780 C240,788 228,795 208,796 C225,812 245,815 262,808 C262,822 270,840 285,858 C292,850 295,838 290,822 C300,840 325,856 356,858 C345,852 335,845 328,830 C350,842 380,845 405,838 C360,810 330,760 320,700 L300,662 Z" fill="${osc}" stroke="${linea}" stroke-width="8" stroke-linejoin="round"/>`;
  // ondas en S que recorren el pelo
  const ondasPelo='M330,325 C300,300 270,310 245,345 C225,375 200,385 170,376 M430,300 C390,260 320,265 285,310 C260,345 265,375 225,400 M520,335 C520,270 440,220 370,240 C300,260 290,210 215,222 M560,330 C590,280 545,200 480,180 C420,160 360,190 310,140 M600,315 C630,240 590,160 520,135 C475,118 430,130 400,115 M645,122 C650,170 615,210 612,250 M640,320 C650,250 690,230 690,190 C690,170 700,155 700,145 M690,325 C700,285 745,280 745,235 C745,205 780,195 810,200 M735,360 C745,330 790,340 800,300 C805,275 830,265 850,265 M755,420 C775,395 815,420 835,385 C845,365 865,350 920,360 M765,500 C770,470 805,490 830,455 C845,435 870,425 890,392 M250,430 C225,450 215,475 182,462 M265,495 C240,500 225,520 196,508';
  const brillos='M300,285 C330,255 370,258 400,272 M335,205 C380,200 420,215 455,235 M390,145 C440,140 500,155 540,190 M660,200 C640,230 640,260 625,290 M780,230 C785,255 770,275 750,290 M820,330 C825,350 810,375 790,380 M185,345 C200,320 225,310 250,305';
  return `<clipPath id="${id}"><path d="${d}"/></clipPath>${nuca}<g transform="translate(1036,0) scale(-1,1)">${nuca}</g><path d="${d}" fill="${c}"/>
<g clip-path="url(#${id})"><path d="M100,460 C200,450 280,420 350,330 L350,700 L100,700 Z M950,450 C860,450 780,420 725,340 L725,700 L950,700 Z M575,330 C590,260 560,200 500,170 C580,175 640,240 630,330 Z M370,332 C390,290 440,280 500,338 Z" fill="${osc}"/>
<path d="${brillos}" fill="none" stroke="${luz}" stroke-width="20" stroke-linecap="round" opacity=".65"/>
<path d="${ondasPelo}" fill="none" stroke="${linea}" stroke-width="8" stroke-linecap="round"/></g>
<path d="${d}" fill="none" stroke="${linea}" stroke-width="9" stroke-linejoin="round"/>`;
 },false,'translate(3,-77)'],
 librito:['Librito',c=>{
  const id='li'+c.slice(1), linea=tono(c,.45), osc=tono(c,.74), luz=tono(c,1.35);
  // media cabeza (izquierda) y se refleja: cortina abierta con la raya en medio
  const d='M522,165 C515,125 488,98 438,90 C452,100 456,108 452,110 C405,100 345,115 315,160 C290,165 270,155 280,132 C255,150 255,180 270,198 C232,212 210,240 202,280 C212,265 225,262 232,262 C215,285 208,305 205,315 C182,312 165,298 158,276 C148,310 160,338 188,348 C170,372 148,390 148,438 C158,420 168,414 176,412 C170,445 172,480 185,512 C186,498 190,492 195,490 C200,515 202,540 212,552 C232,552 250,562 265,575 C265,540 270,510 285,495 C300,500 320,495 345,478 C350,488 342,497 334,503 C375,500 410,470 412,425 C418,442 418,458 416,465 C428,440 425,400 408,380 C402,365 405,350 412,345 C440,335 470,340 495,350 C505,340 515,335 522,335 Z';
  const lado=`<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${c}"/>
<g clip-path="url(#${id})"><path d="M522,345 C500,280 450,265 400,300 C440,295 480,315 500,360 Z M140,455 C200,470 250,470 300,440 L300,600 L140,600 Z M522,165 C500,220 500,280 522,335 Z M205,330 C240,370 300,360 330,330 C300,380 240,390 200,370 Z" fill="${osc}"/>
<path d="M330,270 C360,245 395,235 425,245 M300,190 C340,160 390,150 440,165 M225,330 C250,300 275,295 300,295 M345,330 C365,350 380,375 385,405 M190,420 C210,395 235,385 255,388" fill="none" stroke="${luz}" stroke-width="19" stroke-linecap="round" opacity=".65"/>
<path d="M515,300 C500,240 455,205 400,215 C355,222 320,200 315,160 M515,235 C495,170 440,135 375,145 C345,148 320,135 315,120 M470,270 C420,240 360,255 335,300 C315,340 270,335 250,318 M420,285 C380,300 375,350 395,385 C405,405 400,430 385,450 M340,300 C330,360 300,375 270,370 C240,365 225,385 225,400 M370,345 C350,370 355,420 330,450 C310,470 280,470 260,458 M300,385 C290,420 250,430 225,425 C205,420 195,435 192,448 M270,200 C240,230 250,255 232,262 M285,465 C260,490 225,490 195,490" fill="none" stroke="${linea}" stroke-width="8" stroke-linecap="round"/></g>
<path d="${d.replace(/ C505,340 515,335 522,335 Z$/,'').replace('M522,165','M522,165')}" fill="none" stroke="${linea}" stroke-width="9" stroke-linejoin="round"/>`;
  return lado+`<g transform="translate(1036,0) scale(-1,1)">${lado.split(id).join(id+'m')}</g><path d="M519,170 C515,220 515,280 519,336" fill="none" stroke="${linea}" stroke-width="8" stroke-linecap="round"/>`;
 },false,'translate(3,-77)'],
 trenzasLargas:['Trenzas largas',c=>{
  const linea=tono(c,.45), base=tono(c,.7), luz=tono(c,1.22);
  // trenza: eslabones alternos a lo largo de una curva de Bezier (puntos: p0,p1,p2,p3)
  const trenza=(P,w,fin=1,punta=false)=>{const B=t=>[0,1].map(i=>(1-t)**3*P[0][i]+3*(1-t)**2*t*P[1][i]+3*(1-t)*t*t*P[2][i]+t**3*P[3][i]);
   let L=0,a=B(0);for(let k=1;k<=40;k++){const b=B(k/40);L+=Math.hypot(b[0]-a[0],b[1]-a[1]);a=b}
   const n=Math.round(L/(w*.48));let s=`<path d="M${P[0]} C${P[1]} ${P[2]} ${P[3]}" fill="none" stroke="${linea}" stroke-width="${w*.8}" stroke-linecap="round"/>`,g=0,x=0,y=0;
   for(let i=0;i<=n;i++){const t=i/n,[px,py]=B(t),[qx,qy]=B(Math.min(1,t+.01)),[ox,oy]=B(Math.max(0,t-.01));g=Math.atan2(qy-oy,qx-ox)*180/Math.PI;
    const k=1-(1-fin)*t,l=(i%2?1:-1);x=px;y=py;
    s+=`<g transform="translate(${px.toFixed(1)},${py.toFixed(1)}) rotate(${g.toFixed(0)}) translate(0,${(l*w*.17*k).toFixed(1)}) rotate(${-l*34})"><ellipse rx="${(w*.48*k).toFixed(1)}" ry="${(w*.3*k).toFixed(1)}" fill="${c}" stroke="${linea}" stroke-width="4.5"/><path d="M${-w*.22*k},${-w*.08*k} L${w*.2*k},${-w*.08*k}" stroke="${luz}" stroke-width="4" stroke-linecap="round"/></g>`}
   if(punta)s+=`<path d="M0,-12 L34,0 L0,12 Z" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${g.toFixed(0)})" fill="${c}" stroke="${linea}" stroke-width="5" stroke-linejoin="round"/>`;
   return s};
  const espejo=x=>x+`<g transform="translate(1036,0) scale(-1,1)">${x}</g>`;
  const atras=trenza([[310,730],[385,840],[350,920],[362,1010]],40,.75,true)+trenza([[262,640],[240,780],[318,860],[290,1020]],44,.75,true)+trenza([[240,540],[215,700],[292,740],[248,900]],44,.7,true);
  const copa=`<path d="M519,146 C420,135 300,185 250,285 C215,350 205,450 222,550 L268,560 C262,480 270,420 300,385 C340,325 430,296 519,298 Z" fill="${base}" stroke="${linea}" stroke-width="8" stroke-linejoin="round"/>`;
  const filas=trenza([[505,167],[380,150],[225,270],[238,575]],48)+trenza([[505,221],[400,205],[262,300],[266,580]],46)+trenza([[505,275],[430,255],[318,300],[302,450]],44)+trenza([[302,448],[290,540],[300,640],[307,712]],30,.8);
  const rayas=`<path d="M505,195 C400,182 285,260 252,390 M505,248 C425,232 320,285 288,390" fill="none" stroke="${tono(c,1.55)}" stroke-width="5" stroke-linecap="round" opacity=".8"/>`;
  // las trenzas de atras salen por detras de la cara
  const tid='tz2'+c.slice(1), detras=`<clipPath id="${tid}"><path d="M0,400 L255,400 L262,688 C292,780 372,838 519,848 L519,1150 L0,1150 Z"/></clipPath><g clip-path="url(#${tid})">${atras}</g>`;
  return espejo(detras+copa+filas+rayas)+`<path d="M519,150 L519,296" stroke="${tono(c,1.55)}" stroke-width="9" stroke-linecap="round"/>`;
 },false,'translate(3,-77)'],
 cortoDespeinado:['Corto despeinado',c=>{
  const id='cd'+c.slice(1), linea=tono(c,.48), osc=tono(c,.76), luz=tono(c,1.34);
  const d='M222,470 C212,440 214,415 222,400 L210,390 C216,360 228,335 248,318 L258,270 C272,268 284,265 292,262 C310,235 340,212 374,208 L355,192 C378,184 398,186 412,192 C440,172 480,165 520,172 C545,166 570,168 590,178 L588,168 C615,174 638,188 650,204 C668,200 684,200 690,206 L705,228 C735,240 760,262 770,286 L778,275 C786,290 786,305 784,312 C806,335 816,355 812,372 L822,400 C818,430 812,455 806,470 L752,465 L738,420 L720,440 L712,400 C695,425 672,440 648,446 L655,412 C630,445 590,465 545,470 L568,440 C530,465 490,476 445,474 L485,446 C440,465 385,470 332,466 L362,448 C335,452 310,450 295,440 L282,448 L282,470 Z';
  const lado=`<path d="M218,440 L282,440 C280,490 268,510 264,530 C260,560 262,590 262,610 C240,575 222,520 218,440 Z" fill="url(#${id})"/>`;
  // mechones cortos en punta peinados hacia delante y a la izquierda: [x,y,largo,giro]
  const M=[[420,225,95,168],[500,215,90,158],[590,225,85,45],[660,255,75,55],[345,265,90,150],[440,285,110,160],[540,270,100,28],[620,300,90,42],[715,310,75,62],[290,320,80,135],[375,335,100,152],[485,345,115,155],[575,340,95,35],[665,365,80,70],[760,365,65,85],[255,380,65,110],[330,390,90,140],[430,400,100,148],[540,405,100,145],[630,405,80,120],[730,410,55,95]];
  const mech=M.map(([x,y,l,g],i)=>`<g transform="translate(${x},${y}) rotate(${g})"><path d="M${-l/2},-4 C${-l/6},-30 ${l/4},-24 ${l/2},4 C${l/6},-6 ${-l/8},-2 ${-l/2},-4 Z" fill="${i%3?luz:tono(c,1.16)}" opacity=".75"/><path d="M${-l/2},8 C${-l/6},-14 ${l/4},-10 ${l/2},10" fill="none" stroke="${linea}" stroke-width="8" stroke-linecap="round"/></g>`).join('');
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="450" x2="0" y2="600"><stop offset="0" stop-color="${osc}"/><stop offset=".4" stop-color="${c}" stop-opacity=".65"/><stop offset="1" stop-color="${c}" stop-opacity=".15"/></linearGradient>
${lado}<g transform="translate(1036,0) scale(-1,1)">${lado}</g>
<clipPath id="${id}c"><path d="${d}"/></clipPath><path d="${d}" fill="${c}"/><g clip-path="url(#${id}c)">${mech}</g>
<path d="${d}" fill="none" stroke="${linea}" stroke-width="8" stroke-linejoin="round"/>`;
 },false,'translate(3,-77)'],
};
// hueco en el pelo para que las orejas se vean siempre
const HUECO='M108,392 C62,345 26,385 32,436 C38,494 78,532 124,520 Z';
// peinados cuyo pelo no debe invadir la cara a la altura de las orejas
const CARA_LIBRE={onduladoMedio:'M103,455 L649,455 C650,480 646,495 643,510 C619,610 503,672 376,672 C249,672 133,610 109,510 C106,495 102,480 103,455 Z',rastasLargas:'M108,442 L120,442 Q146,453 172,442 L580,442 Q606,453 632,442 L644,442 C650,485 646,495 640,510 C616,607 502,668 376,668 C250,668 136,607 112,510 C106,495 102,485 108,442 Z',afroGrande:'M106,400 C130,385 150,370 170,340 L582,340 C602,370 622,385 646,400 C650,450 647,480 640,510 C616,607 502,668 376,668 C250,668 136,607 112,510 C105,480 102,450 106,400 Z'};
function pelo(id,c){const [,dibujo,enCabeza,extra='']=PEINADOS[id];
 return `<mask id="huecoOrejas" style="visibility:visible" maskUnits="userSpaceOnUse" x="-100" y="-350" width="960" height="1550"><rect x="-100" y="-350" width="960" height="1550" fill="#fff"/><path d="${HUECO}" fill="#000" stroke="#000" stroke-width="10"/><path d="${HUECO}" fill="#000" stroke="#000" stroke-width="10" transform="translate(752,0) scale(-1,1)"/>${CARA_LIBRE[id]?`<path d="${CARA_LIBRE[id]}" fill="#000"/>`:''}</mask><g mask="url(#huecoOrejas)"><g id="pelo" ${enCabeza?'':`transform="${PELO_T} ${extra}"`}>${dibujo(c)}</g></g>`}
const BIGOTE='M376,507 C396,495 426,499 446,509 C461,517 476,524 490,515 C489,538 466,546 444,533 C424,521 398,519 376,525 C354,519 328,521 308,533 C286,546 263,538 262,515 C276,524 291,517 306,509 C326,499 356,495 376,507 Z';
const MENTON='M312,624 C336,640 358,628 369,620 L376,603 L383,620 C394,628 416,640 440,624 C448,655 424,682 376,684 C328,682 304,655 312,624 Z';
const BOCA_LIBRE='M376,522 C422,516 468,516 468,537 C468,578 422,605 376,605 C330,605 284,578 284,537 C284,516 330,516 376,522 Z';
function barba(id,c){
 const linea=tono(c,.55), luz=tono(c,1.35);
 const forma=(d,extra='')=>`<path d="${d}" fill="${c}" stroke="${linea}" stroke-width="7" stroke-linejoin="round" ${extra}/>`;
 const trazos=d=>`<path d="${d}" fill="none" stroke="${luz}" stroke-width="7" stroke-linecap="round" opacity=".6"/>`;
 const dibujos={
  sin:'',
  perilla:forma(BIGOTE)+forma(MENTON),
  menton:forma(MENTON),
  barba:forma('M101,398 C100,450 105,485 112,510 C136,610 250,686 376,688 C502,686 616,610 640,510 C647,485 652,450 651,398 L629,408 C627,480 600,544 546,574 C522,590 496,585 490,560 C486,514 440,496 376,502 C312,496 266,514 262,560 C256,585 230,590 206,574 C152,544 125,480 123,408 Z '+BOCA_LIBRE,'fill-rule="evenodd"')+trazos('M180,590 L200,605 M250,635 L272,645 M350,650 L360,662 M402,662 L412,650 M480,645 L502,635 M552,605 L572,590'),
  bigote:forma(BIGOTE),
  candado:forma('M376,497 C432,493 480,512 488,553 C496,612 468,682 376,686 C284,682 256,612 264,553 C272,512 320,493 376,497 Z '+BOCA_LIBRE,'fill-rule="evenodd"')+forma(BIGOTE)+trazos('M308,645 L322,658 M370,650 L376,665 M430,658 L444,645'),
  espesa:forma(ondas([[99,372],[108,450],[138,492]],30,-4)+' C190,540 215,520 250,505 C290,485 340,488 376,498 C412,488 462,485 502,505 C537,520 562,540 614,492'+ondas([[614,492],[644,450],[653,372]],30,-4,false)+ondas([[653,372],[650,450],[642,520],[628,625],[545,708],[460,740],[376,758],[292,740],[207,708],[124,625],[110,520],[102,450],[99,372]],38,13,false)+' Z '+BOCA_LIBRE,'fill-rule="evenodd"')
   +forma(BIGOTE)+trazos('M130,520 C140,560 160,590 185,610 M170,640 C200,665 225,680 255,690 M300,640 C310,675 330,695 350,705 M376,630 L376,690 M452,640 C442,675 422,695 402,705 M582,640 C552,665 527,680 497,690 M622,520 C612,560 592,590 567,610')
 };
 return `<g id="barba">${dibujos[id]??''}</g>`;
}
const BARBAS={sin:'Sin barba',perilla:'Perilla',menton:'Perilla sin bigote',barba:'Barba',bigote:'Bigote',candado:'Candado',espesa:'Barba espesa'};
const PIEL_ID={muy_claro:0,melocoton_claro:1,medio_calido:2,moreno:3,oscuro:4};
const PEINADO_ID={rizadopuntas:'rizado',texturizado_corto:'texturado',rubio_cortina:'cortinas',rapado_texturado:'rapado',recogido_mono:'mono',afrofade:'afroFade',hightop:'highTop'};
const BARBA_ID={ninguna:'sin',barba_espesa:'espesa',balbo:'candado'};
// expresiones: del 1 al 5 es la moral; enfadado y lesionado son situaciones puntuales
const MORAL={'5':'Eufórico','4':'Contento','3':'Normal','2':'Preocupado','1':'Hundido',enfadado:'Enfadado',lesionado:'Lesionado'};
function expresion(piel,m){
 let h=cabeza(piel);
 if(m==='4'||!MORAL[m])return h;
 const linea=oscuro(piel,.48), osc='#3f241c';
 const par=x=>x+`<g transform="translate(752,0) scale(-1,1)">${x}</g>`;
 const trazo=(d,w,c=osc)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const pon=(capa,x)=>{h=h.replace(new RegExp(`<g id="${capa}">[\\s\\S]*?</g>(?=<g id="|$)`),`<g id="${capa}">${x}</g>`)};
 const dientes=d=>`<path d="${d}" fill="#fff" stroke="${linea}" stroke-width="10" stroke-linejoin="round"/>`;
 const E5={
  '5':{cejas:par(trazo('M180,335 Q240,296 302,318',22)),ojos:par(trazo('M212,432 Q242,386 272,432',20)),
       boca:`<path d="M290,522 C340,535 412,535 462,522 C464,575 426,604 376,604 C326,604 288,575 290,522 Z" fill="#6b1f2a" stroke="${linea}" stroke-width="10" stroke-linejoin="round"/><path d="M295,529 C345,540 407,540 457,529 L451,548 C405,558 347,558 301,548 Z" fill="#fff"/><path d="M332,590 C350,562 402,562 420,590 C396,603 356,603 332,590 Z" fill="#e0707c"/>`},
  '3':{cejas:par(trazo('M180,336 Q240,322 302,336',22)),boca:trazo('M326,558 Q376,562 426,558',13,linea)},
  '2':{cejas:par(trazo('M180,350 Q245,344 300,308',21)),boca:trazo('M322,568 Q348,548 374,562 Q402,577 432,556',13,linea)},
  '1':{cejas:par(trazo('M178,366 Q240,356 300,310',21)),
       ojos:par(`<path d="M209,418 L275,402 L275,427 C275,448 261,458 242,458 C223,458 209,448 209,427 Z" fill="${osc}"/>`),
       boca:trazo('M320,584 Q376,532 432,584',14,linea)},
  enfadado:{cejas:par(`<path d="M168,308 C215,315 265,338 310,362 C308,378 298,382 286,376 C248,358 208,344 168,336 Z" fill="${osc}"/>`),
       ojos:par(`<path d="M209,386 L275,414 L275,427 C275,448 261,458 242,458 C223,458 209,448 209,427 Z" fill="${osc}"/>`),
       boca:dientes('M304,590 C318,545 345,532 376,532 C407,532 434,545 448,590 C410,570 342,570 304,590 Z')+trazo('M314,567 Q376,548 438,567 M346,538 L346,575 M376,534 L376,573 M406,538 L406,575',6,linea)},
  lesionado:{cejas:par(trazo('M180,348 Q245,342 300,312',21)),ojos:par(trazo('M218,396 L266,420 L218,444',18)),
       boca:dientes('M318,544 C350,532 402,532 434,544 C446,558 440,580 424,582 C396,570 356,570 328,582 C312,580 306,558 318,544 Z')+trazo('M314,560 Q376,551 438,560 M348,541 L348,571 M376,537 L376,570 M404,541 L404,571',6,linea)
        +`<g transform="translate(558,520) rotate(-28)"><rect x="-52" y="-19" width="104" height="38" rx="19" fill="#f2d9a6" stroke="#a8814a" stroke-width="6"/><rect x="-17" y="-16" width="34" height="32" fill="#fbeccb"/></g>`}
 };
 for(const [capa,x] of Object.entries(E5[m]))pon(capa,x);
 return h;
}
const cache={};
// data: URI para que los ids de cada SVG no choquen entre caras
window.CARASVG=function(f,player){
 const k=[f.piel,f.pelo,f.color,f.barba,f.colorBarba,f.moral,f.gafas,f.cinta,f.coleta].join('|')+(player?'|p':'');
 if(!cache[k]){
  const cam=String(f.pelo).replace(/_(\w)/g,(m,c)=>c.toUpperCase()), pe=PEINADO_ID[f.pelo]||cam, ba=BARBA_ID[f.barba]||f.barba;
  const piel=PIELES[PIEL_ID[f.piel]??1], L=capasCabeza(piel);
  const longHair=(f.pelo==='trenzas_largas'||f.pelo==='rastas_largas');
  const vb=player?(longHair?'-259 -300 1270 1200':'-195 -300 1143 1080'):'-44 -112 840 793';
  cache[k]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+vb+'" width="360" height="340">'+(f.coleta?'<path d="M610 470Q735 500 712 610Q700 700 748 745Q640 750 632 640Q628 570 590 540Z" fill="'+f.color+'" stroke="#000" stroke-opacity=".45" stroke-width="10" stroke-linejoin="round"/>':'')+(f.moral?expresion(piel,f.moral).replace(/<g id="cuello">[\s\S]*?<\/g>(?=<g id="|$)/,''):L.orejas+L.base+L.cejas+L.ojos+L.nariz+L.boca)+barba(ba in BARBAS?ba:'sin',f.colorBarba)+pelo(PEINADOS[pe]?pe:'crew',f.color)+(f.gafas?GAFAS:'')+(f.cinta?'<path d="M104 268Q376 182 648 268" fill="none" stroke="#f2f2f2" stroke-width="44"/>':'')+'</svg>');
 }
 return cache[k];
};
window.CARASVG_FIT=function(f){return window.CARASVG(f,true)};
const GAFAS='<g fill="none" stroke="#2a2f3a" stroke-width="13" stroke-linejoin="round"><rect x="176" y="362" width="134" height="112" rx="40"/><rect x="442" y="362" width="134" height="112" rx="40"/><path d="M310 405Q376 380 442 405M176 400L112 390M576 400L640 390"/></g>';
const GAFASSOL='<g stroke="#15171d" stroke-width="13" stroke-linejoin="round"><g fill="#171b26"><path d="M172 368H312V420Q306 480 244 480Q178 480 172 420Z"/><path d="M440 368H580V420Q574 480 508 480Q446 480 440 420Z"/></g><path fill="none" d="M312 392Q376 368 440 392M172 390L112 385M580 390L640 385"/><path fill="none" stroke="#fff" stroke-width="10" opacity=".35" d="M198 398L228 398M466 398L496 398"/></g>';
const osc=(h,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
/* gorra o gorro: tapa el pelo de arriba, los lados siguen asomando */
function tocado(tipo,c){const l=osc(c,.55);
 if(tipo==='gorra')return `<g stroke="${l}" stroke-width="11" stroke-linejoin="round"><path d="M88 268C80 90 210-10 376-10S672 90 664 268Q376 205 88 268Z" fill="${c}"/><path fill="none" d="M376-8V222M376-8Q235 50 225 235M376-8Q517 50 527 235" stroke-width="7"/><ellipse cx="376" cy="-10" rx="26" ry="14" fill="${c}"/><path d="M104 262Q376 178 648 262Q690 292 640 312Q376 232 112 312Q62 292 104 262Z" fill="${osc(c,.8)}"/></g>`;
 return `<g stroke="${l}" stroke-width="11" stroke-linejoin="round">${tipo==='pompon'?`<circle cx="376" cy="-42" r="62" fill="${osc(c,.85)}"/>`:''}<path d="M92 250C76 80 210-20 376-20S676 80 660 250Z" fill="${c}"/><path d="M76 190Q376 130 676 190L668 292Q376 232 84 292Z" fill="${osc(c,.82)}"/><path fill="none" stroke-width="7" d="M150 186V262M225 172V248M300 163V240M376 160V237M452 163V240M527 172V248M602 186V262"/></g>`;}
/* pelo chafado por el gorro: sale en diagonal desde el borde y recupera su forma; el filtro perfila el corte */
function chafado(h,c,libre){const id='bh'+c.slice(1),cara=libre?'M128 250V560C160 640 240 700 376 700C512 700 592 640 624 560V250Z':'';
 return `<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feMorphology in="SourceAlpha" operator="dilate" radius="6"/><feComposite in2="SourceAlpha" operator="out" result="b"/><feFlood flood-color="${osc(c,.55)}"/><feComposite in2="b" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter><clipPath id="bajo"><path clip-rule="evenodd" d="M92 250H660${libre?'Q712 232 716 285Q772 280 766 342Q826 340 815 405Q878 405 862 468Q918 478 900 520V1200H-150V520Q-166 478 -110 468Q-126 405 -63 405Q-74 340 -14 342Q-20 280 36 285Q40 232 92 250':'L712 268L900 480V1200H-150V480L40 268'}Z ${cara}"/></clipPath><g filter="url(#${id})"><g clip-path="url(#bajo)">${h}</g></g>`;}
/* media melena y flequillos abiertos: chafados arriba, los mechones escapan en diagonal */
const MECHONES=['cortinas','librito','haciaAtras','tupeLado','ondulado','mota'];
function mechones(c){const m=`<path d="M122 252C82 262 52 296 18 372C44 360 62 358 76 362C66 382 62 398 62 420C92 392 112 366 130 330L156 256Z" fill="${c}" stroke="${osc(c,.55)}" stroke-width="10" stroke-linejoin="round"/><path d="M118 278Q82 310 60 346" fill="none" stroke="${osc(c,.72)}" stroke-width="7" stroke-linecap="round"/>`;
 return m+`<g transform="translate(752,0) scale(-1,1)">${m}</g>`;}
/* peinados largos con gorra o gorro: dibujo propio, sale de debajo en diagonal y cae por fuera de la cara */
function trenzaG(P,w,c){const linea=tono(c,.45),luz=tono(c,1.22),B=t=>[0,1].map(i=>(1-t)**3*P[0][i]+3*(1-t)**2*t*P[1][i]+3*(1-t)*t*t*P[2][i]+t**3*P[3][i]);
 let L=0,a=B(0);for(let k=1;k<=40;k++){const b=B(k/40);L+=Math.hypot(b[0]-a[0],b[1]-a[1]);a=b}
 const n=Math.round(L/(w*.48));let s=`<path d="M${P[0]} C${P[1]} ${P[2]} ${P[3]}" fill="none" stroke="${linea}" stroke-width="${w*.8}" stroke-linecap="round"/>`,g=0,x=0,y=0;
 for(let i=0;i<=n;i++){const t=i/n,[px,py]=B(t),[qx,qy]=B(Math.min(1,t+.01)),[ox,oy]=B(Math.max(0,t-.01)),k=1-.3*t,l=i%2?1:-1;g=Math.atan2(qy-oy,qx-ox)*180/Math.PI;x=px;y=py;
  s+=`<g transform="translate(${px.toFixed(1)},${py.toFixed(1)}) rotate(${g.toFixed(0)}) translate(0,${(l*w*.17*k).toFixed(1)}) rotate(${-l*34})"><ellipse rx="${(w*.48*k).toFixed(1)}" ry="${(w*.3*k).toFixed(1)}" fill="${c}" stroke="${linea}" stroke-width="4.5"/><path d="M${-w*.22*k},${-w*.08*k} L${w*.2*k},${-w*.08*k}" stroke="${luz}" stroke-width="4" stroke-linecap="round"/></g>`}
 return s+`<path d="M0,-12 L34,0 L0,12 Z" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${g.toFixed(0)})" fill="${c}" stroke="${linea}" stroke-width="5" stroke-linejoin="round"/>`;}
const BAJO_GORRO={
 rastasLargas:c=>[['M150 255C40 290 -20 370 -34 500',.72],['M135 250C50 300 5 420 0 575',.82],['M165 262C90 310 50 450 48 640',1],['M168 268C125 330 100 470 104 690',1.08]]
  .map(([d,k])=>`<g fill="none" stroke-linecap="round"><path d="${d}" stroke="${tono(c,.45)}" stroke-width="50"/><path d="${d}" stroke="${tono(c,k)}" stroke-width="38"/><path d="${d}" stroke="${tono(c,1.25)}" stroke-width="7" stroke-dasharray="34 46" opacity=".55" transform="translate(-6,-3)"/></g>`).join(''),
 trenzasLargas:c=>trenzaG([[140,250],[30,300],[-10,400],[-26,560]],40,tono(c,.85))+trenzaG([[155,258],[70,320],[45,450],[36,650]],44,c)+trenzaG([[170,268],[120,330],[104,500],[108,710]],42,c),
 onduladoMedio:c=>`<path d="M140 250C100 262 70 285 60 325C46 355 20 362 8 394C30 386 44 390 50 402C34 432 24 462 2 484C24 496 46 492 60 482C52 516 40 544 12 560C40 576 68 574 90 558C90 582 100 600 122 612C132 572 112 535 122 502C136 466 104 436 112 394C118 354 144 322 158 258Z" fill="${c}" stroke="${tono(c,.48)}" stroke-width="9" stroke-linejoin="round"/><path d="M122 282C92 296 74 320 68 352C62 376 48 388 38 392M106 340C86 370 92 400 76 428C64 448 50 466 36 474M104 434C112 462 88 486 90 514C90 534 72 550 52 556M108 505C102 530 118 556 108 582" fill="none" stroke="${tono(c,.6)}" stroke-width="8" stroke-linecap="round"/>`
};
function caidos(pe,c){const h=BAJO_GORRO[pe](c),m=`<mask id="orejasG" maskUnits="userSpaceOnUse" x="-200" y="-100" width="1160" height="1200"><rect x="-200" y="-100" width="1160" height="1200" fill="#fff"/><path d="${HUECO}" fill="#000"/><path d="${HUECO}" fill="#000" transform="translate(752,0) scale(-1,1)"/></mask>`;
 return m+`<g mask="url(#orejasG)">${h}<g transform="translate(752,0) scale(-1,1)">${h}</g></g>`;}
window.CARAS_LAYERS=function(f){
 const cam=String(f.pelo).replace(/_(\w)/g,(m,c)=>c.toUpperCase()), pe=PEINADO_ID[f.pelo]||cam, ba=BARBA_ID[f.barba]||f.barba;
 const L=capasCabeza(PIELES[PIEL_ID[f.piel]??1]);
 return {
  cabeza:L.cuello+L.orejas+L.base+L.cejas+L.ojos+L.nariz+L.boca,
  barba:barba(ba in BARBAS?ba:'sin',f.colorBarba),
  pelo:(f.tocado?BAJO_GORRO[pe]?caidos(pe,f.color):chafado(pelo(PEINADOS[pe]?pe:'crew',f.color),f.color,pe==='afroGrande')+(MECHONES.includes(pe)?mechones(f.color):''):pelo(PEINADOS[pe]?pe:'crew',f.color))+(f.gafas?(f.gafas==='sol'?GAFASSOL:GAFAS):'')+(f.tocado?tocado(f.tocado,f.tocadoColor||'#1b2a56'):'')
 };
};
})();

/* personajes.js — metadatos de personajes (las imágenes se generan con caras.js) */
window.PERSONAJES={"version":1,"generado":"2026-12-21T16:57:27.940977+00:00","lienzo":{"ancho":180,"alto":170},"pieles":[{"id":"muy_claro","etiqueta":"Muy claro","hex":"#fee1cd"},{"id":"melocoton_claro","etiqueta":"Melocotón / claro","hex":"#fec2a5"},{"id":"medio_calido","etiqueta":"Medio cálido","hex":"#e3a078"},{"id":"moreno","etiqueta":"Moreno","hex":"#bc825e"},{"id":"oscuro","etiqueta":"Oscuro","hex":"#7d4e37"}],"peinados":[{"id":"rubio_cortina","etiqueta":"Cortinas"},{"id":"rapado","etiqueta":"Rapado"},{"id":"afro_corto","etiqueta":"Afro corto"},{"id":"tupe","etiqueta":"Tupé"},{"id":"recogido_mono","etiqueta":"Moño"},{"id":"ondulado","etiqueta":"Ondulado"},{"id":"mota","etiqueta":"Mota"},{"id":"rastas","etiqueta":"Rastas"},{"id":"trenzas","etiqueta":"Trenzas"},{"id":"crew","etiqueta":"Crew"},{"id":"flequillo","etiqueta":"Flequillo"},{"id":"rizadopuntas","etiqueta":"Rizado"},{"id":"melena","etiqueta":"Melena"},{"id":"afrofade","etiqueta":"Afro fade"},{"id":"rapado_texturado","etiqueta":"Rapado texturado"},{"id":"hightop","etiqueta":"High top"},{"id":"afro_grande","etiqueta":"Afro grande"},{"id":"tupe_lado","etiqueta":"Tupé de lado"},{"id":"rizos_reflejos","etiqueta":"Rizos reflejos"},{"id":"rastas_largas","etiqueta":"Rastas largas"},{"id":"hacia_atras","etiqueta":"Hacia atrás"},{"id":"ondulado_medio","etiqueta":"Ondulado medio"},{"id":"librito","etiqueta":"Librito"},{"id":"trenzas_largas","etiqueta":"Trenzas largas"},{"id":"texturizado_corto","etiqueta":"Texturizado corto"},{"id":"calvo","etiqueta":"Calvo"}],"barbas":[{"id":"ninguna","etiqueta":"Sin barba"},{"id":"perilla","etiqueta":"Perilla"},{"id":"barba","etiqueta":"Barba"},{"id":"bigote","etiqueta":"Bigote"},{"id":"balbo","etiqueta":"Balbo"},{"id":"barba_espesa","etiqueta":"Barba espesa"}],"barbas_archivo":{"perilla":"perilla_base","barba":"barba_completa","bigote":"bigote","balbo":"perilla_balbo","barba_espesa":"barba_espesa"},"peinado_color_defecto":{"rubio_cortina":"rubio_claro","rapado":"castano_medio","afro_corto":"castano_oscuro","tupe":"castano_oscuro","recogido_mono":"castano_oscuro","ondulado":"rubio_medio","mota":"castano_medio","rastas":"moreno_oscuro","trenzas":"negro","crew":"castano_oscuro","flequillo":"castano_oscuro","rizadopuntas":"castano_claro","melena":"castano_medio","afrofade":"negro","rapado_texturado":"castano_oscuro","hightop":"castano_oscuro","afro_grande":"castano_oscuro","tupe_lado":"castano_medio","rizos_reflejos":"rubio_oscuro_sucio","rastas_largas":"moreno_oscuro","hacia_atras":"rubio_oscuro_sucio","ondulado_medio":"castano_medio","librito":"negro","trenzas_largas":"castano_medio","texturizado_corto":"castano_oscuro","calvo":"castano_oscuro"},"color_defecto":"castano_oscuro","colores":[{"id":"negro","etiqueta":"Negro","hex":"#141414","grupo":"naturales","hex_cejas":"#101010"},{"id":"moreno_oscuro","etiqueta":"Moreno oscuro","hex":"#2C1D18","grupo":"naturales","hex_cejas":"#241713"},{"id":"castano_oscuro","etiqueta":"Castaño oscuro","hex":"#3D261C","grupo":"naturales","hex_cejas":"#321f16"},{"id":"castano_medio","etiqueta":"Castaño medio","hex":"#5C3D28","grupo":"naturales","hex_cejas":"#4b3220"},{"id":"castano_claro","etiqueta":"Castaño claro","hex":"#785235","grupo":"naturales","hex_cejas":"#62432b"},{"id":"rubio_oscuro_sucio","etiqueta":"Rubio oscuro / sucio","hex":"#947249","grupo":"naturales","hex_cejas":"#795d3b"},{"id":"rubio_medio","etiqueta":"Rubio medio","hex":"#C5A059","grupo":"naturales","hex_cejas":"#a18348"},{"id":"rubio_claro","etiqueta":"Rubio claro","hex":"#E6C878","grupo":"naturales","hex_cejas":"#bca462"},{"id":"pelirrojo_intenso","etiqueta":"Pelirrojo intenso","hex":"#B84A24","grupo":"naturales","hex_cejas":"#963c1d"},{"id":"pelirrojo_claro_cobrizo","etiqueta":"Pelirrojo claro / cobrizo","hex":"#C87440","grupo":"naturales","hex_cejas":"#a45f34"},{"id":"castano_canoso","etiqueta":"Castaño canoso","hex":"#58483E","grupo":"especiales","nota":"con canas; canas aproximadas con Gris claro de la misma paleta","patron":"canas","hex_patron":"#A8A8A8","hex_cejas":"#483b32"},{"id":"negro_canoso","etiqueta":"Negro canoso","hex":"#363636","grupo":"especiales","nota":"con canas; canas aproximadas con Gris medio de la misma paleta","patron":"canas","hex_patron":"#7A7A7A","hex_cejas":"#2c2c2c"},{"id":"gris_medio","etiqueta":"Gris medio","hex":"#7A7A7A","grupo":"especiales","hex_cejas":"#646464"},{"id":"gris_claro","etiqueta":"Gris claro","hex":"#A8A8A8","grupo":"especiales","hex_cejas":"#898989"},{"id":"blanco_natural","etiqueta":"Blanco natural","hex":"#E0DED7","grupo":"especiales","hex_cejas":"#b7b6b0"},{"id":"blanco_puro","etiqueta":"Blanco puro","hex":"#F5F5F5","grupo":"especiales","hex_cejas":"#c8c8c8"},{"id":"rubio_raices","etiqueta":"Rubio con raíces","hex":"#E6C878","hex_secundario":"#2B1E17","grupo":"especiales","nota":"principal / raíces","patron":"raices","hex_patron":"#2B1E17","hex_cejas":"#2B1E17"},{"id":"rubio_platino","etiqueta":"Rubio platino","hex":"#F0E6C8","grupo":"especiales","hex_cejas":"#c4bca4"},{"id":"castano_cobrizo","etiqueta":"Castaño cobrizo","hex":"#7E3E26","grupo":"especiales","hex_cejas":"#67321f"},{"id":"moreno_mechas","etiqueta":"Moreno con mechas","hex":"#35231B","hex_secundario":"#7C5D3E","grupo":"especiales","nota":"principal / mechas","patron":"mechas","hex_patron":"#7C5D3E","hex_cejas":"#2b1c16"},{"id":"rubio_pollo","etiqueta":"Rubio pollo (teñido)","hex":"#F2E6A6","grupo":"teñidos","nota":"solo pelo; cejas y barba no cambian","hex_cejas":"#321f16"},{"id":"rosa_tenido","etiqueta":"Rosa (teñido)","hex":"#F26FC6","grupo":"teñidos","nota":"solo pelo; cejas y barba no cambian","hex_cejas":"#321f16"}],"meta":{"datos":{"referencia":"referencia.webp","cuerpo_base":{"cuerpo":{"archivo":"cuerpo_base.png","tamano":[156,251],"caja_origen":[70,111,226,362]},"etiqueta":"Cuerpo base (front view)"},"cuerpo_overlay":{"cuerpo":{"archivo":"cuerpo_overlay.png","tamano":[156,251],"caja_origen":[271,111,427,362]},"etiqueta":"Diarframe / overlay"},"cuerpo_flat":{"cuerpo":{"archivo":"cuerpo_flat.png","tamano":[156,252],"caja_origen":[471,110,627,362]},"etiqueta":"Basic bae flat"},"cabezas":{"muy_claro":{"archivo":"cabezas/muy_claro.png","tamano":[111,129],"caja_origen":[698,144,809,273],"etiqueta":"Muy claro","archivo_avatar":"avatar/cabezas/muy_claro.png"},"melocoton_claro":{"archivo":"cabezas/melocoton_claro.png","tamano":[113,129],"caja_origen":[818,144,931,273],"etiqueta":"Melocotón / claro","archivo_avatar":"avatar/cabezas/melocoton_claro.png"},"medio_calido":{"archivo":"cabezas/medio_calido.png","tamano":[112,130],"caja_origen":[939,144,1051,274],"etiqueta":"Medio cálido","archivo_avatar":"avatar/cabezas/medio_calido.png"},"moreno":{"archivo":"cabezas/moreno.png","tamano":[113,129],"caja_origen":[1059,144,1172,273],"etiqueta":"Moreno","archivo_avatar":"avatar/cabezas/moreno.png"},"oscuro":{"archivo":"cabezas/oscuro.png","tamano":[111,129],"caja_origen":[1181,144,1292,273],"etiqueta":"Oscuro","archivo_avatar":"avatar/cabezas/oscuro.png"}},"pelos":{"rubio_cortina":{"archivo":"pelos/rubio_cortina.png","tamano":[113,76],"caja_origen":[50,521,163,597],"etiqueta":"Rubio cortina","centro_x_origen":106.5,"ajuste_y_avatar":-4,"archivo_avatar":"avatar/pelos/rubio_cortina.png"},"rapado":{"archivo":"pelos/rapado.png","tamano":[92,59],"caja_origen":[182,530,274,589],"etiqueta":"Rapado","centro_x_origen":227.5,"ajuste_y_avatar":-4,"archivo_avatar":"avatar/pelos/rapado.png"},"afro_corto":{"archivo":"pelos/afro_corto.png","tamano":[108,81],"caja_origen":[294,513,402,594],"etiqueta":"Afro corto","centro_x_origen":348.5,"ajuste_y_avatar":-4,"archivo_avatar":"avatar/pelos/afro_corto.png"},"tupe":{"archivo":"pelos/tupe.png","tamano":[97,72],"caja_origen":[421,520,518,592],"etiqueta":"Tupé","centro_x_origen":469,"ajuste_y_avatar":-4,"archivo_avatar":"avatar/pelos/tupe.png"},"recogido_mono":{"archivo":"pelos/recogido_mono.png","tamano":[95,91],"caja_origen":[543,512,638,603],"etiqueta":"Recogido / moño","centro_x_origen":589.5,"ajuste_y_avatar":-4,"archivo_avatar":"avatar/pelos/recogido_mono.png"}},"barbas":{"perilla_base":{"archivo":"barbas/perilla_base.png","tamano":[35,30],"caja_origen":[857,609,892,639],"etiqueta":"Perilla base","centro_x_origen":874,"ajuste_y_avatar":-9,"archivo_avatar":"avatar/barbas/perilla_base.png"},"barba_completa":{"archivo":"barbas/barba_completa.png","tamano":[90,54],"caja_origen":[951,586,1041,640],"etiqueta":"Barba completa","centro_x_origen":994.5,"ajuste_y_avatar":-9,"archivo_avatar":"avatar/barbas/barba_completa.png"},"bigote":{"archivo":"barbas/bigote.png","tamano":[35,10],"caja_origen":[1098,608,1133,618],"etiqueta":"Bigote","centro_x_origen":1115.5,"ajuste_y_avatar":-9,"archivo_avatar":"avatar/barbas/bigote.png"},"perilla_balbo":{"archivo":"barbas/perilla_balbo.png","tamano":[35,31],"caja_origen":[1219,609,1254,640],"etiqueta":"Perilla Balbo","centro_x_origen":1236,"ajuste_y_avatar":-9,"archivo_avatar":"avatar/barbas/perilla_balbo.png"}},"alineacion":{"plantilla":{"x_superior":526,"y_guia":586.5,"escala_a_avatar":1.033},"lienzo_avatar":[180,170],"cabeza_en_avatar":{"centro_x":90,"y_superior":24},"ajustes_y_avatar":{"rubio_cortina":-4,"rapado":-4,"afro_corto":-4,"tupe":-4,"recogido_mono":-4,"perilla_base":-9,"barba_completa":-9,"bigote":-9,"perilla_balbo":-9},"nota":"Los recortes de pelos y barbas se alinean a la cabeza plantilla (x_superior=526). En avatar/*.png ya estan colocados en el lienzo comun; los ajustes_y_avatar se aplican solo a esas capas."}},"peinados_nuevos":{"ondulado":{"etiqueta":"Ondulado","origen":"referencia_peinados.jpg","caja_origen":[59,135,218,277],"guia_x":138,"guia_y":216,"variante":"izquierda","escala_avatar":0.823529,"avatar":"avatar/pelos/ondulado.png","bruto":"pelos/ondulado.png","ajuste_y_avatar":-4},"mota":{"etiqueta":"Mota","origen":"referencia_peinados.jpg","caja_origen":[493,134,652,239],"guia_x":573,"guia_y":216,"variante":"izquierda","escala_avatar":0.823529,"avatar":"avatar/pelos/mota.png","bruto":"pelos/mota.png","ajuste_y_avatar":-4},"rastas":{"etiqueta":"Rastas","origen":"referencia_peinados.jpg","caja_origen":[923,116,1095,252],"guia_x":1010,"guia_y":216,"variante":"izquierda","escala_avatar":0.823529,"avatar":"avatar/pelos/rastas.png","bruto":"pelos/rastas.png","ajuste_y_avatar":-4},"trenzas":{"etiqueta":"Trenzas","origen":"referencia_peinados.jpg","caja_origen":[80,354,196,439],"guia_x":138,"guia_y":427,"variante":"izquierda","escala_avatar":0.823529,"avatar":"avatar/pelos/trenzas.png","bruto":"pelos/trenzas.png","ajuste_y_avatar":-4},"crew":{"etiqueta":"Crew","origen":"referencia_peinados.jpg","caja_origen":[714,350,831,429],"guia_x":771,"guia_y":427,"variante":"derecha","escala_avatar":0.823529,"avatar":"avatar/pelos/crew.png","bruto":"pelos/crew.png","ajuste_y_avatar":-4},"flequillo":{"etiqueta":"Flequillo","origen":"referencia_peinados.jpg","caja_origen":[945,349,1074,442],"guia_x":1010,"guia_y":427,"variante":"izquierda","escala_avatar":0.823529,"avatar":"avatar/pelos/flequillo.png","bruto":"pelos/flequillo.png","ajuste_y_avatar":-4},"rizadopuntas":{"etiqueta":"Rizado","origen":"referencia_peinados.jpg","caja_origen":[268,553,404,640],"guia_x":335,"guia_y":638,"variante":"derecha","escala_avatar":0.823529,"avatar":"avatar/pelos/rizadopuntas.png","bruto":"pelos/rizadopuntas.png","ajuste_y_avatar":-4},"melena":{"etiqueta":"Melena","origen":"referencia_peinados.jpg","caja_origen":[684,555,860,705],"guia_x":771,"guia_y":638,"variante":"derecha","escala_avatar":0.823529,"avatar":"avatar/pelos/melena.png","bruto":"pelos/melena.png","ajuste_y_avatar":-4},"afrofade":{"etiqueta":"Afro fade","origen":"referencia_peinados.jpg","caja_origen":[1141,555,1272,644],"guia_x":1206,"guia_y":638,"variante":"derecha","escala_avatar":0.823529,"avatar":"avatar/pelos/afrofade.png","bruto":"pelos/afrofade.png","ajuste_y_avatar":-4},"rapado_texturado":{"etiqueta":"Rapado texturado","origen":"referencia_peinados2.png","caja_origen":[275,177,398,271],"variante":"derecha","escala_avatar":0.823529,"margen_superior":24,"avatar":"avatar/pelos/rapado_texturado.png","bruto":"pelos/rapado_texturado.png"},"hightop":{"etiqueta":"High top","origen":"referencia_peinados2.png","caja_origen":[704,160,840,272],"variante":"derecha","escala_avatar":0.823529,"margen_superior":24,"avatar":"avatar/pelos/hightop.png","bruto":"pelos/hightop.png"},"afro_grande":{"etiqueta":"Afro grande","origen":"referencia_peinados2.png","caja_origen":[1118,159,1300,319],"variante":"derecha","escala_avatar":0.823529,"margen_superior":24,"avatar":"avatar/pelos/afro_grande.png","bruto":"pelos/afro_grande.png"},"tupe_lado":{"etiqueta":"Tupé de lado","origen":"referencia_peinados2.png","caja_origen":[465,479,603,588],"variante":"derecha","escala_avatar":0.823529,"margen_superior":24,"avatar":"avatar/pelos/tupe_lado.png","bruto":"pelos/tupe_lado.png"},"rizos_reflejos":{"etiqueta":"Rizos reflejos","origen":"referencia_peinados2.png","caja_origen":[933,480,1084,587],"variante":"derecha","escala_avatar":0.823529,"margen_superior":24,"avatar":"avatar/pelos/rizos_reflejos.png","bruto":"pelos/rizos_reflejos.png"},"rastas_largas":{"etiqueta":"Rastas largas","origen":"ref_rastas_largas.png","caja_origen":[400,69,673,378],"escala_avatar":0.501395,"margen_superior":40,"avatar":"avatar/pelos/rastas_largas.png"},"hacia_atras":{"etiqueta":"Hacia atrás","origen":"ref_hacia_atras.png","caja_origen":[44,69,310,282],"escala_avatar":0.489083,"margen_superior":40,"avatar":"avatar/pelos/hacia_atras.png"},"barba_espesa":{"etiqueta":"Barba espesa","origen":"ref_barba_espesa.png","caja_origen":[66,152,315,356],"escala_avatar":0.518519,"margen_superior":0,"avatar":"avatar/barbas/barba_espesa.png"},"ondulado_medio":{"etiqueta":"Ondulado medio","origen":"ref_ondulado_medio.png","caja_origen":[636,155,1099,657],"escala_avatar":0.294737,"margen_superior":40,"avatar":"avatar/pelos/ondulado_medio.png"},"trenzas_largas":{"etiqueta":"Trenzas largas","origen":"ref_trenzas_largas.png","caja_origen":[624,147,1118,761],"escala_avatar":0.295515,"margen_superior":40,"avatar":"avatar/pelos/trenzas_largas.png"},"texturizado_corto":{"etiqueta":"Texturizado corto","origen":"ref_texturizado_corto.png","caja_origen":[626,147,1083,442],"escala_avatar":0.269231,"margen_superior":40,"avatar":"avatar/pelos/texturizado_corto.png"},"librito":{"etiqueta":"Librito","origen":"ref_librito.png","caja_origen":[55,134,521,440],"escala_avatar":0.26988,"margen_superior":40,"avatar":"avatar/pelos/librito.png"}},"colores_json":{"sistema":"Colores de cabello y vello facial","fuente":"hoja de referencia de colores de cabello y barba","nota":"Los hex son los impresos en la hoja. 'hex_secundario' existe solo en los colores de dos tonos.","colores":[{"id":"negro","etiqueta":"Negro","hex":"#141414","grupo":"naturales","hex_cejas":"#101010"},{"id":"moreno_oscuro","etiqueta":"Moreno oscuro","hex":"#2C1D18","grupo":"naturales","hex_cejas":"#241713"},{"id":"castano_oscuro","etiqueta":"Castaño oscuro","hex":"#3D261C","grupo":"naturales","hex_cejas":"#321f16"},{"id":"castano_medio","etiqueta":"Castaño medio","hex":"#5C3D28","grupo":"naturales","hex_cejas":"#4b3220"},{"id":"castano_claro","etiqueta":"Castaño claro","hex":"#785235","grupo":"naturales","hex_cejas":"#62432b"},{"id":"rubio_oscuro_sucio","etiqueta":"Rubio oscuro / sucio","hex":"#947249","grupo":"naturales","hex_cejas":"#795d3b"},{"id":"rubio_medio","etiqueta":"Rubio medio","hex":"#C5A059","grupo":"naturales","hex_cejas":"#a18348"},{"id":"rubio_claro","etiqueta":"Rubio claro","hex":"#E6C878","grupo":"naturales","hex_cejas":"#bca462"},{"id":"pelirrojo_intenso","etiqueta":"Pelirrojo intenso","hex":"#B84A24","grupo":"naturales","hex_cejas":"#963c1d"},{"id":"pelirrojo_claro_cobrizo","etiqueta":"Pelirrojo claro / cobrizo","hex":"#C87440","grupo":"naturales","hex_cejas":"#a45f34"},{"id":"castano_canoso","etiqueta":"Castaño canoso","hex":"#58483E","grupo":"especiales","nota":"con canas; canas aproximadas con Gris claro de la misma paleta","patron":"canas","hex_patron":"#A8A8A8","hex_cejas":"#483b32"},{"id":"negro_canoso","etiqueta":"Negro canoso","hex":"#363636","grupo":"especiales","nota":"con canas; canas aproximadas con Gris medio de la misma paleta","patron":"canas","hex_patron":"#7A7A7A","hex_cejas":"#2c2c2c"},{"id":"gris_medio","etiqueta":"Gris medio","hex":"#7A7A7A","grupo":"especiales","hex_cejas":"#646464"},{"id":"gris_claro","etiqueta":"Gris claro","hex":"#A8A8A8","grupo":"especiales","hex_cejas":"#898989"},{"id":"blanco_natural","etiqueta":"Blanco natural","hex":"#E0DED7","grupo":"especiales","hex_cejas":"#b7b6b0"},{"id":"blanco_puro","etiqueta":"Blanco puro","hex":"#F5F5F5","grupo":"especiales","hex_cejas":"#c8c8c8"},{"id":"rubio_raices","etiqueta":"Rubio con raíces","hex":"#E6C878","hex_secundario":"#2B1E17","grupo":"especiales","nota":"principal / raíces","patron":"raices","hex_patron":"#2B1E17","hex_cejas":"#2B1E17"},{"id":"rubio_platino","etiqueta":"Rubio platino","hex":"#F0E6C8","grupo":"especiales","hex_cejas":"#c4bca4"},{"id":"castano_cobrizo","etiqueta":"Castaño cobrizo","hex":"#7E3E26","grupo":"especiales","hex_cejas":"#67321f"},{"id":"moreno_mechas","etiqueta":"Moreno con mechas","hex":"#35231B","hex_secundario":"#7C5D3E","grupo":"especiales","nota":"principal / mechas","patron":"mechas","hex_patron":"#7C5D3E","hex_cejas":"#2b1c16"},{"id":"rubio_pollo","etiqueta":"Rubio pollo (teñido)","hex":"#F2E6A6","grupo":"teñidos","nota":"solo pelo; cejas y barba no cambian","hex_cejas":"#321f16"},{"id":"rosa_tenido","etiqueta":"Rosa (teñido)","hex":"#F26FC6","grupo":"teñidos","nota":"solo pelo; cejas y barba no cambian","hex_cejas":"#321f16"}],"reglas":{"patrones":"Raíces, mechas y canas se aplican solo al pelo. El vello facial usa el color principal.","cejas":"Las cejas siguen el color del pelo (tono ligeramente oscurecido para que se lean). En Rubio con raíces se usa el tono de raíz.","canas":"Castaño canoso y Negro canoso no imprimen segundo hex en la hoja; las canas se aproximan con Gris claro y Gris medio de la misma paleta."},"salida":{"carpeta":"avatar_colores","estructura":"avatar_colores/{color}/cabezas|pelos|barbas","cabezas":"incluyen las cejas recoloreadas"}}}};

/* Cuerpo técnico: 4 puestos, sin sueldos; se ficha con un pago único del presupuesto del club */
(function(){
  var ROLES={ent:['2º entrenador','Los jóvenes progresan antes y te sugiere el once'],
    ana:['Analista','Ves la valoración del rival antes del partido'],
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
