# Actualización: carga de archivos de hasta 200 MB y recorte de fotografías

Esta versión se preparó sobre `recuerdos-mensajes-error-orientativos.zip`. No debe desplegarse directamente en producción sin completar primero las pruebas indicadas.

## 1. Carga de archivos de hasta 200 MB

- El límite propio de la aplicación pasa a ser 200 MiB por archivo (200 × 1024 × 1024 bytes).
- Los archivos de hasta 5 MiB conservan el envío directo.
- Los archivos mayores se envían mediante una sesión reanudable de Google Drive, en fragmentos secuenciales de 4 MiB. El tamaño de los fragmentos respeta el requisito de múltiplos de 256 KiB de Drive, excepto el último fragmento.
- Después de cada fragmento, la aplicación utiliza el rango confirmado por Drive. Si se pierde una respuesta, consulta el estado de la sesión antes de repetir datos. Si Drive devuelve un error 4xx que no sea 429, la sesión queda marcada para que el próximo reintento inicie una nueva; los errores 429 de límite de uso conservan la sesión para reintentar.
- En las llamadas de Apps Script a Drive no se establece manualmente el encabezado HTTP `Content-Length`: `UrlFetchApp` lo calcula a partir de `payload`. Establecerlo en `headers` provoca el error `Header:Content-Length` antes de enviar el fragmento.
- Se conserva la cola secuencial y la clave de idempotencia para evitar duplicar un recuerdo si Drive lo recibió pero el navegador no obtuvo la confirmación.
- Los videos grandes no se descargan automáticamente al entrar en la galería. Se muestra un marcador genérico de video y el contenido se recupera por fragmentos cuando se toca Reproducir.
- La descarga de un video para reproducirlo se prepara completa como Blob antes de iniciar la reproducción. No es streaming adaptativo; el navegador necesita memoria para mantener el archivo preparado. El máximo de la aplicación sigue siendo 200 MiB.

La API de carga reanudable de Drive documenta el inicio de una sesión, la recepción por fragmentos, las respuestas `308 Resume Incomplete` y la consulta del rango confirmado para reanudar una transferencia. Los fragmentos no finales deben ser múltiplos de 256 KiB.

## 2. Avisos antes y durante cargas que pueden demorar

El panel que acompaña al spinner muestra un aviso cuando:

- Hay al menos un archivo de 20 MiB o más: informa su nombre y tamaño e indica que se enviará por partes.
- Se seleccionan más de cinco archivos: aclara que se guardarán uno por uno para cuidar la conexión.
- El conjunto supera 50 MiB aunque ningún archivo individual alcance 20 MiB: informa el tamaño total y advierte que la carga puede demorar.

Si coinciden varias condiciones, los mensajes se combinan. No se muestra un tiempo restante porque no se puede estimar de forma fiable la duración de la conexión y el procesamiento de Drive.

## 3. Recorte de fotografías

- Antes de guardar: cada fotografía seleccionada que se pueda recortar muestra el botón con icono de tijera.
- Al editar: las fotografías ya guardadas muestran la misma acción dentro del formulario de edición.
- El recortador ocupa la pantalla completa y permite mover el marco y ajustar sus esquinas con mouse o pantalla táctil.
- «Aplicar recorte» prepara un nuevo archivo; «Cancelar» deja el archivo anterior sin cambios.
- En una edición, el original de Drive se conserva hasta que el nuevo archivo y los metadatos quedan guardados correctamente. Recién después se envía el original reemplazado a la papelera de Drive.
- Los GIF animados no se ofrecen para recorte, para no convertirlos accidentalmente en una imagen fija.

## 4. Archivos modificados

Frontend:
- `src/main.js`
- `src/style.css`
- `index.html`

Backend:
- `apps-script/Code.gs`
- `apps-script/Bridge.html`

No hay cambios de configuración en Firebase.

## 5. Actualización del Apps Script de pruebas

Para probar las nuevas rutas del backend:

1. Abrí el proyecto de Apps Script de pruebas, no el productivo.
2. Reemplazá el contenido de `Code.gs` por `apps-script/Code.gs` de este ZIP.
3. Reemplazá el contenido de `Bridge.html` por `apps-script/Bridge.html` de este ZIP.
4. Guardá ambos archivos.
5. En **Implementar → Gestionar implementaciones**, editá la implementación de pruebas existente, elegí **Nueva versión** y volvé a implementar. Mantener esa URL evita cambiar la configuración del frontend local.
6. Si Google solicita autorizaciones nuevas, revisá que sean las correspondientes a Drive y solicitudes externas del proyecto.

La nueva implementación usa la API de Google Drive v3 mediante `UrlFetchApp`; no agrega una dependencia de Firebase ni requiere habilitar el servicio avanzado de Drive. `DriveApp` continúa utilizándose para validar que los archivos pertenezcan a las carpetas privadas de la aplicación.

## 6. Prueba sugerida

1. Subir una foto pequeña y confirmar que conserva el flujo directo.
2. Subir un video de entre 20 y 50 MiB para comprobar que ya no se envía como una única solicitud Base64.
3. Subir un video de más de 50 MiB y hasta 100 MiB si la conexión lo permite; revisar el avance por fragmentos y reproducirlo desde la tarjeta.
4. Probar un archivo de cerca de 200 MiB únicamente cuando se haya validado antes la transferencia de tamaños intermedios.
5. Interrumpir la conexión durante una carga de prueba y usar el reintento individual; confirmar que no aparezcan duplicados.
6. Seleccionar seis fotos o un archivo de más de 20 MiB y verificar que aparezca el aviso contextual junto al spinner.
7. Recortar una foto antes de guardarla; cancelar otra y comprobar que el archivo original no cambie.
8. Editar una fotografía ya guardada, recortarla y guardar; confirmar que se reemplaza únicamente después del guardado exitoso.
9. Repetir las pruebas esenciales en un teléfono.

No usar datos importantes para las primeras pruebas. Si se dispone de una carpeta de Drive de prueba independiente, usarla para comprobar las operaciones de subida y reemplazo.

## 7. Alcance

Esta actualización no cambia la organización de carpetas, favoritos, selección múltiple, enlaces compartidos, orden manual de carpetas, personalización, navegación del visor ni los mensajes de error orientativos. No modifica producción ni despliega automáticamente la aplicación.
