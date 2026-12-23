# Informe de validación: orden manual de carpetas

## Comprobaciones completadas

- `src/main.js`: comprobación sintáctica con Node.js.
- `apps-script/Code.gs`: comprobación sintáctica del archivo copiado a extensión JavaScript.
- `apps-script/Bridge.html`: extracción y comprobación sintáctica del script.
- HTML: 164 identificadores únicos, sin duplicados.
- Selectores literales `$("#...")` de `main.js`: 159 referencias; todas resueltas en `index.html`.
- CSS: 478 reglas procesadas por el parser; sin errores de análisis ni de declaraciones.
- Bridge: ruta `reorder-folders` presente.
- Apps Script: una sola declaración de `apiReorderFolders`.

## Pruebas automatizadas de lógica

Se realizaron tres ciclos de prueba de `apiReorderFolders` con servicios simulados:

- Guarda el orden solicitado.
- Conserva metadatos de las carpetas y asociaciones de los recuerdos.
- Rechaza identificadores duplicados.
- Rechaza conjuntos incompletos o con identificadores desconocidos.
- No escribe datos cuando la validación falla.

También se probaron los movimientos de una posición usados por las flechas móviles, los límites de primera/última posición y el algoritmo de inserción usado por el arrastre de escritorio.

## Limitaciones

- No se ejecutó una compilación de Vite ni una prueba visual en un navegador real.
- No se realizó una escritura contra el Google Drive del usuario. La persistencia real debe probarse en el despliegue de Apps Script de pruebas.
- La prueba automatizada del backend usa servicios de Drive/Apps Script simulados; no reemplaza una prueba de integración real.

La versión no modifica datos de Drive ni producción por sí misma. El cambio persistirá únicamente cuando el usuario lo pruebe con su implementación de Apps Script de pruebas y presione Guardar dentro de la aplicación.
