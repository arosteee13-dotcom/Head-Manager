#!/usr/bin/env python3
"""Empaqueta todos los recortes de personajes en un único personajes.js.

El archivo generado contiene:
- la paleta y las opciones del perfil (piel, peinado, barba),
- los metadatos originales de los recortes,
- todas las imágenes (capas base, variantes de color, cuerpo y hojas de
  referencia) incrustadas como data URI.

El juego lo carga con <script src="personajes.js"></script>.
"""
import base64
import glob
import json
import os
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

PATRONES = [
    "recortes/avatar/**/*.png",
    "recortes/avatar_colores/**/*.png",
    "recortes/cabezas/*.png",
    "recortes/pelos/*.png",
    "recortes/barbas/*.png",
    "recortes/cuerpo_*.png",
    "recortes/referencia.webp",
    "recortes/referencia_peinados.jpg",
]

MIME = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
}


def data_uri(path):
    ext = os.path.splitext(path)[1].lower()
    with open(path, "rb") as fh:
        encoded = base64.b64encode(fh.read()).decode("ascii")
    return "data:%s;base64,%s" % (MIME.get(ext, "application/octet-stream"), encoded)


def load_json(path):
    with open(path, "r", encoding="utf-8") as fh:
        return json.load(fh)


def main():
    files = sorted({f for pattern in PATRONES for f in glob.glob(pattern, recursive=True)})
    if not files:
        raise SystemExit("No se encontraron recortes que empaquetar")

    datos = load_json("recortes/datos.json")
    peinados_nuevos = load_json("recortes/peinados_nuevos.json")
    colores_json = load_json("recortes/colores.json")

    personajes = {
        "version": 1,
        "generado": datetime.now(timezone.utc).isoformat(),
        "lienzo": {"ancho": 180, "alto": 170},
        "pieles": [
            {"id": "muy_claro", "etiqueta": "Muy claro", "hex": "#fee1cd"},
            {"id": "melocoton_claro", "etiqueta": "Melocotón / claro", "hex": "#fec2a5"},
            {"id": "medio_calido", "etiqueta": "Medio cálido", "hex": "#e3a078"},
            {"id": "moreno", "etiqueta": "Moreno", "hex": "#bc825e"},
            {"id": "oscuro", "etiqueta": "Oscuro", "hex": "#7d4e37"},
        ],
        "peinados": [
            {"id": "rubio_cortina", "etiqueta": "Cortinas"},
            {"id": "rapado", "etiqueta": "Rapado"},
            {"id": "afro_corto", "etiqueta": "Afro corto"},
            {"id": "tupe", "etiqueta": "Tupé"},
            {"id": "recogido_mono", "etiqueta": "Moño"},
            {"id": "ondulado", "etiqueta": "Ondulado"},
            {"id": "mota", "etiqueta": "Mota"},
            {"id": "rastas", "etiqueta": "Rastas"},
            {"id": "trenzas", "etiqueta": "Trenzas"},
            {"id": "crew", "etiqueta": "Crew"},
            {"id": "flequillo", "etiqueta": "Flequillo"},
            {"id": "rizadopuntas", "etiqueta": "Rizado"},
            {"id": "melena", "etiqueta": "Melena"},
            {"id": "afrofade", "etiqueta": "Afro fade"},
            {"id": "rapado_texturado", "etiqueta": "Rapado texturado"},
            {"id": "hightop", "etiqueta": "High top"},
            {"id": "afro_grande", "etiqueta": "Afro grande"},
            {"id": "tupe_lado", "etiqueta": "Tupé de lado"},
            {"id": "rizos_reflejos", "etiqueta": "Rizos reflejos"},
            {"id": "rastas_largas", "etiqueta": "Rastas largas"},
            {"id": "hacia_atras", "etiqueta": "Hacia atrás"},
            {"id": "ondulado_medio", "etiqueta": "Ondulado medio"},
            {"id": "librito", "etiqueta": "Librito"},
            {"id": "trenzas_largas", "etiqueta": "Trenzas largas"},
            {"id": "texturizado_corto", "etiqueta": "Texturizado corto"},
            {"id": "calvo", "etiqueta": "Calvo"},
        ],
        "barbas": [
            {"id": "ninguna", "etiqueta": "Sin barba"},
            {"id": "perilla", "etiqueta": "Perilla"},
            {"id": "barba", "etiqueta": "Barba"},
            {"id": "bigote", "etiqueta": "Bigote"},
            {"id": "balbo", "etiqueta": "Balbo"},
            {"id": "barba_espesa", "etiqueta": "Barba espesa"},
        ],
        "barbas_archivo": {
            "perilla": "perilla_base",
            "barba": "barba_completa",
            "bigote": "bigote",
            "balbo": "perilla_balbo",
            "barba_espesa": "barba_espesa",
        },
        "peinado_color_defecto": {
            "rubio_cortina": "rubio_claro",
            "rapado": "castano_medio",
            "afro_corto": "castano_oscuro",
            "tupe": "castano_oscuro",
            "recogido_mono": "castano_oscuro",
            "ondulado": "rubio_medio",
            "mota": "castano_medio",
            "rastas": "moreno_oscuro",
            "trenzas": "negro",
            "crew": "castano_oscuro",
            "flequillo": "castano_oscuro",
            "rizadopuntas": "castano_claro",
            "melena": "castano_medio",
            "afrofade": "negro",
            "rapado_texturado": "castano_oscuro",
            "hightop": "castano_oscuro",
            "afro_grande": "castano_oscuro",
            "tupe_lado": "castano_medio",
            "rizos_reflejos": "rubio_oscuro_sucio",
            "rastas_largas": "moreno_oscuro",
            "hacia_atras": "rubio_oscuro_sucio",
            "ondulado_medio": "castano_medio",
            "librito": "negro",
            "trenzas_largas": "castano_medio",
            "texturizado_corto": "castano_oscuro",
            "calvo": "castano_oscuro",
        },
        "color_defecto": "castano_oscuro",
        "colores": colores_json["colores"],
        "meta": {
            "datos": datos,
            "peinados_nuevos": peinados_nuevos,
            "colores_json": colores_json,
        },
        "archivos": {path: data_uri(path) for path in files},
    }

    payload = json.dumps(personajes, ensure_ascii=False, separators=(",", ":"))
    with open("js/personajes.js", "w", encoding="utf-8") as out:
        out.write("/* personajes.js — generado por recortes/empaquetar_personajes.py.\n")
        out.write("   Todos los recortes de personajes van incrustados en este único archivo. */\n")
        out.write("window.PERSONAJES=" + payload + ";\n")
        out.write(
            "window.COLORES=window.PERSONAJES.colores;\n"
            "window.PERSONAJES_URL=function(ruta){"
            "var p=String(ruta||'').replace(/^\\.\\//,'');"
            "var a=window.PERSONAJES.archivos;"
            "if(a[p])return a[p];"
            "var q=p.indexOf('recortes/')===0?p.slice(9):'recortes/'+p;"
            "if(a[q])return a[q];"
            "return p.indexOf('recortes/')===0?p:('recortes/'+p);"
            "};\n"
            "window.PERSONAJES.url=window.PERSONAJES_URL;\n"
        )

    total = sum(os.path.getsize(path) for path in files)
    print("Archivos incrustados: %d" % len(files))
    print("Tamaño de los recortes: %.2f MB" % (total / 1024 / 1024))
    print("Tamaño de personajes.js: %.2f MB" % (os.path.getsize("js/personajes.js") / 1024 / 1024))


if __name__ == "__main__":
    main()
