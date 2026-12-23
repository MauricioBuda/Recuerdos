# Informe de validación: selector de portadas y recorte manual

## Comprobaciones estáticas

- Sintaxis de `src/main.js`: correcta con `node --check`.
- Sintaxis de `apps-script/Code.gs`: correcta al validar una copia temporal como JavaScript.
- Sintaxis del JavaScript de `apps-script/Bridge.html`: correcta.
- Identificadores HTML duplicados: ninguno.
- Selectores de ID usados desde `main.js` que no existan en `index.html`: ninguno.
- Llaves CSS: balanceadas.
- Hojas de estilo: analizadas con `tinycss2` sin errores de parseo.

## Pruebas de lógica repetidas

Se ejecutaron tres ciclos de pruebas sobre la normalización del punto focal:

- Valores predeterminados para carpetas antiguas: 50%, 50%.
- Persistencia de posiciones válidas.
- Límites inferiores y superiores: valores menores que 0 se ajustan a 0; mayores que 100 se ajustan a 100.
- Valores ausentes o no numéricos: se conserva el valor predeterminado.
- Cálculo del arrastre: mover la imagen a la derecha/abajo ajusta el punto focal en sentido inverso, dentro del rango 0–100.

## Límites de esta validación

- No se ejecutó una prueba contra la cuenta real de Google Drive ni contra un despliegue real de Apps Script.
- No se pudo ejecutar `vite build` porque el entorno de trabajo no tiene instaladas las dependencias del proyecto y la versión de Firebase incluida en el lockfile requiere Node.js 24.12.0 o posterior; el entorno disponible utiliza Node.js 22.16.0.
- Antes de actualizar el despliegue productivo, probar selector, miniaturas y persistencia del recorte en una implementación y carpeta de Drive independientes.

Producción no fue modificada.
