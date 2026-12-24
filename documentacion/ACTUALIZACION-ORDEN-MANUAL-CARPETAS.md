# Actualización: orden manual de carpetas

## Qué incorpora

- Botón **Cambiar orden de carpetas** en el encabezado de Carpetas.
- En computadora, las tarjetas compactas del panel se pueden arrastrar y soltar. Al soltar una tarjeta sobre otra, la movida queda inmediatamente antes de la tarjeta de destino.
- En celulares y dispositivos con puntero táctil, no se habilita el arrastre: se muestran tarjetas compactas con el nombre, el color de fondo y flechas para subir o bajar exactamente una posición.
- El modo de ordenamiento abre un panel modal; el resto de la aplicación queda desenfocado, inerte y sin desplazamiento.
- **Guardar** persiste el orden compartido; **Cancelar** descarta todos los movimientos provisionales.
- El panel muestra un mensaje distinto según el dispositivo: instrucciones de arrastre en escritorio e instrucciones de flechas en pantallas táctiles.

## Persistencia y compatibilidad

El nuevo orden se guarda reordenando el array `folders` existente dentro de `datos_recuerdos.json`. No se agregan campos nuevos ni se realiza una migración: los datos y personalizaciones de cada carpeta permanecen intactos.

Las carpetas creadas después de este cambio se agregan al final, porque el backend actual agrega las nuevas carpetas al final del mismo array. Las eliminaciones conservan el orden relativo de las carpetas restantes.

El servidor valida que el listado recibido contenga exactamente todas las carpetas actuales, sin duplicados ni identificadores desconocidos. Si otra sesión creó o eliminó una carpeta mientras el panel estaba abierto, rechaza el guardado para evitar sobrescribir accidentalmente esos cambios. En ese caso hay que recargar la página para traer la lista actualizada y volver a abrir el ordenamiento.

## Archivos modificados

- `index.html`
- `src/main.js`
- `src/style.css`
- `apps-script/Bridge.html`
- `apps-script/Code.gs`

## Cómo probar sin tocar producción

1. Descomprimí el ZIP en una carpeta nueva, sin sobrescribir otras versiones.
2. Usá tu proyecto de Apps Script de pruebas y reemplazá allí `Code.gs` y `Bridge.html` por los incluidos en `apps-script/`.
3. Guardá y publicá una **nueva versión de la implementación de pruebas existente**, conservando su URL de pruebas.
4. En el proyecto Vite, instalá las dependencias con Node.js 24.12.0 o posterior y ejecutá `npm run dev`.
5. Iniciá sesión y probá el botón Cambiar orden.
6. En escritorio, arrastrá una carpeta sobre otra. En celular, usá las flechas. Probá Guardar, recargar la aplicación y verificar el orden en ambos dispositivos.
7. Abrí el modo nuevamente, cambiá varias posiciones y tocá Cancelar. El orden original debe permanecer.

No modificar ni desplegar en producción hasta que esta versión haya sido probada y aprobada.
