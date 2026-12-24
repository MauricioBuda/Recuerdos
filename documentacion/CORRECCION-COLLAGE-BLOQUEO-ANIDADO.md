# Corrección: bloqueo global al crear un collage

## Síntoma
Al tocar «Crear collage», el indicador «Armando una portada con nuestros momentos…» podía permanecer visible indefinidamente, aunque el proceso de composición hubiera finalizado.

## Causa
El collage se genera desde el formulario de personalización de una carpeta. Ese formulario ya se encuentra dentro del bloqueo global del editor (`openFolderEditorOverlay`). `createFolderCoverCollage()` abría un segundo bloqueo global completo. Al finalizar, liberaba el bloqueo interno, pero el contador seguía reflejando el bloqueo del editor exterior. El indicador temporal había ocultado el contenido del formulario y no lo restauraba.

## Corrección
Se reemplazó `beginGlobalLoading()` por `beginTemporaryGlobalLoading()` únicamente en `createFolderCoverCollage()`. Esta función cambia temporalmente el mensaje y la presentación del indicador existente, sin incrementar el contador global. Al terminar, restaura el formulario exterior y mantiene el bloqueo de edición mientras el usuario continúa personalizando la carpeta.

## Comportamiento esperado
1. Abrir la personalización de una carpeta.
2. Seleccionar entre 2 y 4 fotografías.
3. Tocar «Crear collage».
4. Mientras se compone, aparece el indicador de progreso.
5. Al finalizar, vuelve a aparecer el formulario de personalización con la portada tipo collage seleccionada.
6. El usuario puede continuar ajustando la carpeta y guardar, o cancelar.

No se modificaron la composición del collage, sus dimensiones, los archivos originales, la asociación en Drive ni las otras funcionalidades.
