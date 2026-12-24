# Informe de validación: carga de 200 MB y recorte

## Base

`recuerdos-mensajes-error-orientativos.zip` (base solicitada expresamente por el usuario).

## Cambios principales

- Frontend: límite de 200 MiB, envío directo hasta 5 MiB y envío secuencial reanudable por partes de 4 MiB para archivos mayores.
- Backend: inicio de sesión reanudable de Drive, recepción de fragmentos, consulta del estado, confirmación del recuerdo y descarga por rangos.
- Descarga/reproducción: los videos grandes no se descargan solo por aparecer en la galería. Se descargan por rangos cuando el usuario los reproduce y se muestra progreso.
- Avisos: archivos individuales desde 20 MiB, más de cinco archivos y selección total desde 50 MiB.
- Recorte: botón con icono de tijera en fotos nuevas y al editar una foto guardada; diálogo a pantalla completa con ajuste por mouse/táctil.

## Pruebas ejecutadas

- `node --check src/main.js`: correcto.
- `node --check` sobre una copia JavaScript de `apps-script/Code.gs`: correcto.
- `node --check` sobre el JavaScript extraído de `apps-script/Bridge.html`: correcto.
- 3 ciclos de pruebas de backend (11 aserciones por ciclo): inicio de carga para un archivo de 48,6 MiB, aceptación del límite de 200 MiB, rechazo por encima del límite, confirmación de fragmento de 4 MiB, persistencia de desplazamiento confirmado, actualización de URL de sesión, consulta de estado y descarga por rango.
- 3 ciclos de pruebas frontend (12 aserciones por ciclo): división de un archivo de 10 MiB en partes de 4 + 4 + 2 MiB, orden inicio → fragmentos → confirmación, rechazo por encima de 200 MiB y avisos por más de cinco archivos y por archivo grande.
- HTML: 177 identificadores únicos, sin duplicados; 172 selectores estáticos comprobados, todos presentes.
- Bridge: 21 rutas verificadas contra funciones de servidor existentes.
- CSS: 513 reglas analizadas, sin errores sintácticos de análisis.
- ZIP: integridad comprobada tras empaquetar.

## Limitaciones de la validación

- Las pruebas de Apps Script usan servicios simulados. No sustituyen una transferencia real contra la cuenta de Google Drive del usuario.
- No se ejecutó una compilación final de Vite: el entorno disponible usa Node.js 22.16.0, mientras que los paquetes Firebase fijados en el `package-lock.json` declaran Node.js >=24.12.0.
- No se realizó una prueba de cámara/micrófono ni de reproducción de videos grandes en un dispositivo físico.
- La reproducción de videos grandes prepara un Blob completo a partir de fragmentos antes de iniciar; no implementa streaming adaptativo. Aunque el límite de la aplicación sea 200 MiB, la memoria disponible del dispositivo y el navegador siguen siendo factores.
- La validación de la API de Drive, el rango HTTP `206`, las sesiones reales reanudables y los permisos OAuth requiere la prueba controlada indicada en la guía de actualización.

## Seguridad y producción

- No se modificó ni desplegó producción.
- No se modificaron las credenciales, la clave Firebase ni los datos de Drive.
- Para probar el backend nuevo hay que actualizar `Code.gs` y `Bridge.html` en la implementación de Apps Script de pruebas, conservando su URL.


## Corrección posterior: encabezado Content-Length

- Se eliminaron las asignaciones manuales de `Content-Length` en la consulta de estado de la sesión y en el envío de fragmentos.
- `UrlFetchApp` calcula el tamaño de la solicitud a partir del `payload`; dejar el encabezado manual provocaba `Attribute provided with invalid value: Header:Content-Length` antes de que Drive recibiera el fragmento.
- Verificación estática: no quedan asignaciones de `Content-Length` dentro de objetos `headers`; se mantiene `Content-Range` en ambas operaciones.
- Pendiente: confirmar la carga real del video de 48,6 MB contra el Apps Script de pruebas/Drive del usuario.
