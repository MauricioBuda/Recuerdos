# Informe de validación: bloqueo del generador de collage

## Cambio
`createFolderCoverCollage()` ahora utiliza `beginTemporaryGlobalLoading()` porque se ejecuta dentro del overlay de personalización de carpeta.

## Comprobaciones realizadas
- Sintaxis de `src/main.js`.
- Confirmación de que la función del collage usa el bloqueo temporal.
- Confirmación de que el `finally` sigue liberando el indicador temporal.
- Confirmación de que los demás usos de `beginGlobalLoading()` no se modificaron.
- Integridad del ZIP.

## Prueba pendiente en entorno real
Crear un collage desde la personalización de una carpeta en navegador y celular. Al terminar la composición, el formulario debe reaparecer con el collage como portada seleccionada y el bloqueo general de edición debe seguir activo. Luego guardar la carpeta y comprobar que la portada persiste en Drive.

No se ejecutó la compilación final de Vite ni una prueba real contra Google Drive en este entorno.
