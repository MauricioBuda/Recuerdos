# Actualización: captura enfocada, formulario de recuerdo y navegación de carpetas

Esta versión parte de `recuerdos-edicion-enfocada-y-colores.zip` y conserva las funciones ya implementadas. No requiere cambios en `Code.gs`, `Bridge.html`, Firebase ni en los datos de Google Drive.

## Cambios incluidos

1. **Después de editar un recuerdo:** la aplicación vuelve a renderizar la galería y desplaza la vista hasta la tarjeta exacta que se editó. Si un filtro impide verla, limpia los filtros de búsqueda necesarios y vuelve a mostrarla antes de desplazarse.
2. **Formulario de recuerdo nuevo:** cuando se completa por primera vez cualquier dato (archivo, descripción, fecha o carpeta), el formulario se abre en una capa enfocada. El resto de la aplicación queda desenfocado, inerte y sin desplazamiento. El formulario sigue siendo desplazable por dentro.
3. **Cámara:** el área de vista previa permanece oculta hasta que se activa la cámara y el navegador concede acceso.
4. **Cámara y audio:** al activar la cámara o iniciar una grabación de audio, el panel correspondiente pasa a una capa modal; el resto de la página queda desenfocado y bloqueado. Al cerrar o terminar, el panel regresa al formulario. Si se obtiene una foto, video o audio, el formulario de recuerdo vuelve a abrirse para completar los datos.
5. **Volver arriba:** se incorpora un botón flotante discreto abajo a la derecha, que aparece después de desplazarse y vuelve suavemente al inicio.
6. **Carpeta activa:** al navegar por los recuerdos de una carpeta, su nombre permanece en un encabezado adhesivo. El botón «Volver al inicio de la carpeta» desplaza hasta el primer recuerdo (o el estado vacío), dejándolo debajo del encabezado adhesivo.

## Prueba manual recomendada

- Abrir «Subir un recuerdo» y seleccionar primero una carpeta, una fecha, una descripción y un archivo en pruebas separadas. En cada caso, verificar que el formulario quede enfocado y que la página del fondo no responda al scroll.
- Abrir la cámara y comprobar que la vista previa no ocupa espacio antes de activarla. Una vez activada, comprobar que solo el widget de cámara queda disponible.
- Repetir la prueba con el grabador de audio.
- Sacar una foto o terminar una grabación: el widget debe cerrarse y el formulario de recuerdo debe quedar disponible para guardar el elemento capturado.
- Editar una foto y guardar: la página debe volver a la tarjeta de esa misma foto, no al inicio de la sección de carpetas.
- Abrir una carpeta, desplazarse varios pantallazos y utilizar «Volver al inicio de la carpeta». Debe quedar visible el primer recuerdo.
- Desplazarse hacia abajo y utilizar el botón flotante para volver al inicio.
- Repetir las pruebas en escritorio y en celular, especialmente en anchos de 360, 390 y 412 píxeles.

## Seguridad de despliegue

Este ZIP es para desarrollo y prueba. No se modificó ni publicó la versión productiva.
