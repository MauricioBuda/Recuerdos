# Actualización visual de las tarjetas de carpetas

## Resultado

- La portada ocupa el ancho de la tarjeta y usa una relación 16:9 sin el límite anterior de altura máxima, para aprovechar mejor el espacio disponible.
- Debajo de la portada, el nombre y la cantidad de recuerdos quedan agrupados a la izquierda.
- Compartir, Personalizar y Eliminar quedan alineados a la derecha en la misma fila.
- Los nombres largos se muestran en una línea y se recortan con puntos suspensivos, sin desplazar los botones.
- En celulares se reducen moderadamente los botones y los espacios; las acciones mantienen `flex-wrap: nowrap`.
- Se conservan los colores personalizados, las fotografías elegidas como portada, el recorte manual y los iconos SVG.

## Archivos modificados

- `src/main.js`: separación del botón de portada y del botón de información; fila inferior compartida entre información y acciones.
- `src/style.css`: disposición horizontal, área de portada más alta y breakpoints para pantallas pequeñas.

No se modificaron `Code.gs`, `Bridge.html`, Firebase ni los datos de Google Drive. No es necesario actualizar Apps Script.

## Prueba recomendada

Abrir una carpeta con portada fotográfica y otra con icono. Probar nombres largos y cortos, y verificar los tres botones en escritorio y en celulares de 360, 390 y 430 píxeles de ancho.
