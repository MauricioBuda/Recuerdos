# Actualización: selección múltiple, personalización de carpetas, visor y cola de subida

Esta versión parte exclusivamente de `recuerdos-visor-navegacion-y-descripciones.zip`, la última versión de desarrollo confirmada por el usuario.

**Producción no fue modificada.** No se desplegó ningún cambio en Vercel, Firebase ni Google Apps Script.

## Alcance de esta actualización

Se implementan únicamente las cuatro funciones elegidas:

1. Selección múltiple de recuerdos.
2. Personalización visual de carpetas.
3. Mejoras adicionales del visor fotográfico.
4. Cola de subida con estados individuales y reintentos.

No se incorporan miniaturas de videos ni otras funciones fuera de este alcance.

## 1. Selección múltiple de recuerdos

En la sección de recuerdos se incorpora el modo **Seleccionar**. Permite marcar recuerdos individuales o seleccionar todos los elementos visibles según los filtros actuales.

Con la selección se pueden realizar estas acciones:

- Mover los recuerdos seleccionados a otra carpeta o dejarlos sin carpeta.
- Agregar todos a favoritos.
- Quitar todos de favoritos.
- Eliminar los recuerdos seleccionados.

Las acciones se procesan de forma secuencial para no lanzar muchas llamadas simultáneas a Apps Script. Si una operación individual falla, se informa el resultado y los elementos que fallaron permanecen seleccionados para poder volver a intentarlo.

No se agregó una función de descarga masiva.

## 2. Personalización de carpetas

Al crear o editar una carpeta se puede configurar:

- Un icono.
- Una fotografía existente como portada.
- Un color de tarjeta.

Las opciones se pueden combinar. La fotografía elegida se referencia mediante el ID del recuerdo existente: no se duplica el archivo original en Drive. La tarjeta respeta la proporción de la imagen y utiliza `object-fit: cover`; esto evita deformarla, aunque puede recortar parte de la imagen para llenar el área de portada.

Los metadatos (`icon`, `color` y `coverMemoryId`) se guardan junto con la carpeta en `datos_recuerdos.json`. Son campos opcionales: las carpetas antiguas que no los tienen siguen funcionando y reciben la apariencia predeterminada.

Si se elimina el recuerdo utilizado como portada, el servidor limpia esa referencia para que la carpeta no quede apuntando a un archivo eliminado.

## 3. Mejoras del visor fotográfico

Se conservan la navegación existente por gesto horizontal y las flechas izquierda/derecha del teclado. Se agregan:

- Un contador de posición dentro de las fotografías de la misma carpeta (por ejemplo, `4 / 18`).
- Flechas laterales discretas para avanzar y retroceder.
- Doble toque para acercar y volver al encuadre ajustado.
- Zoom mediante pellizco con dos dedos.

La navegación entre fotografías queda desactivada mientras la imagen está ampliada: en ese estado, el gesto se usa para desplazar la propia fotografía. Al volver al encuadre ajustado se puede navegar otra vez.

Se conservan los elementos visuales ya aprobados: iconos SVG personalizados de Descargar y Compartir, barra de controles del móvil en una sola fila (incluida la X), nombre del archivo arriba, descripciones debajo y ausencia del texto de ayuda de zoom al pie.

## 4. Cola de subida con reintentos

La carga continúa siendo secuencial. Cada archivo muestra su propio estado, por ejemplo:

- Pendiente.
- Preparando.
- Subiendo.
- Optimizando.
- Guardado.
- Error, con posibilidad de reintentar ese archivo.

Si una carga múltiple tiene errores parciales, los archivos que ya se guardaron quedan marcados como completados y no se vuelven a enviar al reintentar los que fallaron.

Se agregó una clave de idempotencia por operación de subida. El servidor conserva esa clave en el registro del recuerdo. Si Drive ya guardó el archivo pero la respuesta se perdió, el reintento reconoce la operación existente y devuelve el recuerdo guardado en vez de crear otro archivo.

La clave se conserva en la cola durante la sesión de carga. La cola no es un servicio en segundo plano y no garantiza recuperar una selección de archivos después de cerrar o recargar completamente la página.

## Archivos modificados

- `index.html`
- `src/main.js`
- `src/style.css`
- `apps-script/Code.gs`
- `apps-script/Bridge.html`

No se modificó `src/firebase.js`, `package.json`, `package-lock.json` ni la URL de Apps Script que ya estaba configurada en el frontend. La URL de producción quedó intacta dentro del código y no se desplegó ningún cambio.

## Prueba local sin tocar producción

**Importante:** las nuevas funciones de personalización de carpetas y deduplicación de reintentos requieren actualizar Apps Script. Para probar todo sin modificar el backend productivo, conviene utilizar un entorno de prueba separado:

1. Crear una carpeta nueva y vacía de Google Drive para pruebas. No utilizar la carpeta de datos productiva.
2. Crear un proyecto separado de Google Apps Script.
3. Copiar `apps-script/Code.gs` y `apps-script/Bridge.html` de este ZIP al proyecto de prueba.
4. En el `Code.gs` de prueba, colocar el ID de la carpeta nueva de Drive en `CONFIG.CARPETA_ID`.
5. Configurar la propiedad de script `FIREBASE_API_KEY` con la clave del proyecto Firebase utilizado por la aplicación.
6. Publicar el proyecto de prueba como aplicación web con la misma modalidad de acceso que utiliza el proyecto actual y copiar su URL `/exec`.
7. En una copia local del proyecto, cambiar temporalmente `APPS_SCRIPT_URL` en `src/main.js` por la URL del Apps Script de prueba. No cambiar esa URL en la copia productiva.
8. Instalar dependencias y ejecutar el frontend localmente. Probar altas, edición de carpetas, selección múltiple, visor y fallos/reintentos de subida utilizando solo datos de prueba.

Para instalar dependencias se requiere Node.js **24.12.0 o posterior**, ya que las versiones de Firebase resueltas por el `package-lock.json` declaran ese requisito. Luego ejecutar:

```bash
npm install
npm run dev
```

La autenticación local requiere que `localhost` esté autorizado en Firebase Authentication, como en las pruebas locales anteriores.

## Paso posterior, solamente cuando se apruebe

Cuando se haya validado la versión de prueba y el usuario decida actualizar producción, habrá que copiar las versiones correspondientes de `Code.gs` y `Bridge.html` al proyecto de Apps Script productivo y crear una nueva versión de su implementación web. Luego se podrá desplegar el frontend actualizado en Vercel.

**No realizar esos pasos hasta que el usuario apruebe expresamente la actualización.**
