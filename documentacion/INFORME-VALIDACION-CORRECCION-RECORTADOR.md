# Informe de validación — corrección del recortador

## Validaciones realizadas

- `src/main.js`: sintaxis JavaScript comprobada con Node.
- `apps-script/Code.gs`: sintaxis comprobada como JavaScript de servidor.
- `apps-script/Bridge.html`: sintaxis del bloque `<script>` comprobada.
- Pruebas simuladas del acceso al original: `File` en memoria, URL local válida, URL vencida con fallback a caché y fallback final a Drive; tres ciclos completos.
- Pruebas simuladas del bloqueo global temporal: conserva el contador exterior, oculta/restaura el formulario correctamente y no intenta restaurar sobre una página ya desbloqueada; tres ciclos completos.
- Revisión de las rutas de progreso: conexión, caché, descarga directa y descarga por fragmentos.
- Integridad del ZIP verificada después de empaquetar.

## Limitaciones

- No se ejecutó el build de Vite en este entorno.
- No se ejecutó una sesión real de navegador ni una descarga contra el Google Drive del usuario. La confirmación final requiere probar una foto ya cargada y una foto no cacheada en el dispositivo.
- No se modificaron los archivos de Apps Script en esta corrección porque las rutas necesarias ya existen en la versión de backend que el usuario está probando.

Producción permanece intacta.
