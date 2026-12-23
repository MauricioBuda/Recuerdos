# Informe de validación

- `node --check src/main.js`: correcto en tres ejecuciones.
- CSS analizado con tinycss2 en tres ciclos: sin errores de sintaxis.
- `index.html`: 148 identificadores estáticos, sin duplicados.
- La tarjeta genera portada y fila de detalles como elementos hermanos; el botón de información no contiene botones de acción anidados.
- Reglas responsive incluidas para 600 px y 360 px; las acciones se mantienen en una sola fila.
- No se modificaron `Code.gs` ni `Bridge.html`.

Limitación: el intento de captura con Chromium headless no pudo iniciarse correctamente en este contenedor. Por tanto, la revisión visual final debe realizarse en el navegador del usuario. No se ejecutó una compilación de Vite.
