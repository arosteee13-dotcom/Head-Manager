#!/usr/bin/env python3
"""Añade los 5 peinados de la 2.ª hoja (referencia_peinados2.png), variante derecha (con silueta de cara).
Alinea por las orejas de la silueta: ancho de orejas 136 px -> capa 180x170 (escala 112/136).
Genera recortes/pelos/{clave}.png y recortes/avatar/pelos/{clave}.png y añade las claves a peinados_nuevos.json."""
from PIL import Image
import numpy as np, os, json
from collections import deque
BASE=os.path.dirname(os.path.abspath(__file__))
A=np.array(Image.open(os.path.join(BASE,'referencia_peinados2.png')).convert('RGB')).astype(int)
H,W=A.shape[:2]
bg=np.array([234,240,245])
dist=np.sqrt(((A-bg)**2).sum(axis=2))
mask=(dist>30)&((A[:,:,2]-A[:,:,0])<14)
S=112/136.0
EAR_TOP_AVATAR=77; CX_AVATAR=90
PAD=24  # margen extra arriba del lienzo (el pelo alto no cabe en 180x170); la app lo compensa con top negativo
# clave, etiqueta, ventana (x0,y0,x1,y1), centro x, y de la parte alta de las orejas en la hoja
SEL=[
 ('rapado_texturado','Rapado texturado',(250,150,425,335),335.5,267),
 ('hightop','High top',(700,150,850,335),770,267),
 ('afro_grande','Afro grande',(1112,150,1310,335),None,267),
 ('tupe_lado','Tupé de lado',(455,470,610,600),533.5,583),
 ('rizos_reflejos','Rizos reflejos',(930,470,1090,600),1008,583),
]
def comps(m,minarea=120):
    h,w=m.shape; seen=np.zeros_like(m,bool); out=[]
    for y in range(h):
        for x in range(w):
            if m[y,x] and not seen[y,x]:
                q=deque([(y,x)]); seen[y,x]=True; pts=[]
                while q:
                    cy,cx=q.popleft(); pts.append((cy,cx))
                    for dy in (-1,0,1):
                        for dx in (-1,0,1):
                            ny,nx=cy+dy,cx+dx
                            if 0<=ny<h and 0<=nx<w and m[ny,nx] and not seen[ny,nx]:
                                seen[ny,nx]=True; q.append((ny,nx))
                if len(pts)>=minarea: out.append(pts)
    return out
meta=json.load(open(os.path.join(BASE,'peinados_nuevos.json'),encoding='utf-8'))
for key,label,(wx0,wy0,wx1,wy1),cx,ey in SEL:
    sub=np.zeros_like(mask); sub[wy0:wy1,wx0:wx1]=mask[wy0:wy1,wx0:wx1]
    cs=comps(sub)
    if not cs: raise SystemExit('sin pelo: '+key)
    pts=[p for c in cs for p in c]
    ys=[p[0] for p in pts]; xs=[p[1] for p in pts]
    x0,y0,x1,y1=min(xs),min(ys),max(xs)+1,max(ys)+1
    rgba=np.zeros((H,W,4),np.uint8); rgba[:,:,:3]=A
    for yy,xx in pts: rgba[yy,xx,3]=255
    piece=Image.fromarray(rgba[y0:y1,x0:x1])
    piece.save(os.path.join(BASE,'pelos',key+'.png'))
    if cx is None: cx=(x0+x1)/2
    nw,nh=round(piece.width*S),round(piece.height*S)
    pic=piece.resize((nw,nh),Image.LANCZOS)
    left=round(CX_AVATAR+(x0-cx)*S); top=round(EAR_TOP_AVATAR+(y0-ey)*S)
    canvas=Image.new('RGBA',(180,170+PAD),(0,0,0,0)); canvas.paste(pic,(left,top+PAD),pic)
    canvas.save(os.path.join(BASE,'avatar','pelos',key+'.png'))
    meta[key]={'etiqueta':label,'origen':'referencia_peinados2.png','caja_origen':[x0,y0,x1,y1],'variante':'derecha',
               'escala_avatar':round(S,6),'margen_superior':PAD,'avatar':f'avatar/pelos/{key}.png','bruto':f'pelos/{key}.png'}
    print(key,piece.size,'pos',left,top)
json.dump(meta,open(os.path.join(BASE,'peinados_nuevos.json'),'w',encoding='utf-8'),indent=2,ensure_ascii=False)
