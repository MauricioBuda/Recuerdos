# Actualización: compartir recuerdos y centrar el progreso de guardado

Esta actualización parte exclusivamente del archivo `recuerdos-optimizado.zip`.
No modifica la aplicación productiva ni realiza cambios automáticos en Vercel o Google Apps Script.

## Funciones incorporadas

### Compartir fotografías

- El visor incorpora un botón para compartir un enlace a la fotografía abierta.
- El enlace abre la aplicación y, una vez que la persona inicia sesión con una de las cuentas autorizadas, abre esa fotografía directamente en el visor.
- En navegadores compatibles se utiliza el menú nativo de compartir.
- Si el menú nativo no está disponible, la aplicación intenta copiar el enlace. Si tampoco puede hacerlo, muestra el enlace para copiarlo manualmente.
- Los enlaces solo se generan desde un dominio HTTPS publicado. No se generan enlaces a `localhost`.

### Descargar fotografías

- El visor incorpora un botón de descarga.
- Se descarga el archivo original de Drive, no la miniatura ni la versión optimizada.
- Se conserva el nombre original del archivo.

### Compartir carpetas

- Cada carpeta incorpora un botón `Compartir`.
- También se puede compartir `Archivos sin carpeta asignada`.
- El enlace abre directamente la carpeta y muestra su contenido.

### Privacidad de los enlaces

Los enlaces identifican un recuerdo o una carpeta, pero no otorgan permisos de acceso.
No se crean enlaces públicos de Drive ni se modifican sus permisos.
La aplicación conserva el inicio de sesión con Firebase y Apps Script continúa validando el token y el correo autorizado en el servidor. Una cuenta no autorizada no puede usar el enlace para consultar los recuerdos.

### Progreso de guardado y edición

- El indicador se muestra en una tarjeta fija, centrada en el viewport, por encima del fondo desenfocado.
- La tarjeta ya no depende de la posición del formulario ni de la sección desde la que se inició el guardado.
- Se bloquea el desplazamiento con rueda del mouse, gestos táctiles y teclas de navegación mientras se guarda.
- Se conserva la posición previa de la página al liberar el bloqueo.
- El mismo comportamiento cubre altas, ediciones con reemplazo de archivo y ediciones de metadatos, porque todas usan el mismo flujo de guardado.

No se incorporó un estimado de tiempo restante. Apps Script no expone al frontend el progreso real de los bytes transferidos ni el tiempo de procesamiento de Drive. Mostrar un tiempo total daría una precisión que no se puede respaldar. Se mantiene el porcentaje de progreso orientativo ya existente.

## Archivos modificados

- `index.html`
- `src/main.js`
- `src/style.css`

No fue necesario modificar `apps-script/Code.gs`, `apps-script/Bridge.html` ni la configuración de Firebase para estas funciones.

## Aplicación de la actualización

1. Descomprimir este ZIP en una carpeta nueva, sin sobrescribir la carpeta de producción ni el proyecto original.
2. Instalar dependencias con `npm install`.
3. Ejecutar `npm run dev` y probar los botones y el comportamiento de guardado en entorno local. Los enlaces compartidos no se habilitan en `localhost`; para probarlos hay que usar un despliegue de prueba HTTPS.
4. Cuando se apruebe la prueba, desplegar manualmente esta versión en Vercel.

La versión productiva no cambia hasta que se realice ese despliegue manual.

## Requisito de entorno

El `package-lock.json` incluido resuelve dependencias de Firebase cuyos paquetes declaran Node.js `>=24.12.0`. Para evitar advertencias de compatibilidad, conviene usar Node.js 24.12.0 o posterior al instalar y compilar el proyecto.
