#!/usr/bin/env python3
"""Añade los 9 peinados nuevos de la hoja de peinados.

La hoja trae dos variantes por estilo; de momento se integra una por estilo
(la que coincide con los estilos que ya usaba el perfil).
Genera:
  recortes/pelos/{clave}.png          recorte nativo (fondo transparente)
  recortes/avatar/pelos/{clave}.png   capa alineada 180x170
  recortes/peinados_nuevos.json       cajas de origen y metadatos
"""
from PIL import Image
import numpy as np
from collections import deque
import os, json

BASE=os.path.dirname(os.path.abspath(__file__))
A=np.array(Image.open(os.path.join(BASE,'referencia_peinados.jpg')).convert('RGB')).astype(int)
H,W=A.shape[:2]
R=A[:,:,0]; B=A[:,:,2]
warm=(R-B>6)&(R>25)

def components(mask,minarea=500):
    h,w=mask.shape; seen=np.zeros_like(mask,bool); out=[]
    for y in range(h):
        for x in range(w):
            if mask[y,x] and not seen[y,x]:
                q=deque([(y,x)]); seen[y,x]=True; pts=[]
                while q:
                    cy,cx=q.popleft(); pts.append((cy,cx))
                    for dy,dx in ((1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)):
                        ny,nx=cy+dy,cx+dx
                        if 0<=ny<h and 0<=nx<w and mask[ny,nx] and not seen[ny,nx]:
                            seen[ny,nx]=True; q.append((ny,nx))
                if len(pts)>=minarea:
                    ys=[p[0] for p in pts]; xs=[p[1] for p in pts]
                    out.append({'area':len(pts),'bbox':(min(xs),min(ys),max(xs)+1,max(ys)+1),'pts':pts})
    return out

def remove_halo(rgba):
    a=rgba[:,:,3]>0; rgb=rgba[:,:,:3].astype(int)
    for _ in range(3):
        out=~a
        nb=np.zeros_like(a)
        nb[1:,:]|=out[:-1,:]; nb[:-1,:]|=out[1:,:]; nb[:,1:]|=out[:,:-1]; nb[:,:-1]|=out[:,1:]
        neutral=(rgb.min(axis=2)>190)&((rgb.max(axis=2)-rgb.min(axis=2))<18)
        rem=a&nb&neutral
        if not rem.any(): break
        a[rem]=False
    rgba[:,:,3]=np.where(a,255,0)
    return rgba

# clave, etiqueta, caja del pelo en la hoja, x guia, y guia, variante
SELECTED=[
 ('ondulado','Ondulado',(59,135,218,277),138,216,'izquierda'),
 ('mota','Mota',(493,134,652,239),573,216,'izquierda'),
 ('rastas','Rastas',(923,116,1095,252),1010,216,'izquierda'),
 ('trenzas','Trenzas',(80,354,196,439),138,427,'izquierda'),
 ('crew','Crew',(714,350,831,429),771,427,'derecha'),
 ('flequillo','Flequillo',(945,349,1074,442),1010,427,'izquierda'),
 ('rizadopuntas','Rizado',(268,553,404,640),335,638,'derecha'),
 ('melena','Melena',(684,555,860,705),771,638,'derecha'),
 ('afrofade','Afro fade',(1141,555,1272,644),1206,638,'derecha'),
]
S=112/136.0
TARGET_CX=90.0; TARGET_GUIDE_Y=86.5
meta={}
cs=components(warm)
bybox={c['bbox']:c for c in cs}
os.makedirs(os.path.join(BASE,'pelos'),exist_ok=True)
os.makedirs(os.path.join(BASE,'avatar','pelos'),exist_ok=True)
for key,label,bbox,gx,gy,variant in SELECTED:
    if bbox not in bybox:
        raise SystemExit('No encontrado: '+key)
    c=bybox[bbox]
    rgba=np.zeros((H,W,4),np.uint8); rgba[:,:,:3]=A; rgba[:,:,3]=0
    for yy,xx in c['pts']: rgba[yy,xx,3]=255
    x0,y0,x1,y1=c['bbox']
    piece=Image.fromarray(remove_halo(rgba[y0:y1,x0:x1]))
    piece.save(os.path.join(BASE,'pelos',key+'.png'))
    # capa alineada
    nw,nh=round(piece.width*S),round(piece.height*S)
    pic=piece.resize((nw,nh),Image.LANCZOS)
    left=round(TARGET_CX+(x0-gx)*S); top=round(TARGET_GUIDE_Y+(y0-gy)*S)-4
    canvas=Image.new('RGBA',(180,170),(0,0,0,0))
    canvas.paste(pic,(left,top),pic)
    canvas.save(os.path.join(BASE,'avatar','pelos',key+'.png'))
    meta[key]={'etiqueta':label,'origen':'referencia_peinados.jpg','caja_origen':[x0,y0,x1,y1],
               'guia_x':gx,'guia_y':gy,'variante':variant,'escala_avatar':round(S,6),
               'avatar':f'avatar/pelos/{key}.png','bruto':f'pelos/{key}.png','ajuste_y_avatar':-4}
    print(key,piece.size,'-> avatar',canvas.size,'pos',left,top)
json.dump(meta,open(os.path.join(BASE,'peinados_nuevos.json'),'w'),indent=2,ensure_ascii=False)
print('ok',len(meta))
