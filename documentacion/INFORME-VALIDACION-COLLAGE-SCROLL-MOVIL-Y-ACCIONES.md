# Informe de validación: scroll móvil y botones del selector de collage

## Diagnóstico

La causa del scroll bloqueado estaba en `preventPageScrollDuringUpload()`: durante la personalización de una carpeta, `body.is-global-loading` permanece activo y el listener global cancelaba todos los eventos `wheel` y `touchmove` que no pertenecieran a `#global-loading-content`. El diálogo modal del collage se reubica directamente en `document.body`, por lo que sus eventos también eran cancelados. Esto explica que la lista mostrara una barra de desplazamiento pero no respondiera ni a la rueda del mouse ni al dedo.

La causa de los botones desalineados era que el HTML asignaba al contador solo la clase `muted-text`, mientras que el CSS móvil apuntaba a `.folder-cover-collage-count`. Al no coincidir, el contador no ocupaba las dos columnas de la grilla y «Cancelar» caía a una tercera posición.

## Correcciones

- Se permite el desplazamiento cuando el evento se origina dentro del diálogo modal de collage abierto. Los eventos fuera del diálogo siguen bloqueados por el mecanismo global.
- Se agrega `folder-cover-collage-count` al span del contador, activando las reglas de grilla móvil: contador en fila completa y ambos botones en la fila inferior.
- Se refuerza el aislamiento del scroll con `overscroll-behavior: contain` en el diálogo y `scrollbar-gutter: stable` en la lista.

## Comprobaciones realizadas

- `node --check src/main.js`: correcto.
- `Code.gs` copiado temporalmente a `.js` y validado con `node --check`: correcto.
- JavaScript inline de `Bridge.html` validado con `node --check`: correcto.
- HTML: 204 identificadores, sin duplicados.
- Selectores JavaScript literales: 197 encontrados, ninguno sin correspondencia en el HTML.
- CSS: 586 nodos de nivel superior analizados con `tinycss2`, sin errores.
- Prueba lógica del listener global: eventos dentro del diálogo no se cancelan; eventos fuera del diálogo se cancelan; el bloqueo de fondo se conserva.
- Comprobación estática de estructura: el contador tiene la clase exacta que consume el CSS y la grilla contiene dos columnas para los botones.

## Limitaciones

No se pudo ejecutar una prueba de navegador real en este entorno: la política del contenedor bloqueó la navegación de Chromium al archivo local y al servidor local (`ERR_BLOCKED_BY_ADMINISTRATOR`). Por lo tanto, el gesto táctil físico y la geometría final en un teléfono quedan pendientes de confirmación del usuario. No se ejecutó `vite build`; el entorno usa Node.js 22.16.0 mientras que las dependencias del proyecto requieren Node.js 24.12.0 o posterior.

No se modificó producción ni se realizaron llamadas a Google Drive.
