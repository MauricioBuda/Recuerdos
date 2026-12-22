# Informe de validación — personalización de carpetas y carga global

## Verificaciones realizadas en el código de esta versión

- `src/main.js`: comprobación de sintaxis con `node --check`.
- `apps-script/Code.gs`: comprobación de sintaxis JavaScript con `node --check` después de copiar el archivo a una extensión `.js` para el analizador.
- `apps-script/Bridge.html`: extracción del bloque `<script>` y comprobación con `node --check`.
- `index.html`: 141 identificadores revisados; no se encontraron identificadores duplicados.
- Selectores estáticos de `main.js`: 137 comprobados; no se encontraron referencias a IDs inexistentes.
- CSS: conteo de llaves de apertura/cierre equilibrado (511 y 511).
- Rutas del puente: todos los métodos `runner.api...` declarados en `Bridge.html` tienen una función correspondiente en `Code.gs`.
- Se comprobó estáticamente el orden de las opciones de portada, el bloqueo del selector de icono, la ausencia del botón independiente de renombrar, la coincidencia del SVG de compartir, el bloqueo de desplazamiento y el desplazamiento a la tarjeta editada.

## Prueba automatizada del backend de portadas

Se ejecutó una prueba con servicios de Drive simulados que verificó este flujo:

1. Crear una carpeta con portada recibida desde el dispositivo.
2. Conservar la portada existente al editar la carpeta.
3. Recuperar la imagen con `apiGetFolderCover`.
4. Reemplazar la portada y enviar la anterior a la papelera del almacenamiento auxiliar.
5. Eliminar la carpeta y enviar su portada auxiliar a la papelera.

Resultado: prueba aprobada. Es una prueba unitaria simulada, no una prueba de integración con la cuenta real de Google Drive.

## Límites de la validación

- `npm ci` no se completó dentro del tiempo disponible.
- El entorno de validación tiene Node.js 22.16.0, pero los paquetes Firebase resueltos por `package-lock.json` declaran Node.js `>=24.12.0`.
- Por lo anterior, no se declara validada la compilación final de Vite.
- No se ejecutó una sesión real contra Firebase, Apps Script ni la cuenta de Drive del usuario.
- No se pudo realizar una prueba visual interactiva real en los dispositivos del usuario; los breakpoints existentes y las reglas móviles fueron revisados estáticamente.

## Producción

No se modificó ningún despliegue ni dato productivo. El ZIP es una versión de desarrollo para pruebas en un backend de staging separado.
