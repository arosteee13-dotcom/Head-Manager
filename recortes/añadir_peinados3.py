#!/usr/bin/env python3
"""Añade rastas largas, peinado hacia atrás (pelo) y barba espesa (vello) desde ref_*.png.
Escala = 112 px (ancho de orejas del avatar) / ancho de orejas de la silueta de cada imagen."""
from PIL import Image
import numpy as np, os, json
from collections import deque
BASE=os.path.dirname(os.path.abspath(__file__))
EAR_TOP_AVATAR=77; CX_AVATAR=90; PAD=40
def comps(m,minarea=20):  # 20 px: que no se pierdan los mechones finos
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
def remove_halo(rgba):
    a=rgba[:,:,3]>0; rgb=rgba[:,:,:3].astype(int)
    for _ in range(3):
        out=~a; nb=np.zeros_like(a)
        nb[1:,:]|=out[:-1,:]; nb[:-1,:]|=out[1:,:]; nb[:,1:]|=out[:,:-1]; nb[:,:-1]|=out[:,1:]
        neutral=(rgb.min(axis=2)>190)&((rgb.max(axis=2)-rgb.min(axis=2))<18)
        rem=a&nb&neutral
        if not rem.any(): break
        a[rem]=False
    rgba[:,:,3]=np.where(a,255,0); return rgba
# clave, tipo, imagen, ventana, ancho de orejas (hoja), centro x, y de la parte alta de las orejas, etiqueta
SEL=[
 ('rastas_largas','pelos','ref_rastas_largas.png',(400,60,700,420),172,528,237,'Rastas largas'),
 ('hacia_atras','pelos','ref_hacia_atras.png',(40,50,310,300),229,176.5,221,'Hacia atrás'),
 ('ondulado_medio','pelos','ref_ondulado_medio.png',(600,120,1130,780),380,864,446,'Ondulado medio'),
 ('trenzas_largas','pelos','ref_trenzas_largas.png',(600,120,1130,790),379,863.5,422,'Trenzas largas'),
 ('texturizado_corto','pelos','ref_texturizado_corto.png',(600,100,1130,480),416,863,405,'Texturizado corto'),
 ('librito','pelos','ref_librito.png',(40,120,540,440),415,288,430,'Librito'),
 ('barba_espesa','barbas','ref_barba_espesa.png',(60,150,320,380),216,None,198,'Barba espesa'),
]
DESP={'rastas_largas':1}  # desplazamiento vertical extra en píxeles del avatar (180x170)
SUBE_ABAJO={'ondulado_medio':(118,13),'trenzas_largas':(118,13)}  # (y de corte en avatar, px hacia arriba)
ESCALA={'rastas_largas':0.77}  # factor sobre la escala base (1.0 = ancho de orejas igual al avatar)
meta=json.load(open(os.path.join(BASE,'peinados_nuevos.json'),encoding='utf-8'))
for key,tipo,img,(wx0,wy0,wx1,wy1),ear,cx,ey,label in SEL:
    A=np.array(Image.open(os.path.join(BASE,img)).convert('RGB')).astype(int); H,W=A.shape[:2]
    bg=np.median(A[3:10,3:10].reshape(-1,3),axis=0)
    mask=(np.sqrt(((A-bg)**2).sum(axis=2))>30)&((A[:,:,2]-A[:,:,0])<14)
    sub=np.zeros_like(mask); sub[wy0:wy1,wx0:wx1]=mask[wy0:wy1,wx0:wx1]
    cs=comps(sub); pts=[p for c in cs for p in c]
    ys=[p[0] for p in pts]; xs=[p[1] for p in pts]
    x0,y0,x1,y1=min(xs),min(ys),max(xs)+1,max(ys)+1
    rgba=np.zeros((H,W,4),np.uint8); rgba[:,:,:3]=A
    for yy,xx in pts: rgba[yy,xx,3]=255
    piece=Image.fromarray(remove_halo(rgba[y0:y1,x0:x1]))
    S=112.0/ear*ESCALA.get(key,1.0)
    if cx is None: cx=(x0+x1)/2
    nw,nh=round(piece.width*S),round(piece.height*S)
    pic=piece.resize((nw,nh),Image.LANCZOS)
    left=round(CX_AVATAR+(x0-cx)*S); top=round(EAR_TOP_AVATAR+(y0-ey)*S)+DESP.get(key,0)
    pad=PAD if tipo=='pelos' else 0
    ch=max(170+pad,top+pad+nh+4)  # que la capa no se corte por abajo
    canvas=Image.new('RGBA',(180,ch),(0,0,0,0)); canvas.paste(pic,(left,top+pad),pic)
    if key in SUBE_ABAJO:  # sube solo la parte que cae por debajo de la cara
        cut,d=SUBE_ABAJO[key]; cut+=pad
        low=canvas.crop((0,cut,180,ch)); canvas.paste((0,0,0,0),(0,cut,180,ch))
        canvas.alpha_composite(low,(0,cut-d))
    if key=='trenzas_largas' and tipo=='pelos':  # quita las 2 trenzas cortas sueltas de los extremos
        canvas.paste((0,0,0,0),(0,140,43,ch)); canvas.paste((0,0,0,0),(137,140,180,ch))
    os.makedirs(os.path.join(BASE,'avatar',tipo),exist_ok=True)
    canvas.save(os.path.join(BASE,'avatar',tipo,key+'.png'))
    if tipo=='pelos': piece.save(os.path.join(BASE,'pelos',key+'.png'))
    meta[key]={'etiqueta':label,'origen':img,'caja_origen':[x0,y0,x1,y1],'escala_avatar':round(S,6),'margen_superior':pad,'avatar':f'avatar/{tipo}/{key}.png'}
    print(key,piece.size,'escala',round(S,3),'pos',left,top)
json.dump(meta,open(os.path.join(BASE,'peinados_nuevos.json'),'w',encoding='utf-8'),indent=2,ensure_ascii=False)
