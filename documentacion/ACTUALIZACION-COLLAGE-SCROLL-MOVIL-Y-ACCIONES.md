# Actualización: desplazamiento móvil del selector de collage y acciones alineadas

## Cambios

1. El bloqueo global de desplazamiento ahora permite los eventos `wheel`, `touchmove` y las teclas de desplazamiento cuando el evento ocurre dentro del diálogo modal `#folder-cover-collage-dialog`. El fondo continúa bloqueado; el propio navegador mantiene el modal como capa modal.
2. Se mantiene el desplazamiento vertical independiente de `.folder-cover-gallery-list` (`overflow-y: auto`, `overscroll-behavior-y: contain`, `-webkit-overflow-scrolling: touch` y `touch-action: pan-y`).
3. Se agregó la clase `folder-cover-collage-count` al contador. El CSS móvil ya definía que ese contador ocupe toda la primera fila; la clase faltante impedía aplicar la regla. Ahora «Crear collage» y «Cancelar» quedan en la misma fila, con el contador centrado arriba.

## Archivos modificados

- `src/main.js`
- `index.html`
- `src/style.css`

No se modificaron `Code.gs`, `Bridge.html`, Firebase ni datos de Google Drive.

## Prueba manual recomendada

- Abrir la personalización de una carpeta.
- Abrir «Crear o cambiar collage…».
- En un celular, deslizar el dedo sobre la lista de fotografías: debe desplazarse la lista, no el fondo.
- En computadora, usar la rueda del mouse sobre la lista y también arrastrar su barra lateral.
- Confirmar que el contador queda arriba y que «Crear collage» y «Cancelar» comparten una fila.

## Alcance

Esta actualización corrige solo los dos comportamientos reportados. No modifica la generación del collage ni la transición de «Sorprendeme» de cinco segundos.
