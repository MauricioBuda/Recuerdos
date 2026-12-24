# Correcciones de portadas tipo collage y «Sorprendeme»

## Base

Esta actualización parte de `recuerdos-sorprendeme-voces-collages-borradores-fix-collage-loading.zip`, la versión que el usuario estaba probando al reportar los comportamientos de las capturas.

## Cambios incluidos

### 1. Volver a crear o reemplazar una portada tipo collage

- El acceso «Crear o cambiar collage…» permanece fuera del panel plegable de fotografías guardadas, por lo que sigue visible aunque la galería esté cerrada.
- En carpetas que ya tienen una portada personalizada (foto de galería, foto del dispositivo o collage guardado en Drive), el acceso para crear/reemplazar el collage sigue disponible.
- Al editar una carpeta con portada personalizada, la galería de fotos se prepara con esa carpeta seleccionada.
- El selector de portada incorpora la opción «Elegir o cambiar una foto de tus recuerdos…»; esta opción abre la galería sin borrar la portada actual.
- «Quitar foto» deja disponible la galería y la opción de crear otro collage.

### 2. Flujo enfocado para elegir las fotos del collage

- El diálogo se abre aunque todavía no se haya seleccionado una carpeta; permite elegirla dentro del propio diálogo.
- El resto de la aplicación queda bloqueado por el diálogo modal mientras se seleccionan las fotos.
- Se pueden elegir entre dos y cuatro fotografías.
- Durante la selección, las acciones disponibles son crear el collage o cancelar.
- Al crear el collage, se vuelve al formulario de personalización y se muestra un mensaje explícito para guardar la carpeta con «Guardar personalización».
- Si se cancela, no se modifica la portada guardada.
- Se añadió `display:flex` al cuerpo del diálogo para asegurar que la lista de fotografías ocupe correctamente el espacio disponible.

### 3. Cambiar una portada fotográfica por otra

- El selector de tipo de portada ofrece una acción directa para abrir la galería de recuerdos.
- Al usarla, se conserva temporalmente la portada seleccionada mientras se navega por las miniaturas.
- Elegir otra fotografía reemplaza la selección anterior; no es necesario quitar primero la portada.
- La opción continúa disponible después de seleccionar el icono o quitar una fotografía.

### 4. Animación de «Sorprendeme»

- Al abrir una fotografía mediante «Sorprendeme», aparece gradualmente desde un desenfoque y una escala ligeramente menor hasta quedar nítida y a tamaño normal.
- La animación se ejecuta sobre la primera imagen visible del visor.
- Respeta `prefers-reduced-motion` para usuarios que solicitaron reducir animaciones en el dispositivo.
- No cambia la calidad, los archivos ni el mecanismo de navegación del visor.

## Archivos modificados

- `index.html`
- `src/main.js`
- `src/style.css`

No se modifican `Code.gs`, `Bridge.html`, Firebase ni los datos de Google Drive.
