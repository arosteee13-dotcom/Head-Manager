#!/usr/bin/env python3
"""Genera las variantes de color de pelo, barba y cejas a partir de la paleta.

Lee recortes/colores.json y las capas ya alineadas de recortes/avatar/.
Salida:
  recortes/avatar_colores/{color}/cabezas/{piel}.png   (cejas recoloreadas)
  recortes/avatar_colores/{color}/pelos/{peinado}.png
  recortes/avatar_colores/{color}/barbas/{vello}.png
  recortes/muestra_colores.png
"""
from PIL import Image, ImageDraw, ImageFont
import numpy as np
from collections import deque
import json, os, shutil

BASE=os.path.dirname(os.path.abspath(__file__))
COL=json.load(open(os.path.join(BASE,'colores.json'),encoding='utf-8'))['colores']
SKINS=['muy_claro','melocoton_claro','medio_calido','moreno','oscuro']
HAIRS=['rubio_cortina','rapado','afro_corto','tupe','recogido_mono','ondulado','mota','rastas','trenzas','crew','flequillo','rizadopuntas','melena','afrofade','rapado_texturado','hightop','afro_grande','tupe_lado','rizos_reflejos','rastas_largas','hacia_atras','ondulado_medio','trenzas_largas','texturizado_corto','librito']
BEARDS=['perilla_base','barba_completa','bigote','perilla_balbo','barba_espesa']
SAMPLE_SKIN='medio_calido'; SAMPLE_HAIR='afro_corto'; SAMPLE_BEARD='barba_completa'

def hx(h):
    h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))
def darken(h,k=0.18):
    return tuple(v*(1-k) for v in hx(h))
def hexs(rgb): return '#%02x%02x%02x'%tuple(max(0,min(255,int(round(v)))) for v in rgb)

def comps(mask):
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
                ys=[p[0] for p in pts]; xs=[p[1] for p in pts]
                out.append((len(pts),(min(xs),min(ys),max(xs)+1,max(ys)+1)))
    return sorted(out,reverse=True)

def recolor(img,target,dark_k=.55,light_k=.35):
    arr=np.array(img).astype(float); rgb=arr[:,:,:3]; a=arr[:,:,3]; m=a>0
    L=.299*rgb[:,:,0]+.587*rgb[:,:,1]+.114*rgb[:,:,2]
    lo=np.percentile(L[m],2); hi=np.percentile(L[m],98)
    if hi<=lo: hi=lo+1
    t=np.clip((L-lo)/(hi-lo),0,1); tgt=np.array(hx(target),float)
    dark=tgt*(1-dark_k); light=tgt*(1-light_k)+255*light_k
    out=np.where((t<.5)[...,None],dark+(tgt-dark)*(t*2)[...,None],tgt+(light-tgt)*((t*2-1)[...,None]))
    arr[:,:,:3]=out
    return Image.fromarray(np.clip(arr,0,255).astype(np.uint8),'RGBA'),t

def hair_layer(img,target,patron=None,sec=None):
    rec,t=recolor(img,target)
    if not patron: return rec
    arr=np.array(rec).astype(float); a=arr[:,:,3]; ys,xs=np.where(a>0)
    y0,y1=ys.min(),ys.max(); x0,x1=xs.min(),xs.max(); H,W=a.shape
    Y=np.arange(H)[:,None]; X=np.arange(W)[None,:]
    if patron=='raices':
        # raices: mitad superior del pelo, mas concentradas en el centro
        v=np.clip(1-(Y-y0)/max(1,(y1-y0+1)*.5),0,1)
        cx=(x0+x1)/2; half=(x1-x0+1)/2
        center=np.clip(1-(np.abs(X-cx)/(half*1.05))**2,0,1)
        strength=v*center*0.95
    else:
        # mechas/canas sobre los brillos del pelo
        strength=np.clip((t-0.62)/0.22,0,1)*0.85
    s=np.array(hx(sec),float)
    arr[:,:,:3]=arr[:,:,:3]*(1-strength[...,None])+s*strength[...,None]
    return Image.fromarray(np.clip(arr,0,255).astype(np.uint8),'RGBA')

def brow_info(head):
    arr=np.array(head).astype(float); rgb=arr[:,:,:3]; al=arr[:,:,3]>128
    region=rgb[60:90,40:140]; region=region[region.max(axis=2)>0]
    skin=np.median(region.reshape(-1,3),axis=0)
    dark=(rgb.max(axis=2)<110)&al
    brows=[c for c in comps(dark) if 50<=((c[1][1]+c[1][3])/2)<=80 and c[1][2]-c[1][0]<50 and (c[1][3]-c[1][1])<18 and c[0]>15]
    infos=[]
    for c in brows:
        bx0,by0,bx1,by1=c[1]
        sub2=arr[by0:by1,bx0:bx1,:3]; d2=sub2.reshape(-1,3)
        brow=np.median(d2[d2.max(axis=1)<90],axis=0)
        v=brow-skin; denom=float((v*v).sum()) or 1.0
        x0=max(0,bx0-2); y0=max(0,by0-2); x1=min(arr.shape[1],bx1+2); y1=min(arr.shape[0],by1+2)
        sub=arr[y0:y1,x0:x1,:3]
        alpha=np.clip(((sub-skin)*v).sum(axis=2)/denom,0,1)
        infos.append((x0,y0,x1,y1,alpha))
    return arr,skin,infos

def recolor_brows(arr,skin,infos,target):
    out=arr.copy(); tgt=np.array(target,float)
    for x0,y0,x1,y1,alpha in infos:
        out[y0:y1,x0:x1,:3]=tgt*alpha[...,None]+skin*(1-alpha[...,None])
    return Image.fromarray(np.clip(out,0,255).astype(np.uint8),'RGBA')

# ---------------------------------------------------------------- generar
outroot=os.path.join(BASE,'avatar_colores')
if os.path.isdir(outroot): shutil.rmtree(outroot)
for c in COL:
    d=os.path.join(outroot,c['id']); os.makedirs(os.path.join(d,'cabezas'),exist_ok=True)
    os.makedirs(os.path.join(d,'pelos'),exist_ok=True); os.makedirs(os.path.join(d,'barbas'),exist_ok=True)
    # cabezas (cejas)
    for sk in SKINS:
        head=Image.open(os.path.join(BASE,'avatar','cabezas',sk+'.png')).convert('RGBA')
        arr,skin,infos=brow_info(head)
        recolor_brows(arr,skin,infos,hx(c['hex_cejas'])).save(os.path.join(d,'cabezas',sk+'.png'))
    # pelos (patron solo en el pelo)
    for ha in HAIRS:
        src=Image.open(os.path.join(BASE,'avatar','pelos',ha+'.png')).convert('RGBA')
        hair_layer(src,c['hex'],c.get('patron'),c.get('hex_patron')).save(os.path.join(d,'pelos',ha+'.png'))
    # barbas (color principal)
    for be in BEARDS:
        src=Image.open(os.path.join(BASE,'avatar','barbas',be+'.png')).convert('RGBA')
        recolor(src,c['hex'])[0].save(os.path.join(d,'barbas',be+'.png'))

# ---------------------------------------------------------------- muestra
try:
    font=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',13)
    fontb=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf',15)
    fontt=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf',23)
except Exception:
    font=fontb=fontt=ImageFont.load_default()
bg=(235,241,247); ink=(24,34,46); muted=(80,94,110)
cols_per=5; cellw=224; cellh=226; pad=26
groups=[('naturales','COLORES NATURALES PRINCIPALES'),('especiales','VARIANTES DE EDAD, CANAS Y ESPECIALES')]
W=pad*2+cols_per*cellw
H=pad*2+50+2*(40+2*cellh+12)
im=Image.new('RGB',(W,H),bg); d=ImageDraw.Draw(im)
d.text((pad,pad-4),'Colores aplicados: pelo, barba y cejas',font=fontt,fill=ink)
d.text((pad,pad+30),'Mismo montaje de ejemplo; el vello usa el color principal y las cejas siguen el pelo.',font=font,fill=muted)
y=pad+64
for key,title in groups:
    d.text((pad,y),title,font=fontb,fill=ink); y+=28
    items=[c for c in COL if c['grupo']==key]
    for i,c in enumerate(items):
        r,ci=divmod(i,cols_per)
        x=pad+ci*cellw; yy=y+r*cellh
        cvs=Image.new('RGBA',(180,170),(0,0,0,0))
        for rel in [f'avatar_colores/{c["id"]}/cabezas/{SAMPLE_SKIN}.png',
                    f'avatar_colores/{c["id"]}/pelos/{SAMPLE_HAIR}.png',
                    f'avatar_colores/{c["id"]}/barbas/{SAMPLE_BEARD}.png']:
            cvs.alpha_composite(Image.open(os.path.join(BASE,rel)).convert('RGBA'))
        cvs=cvs.resize((200,189),Image.LANCZOS)
        im.paste(cvs,(x+10,yy+2),cvs)
        d.text((x+12,yy+194),c['etiqueta'],font=fontb,fill=ink)
        line=c['hex']+((' / '+c['hex_secundario']) if c.get('hex_secundario') else '')
        d.text((x+12,yy+213),line,font=font,fill=muted)
    y+=40+2*cellh+10
im.save(os.path.join(BASE,'muestra_colores.png'))
print('Hecho: 20 colores ->',len(COL)*(len(SKINS)+len(HAIRS)+len(BEARDS)),'archivos')
