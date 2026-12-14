# Actualización: navegación entre fotos y metadatos en el visor

Esta versión parte de `recuerdos-compartir-y-carga-centrada.zip` e incorpora los cambios manuales confirmados por el usuario en los iconos y el responsive del visor.

No modifica la aplicación productiva ni despliega cambios automáticamente en Vercel o Google Apps Script.

## Navegación entre fotografías

- En el celular, deslizar hacia la izquierda muestra la fotografía siguiente y deslizar hacia la derecha muestra la anterior.
- En computadora, las flechas izquierda y derecha del teclado permiten navegar.
- La lista incluye solamente fotografías de la misma carpeta que la foto abierta. Si el recuerdo no tiene carpeta, se navega entre las fotografías sin carpeta asignada.
- Se respeta el criterio de ordenamiento seleccionado en la galería.
- La navegación está disponible desde el momento en que se abre el visor, incluso mientras la miniatura o la versión de mayor resolución todavía se están cargando.
- Al abrir una foto, se empiezan a precargar las miniaturas de la foto anterior y la siguiente. Las solicitudes concurrentes de una misma miniatura se comparten para evitar descargas duplicadas.
- Al cambiar de foto, una descarga iniciada para la foto anterior no puede reemplazar la imagen seleccionada actualmente.
- Cuando el zoom es mayor que el ajuste a pantalla, el gesto horizontal deja de cambiar de fotografía y queda disponible para desplazar la imagen ampliada.
- La navegación no es circular: al llegar a la primera o última fotografía, no salta al extremo opuesto.

## Título y descripciones en el visor

- El nombre del archivo se muestra arriba de la imagen.
- La descripción individual se muestra debajo cuando existe.
- La descripción general también se muestra cuando existe y es distinta de la individual.
- Si no hay descripción, no se reserva espacio vacío ni se muestra texto de relleno.
- Se eliminó por completo la leyenda inferior que explicaba los controles de zoom.

## Cambios visuales conservados

- Descargar conserva el icono SVG de flecha hacia abajo con línea horizontal inferior.
- Compartir conserva el icono SVG de flecha que sale hacia arriba y a la derecha de un recuadro abierto.
- Los controles del visor permanecen en una única fila en celulares, incluida la X de cierre.
- Se conservan los ajustes responsive para anchos de hasta 560 px y 360 px.

## Archivos modificados

- `index.html`
- `src/main.js`
- `src/style.css`

No fue necesario modificar `apps-script/Code.gs`, `apps-script/Bridge.html`, Firebase ni la estructura de los datos en Drive.

## Pruebas realizadas

- Verificación de sintaxis de JavaScript con Node.js.
- Verificación de identificadores HTML duplicados.
- Verificación de que el texto de ayuda inferior ya no exista en HTML ni CSS.
- Análisis sintáctico del CSS.
- Tres ciclos de pruebas automatizadas para confirmar: fotos de la misma carpeta únicamente, exclusión de videos, orden, avance/retroceso, límite de la primera/última foto, bloqueo de navegación cuando hay zoom y reconocimiento del gesto horizontal sin confundirlo con un desplazamiento vertical.

No se completó `npm ci` en el entorno de generación porque la instalación agotó el tiempo disponible. Por eso no se afirma que se haya ejecutado una compilación final de Vite. El `package-lock.json` indica dependencias Firebase que requieren Node.js 24.12.0 o posterior.

## Prueba local e implementación

1. Descomprimir el ZIP en una carpeta nueva, sin sobrescribir producción ni versiones anteriores.
2. Usar Node.js 24.12.0 o posterior e instalar dependencias con `npm install`.
3. Ejecutar `npm run dev`.
4. Probar el visor en un celular: abrir una foto y deslizar inmediatamente, incluso mientras se ve el spinner de mayor resolución; probar también el comportamiento con zoom.
5. Comprobar que el nombre y las descripciones correspondan a cada foto y que no aparezca la leyenda inferior de zoom.
6. Una vez validado, desplegar manualmente en Vercel.

La aplicación productiva permanece intacta hasta que el usuario realice ese despliegue manual.
