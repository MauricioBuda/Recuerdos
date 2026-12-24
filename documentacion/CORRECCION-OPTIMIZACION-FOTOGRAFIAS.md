# Corrección de la optimización de fotografías

## Causa

`DriveApp.getFileById()` y `Folder.createFile()` devuelven objetos `DriveApp.File`. Estos objetos exponen `getMimeType()`, no `getContentType()`. El método `getContentType()` corresponde a `Blob`.

## Cambios

- En `apps-script/Code.gs`, `apiSaveOptimizedMedia()` consulta el tipo MIME de archivos existentes y recién creados mediante `getMimeType()`.
- Si falla la escritura de la metadata después de crear una copia optimizada, el backend intenta enviar esa copia auxiliar a la papelera para no dejar archivos huérfanos.
- En `src/main.js`, los errores `TypeError` internos dejan de clasificarse genéricamente como una implementación de Apps Script desactualizada. El aviso aclara que la versión original se conserva. La detección de operaciones realmente ausentes del puente sigue mostrando la indicación de actualizar `Code.gs` y `Bridge.html`.

## Implementación

Para probar esta corrección, actualizar `Code.gs` en el proyecto de Apps Script de pruebas y publicar una nueva versión de la implementación existente. No cambia la URL. El frontend también debe actualizarse con los archivos de este ZIP.

No se modificó producción ni se tocaron datos de Drive.
