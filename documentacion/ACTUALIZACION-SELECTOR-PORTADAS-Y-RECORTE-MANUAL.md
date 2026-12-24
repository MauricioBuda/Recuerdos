# Actualización: selector organizado y recorte manual de portadas

## Cambios incluidos

### 1. Selección de fotografías existentes por carpeta

- El selector principal conserva sus primeras opciones: usar el icono elegido y seleccionar una fotografía del dispositivo.
- La opción «Elegir una foto ya guardada…» abre un selector en dos pasos.
- Primero se elige una carpeta (incluida «Archivos sin carpeta asignada»).
- Después se muestran únicamente las fotografías de esa carpeta.
- Cada fotografía aparece en una fila con una miniatura pequeña, nombre y fecha cuando está disponible.
- Las miniaturas se solicitan progresivamente al acercarse a la zona visible; no se descargan todas de golpe.
- Al seleccionar una fotografía, queda marcada como portada y se muestra una vista previa.

### 2. Recorte y posición manual

- La vista previa utiliza el mismo criterio `object-fit: cover` que la tarjeta.
- Se puede arrastrar la imagen con mouse o dedo para elegir el encuadre.
- El botón «Centrar» restablece la posición al centro.
- Las coordenadas horizontales y verticales se guardan como `coverPositionX` y `coverPositionY`, valores de 0 a 100.
- El backend conserva estos valores en el JSON y los devuelve al cargar las carpetas.
- Las carpetas anteriores que no tengan esas propiedades usan el centro (50%, 50%) sin migración manual.
- La imagen original no se recorta ni se sobrescribe: solamente se guarda la posición focal que usa la tarjeta al mostrarla.

## Archivos modificados

- `index.html`: controles del selector por carpeta, lista con miniaturas y área de recorte.
- `src/main.js`: filtrado por carpeta, carga progresiva de miniaturas, selección, arrastre y envío de las coordenadas.
- `src/style.css`: filas compactas con miniaturas, vista previa de recorte y ajustes responsive.
- `apps-script/Code.gs`: lectura, validación, persistencia y devolución de las coordenadas de recorte.

`apps-script/Bridge.html` no requiere cambios porque se reutilizan las operaciones existentes de carga y actualización de carpetas.

## Actualización del backend de pruebas

Para probar la persistencia de la posición, reemplazar `Code.gs` en el proyecto de Apps Script de pruebas y publicar una nueva versión de esa implementación. No es necesario modificar `Bridge.html`.

No reemplazar ni actualizar la implementación productiva durante las pruebas.
