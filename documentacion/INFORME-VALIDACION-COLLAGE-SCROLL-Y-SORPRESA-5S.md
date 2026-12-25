# Informe de validación: selector de collage y «Sorprendeme»

## Comprobaciones estáticas

- `node --check src/main.js`: correcto.
- Análisis de sintaxis de HTML: sin errores de estructura detectados por el parser estándar.
- Análisis de CSS con `tinycss2`: sin tokens de error.
- Se comprobó que el nombre de animación definido en CSS coincide con el que escucha JavaScript.

## Prueba de navegador (Chromium headless)

Se preparó un caso visual aislado con 36 tarjetas para reproducir el diálogo de collage y la imagen animada. Se ejecutó en estos viewports:

| Viewport | Alto del diálogo | Alto visible de la lista | Alto total de contenido | Desplazamiento real |
|---|---:|---:|---:|---:|
| 1280 × 900 | 774 px | 510 px | 1167 px | Rueda: 420 px |
| 412 × 915 | 901 px | 613 px | 2337 px | Toque: 1290 px |
| 360 × 800 | 786 px | 504 px | 2337 px | Toque: 1295 px |

En los tres tamaños:

- La lista tuvo `overflow-y: auto` y contenido más alto que su área visible.
- La rueda o el gesto táctil modificó `scrollTop` de la propia lista.
- El diálogo conservó el alto disponible y el área de lista mantuvo el desplazamiento independiente.

## Prueba de la transición

Se comprobó a 1280 × 900, 412 × 915 y 360 × 800:

- El centro de la imagen coincide con el centro de su marco al inicio y a mitad de la transición.
- La matriz `transform` permanece estable durante la animación; el centrado no cambia.
- El desenfoque progresa aproximadamente de `blur(30px)` al inicio a `blur(15px)` a los 2,5 segundos, y termina en `blur(0)` a los 5 segundos.

## Alcance y limitaciones

- Se probó la estructura y el comportamiento CSS en un Chromium real mediante un caso aislado, no contra el proyecto completo autenticado.
- No se ejecutó `vite build`: el ZIP no contiene `node_modules` y el entorno disponible utiliza Node.js 22.16.0, mientras que el lockfile y las dependencias Firebase requieren Node.js 24.12.0 o posterior.
- No se modificó producción ni se realizaron llamadas a Google Drive.
