# Actualización: mensajes de error claros y orientativos

## Objetivo

Evitar que la interfaz muestre errores técnicos sin explicación. Cuando una operación falla, el mensaje debe indicar qué ocurrió cuando se conoce la causa y qué puede hacer la persona para continuar.

## Cambios realizados

La actualización se concentra en `src/main.js`:

- Se incorporó una función central para traducir errores técnicos y respuestas de Apps Script a mensajes claros en español.
- Las llamadas al puente conservan el tipo de operación, el nombre del archivo y su tamaño. Eso permite dar una explicación distinta según lo que estaba haciendo la aplicación.
- Los mensajes enviados mediante `setMessage` y las notificaciones emergentes pasan por la misma normalización.
- Los errores individuales de la cola de subida muestran una explicación junto al archivo que falló.
- Las operaciones masivas informan también el motivo de al menos un elemento que no pudo procesarse.
- Los mensajes largos de error permanecen visibles durante más tiempo.
- Los errores de cámara y micrófono distinguen permisos denegados, dispositivo no encontrado y dispositivo ocupado.
- Los errores del visor y de carga diferida dan una indicación de cómo volver a intentar.

## Caso especial: errores durante las transferencias por partes

El límite actual de la aplicación es 200 MiB por archivo. Los archivos de hasta 5 MiB utilizan el envío directo; los mayores se transfieren mediante sesiones reanudables de Google Drive, en fragmentos secuenciales de 4 MiB.

Si Drive rechaza un fragmento, la interfaz explica que la transferencia no fue confirmada y permite reintentar el archivo. Antes de repetir una parte cuyo resultado sea incierto, la aplicación consulta el rango confirmado por Drive. Si la sesión fue rechazada o venció, queda marcada para que el siguiente intento inicie una sesión nueva.

Si la operación alcanza el límite de 200 MiB, se informa el tamaño y se solicita elegir una versión más liviana. Los errores de red y de HTTP no se atribuyen automáticamente al tamaño cuando no hay evidencia suficiente.

Si se agota el tiempo de espera, se indica que Drive podría haber procesado el archivo sin que llegara la confirmación. Se recomienda revisar la galería y, si no aparece, utilizar el reintento individual. La cola utiliza una clave de idempotencia para evitar duplicados cuando el servidor sí alcanzó a guardar el archivo.

## Tipos de error contemplados

- Archivos demasiado grandes y solicitudes de subida rechazadas.
- Conexión interrumpida, tiempo de espera y errores HTTP habituales.
- Sesión vencida, token rechazado, correo no verificado y cuenta no autorizada.
- Permisos del servicio de Google Drive y falta de espacio/cuota.
- Versión publicada de Apps Script que no reconoce una operación (por ejemplo, una función que no existe en el despliegue).
- Carpetas duplicadas, nombres demasiado largos y cambios hechos desde otro dispositivo.
- Descripciones demasiado largas y fotografías de portada inválidas o demasiado pesadas.
- Archivos vacíos, formatos no compatibles y recursos que ya no están disponibles.
- Permisos o disponibilidad de cámara y micrófono.
- Errores de carga de imágenes, videos y fotografías de mayor resolución.

Los mensajes de validación que ya eran claros se conservan o se redactan con instrucciones más directas. Cuando no se puede determinar la causa, la aplicación no inventa una: presenta una explicación general, propone comprobar la conexión o volver a intentar y pide conservar el mensaje para diagnosticarlo.

## Archivos modificados en la actualización inicial de mensajes

- `src/main.js`

La ampliación posterior de transferencia por fragmentos agrega cambios en `Code.gs` y `Bridge.html`; las instrucciones específicas están en `ACTUALIZACION-CARGA-200MB-Y-RECORTE.md`.

Firebase, el formato del JSON y los datos existentes de Google Drive no se migran.
