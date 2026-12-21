#!/usr/bin/env python3
"""Recorta la hoja de referencia en piezas PNG con fondo transparente.

- cuerpo_base.png: personaje de cuerpo entero.
- cabezas/*.png: los 5 bustos de la paleta de piel.
- pelos/*.png: los 5 peinados (recortes nativos, para superponer).
- barbas/*.png: los 4 vellos faciales (el quinto es "sin vello").
- avatar/*.png: las mismas piezas ya escaladas y colocadas en un lienzo comun
  (180x170) para poder apilarlas sin calcular desplazamientos.

Uso: python3 recortes/extraer.py
"""
from PIL import Image, ImageDraw, ImageFont
import numpy as np
from collections import deque
import os, json

BASE=os.path.dirname(os.path.abspath(__file__))
SRC=os.path.join(BASE,'referencia.webp')
A=np.array(Image.open(SRC).convert('RGB'))

# ---------------------------------------------------------------- utilidades
def exterior_bg(bg):
    h,w=bg.shape; ext=np.zeros((h,w),bool); q=deque()
    def push(y,x):
        if 0<=y<h and 0<=x<w and bg[y,x] and not ext[y,x]:
            ext[y,x]=True; q.append((y,x))
    for x in range(w): push(0,x); push(h-1,x)
    for y in range(h): push(y,0); push(y,w-1)
    while q:
        y,x=q.popleft()
        for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)): push(y+dy,x+dx)
    return ext

def components(mask):
    h,w=mask.shape; seen=np.zeros((h,w),bool); out=[]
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
                out.append({'area':len(pts),'bbox':(min(xs),min(ys),max(xs)+1,max(ys)+1),'pts':pts})
    out.sort(key=lambda c:-c['area']); return out

def remove_halo(rgba):
    """Quita el halo claro que deja el fondo al recortar (pixeles neutros en el borde)."""
    a=rgba[:,:,3]>0; rgb=rgba[:,:,:3].astype(int)
    for _ in range(4):
        out=~a
        nb=np.zeros_like(a)
        nb[1:,:]|=out[:-1,:]; nb[:-1,:]|=out[1:,:]; nb[:,1:]|=out[:,:-1]; nb[:,:-1]|=out[:,1:]
        neutral=(rgb.min(axis=2)>190)&((rgb.max(axis=2)-rgb.min(axis=2))<18)
        rem=a&nb&neutral
        if not rem.any(): break
        a[rem]=False
    rgba[:,:,3]=np.where(a,255,0)
    return rgba

def trim(rgba):
    a=rgba[:,:,3]>0; ys,xs=np.where(a)
    if not len(xs): return None,None
    b=(xs.min(),ys.min(),xs.max()+1,ys.max()+1)
    return rgba[b[1]:b[3],b[0]:b[2]], b

def finish(rgba):
    rgba=remove_halo(rgba)
    out,b=trim(rgba)
    if out is None: return None,None
    return Image.fromarray(out),b

def cut_colored(region):
    x0,y0,x1,y1=region; crop=A[y0:y1,x0:x1]
    R=crop[:,:,0].astype(int); B=crop[:,:,2].astype(int)
    bg=((B-R)>4)&(crop.min(axis=2)>160)
    fg=~exterior_bg(bg); cs=components(fg)
    keep=np.zeros(fg.shape,bool)
    c=cs[0]; ys=[p[0] for p in c['pts']]; xs=[p[1] for p in c['pts']]; keep[ys,xs]=True
    rgba=np.zeros((crop.shape[0],crop.shape[1],4),np.uint8); rgba[:,:,:3]=crop; rgba[:,:,3]=np.where(keep,255,0)
    return rgba,(x0,y0)

def cut_hair(region, solo_mayor=False):
    x0,y0,x1,y1=region; crop=A[y0:y1,x0:x1]
    R=crop[:,:,0].astype(int); B=crop[:,:,2].astype(int)
    warm=(R-B>6)&(R>25); cs=components(warm); keep=np.zeros(warm.shape,bool)
    for c in cs:
        if c['area']>=25:
            for yy,xx in c['pts']: keep[yy,xx]=True
            if solo_mayor: break
    rgba=np.zeros((crop.shape[0],crop.shape[1],4),np.uint8); rgba[:,:,:3]=crop; rgba[:,:,3]=np.where(keep,255,0)
    return rgba,(x0,y0)

def cut_line(region, th=190, minarea=3):
    x0,y0,x1,y1=region; crop=A[y0:y1,x0:x1]
    dark=(crop.max(axis=2)<th); cs=components(dark); keep=np.zeros(dark.shape,bool)
    for c in cs:
        if c['area']>=minarea:
            for yy,xx in c['pts']: keep[yy,xx]=True
    rgba=np.zeros((crop.shape[0],crop.shape[1],4),np.uint8); rgba[:,:,:3]=crop; rgba[:,:,3]=np.where(keep,255,0)
    return rgba,(x0,y0)

def cut_beard(region):
    x0,y0,x1,y1=region; crop=A[y0:y1,x0:x1]
    dark=(crop.max(axis=2)<155); cs=components(dark); keep=np.zeros(dark.shape,bool)
    for c in cs:
        if c['area']>=40:
            for yy,xx in c['pts']: keep[yy,xx]=True
    rgba=np.zeros((crop.shape[0],crop.shape[1],4),np.uint8); rgba[:,:,:3]=crop; rgba[:,:,3]=np.where(keep,255,0)
    return rgba,(x0,y0)

# ---------------------------------------------------------------- recortes
PIELES={'muy_claro':'Muy claro','melocoton_claro':'Melocotón / claro','medio_calido':'Medio cálido','moreno':'Moreno','oscuro':'Oscuro'}
PELOS={'rubio_cortina':'Rubio cortina','rapado':'Rapado','afro_corto':'Afro corto','tupe':'Tupé','recogido_mono':'Recogido / moño'}
BARBAS={'perilla_base':'Perilla base','barba_completa':'Barba completa','bigote':'Bigote','perilla_balbo':'Perilla Balbo'}

# posicion de la cabeza plantilla dentro de cada recorte de pelo/vello (medida sobre la imagen)
TEMPLATE_TOP=526.0; TEMPLATE_GUIDE=586.5; SCALE=1.033
HAIR_X={'rubio_cortina':106.5,'rapado':227.5,'afro_corto':348.5,'tupe':469.0,'recogido_mono':589.5}
BEARD_X={'perilla_base':874.0,'barba_completa':994.5,'bigote':1115.5,'perilla_balbo':1236.0}
# ajustes verticales en el lienzo de avatar (px): el rapado sube un pelin y los vellos suben
AJUSTE_Y_AVATAR={'rubio_cortina':-4,'rapado':-4,'afro_corto':-4,'tupe':-4,'recogido_mono':-4,'perilla_base':-9,'barba_completa':-9,'bigote':-9,'perilla_balbo':-9}

RUTAS={
 'cuerpo':('cuerpo_base',(60,100,235,370),'cuerpo_base.png'),
 'cabezas':{'muy_claro':(688,128,816,288),'melocoton_claro':(812,128,935,288),'medio_calido':(935,128,1060,288),'moreno':(1055,128,1180,288),'oscuro':(1175,128,1302,288)},
 'pelos':{'rubio_cortina':(40,510,168,665),'rapado':(168,510,290,665),'afro_corto':(285,510,405,665),'tupe':(406,510,525,665),'recogido_mono':(520,510,655,665)},
 'barbas':{'perilla_base':(830,510,950,665),'barba_completa':(950,510,1070,665),'bigote':(1070,510,1190,665),'perilla_balbo':(1190,510,1310,665)},
}

def ensure(d):
    os.makedirs(os.path.join(BASE,d),exist_ok=True)

ensure('cabezas'); ensure('pelos'); ensure('barbas'); ensure('avatar/cabezas'); ensure('avatar/pelos'); ensure('avatar/barbas')

meta={'referencia':'referencia.webp','cuerpo_base':{},'cuerpo_overlay':{},'cuerpo_flat':{},'cabezas':{},'pelos':{},'barbas':{},'alineacion':{}}

def save_piece(rgba, off, relpath, entry, name):
    x0,y0=off
    out,b=finish(rgba)
    if out is None: raise RuntimeError('vacio: '+relpath)
    out.save(os.path.join(BASE,relpath))
    entry[name]={'archivo':relpath,'tamano':[int(out.width),int(out.height)],
                 'caja_origen':[int(x0+b[0]),int(y0+b[1]),int(x0+b[2]),int(y0+b[3])]}
    return out

# cuerpo base
out=save_piece(*cut_colored(RUTAS['cuerpo'][1]), RUTAS['cuerpo'][2], meta['cuerpo_base'], 'cuerpo')
meta['cuerpo_base']['etiqueta']='Cuerpo base (front view)'
out=save_piece(*cut_line((250,100,450,365)), 'cuerpo_overlay.png', meta['cuerpo_overlay'], 'cuerpo')
meta['cuerpo_overlay']['etiqueta']='Diarframe / overlay'
out=save_piece(*cut_colored((450,100,650,370)), 'cuerpo_flat.png', meta['cuerpo_flat'], 'cuerpo')
meta['cuerpo_flat']['etiqueta']='Basic bae flat'

for name,region in RUTAS['cabezas'].items():
    out=save_piece(*cut_colored(region), f'cabezas/{name}.png', meta['cabezas'], name)
    meta['cabezas'][name]['etiqueta']=PIELES[name]

for name,region in RUTAS['pelos'].items():
    # El recogido/moño trae un trozo de nuca que afeaba el montaje con barba: se quita.
    solo_mayor = (name == 'recogido_mono')
    out=save_piece(*cut_hair(region, solo_mayor=solo_mayor), f'pelos/{name}.png', meta['pelos'], name)
    meta['pelos'][name]['etiqueta']=PELOS[name]; meta['pelos'][name]['centro_x_origen']=HAIR_X[name]
    if name in AJUSTE_Y_AVATAR: meta['pelos'][name]['ajuste_y_avatar']=AJUSTE_Y_AVATAR[name]

for name,region in RUTAS['barbas'].items():
    out=save_piece(*cut_beard(region), f'barbas/{name}.png', meta['barbas'], name)
    meta['barbas'][name]['etiqueta']=BARBAS[name]; meta['barbas'][name]['centro_x_origen']=BEARD_X[name]
    if name in AJUSTE_Y_AVATAR: meta['barbas'][name]['ajuste_y_avatar']=AJUSTE_Y_AVATAR[name]

meta['alineacion']={
 'plantilla':{'x_superior':TEMPLATE_TOP,'y_guia':TEMPLATE_GUIDE,'escala_a_avatar':SCALE},
 'lienzo_avatar':[180,170],
 'cabeza_en_avatar':{'centro_x':90,'y_superior':24},
 'ajustes_y_avatar':AJUSTE_Y_AVATAR,
 'nota':'Los recortes de pelos y barbas se alinean a la cabeza plantilla (x_superior=526). En avatar/*.png ya estan colocados en el lienzo comun; los ajustes_y_avatar se aplican solo a esas capas.'
}

# ---------------------------------------------------------------- capas de avatar
CANVAS=(180,170); HEAD_CX=90; HEAD_TOP=24
def avatar_canvas(): return Image.new('RGBA',CANVAS,(0,0,0,0))

def paste_scaled(canvas, im, sx, sy, left, top):
    im2=im.resize((max(1,round(im.width*sx)),max(1,round(im.height*sy))),Image.LANCZOS)
    canvas.paste(im2,(int(round(left)),int(round(top))),im2)

# cabezas
for name in RUTAS['cabezas']:
    head=Image.open(os.path.join(BASE,'cabezas',name+'.png')).convert('RGBA')
    c=avatar_canvas(); c.paste(head,(round(HEAD_CX-head.width/2),HEAD_TOP),head)
    c.save(os.path.join(BASE,'avatar','cabezas',name+'.png'))
    meta['cabezas'][name]['archivo_avatar']=f'avatar/cabezas/{name}.png'

# pelos
for name in RUTAS['pelos']:
    im=Image.open(os.path.join(BASE,'pelos',name+'.png')).convert('RGBA')
    box=meta['pelos'][name]['caja_origen']; cx=HAIR_X[name]
    c=avatar_canvas()
    left=HEAD_CX+(box[0]-cx)*SCALE; top=HEAD_TOP+(box[1]-TEMPLATE_TOP)*SCALE+AJUSTE_Y_AVATAR.get(name,0)
    paste_scaled(c,im,SCALE,SCALE,left,top)
    c.save(os.path.join(BASE,'avatar','pelos',name+'.png'))
    meta['pelos'][name]['archivo_avatar']=f'avatar/pelos/{name}.png'

# barbas
for name in RUTAS['barbas']:
    im=Image.open(os.path.join(BASE,'barbas',name+'.png')).convert('RGBA')
    box=meta['barbas'][name]['caja_origen']; cx=BEARD_X[name]
    c=avatar_canvas()
    left=HEAD_CX+(box[0]-cx)*SCALE; top=HEAD_TOP+(box[1]-TEMPLATE_TOP)*SCALE+AJUSTE_Y_AVATAR.get(name,0)
    paste_scaled(c,im,SCALE,SCALE,left,top)
    c.save(os.path.join(BASE,'avatar','barbas',name+'.png'))
    meta['barbas'][name]['archivo_avatar']=f'avatar/barbas/{name}.png'

json.dump(meta,open(os.path.join(BASE,'datos.json'),'w'),indent=2,ensure_ascii=False)

# ---------------------------------------------------------------- hojas de vista
try:
    FONT=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',16)
    FONTB=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf',19)
    FONTBB=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf',26)
except Exception:
    FONT=FONTB=FONTBB=ImageFont.load_default()

BG=(235,241,247); INK=(24,34,46); MUTED=(90,104,120)

def piece_sheet():
    pad=28; cellw=190; cellh=235; rows=[('Cuerpo base',[('cuerpo_base.png','cuerpo_base.png','Cuerpo base (front)'),('cuerpo_overlay.png','cuerpo_overlay.png','Overlay / línea'),('cuerpo_flat.png','cuerpo_flat.png','Basic flat')]),
        ('Cabezas',[(f'cabezas/{k}.png',f'cabezas/{k}.png',PIELES[k]) for k in PIELES]),
        ('Pelos',[(f'pelos/{k}.png',f'pelos/{k}.png',PELOS[k]) for k in PELOS]),
        ('Barbas',[(f'barbas/{k}.png',f'barbas/{k}.png',BARBAS[k]) for k in BARBAS])]
    W=pad*2+cellw*5; H=pad*2+70+cellh*4
    im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
    d.text((pad,pad),'Recortes de la hoja de referencia',font=FONTBB,fill=INK)
    y=pad+60
    for title,items in rows:
        d.text((pad,y),title,font=FONTB,fill=INK); y+=34
        for i,(rel,_,label) in enumerate(items):
            p=os.path.join(BASE,rel)
            pic=Image.open(p).convert('RGBA')
            # escala de presentacion (solo para la hoja)
            maxh=cellh-46
            sc=min(1.5,maxh/pic.height, (cellw-24)/pic.width)
            pic=pic.resize((round(pic.width*sc),round(pic.height*sc)),Image.LANCZOS)
            x=pad+i*cellw+(cellw-pic.width)//2; yy=y+(maxh-pic.height)//2
            im.paste(pic,(x,yy),pic)
            d.text((pad+i*cellw+6,y+maxh+8),label,font=FONT,fill=INK)
        y+=cellh
    im.save(os.path.join(BASE,'hoja_recortes.png'))

piece_sheet()

def avatar_sheet():
    combos=[
     ('muy_claro','rubio_cortina','perilla_base'),('melocoton_claro','afro_corto','barba_completa'),
     ('medio_calido','tupe','bigote'),('moreno','rapado','perilla_balbo'),('oscuro','recogido_mono','barba_completa'),
     ('muy_claro',None,'barba_completa'),('melocoton_claro','tupe','perilla_base'),('medio_calido','rubio_cortina',None),
     ('moreno','afro_corto','bigote'),('oscuro','rapado','perilla_balbo'),('muy_claro','rapado','perilla_balbo'),
     ('melocoton_claro','recogido_mono','barba_completa'),('medio_calido','afro_corto','perilla_base'),
     ('moreno','tupe',None),('oscuro','rubio_cortina','bigote')]
    tw,th=230,250; cols=5; pad=24; header=92
    rows=(len(combos)+cols-1)//cols
    im=Image.new('RGB',(pad*2+tw*cols,header+rows*th+pad),BG); d=ImageDraw.Draw(im)
    d.text((pad,pad),'Personajes montados con los recortes',font=FONTBB,fill=INK)
    d.text((pad,pad+38),'cabeza + pelo + vello, usando las piezas de avatar/',font=FONT,fill=MUTED)
    for i,(sk,ha,be) in enumerate(combos):
        r,c=divmod(i,cols)
        x=pad+c*tw; y=header+r*th
        canvas=Image.new('RGBA',(180,170),(0,0,0,0))
        for rel in [f'avatar/cabezas/{sk}.png']+([f'avatar/pelos/{ha}.png'] if ha else [])+([f'avatar/barbas/{be}.png'] if be else []):
            layer=Image.open(os.path.join(BASE,rel)).convert('RGBA')
            canvas.alpha_composite(layer)
        im.paste(canvas,(x+(tw-180)//2,y),canvas)
        d.text((x+8,y+172),PIELES[sk],font=FONT,fill=INK)
        d.text((x+8,y+191),PELOS[ha] if ha else 'Calvo',font=FONT,fill=MUTED)
        d.text((x+8,y+210),BARBAS[be] if be else 'Sin vello',font=FONT,fill=MUTED)
    im.save(os.path.join(BASE,'ejemplo_avatares.png'))

avatar_sheet()
print('Hecho:',len(meta['cabezas']),'cabezas,',len(meta['pelos']),'pelos,',len(meta['barbas']),'barbas')
