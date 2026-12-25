# Actualización: desplazamiento del selector de collage y transición de «Sorprendeme»

## Base utilizada

`recuerdos-collage-reutilizable-y-sorprendeme.zip`, la versión que el usuario estaba probando.

## Cambios realizados

### 1. Selector de fotografías del collage con desplazamiento vertical

- El diálogo del collage ahora tiene una altura definida y adaptable al alto disponible de la pantalla.
- El encabezado, el selector de carpeta y las acciones quedan fijos dentro del diálogo.
- La lista de fotografías ocupa el espacio restante y tiene desplazamiento vertical propio.
- Se habilitó el desplazamiento por rueda en escritorio y por gesto táctil en dispositivos móviles.
- Se conserva el desplazamiento contenido para evitar que la rueda o el gesto muevan la página que queda detrás del diálogo.
- Se mantienen el diseño de tarjetas, las miniaturas, la selección de 2 a 4 fotos y las acciones existentes.

### 2. Transición de «Sorprendeme»

- La fotografía aparece desde el primer instante en su posición final, centrada en el visor.
- La animación ya no modifica `transform`, porque esa propiedad posiciona y centra la imagen en el visor.
- Solo se anima el filtro de desenfoque: comienza en 30 px y disminuye progresivamente hasta 0 px durante 5 segundos.
- Se conserva la compatibilidad con `prefers-reduced-motion`: si el usuario solicita reducir animaciones, la foto aparece nítida sin transición.

## Archivos modificados

- `src/style.css`
- `src/main.js` (solo se actualizó el nombre de la animación escuchada en `animationend`).

No se modificaron `Code.gs`, `Bridge.html`, Firebase ni el almacenamiento de Drive. No se requieren cambios de Apps Script.

## Instalación

Reemplazar los archivos del frontend por los incluidos en este ZIP. No hace falta actualizar la implementación de Apps Script.
