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

## Notas de partido, microestadísticas y premios

Cada partido calcula una nota individual de 4.0 a 10.0 partiendo de 6.5, usando goles, asistencias, tiros a puerta, pases completados, pérdidas, robos, paradas y tarjetas. En los partidos jugados en `paginas/partido.html` se instrumenta el motor real; en las simulaciones rápidas las estadísticas se derivan de los atributos, la posición, los minutos y el marcador.

La temporada acumula las estadísticas y la media de cada jugador en `TEMP.sst`. Los amistosos muestran su nota en el resumen de ese partido, pero no suman en la ficha del jugador, en la media de competición ni en los premios. El resumen post-partido muestra solo la nota del encuentro; la media acumulada se usa para el Equipo del Torneo y los premios.

El **Equipo del Torneo** se elige en formación 4-3-3 (1 POR, 4 DEF, 3 MED, 3 DEL) entre los jugadores que han disputado al menos el 50% de los partidos de su equipo. La vista usa el mismo campo táctico que Gestión del Equipo y fichas con cara, dorsal, nombre, posición, media, bandera y escudo. El jugador con la mejor media del once es el **MVP del Torneo**. Se guarda el histórico por temporada y los premios individuales en el historial del jugador.

La pestaña `EQUIPO DEL TORNEO` está disponible en Primeira Liga, Liga Portugal 2, Taça de Portugal, Taça da Liga, Supertaça, Champions League, Europa League y Conference League.

## Estructura

- `index.html`: juego completo.
- `js/`: scripts (banderas, caras, datos del editor, avatares incrustados).
- `paginas/`: partido, escenas de partido, fichajes, guía de equipaciones y herramienta de personajes.
- `iconos/`: icono y manifest de la app.
- `recortes/`: recursos gráficos de los avatares.
- `pruebas/`: páginas de prueba (no se suben al repositorio).
