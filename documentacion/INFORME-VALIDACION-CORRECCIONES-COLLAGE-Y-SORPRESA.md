# Informe de validación: collage reutilizable y animación «Sorprendeme»

## Controles estáticos ejecutados

- `node --check src/main.js`: correcto.
- `Code.gs` copiado temporalmente a un archivo `.js` y comprobado con `node --check`: correcto.
- JavaScript inline de `apps-script/Bridge.html` comprobado con `node --check`: correcto.
- HTML: 204 identificadores, todos únicos.
- Selectores estáticos `$("#...")` de `src/main.js`: 197 comprobados, todos presentes en `index.html`.
- CSS: 586 reglas/nodos de nivel superior analizados con `tinycss2`, sin errores de sintaxis.

## Controles funcionales estáticos

- El botón de collage queda fuera del bloque plegable de la galería.
- La opción `__gallery__` abre la galería y restaura la selección previa sin borrar la portada vigente.
- El selector permite reabrir la galería después de quitar una portada.
- El modo collage abre el diálogo aunque aún no haya carpeta elegida; la carpeta se selecciona dentro del diálogo.
- El botón de crear collage exige entre dos y cuatro fotos.
- El mensaje posterior a la generación aclara que la personalización todavía debe guardarse.
- «Sorprendeme» invoca el visor con la animación de entrada y la hoja de estilos contempla `prefers-reduced-motion`.
- El movimiento temporal del diálogo, la galería y las acciones fue probado en tres ciclos con nodos DOM simulados: PASS.

## Limitaciones

- No se completó una compilación de producción de Vite en este entorno.
- No se pudo ejecutar una prueba visual real en Chrome ni en un teléfono físico.
- La persistencia de una portada nueva en Google Drive no se volvió a probar porque esta actualización no modifica el backend ni el puente.

La versión debe probarse localmente antes de desplegarla. Producción no fue modificada.
