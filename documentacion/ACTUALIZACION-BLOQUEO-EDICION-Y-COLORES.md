# Actualización: edición enfocada, mensaje de carga y colores

## Base de trabajo

Esta versión parte de `recuerdos-tarjetas-carpetas-una-fila.zip`. No modifica producción ni requiere cambios en Firebase, Google Drive, `Code.gs` o `Bridge.html`.

## 1. Fondo desenfocado durante una edición

- Al abrir el formulario de crear o personalizar una carpeta, el formulario pasa a la capa global centrada.
- Al editar un recuerdo existente, el formulario de edición también pasa a esa capa.
- El resto de la aplicación queda desenfocado y deshabilitado mediante `inert`.
- El scroll de la página de fondo queda bloqueado.
- Si el formulario es más alto que la pantalla, se puede desplazar su contenido dentro del cuadro, sin mover la página que queda detrás.
- Al cancelar se devuelve el formulario a su ubicación original y se restablece el estado de interacción y el scroll.
- Al guardar, el editor se retira y se muestra la capa global de proceso. Si el guardado falla, el formulario vuelve a abrirse en primer plano para corregir o reintentar.
- Se conserva el contador de operaciones de la capa global para evitar que un bloqueo se libere prematuramente.

Las operaciones que ya utilizaban `beginGlobalLoading` (cargas, guardados, movimientos, favoritos y eliminaciones) mantienen su capa de bloqueo.

## 2. Mensaje inicial

Se reemplaza «Cargando recuerdos desde Google Drive…» por:

**Reconstruyendo recuerdos magicos ♥**

El texto inicial de la cuenta de recuerdos también utiliza un mensaje cálido mientras se recuperan los datos.

## 3. Ocho colores nuevos

Se agregan ocho tonos, sin repetir los valores hexadecimales existentes:

- Terracota suave: `#EBC8B8`
- Menta: `#CDE5D5`
- Turquesa: `#C7E5E2`
- Azul nube: `#CBDCF0`
- Uva: `#D8C7ED`
- Coral: `#F0C2BF`
- Mostaza: `#F0D99C`
- Gris piedra: `#D4D5D7`

La persistencia de los colores utiliza el campo `color` que ya existe en los metadatos de carpetas. No requiere migración del JSON ni cambios de servidor.

## Prueba local

1. Extraer el ZIP completo.
2. Instalar dependencias con la versión de Node.js requerida por el `package-lock.json`.
3. Ejecutar `npm run dev`.
4. Abrir una carpeta para personalizarla y comprobar que el fondo quede desenfocado y que solo el formulario permita interacción.
5. Probar el scroll dentro del formulario en una ventana móvil y comprobar que la página de fondo no se desplace.
6. Repetir la prueba editando un recuerdo existente y cancelar; luego repetir y guardar.
7. Verificar el mensaje de carga inicial y recorrer las 16 opciones de color.

No publicar estos archivos en producción hasta completar las pruebas locales.
