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

## Caso especial: HTTP 400 durante una subida

El límite de validación de la aplicación sigue siendo 50 MB por archivo. No se modificó ese límite ni se implementó una carga por fragmentos.

Cuando una subida de `save-memory` falla con HTTP 400 y el archivo original pesa 25 MB o más, la interfaz explica que el tamaño puede haber hecho que Apps Script rechazara la solicitud completa. El texto lo presenta como una posibilidad, no como una causa confirmada, y recomienda probar con un archivo de 20–25 MB o menos.

Si el HTTP 400 ocurre con un archivo menor, el mensaje no lo atribuye automáticamente al tamaño: explica que Google no aceptó la solicitud y recomienda comprobar que el archivo sea legible y compatible.

Si se agota el tiempo de espera, se indica que Drive podría haber procesado el archivo sin que llegara la confirmación. Se recomienda revisar la galería y, si no aparece, utilizar el reintento individual. La cola actual ya utiliza una clave de idempotencia para evitar duplicados cuando el servidor sí alcanzó a guardar el archivo.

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

## Archivos modificados

- `src/main.js`

No fue necesario modificar `Code.gs`, `Bridge.html`, Firebase, el formato del JSON ni los datos de Google Drive. Los mensajes emitidos por Apps Script son recibidos por el frontend y se normalizan antes de mostrarse.

## Instalación

No requiere actualizar Apps Script ni Firebase. Se actualiza únicamente el frontend mediante el procedimiento habitual de desarrollo y despliegue.
