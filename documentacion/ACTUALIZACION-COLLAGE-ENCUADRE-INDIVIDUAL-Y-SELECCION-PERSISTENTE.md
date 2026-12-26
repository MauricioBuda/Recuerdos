# Actualización: encuadre individual del collage y selección persistente

## Base

Esta actualización parte de `recuerdos-collage-scroll-movil-y-botones-alineados.zip`.

## Qué cambia

### Ajuste independiente de cada fotografía

1. En la personalización de una carpeta, abrir **Crear o cambiar collage**.
2. Elegir entre 2 y 4 fotografías.
3. Presionar **Vista previa y ajustar**.
4. En la vista previa, cada cuadrante se edita por separado:
   - Celular/tablet: arrastrar con un dedo para mover la fotografía y pellizcar con dos dedos para acercar o alejar.
   - Computadora: arrastrar con el mouse para mover y usar la rueda sobre la fotografía para ajustar el zoom.
   - Tocar o hacer clic en un cuadrante lo selecciona; el borde resalta la fotografía activa.
   - **Centrar esta foto** restablece únicamente el encuadre del cuadrante activo.
5. **Aplicar collage** genera la imagen compuesta. Después hay que presionar **Guardar personalización** en el formulario de carpeta para guardar la portada en Drive.

Los originales no se modifican. Para editar el collage se prioriza la versión optimizada de cada fotografía o, si todavía no existe, el original; no se usa deliberadamente la miniatura pequeña de la galería cuando hay una versión de mejor calidad disponible. Solo se guarda la composición resultante y los parámetros de encuadre.

### Volver a cambiar la selección

Desde la vista previa, **Volver a las fotos** regresa al selector manteniendo las fotografías marcadas y sus encuadres. Se pueden quitar o agregar fotos y volver a generar la vista previa sin empezar desde cero. Si las fotos están en distintas carpetas, cambiar la carpeta en el selector no elimina las selecciones anteriores.

### Edición futura del collage

Los nuevos collages guardan en `datos_recuerdos.json` la lista de identificadores de las fotos y el zoom/desplazamiento de cada una. Al volver a personalizar esa carpeta, se recuperan esos encuadres para modificarlos.

Los collages creados antes de esta actualización no tienen esos metadatos de origen. No se pueden descomponer automáticamente: para editarlos individualmente, hay que volver a elegir sus fotos y crear una nueva composición una vez.

## Archivos modificados

- `index.html`
- `src/main.js`
- `src/style.css`
- `apps-script/Code.gs` (persistencia y validación de los encuadres)

`apps-script/Bridge.html` no requiere cambios.

## Implementación de prueba

Para que los encuadres se conserven al volver a abrir una carpeta, actualizar `Code.gs` en el proyecto de Apps Script de pruebas y publicar una nueva versión de esa misma implementación. Actualizar también el frontend local desde este ZIP. No modificar producción hasta completar las pruebas.
