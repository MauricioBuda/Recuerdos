# Actualización: carga rápida y caché de fotografías

Esta versión incorpora tres mejoras coordinadas sin reemplazar ni modificar los archivos originales almacenados en Google Drive.

## Qué cambia

- Al abrir una fotografía, la aplicación muestra primero la miniatura disponible. Mientras obtiene una versión de mayor resolución, aparece un indicador circular pequeño y semitransparente en el centro de la imagen.
- Las fotografías nuevas se procesan en el navegador y, cuando la conversión produce un archivo realmente más liviano, se guarda en Drive una copia WebP optimizada de hasta 2560 píxeles en su lado más largo. El original se conserva sin cambios.
- Al visualizar una copia optimizada, la aplicación solicita el original completo solamente cuando el usuario amplía la imagen. El original sigue disponible.
- Las fotografías antiguas se optimizan progresivamente la primera vez que se abren. Esa primera apertura todavía necesita recuperar el original; la copia rápida queda disponible para las siguientes visitas.
- Las miniaturas y versiones optimizadas se guardan en una caché persistente de IndexedDB. La caché tiene un límite aproximado de 220 MB y 350 entradas, y elimina primero los elementos menos usados.
- Los originales de hasta 8 MB también pueden quedar en caché local cuando no conviene crear otra copia optimizada. Los originales grandes no se duplican en la caché del navegador.
- GIF, PNG animado (APNG), WebP animado y SVG no se convierten a una imagen estática: se conserva su archivo original.

## Archivos que hay que actualizar en Google Apps Script

Dentro de `apps-script/` están los dos archivos completos que corresponden al backend:

- `Code.gs`
- `Bridge.html`

El nombre del archivo HTML en Apps Script debe ser exactamente `Bridge` (sin escribir la extensión `.html` en el nombre del archivo del editor).

### Pasos

1. Abrir el proyecto existente de Google Apps Script.
2. Reemplazar el contenido de `Code.gs` por el contenido de `apps-script/Code.gs`.
3. Abrir el archivo HTML `Bridge` y reemplazar su contenido por `apps-script/Bridge.html`. Si no existe, crear un archivo HTML llamado `Bridge`.
4. Guardar los cambios.
5. Ir a **Implementar → Administrar implementaciones**, editar la implementación de aplicación web existente y seleccionar **Nueva versión**.
6. Implementar manteniendo la misma configuración de ejecución y acceso que ya utiliza el proyecto.

Al editar la implementación existente normalmente se conserva la URL configurada en `src/main.js`. Si se crea una implementación nueva y cambia la URL, hay que reemplazar `APPS_SCRIPT_URL` en `src/main.js` por la nueva URL antes de publicar el frontend.

## Publicar el frontend

Después de actualizar Apps Script:

1. Abrir la carpeta `recuerdos` en Visual Studio Code.
2. Ejecutar `npm install` si el proyecto no tiene sus dependencias instaladas.
3. Ejecutar `npm run dev` para probar localmente.
4. Publicar los cambios del frontend en Vercel mediante el flujo habitual del proyecto.

## Qué esperar la primera vez

Las fotografías que ya estaban guardadas no tienen todavía un identificador de versión optimizada. Al abrir cada una por primera vez, se recupera el original y, en segundo plano, se genera y almacena la copia optimizada. A partir de entonces, las siguientes aperturas pueden utilizar esa copia y la caché local.

La caché está asociada al perfil del navegador y a la cuenta autenticada. Si se borran los datos del sitio o se utiliza otro navegador/dispositivo, se vuelve a crear a medida que se consultan los recuerdos. Los originales de Drive no dependen de esa caché.

## Seguridad e integridad

- El archivo original nunca se sobrescribe con la versión optimizada.
- Las dos versiones se guardan dentro de la carpeta privada `archivos_recuerdos`.
- Apps Script valida nuevamente el token de Firebase y comprueba que ambos archivos pertenezcan a esa carpeta.
- Al reemplazar o eliminar un recuerdo, la copia optimizada anterior también se envía a la papelera de Drive, siempre que pertenezca al almacenamiento de esta aplicación.

## Dependencias del proyecto

El ZIP incluye el código fuente y `package-lock.json`, pero no incluye `node_modules` ni `dist`. Al ejecutar `npm install` en la PC se instalarán las dependencias y el componente nativo correspondiente al sistema operativo utilizado.
