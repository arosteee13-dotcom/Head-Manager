# Head Manager

Juego de gestión de fútbol para navegador. Dirige tu club, arma la plantilla, gestiona fichajes, cantera, entrenamiento y competiciones desde una interfaz tipo manager.

## Jugar

- Online: https://arosteee13-dotcom.github.io/Head-Manager/
- En local: abre `index.html` o levanta un servidor estático:

```bash
python3 -m http.server 8000
# y abre http://localhost:8000
```

La partida se guarda automáticamente en `localStorage`.

## Roles del equipo

Los roles se pueden abrir desde **Gestión del equipo → ROLES** o desde la tarjeta **Roles equipo** del hub.

- **Capitán**, **Penaltis** y **Tiro Libre** muestran al jugador asignado y sus atributos.
- La rueda de cada tarjeta abre un selector para cambiar de jugador.
- En **Lanzadores en tanda de Penaltis** se gestionan los lanzadores #2, #3, #4 y #5.
- Los puestos de lanzador no se repiten: si eliges a un lanzador que ya ocupa otro puesto, se intercambian.
- Las asignaciones se guardan con la partida.

## Estructura

- `index.html`: juego completo.
- `js/`: scripts (banderas, caras, datos del editor, avatares incrustados).
- `paginas/`: partido, fichajes, guía de equipaciones y herramienta de personajes.
- `iconos/`: icono y manifest de la app.
- `recortes/`: recursos gráficos de los avatares.
- `pruebas/`: páginas de prueba (no se suben al repositorio).
