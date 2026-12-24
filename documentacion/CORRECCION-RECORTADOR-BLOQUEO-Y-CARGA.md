# Corrección del recortador de fotografías

Base: `recuerdos-carga-200mb-y-recorte-fix-mime-type.zip`.

## Qué se corrigió

1. Al recortar una fotografía existente desde el formulario de edición, el flujo reutiliza primero el `File` original que siga en memoria, la URL original de la sesión o la copia original de IndexedDB. Solo vuelve a Google Drive cuando no hay una copia local válida.
2. Si debe descargar el original desde Drive, el indicador muestra el progreso de los fragmentos recibidos y el tamaño transferido. También informa cuando está conectando con Drive.
3. Las URL temporales vencidas o las entradas de caché que ya no se pueden leer se descartan y se intenta continuar por la siguiente fuente, en lugar de abortar inmediatamente.
4. Se corrigió el bloqueo global anidado: al recortar desde un formulario que ya está dentro de la capa global de edición, la operación cambia temporalmente el contenido del indicador sin incrementar el contador global. Al terminar, restaura el formulario de edición existente antes de abrir el recortador.
5. Las lecturas de multimedia tienen un timeout de 90 segundos por llamada; las operaciones de subida mantienen su timeout mayor. Así, una llamada que no responde termina mostrando un error orientativo en lugar de dejar el indicador girando indefinidamente.

## Qué no cambia

- No se modifica el original durante la preparación del recorte.
- El recorte sigue generando un archivo nuevo que reemplaza al original solamente cuando se guarda el recuerdo.
- No se modifican `Code.gs`, `Bridge.html`, Firebase ni la estructura de Google Drive en esta corrección.
- Se conserva la carga reanudable de videos de hasta 200 MiB y la descarga por fragmentos.
- No se modifica producción.

## Prueba recomendada

1. Abrir la edición de una fotografía ya guardada.
2. Presionar el botón de tijera.
3. Comprobar que el indicador muestra recuperación desde memoria/caché o progreso real de Drive.
4. Verificar que el recortador aparece al terminar la preparación.
5. Cancelar el recorte y comprobar que vuelve el formulario de edición normal.
6. Repetir con una fotografía que no se haya abierto previamente en ese dispositivo, para comprobar la descarga desde Drive.
