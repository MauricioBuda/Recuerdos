# Informe de validación: editor individual de collages

## Comprobaciones realizadas

- `node --check` sobre `src/main.js`.
- `node --check` sobre una copia de `apps-script/Code.gs`.
- Extracción y `node --check` del JavaScript inline de `apps-script/Bridge.html`.
- HTML: identificadores únicos y referencias estáticas `$('#id')` resueltas.
- CSS: análisis de reglas superiores, reglas anidadas y declaraciones sin errores de análisis.
- Backend simulado: valida metadatos válidos, rechaza IDs duplicados o imágenes inexistentes, rechaza videos y valores de zoom/desplazamiento fuera de rango, y mantiene compatibilidad con carpetas antiguas.
- Frontend simulado: comprueba la geometría del recorte, zoom con dos punteros, desplazamiento de una fotografía sin alterar la otra, conservación de selección y encuadres al volver al selector y posibilidad de cambiar la selección después.
- Fuentes de imagen: se comprueba que el editor prioriza versiones optimizadas en caché o recuperadas de Drive y usa el original como respaldo para fotografías antiguas, evitando generar la portada desde una miniatura reducida cuando hay una fuente de mejor calidad.
- Tres ciclos completos de las pruebas de frontend y backend.
- Integridad del ZIP (`unzip -t`).

## Limitaciones

- No se ejecutó la compilación final de Vite. El entorno disponible utiliza Node.js 22.16.0; las dependencias Firebase del proyecto requieren Node.js 24.12.0 o posterior.
- No se ejecutó una prueba de navegador/táctil real ni una prueba contra Google Drive real.
- Los collages históricos que no tienen metadatos `coverCollage` no pueden recuperar automáticamente las fotografías fuente ni sus encuadres.

## Alcance

No se modificó producción. El ZIP es una versión candidata para pruebas. La persistencia de los encuadres requiere actualizar `apps-script/Code.gs` en el proyecto de Apps Script de pruebas; `Bridge.html` permanece igual.
