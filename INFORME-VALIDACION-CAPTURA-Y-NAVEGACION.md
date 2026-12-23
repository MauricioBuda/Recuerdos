# Informe de validación: captura enfocada y navegación

## Revisiones realizadas

- Sintaxis de `src/main.js`.
- Parseo de `index.html` y unicidad de identificadores.
- Correspondencia de referencias estáticas de selectores JavaScript con identificadores HTML.
- Parseo de reglas CSS.
- Presencia del bloqueo global, manejo de capas anidadas y restauración del estado `inert`/`hidden`.
- Apertura del formulario nuevo al cambiar cualquiera de los campos contemplados.
- Cierre de la capa de captura al terminar/cancelar cámara y audio.
- Restauración del formulario después de capturar una foto, video o audio.
- Navegación al recuerdo editado y desplazamiento al primer elemento de la carpeta.

## Corrección de robustez incluida

- Al reintentar un archivo de una cola con error, se cierra temporalmente la capa del formulario y se muestra el progreso en la capa global. Si quedan archivos pendientes o falla el reintento, el formulario de alta/edición vuelve a abrirse.
- Si falla el guardado de un recuerdo nuevo, el formulario enfocado se vuelve a abrir para que el usuario pueda corregir o reintentar, en lugar de dejar la página liberada.

## Limitaciones

No se ejecutó una compilación final de Vite ni una prueba real contra cámara/micrófono de dispositivo. El entorno disponible utiliza Node.js 22.16.0, mientras que el lockfile del proyecto declara dependencias que requieren Node.js 24.12.0 o posterior. Las pruebas de sintaxis y estructura no sustituyen la comprobación manual en Chrome y en el celular.

No se modificaron `apps-script/Code.gs`, `apps-script/Bridge.html`, Firebase ni Google Drive.
