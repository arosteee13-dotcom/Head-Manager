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

## Escenas del partido

El modo partido se puede previsualizar por situaciones desde **PRACTICAR** en el menú principal o abriendo [`paginas/partido_escenas.html`](paginas/partido_escenas.html).

Incluye salida de balón, contraataque, balón a espacio, mano a mano con tiro normal o vaselina, falta directa y cuatro finales de córner: despeje, gol, tiro fuera y parada del portero. Cada escena usa el mismo motor del partido, se pausa al terminar y se puede repetir. No modifica tu partida.

## Calendario y simulación

En **Calendario**, el botón `SIMULAR` (mismo estilo y flechas del antiguo botón del HUD) abre la selección de día. La flecha de atrás queda justo a su izquierda y el botón `SIMULAR` del HUD se ha eliminado.

La pantalla de simulación reutiliza la cabecera normal del club y la misma tabla `S / COMPETICIÓN / EQUIPO` del calendario, con el título negro `Elige el día a simular`.

- **Tocar una fila:** simula todos los partidos hasta ese día/semana.
- **Simular hasta el final de la temporada:** fila dorada al final del calendario para simular la temporada completa.
- **Botón `i`:** abre la ayuda con la instrucción de uso.

Durante la simulación, la clasificación de la liga reutiliza la misma tabla y los mismos colores que la pantalla de Clasificaciones, incluidas las franjas de zona (Europa, descenso, etc.).

La simulación se puede detener en cualquier momento y, al continuar, vuelve al calendario.

## Estructura

- `index.html`: juego completo.
- `js/`: scripts (banderas, caras, datos del editor, avatares incrustados).
- `paginas/`: partido, escenas de partido, fichajes, guía de equipaciones y herramienta de personajes.
- `iconos/`: icono y manifest de la app.
- `recortes/`: recursos gráficos de los avatares.
- `pruebas/`: páginas de prueba (no se suben al repositorio).
