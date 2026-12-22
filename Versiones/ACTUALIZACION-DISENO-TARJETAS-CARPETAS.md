# Actualización visual: tarjetas de carpetas en una sola fila

## Cambios incluidos

- La fotografía o icono de portada ocupa el ancho completo de la tarjeta.
- Debajo de la portada, el nombre y la cantidad de archivos quedan alineados en un bloque a la izquierda.
- Las acciones Compartir, Personalizar y Eliminar quedan en la misma fila, a la derecha.
- El nombre largo se limita visualmente con puntos suspensivos para no empujar ni ocultar los botones.
- La portada puede aprovechar más altura: se elimina el límite anterior de 140 px y se conserva una proporción 16:9 con `object-fit: cover`.
- Se mantienen los colores personalizados, las posiciones focales guardadas y los botones SVG existentes.
- En pantallas pequeñas se reduce moderadamente el tamaño de los botones y los espacios. Las acciones permanecen en una sola fila.

## Archivos modificados

- `src/main.js`: separación del botón de portada y del botón de información; nueva fila que agrupa la información y las acciones.
- `src/style.css`: distribución horizontal de la información y las acciones, mayor área útil de portada y ajustes responsive.

## Backend y producción

No hay cambios en `Code.gs`, `Bridge.html`, Firebase ni en la estructura de datos de Drive. No es necesario actualizar Apps Script para esta modificación. No se modificó producción.

## Prueba sugerida

1. Abrir la aplicación en escritorio y en celular.
2. Comprobar una carpeta con portada fotográfica y otra con icono.
3. Comprobar una carpeta con nombre largo y otra con nombre corto.
4. Confirmar que Compartir, Personalizar y Eliminar siguen funcionando.
5. Verificar que el nombre y los tres iconos permanecen en una fila en anchos de 360, 390 y 430 px.
