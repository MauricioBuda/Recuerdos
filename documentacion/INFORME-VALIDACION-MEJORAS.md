# Informe de validación — Nuestros recuerdos

## Resultado de las verificaciones estáticas

- `src/main.js`: sintaxis JavaScript verificada con `node --check`.
- `apps-script/Code.gs`: sintaxis JavaScript verificada con `node --check`.
- `apps-script/Bridge.html`: script extraído y sintaxis verificada con `node --check`.
- `index.html`: 132 identificadores revisados; no se encontraron IDs duplicados.
- Se verificó la presencia de todos los controles de selección múltiple, personalización de carpetas y navegación del visor.
- `src/style.css`: análisis sintáctico sin errores.
- Se confirmó que los iconos SVG personalizados de Descargar y Compartir siguen presentes y que el texto de ayuda de zoom continúa eliminado.
- Se verificó que no quedaron referencias al control de descarga masiva, que no forma parte del alcance aprobado.

## Pruebas automatizadas de lógica

Se ejecutaron tres rondas por cada grupo de pruebas:

- Apps Script simulado: guardado/idempotencia de subidas, validación y actualización de apariencia de carpetas, limpieza de una portada al borrar su recuerdo y reintento de eliminación.
- Cola de subida: simulación de respuesta perdida después de que el servidor guarda el recuerdo; el reintento recupera el registro existente y no crea un segundo archivo.
- Cola con varios archivos: se conserva el archivo completado y se reintenta solo el archivo que presentó error.
- Selección múltiple: mover recuerdos, agregar/quitar favoritos y eliminar.
- Visor: lista de fotografías de la misma carpeta, orden de navegación, navegación mientras la carga de alta resolución sigue pendiente y bloqueo de cambio de foto cuando hay zoom.
- Gestos: swipe, doble toque y pellizco de zoom.

Las pruebas de Apps Script se hicieron con servicios simulados. No equivalen a una prueba de integración contra una cuenta real de Google Drive o Firebase.

## Responsive

Se verificó previamente el layout del visor y las barras de acciones en anchos de 320, 360, 375, 390, 430, 768 y 1280 píxeles. La barra superior del visor conserva una sola fila en móvil, incluida la X. Los estilos nuevos de selección múltiple y personalización de carpetas incluyen reglas para pantallas angostas.

## Limitaciones de esta validación

- No se ejecutó una compilación final de Vite: el entorno disponible utiliza Node.js 22.16.0, mientras que los paquetes Firebase resueltos por el lockfile declaran Node.js `>=24.12.0`.
- No se realizó una prueba real contra Firebase, Apps Script o Google Drive.
- Las nuevas funciones de Apps Script deben probarse en un proyecto de prueba separado y con una carpeta de Drive de prueba antes de evaluar un despliegue productivo.

## Producción

No se modificó ningún despliegue de Vercel, Firebase ni Google Apps Script. El archivo entregado es una copia de desarrollo para pruebas.
