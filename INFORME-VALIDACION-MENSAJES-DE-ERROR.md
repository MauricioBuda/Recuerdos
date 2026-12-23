# Informe de validación: mensajes de error

## Comprobaciones

- `src/main.js`: sintaxis JavaScript validada con `node --check`.
- `apps-script/Code.gs`: sintaxis validada como JavaScript después de copiarlo a un archivo temporal `.js`.
- `apps-script/Bridge.html`: sintaxis del script extraído validada con `node --check`.
- HTML: 164 identificadores únicos; sin duplicados.
- Selectores literales `$("#...")` de `main.js`: todas las referencias resuelven a identificadores presentes en `index.html`.
- CSS: 478 reglas analizadas con `tinycss2`; sin errores de análisis.
- ZIP: integridad comprobada con `unzip -t`.

## Pruebas de mensajes

Se probaron 15 escenarios en tres ciclos (45 comprobaciones):

1. HTTP 400 al subir un video de 48,6 MB: mensaje orienta a un posible rechazo por tamaño de transferencia, sin presentarlo como certeza.
2. HTTP 400 con un archivo pequeño: no se atribuye automáticamente al tamaño.
3. HTTP 413: explica que el contenido es demasiado grande.
4. Tiempo de espera al subir: recomienda comprobar si el recuerdo ya apareció antes de reintentar.
5. Problema de red al recuperar contenido.
6. Token de Firebase rechazado o sesión vencida.
7. Cuota temporal de Google.
8. Función ausente en el despliegue de Apps Script.
9. Nombre de carpeta duplicado.
10. Descripción superior al máximo permitido.
11. Portada superior al tamaño permitido.
12. Lista de carpetas modificada desde otro dispositivo.
13. Drive sin espacio disponible.
14. Permisos del recurso rechazados.
15. Mensaje de validación existente que ya era comprensible.

## Alcance y limitaciones

- No se modificó el backend ni se ejecutaron escrituras en Google Drive.
- No se provocaron errores reales de red, cuotas o autenticación contra las cuentas del usuario; esos casos se probaron con mensajes representativos.
- No se ejecutó `npm run build`: este entorno tiene Node.js 22.16.0 y el `package-lock.json` incluye dependencias de Firebase que declaran Node.js `>=24.12.0`.
- No se realizó una prueba visual real en Chrome ni en un teléfono. La presentación de los mensajes debe verificarse durante la prueba habitual del frontend.

La aplicación conserva los detalles técnicos en la consola para facilitar el diagnóstico, pero evita presentarlos como texto principal al usuario cuando se detectan patrones técnicos conocidos.
