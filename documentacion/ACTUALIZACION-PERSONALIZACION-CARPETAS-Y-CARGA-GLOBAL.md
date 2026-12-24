# Ajustes de personalización de carpetas y carga global

Esta actualización parte de `recuerdos-seleccion-personalizacion-visor-cola.zip`, última versión de desarrollo confirmada por el usuario.

**Producción no fue modificada.** Los cambios deben probarse en un Apps Script de prueba independiente antes de considerar cualquier despliegue.

## 1. Selector de portada de carpeta

El desplegable `Fotografía de portada` presenta este orden:

1. Usar el icono seleccionado.
2. Elegir una foto de este dispositivo (galería del celular o selector de archivos de la computadora).
3. Si la carpeta ya tiene una portada propia, mantener esa portada.
4. Elegir una fotografía ya guardada en la biblioteca.

Cuando se elige una fotografía como portada, el selector de icono queda deshabilitado visualmente y no permite cambios. Vuelve a habilitarse al seleccionar `Usar icono seleccionado`.

La foto del dispositivo se procesa antes de subirla: se reduce a un máximo de 1400 píxeles en su lado mayor y se comprime a un máximo de 5 MB. Se guarda como archivo auxiliar en la carpeta privada `portadas_carpetas` dentro de la carpeta raíz de Drive. No se agrega a la galería de recuerdos ni modifica los originales.

Las fotografías que ya están guardadas en la biblioteca se referencian por su ID de recuerdo, sin duplicar el archivo original.

Las tarjetas utilizan `object-fit: cover`: se conserva la proporción y no se estira la imagen, aunque puede recortarse parte de ella para ocupar el marco de portada.

## 2. Acciones de las tarjetas de carpeta

Las tarjetas muestran solo tres acciones compactas:

- Compartir: conserva el mismo icono SVG de compartir que utiliza el visor de fotografías.
- Personalizar: icono de lápiz. Desde el formulario se puede cambiar también el nombre de la carpeta.
- Eliminar: icono de papelera.

Se quitó la acción independiente de renombrar de las tarjetas. La función de renombrado queda dentro del formulario de personalización.

## 3. Capa global de carga

Se unificó la carga de pantalla completa mediante una capa fija centrada, con fondo desenfocado, spinner giratorio y bloqueo de interacción y desplazamiento.

Se usa durante:

- Carga inicial/recarga de los datos desde Drive.
- Creación y personalización de carpetas.
- Eliminación de carpetas.
- Guardado y edición de recuerdos, incluida la cola de subida.
- Cambios de favoritos, movimientos y eliminaciones individuales o masivas.

Las lecturas de miniaturas y medios que se ejecutan en segundo plano mantienen sus indicadores locales; no bloquean toda la página. Esto es deliberado para conservar la navegación inmediata entre fotografías mientras se carga la resolución superior.

Al terminar la personalización de una carpeta, se cierra el bloqueo global y la página se desplaza hasta la tarjeta modificada. Si el filtro de búsqueda activo ocultaría esa tarjeta por el nuevo nombre, se limpia el texto de búsqueda para que la carpeta siga visible.

## 4. Cambios en Apps Script

`apps-script/Code.gs` agrega el almacenamiento y la recuperación privados de portadas de carpeta, además de guardar el ID de la portada en `datos_recuerdos.json`.

`apps-script/Bridge.html` agrega la acción `get-folder-cover`.

No hace falta crear manualmente la carpeta `portadas_carpetas`: Apps Script la crea dentro de la carpeta raíz cuando se guarda la primera portada desde el dispositivo.

## 5. Prueba sin tocar producción

Para probar esta versión sin modificar producción:

1. Crear una carpeta vacía de Drive para pruebas.
2. Crear un proyecto independiente de Apps Script para pruebas.
3. Copiar `apps-script/Code.gs` y `apps-script/Bridge.html` de este ZIP al proyecto de prueba.
4. En el `Code.gs` de prueba, reemplazar `CONFIG.CARPETA_ID` por el ID de la carpeta de Drive de pruebas.
5. Configurar `FIREBASE_API_KEY` en las propiedades del script de prueba.
6. Implementar como aplicación web de prueba y copiar su URL `/exec`.
7. En la copia local del frontend, configurar temporalmente `APPS_SCRIPT_URL` en `src/main.js` con esa URL de prueba. No cambiar la URL productiva.
8. Instalar dependencias con Node.js 24.12.0 o posterior y ejecutar `npm run dev`.

### Pruebas funcionales recomendadas

- En el selector de portada, comprobar que `Usar icono seleccionado` es la primera opción y `Elegir una foto de este dispositivo` la segunda.
- Elegir una foto desde un celular y desde una PC; verificar la vista previa y el guardado.
- Comprobar que el selector de icono queda deshabilitado con una foto y vuelve a habilitarse al elegir el icono.
- Editar una carpeta con portada, elegir `Mantener foto personalizada actual`, guardar y comprobar que la portada sigue disponible.
- Reemplazar una portada local por otra foto o por una imagen de la galería y verificar que la referencia anterior ya no se utiliza.
- Comprobar las tres acciones de la tarjeta (compartir, lápiz y papelera) y verificar que no hay acción independiente de renombrar.
- Confirmar que el spinner queda centrado, bloquea scroll e interacción durante los guardados y que, al terminar la edición, se desplaza a la tarjeta correcta.
- Repetir las pruebas en celular y escritorio.

## Alcance

No se agregaron miniaturas para videos. No se cambió la arquitectura de Firebase/Drive/Apps Script ni se modificó la URL que utiliza el frontend productivo. No se desplegó código en Vercel, Firebase ni Google Apps Script de producción.
